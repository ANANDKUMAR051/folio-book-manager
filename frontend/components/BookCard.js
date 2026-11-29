import { Pencil, Trash2, BookOpen } from "lucide-react";
import { statuses } from "./BookForm";
export default function BookCard({ book, onEdit, onDelete, onStatus, busy }) {
    const color = ["sage", "clay", "lavender"][statuses.indexOf(book.status)];
    return (
        <article className="book">
            <div className={"cover " + color}>
                <BookOpen size={22} />
                <strong>{book.title}</strong>
                <span>{book.author}</span>
                <small>FOLIO / PERSONAL EDITION</small>
            </div>
            <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <div className="tags">
                    {book.tags.map((t) => (
                        <span key={t}>{t}</span>
                    ))}
                </div>
                <select
                    aria-label={"Status of " + book.title}
                    value={book.status}
                    disabled={busy}
                    onChange={(e) => onStatus(e.target.value)}
                >
                    {statuses.map((s) => (
                        <option key={s}>{s}</option>
                    ))}
                </select>
                <div className="actions">
                    <button className="secondary" disabled={busy} onClick={onEdit}>
                        <Pencil size={15} /> Edit
                    </button>
                    <button className="secondary" disabled={busy} onClick={onDelete}>
                        <Trash2 size={15} /> Delete
                    </button>
                </div>
            </div>
        </article>
    );
}
