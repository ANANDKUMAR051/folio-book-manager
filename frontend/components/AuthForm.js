"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { api } from "../services/api";
export default function AuthForm({ register = false }) {
    const router = useRouter();
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    async function submit(e) {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
            await api(
                "/auth/" + (register ? "register" : "login"),
                "POST",
                Object.fromEntries(new FormData(e.currentTarget))
            );
            router.replace("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="auth">
            <aside className="auth-art">
                <BookOpen size={48} />
                <h1>Every book is a new beginning.</h1>
                <p>A quiet corner of the world, just for your reading.</p>
                <div className="spines">
                    <i />
                    <i />
                    <i />
                    <i />
                </div>
            </aside>
            <section className="auth-panel">
                <div className="brand">
                    <BookOpen /> folio.
                </div>
                <h2>{register ? "Start your story" : "Welcome back"}</h2>
                <p>{register ? "Create your personal library." : "Your next chapter awaits."}</p>
                <form onSubmit={submit}>
                    {register && (
                        <label>
                            Name
                            <input name="name" required maxLength={80} autoComplete="name" />
                        </label>
                    )}
                    <label>
                        Email
                        <input name="email" type="email" required autoComplete="email" />
                    </label>
                    <label>
                        Password
                        <input
                            name="password"
                            type="password"
                            required
                            minLength={register ? 8 : 1}
                            autoComplete={register ? "new-password" : "current-password"}
                        />
                    </label>
                    {error && (
                        <p role="alert" className="error">
                            {error}
                        </p>
                    )}
                    <button disabled={busy}>
                        {busy ? "Please wait…" : register ? "Create account" : "Sign in"}
                    </button>
                </form>
                <p>
                    {register ? "Already a reader?" : "New to Folio?"}{" "}
                    <Link href={register ? "/login" : "/register"}>
                        {register ? "Sign in" : "Create an account"}
                    </Link>
                </p>
            </section>
        </main>
    );
}
