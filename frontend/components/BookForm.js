"use client";
import { useEffect, useRef, useState } from "react";
export const statuses = ["Want to Read", "Reading", "Completed"];
export default function BookForm({ book, onClose, onSave }) {
    const ref = useRef(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    useEffect(() => {
        ref.current.showModal();
    }, []);
    async function submit(e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        data.tags = data.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
        setBusy(true);
        try {
            await onSave(data);
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }
    return (
        <dialog
            ref={ref}
            onCancel={(e) => {
                e.preventDefault();
                if (!busy) onClose();
            }}
        >
            <form onSubmit={submit}>
                <h2>{book ? "Edit your book" : "A new chapter"}</h2>
                <label>
                    Title
                    <input name="title" defaultValue={book?.title} required maxLength={200} />
                </label>
                <label>
                    Author
                    <input name="author" defaultValue={book?.author} required maxLength={150} />
                </label>
                <label>
                    Tags (comma separated)
                    <input
                        name="tags"
                        defaultValue={book?.tags.join(", ")}
                        placeholder="Fiction, classics"
                    />
                </label>
                <label>
                    Reading status
                    <select name="status" defaultValue={book?.status || statuses[0]}>
                        {statuses.map((s) => (
                            <option key={s}>{s}</option>
                        ))}
                    </select>
                </label>
                {error && (
                    <p role="alert" className="error">
                        {error}
                    </p>
                )}
                <div className="actions">
                    <button type="button" className="secondary" onClick={onClose} disabled={busy}>
                        Cancel
                    </button>
                    <button disabled={busy}>{busy ? "Saving…" : "Save book"}</button>
                </div>
            </form>
        </dialog>
    );
}
