"use client";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Plus, LogOut, Library } from "lucide-react";
import { api } from "../../services/api";
import BookForm, { statuses } from "../../components/BookForm";
import BookCard from "../../components/BookCard";
export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState(null),
        [books, setBooks] = useState([]),
        [loading, setLoading] = useState(true),
        [error, setError] = useState(""),
        [status, setStatus] = useState("All"),
        [tag, setTag] = useState("All"),
        [modal, setModal] = useState(null),
        [busy, setBusy] = useState(false);
    useEffect(() => {
        async function load() {
            try {
                const u = await api("/auth/me");
                setUser(u);
                setBooks(await api("/books"));
            } catch (e) {
                if (e.status === 401) router.replace("/login");
                else setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [router]);
    const tags = useMemo(() => [...new Set(books.flatMap((b) => b.tags))].sort(), [books]);
    const visible = books.filter(
        (b) => (status === "All" || b.status === status) && (tag === "All" || b.tags.includes(tag))
    );
    async function save(data, book) {
        const saved = await api(
            "/books" + (book ? "/" + book._id : ""),
            book ? "PUT" : "POST",
            data
        );
        setBooks((old) =>
            book ? old.map((b) => (b._id === saved._id ? saved : b)) : [saved, ...old]
        );
    }
    async function action(fn) {
        setBusy(true);
        setError("");
        try {
            await fn();
        } catch (e) {
            setError(e.message);
            if (e.status === 401) router.replace("/login");
        } finally {
            setBusy(false);
        }
    }
    if (!user)
        return (
            <main className="waiting">
                {error ? (
                    <p role="alert">
                        {error} <button onClick={() => location.reload()}>Retry</button>
                    </p>
                ) : (
                    <div className="skeleton">Opening your library…</div>
                )}
            </main>
        );
    return (
        <div className="workspace">
            <aside className="sidebar">
                <div className="brand">
                    <BookOpen /> folio.
                </div>
                <p className="eyebrow">WORKSPACE</p>
                <div className="nav">
                    <Library size={19} /> My library
                </div>
                <div className="side-bottom">
                    <p>{user.name}</p>
                    <button
                        className="secondary"
                        disabled={busy}
                        onClick={() =>
                            action(async () => {
                                await api("/auth/logout", "POST");
                                router.replace("/login");
                            })
                        }
                    >
                        <LogOut size={16} /> Sign out
                    </button>
                </div>
            </aside>
            <main className="content">
                <header>
                    <div>
                        <p className="eyebrow">THE PERSONAL LIBRARY</p>
                        <h1>
                            Your reading space<span>.</span>
                        </h1>
                        <p>Hello, {user.name}. Make room for your next great read.</p>
                    </div>
                    <button onClick={() => setModal({})}>
                        <Plus size={19} /> Add book
                    </button>
                </header>
                <section className="summary">
                    <div>
                        <span className="eyebrow">YOUR COLLECTION</span>
                        <h2>
                            {books.length} <small>books</small>
                        </h2>
                    </div>
                    <p>“A reader lives a thousand lives.”</p>
                </section>
                <section>
                    <h2>My bookshelf</h2>
                    <div className="filters">
                        <label>
                            Status
                            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                {["All", ...statuses].map((s) => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Tag
                            <select value={tag} onChange={(e) => setTag(e.target.value)}>
                                <option>All</option>
                                {tags
                                    .filter((t) => t !== "All")
                                    .map((t) => (
                                        <option key={t}>{t}</option>
                                    ))}
                            </select>
                        </label>
                        <button
                            className="secondary"
                            onClick={() => {
                                setStatus("All");
                                setTag("All");
                            }}
                        >
                            Reset filters
                        </button>
                    </div>
                    {error && (
                        <p role="alert" className="error">
                            {error}
                        </p>
                    )}
                    {loading ? (
                        <div className="grid">
                            {[1, 2, 3].map((n) => (
                                <div className="skeleton" key={n} />
                            ))}
                        </div>
                    ) : visible.length ? (
                        <div className="grid">
                            {visible.map((b) => (
                                <BookCard
                                    key={b._id}
                                    book={b}
                                    busy={busy}
                                    onEdit={() => setModal({ book: b })}
                                    onStatus={(s) => action(() => save({ ...b, status: s }, b))}
                                    onDelete={() => {
                                        if (confirm("Remove this book from your library?"))
                                            action(async () => {
                                                await api("/books/" + b._id, "DELETE");
                                                setBooks((old) =>
                                                    old.filter((x) => x._id !== b._id)
                                                );
                                            });
                                    }}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="empty">
                            <BookOpen size={40} />
                            <h3>
                                {books.length ? "No matching books" : "A shelf waiting for stories"}
                            </h3>
                            <p>
                                {books.length
                                    ? "Try resetting your filters."
                                    : "Add your first book to begin."}
                            </p>
                            <button
                                onClick={() =>
                                    books.length ? (setStatus("All"), setTag("All")) : setModal({})
                                }
                            >
                                {books.length ? "Reset filters" : "Add your first book"}
                            </button>
                        </div>
                    )}
                </section>
            </main>
            {modal && (
                <BookForm
                    book={modal.book}
                    onClose={() => setModal(null)}
                    onSave={(data) => save(data, modal.book)}
                />
            )}
        </div>
    );
}
