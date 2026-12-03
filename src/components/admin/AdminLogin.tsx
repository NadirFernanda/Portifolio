"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/testimonials/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        setError(response.status === 429 ? "Demasiadas tentativas. Volte a tentar mais tarde." : "Acesso não autorizado ou indisponível.");
        return;
      }
      router.replace("/admin/testimonials");
      router.refresh();
    } catch {
      setError("Não foi possível ligar ao servidor.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-border bg-surface-card p-8 space-y-5">
        <div>
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">Área reservada</p>
          <h1 className="mt-2 text-2xl font-bold text-text">Aprovação de testemunhos</h1>
          <p className="mt-2 text-sm text-muted">Entre para rever os testemunhos enviados.</p>
        </div>
        <label className="block text-sm text-muted">
          Email
          <input type="email" autoComplete="username" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-border bg-surface-light px-4 py-3 text-text outline-none focus:border-primary" />
        </label>
        <label className="block text-sm text-muted">
          Palavra-passe
          <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-border bg-surface-light px-4 py-3 text-text outline-none focus:border-primary" />
        </label>
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <button disabled={busy} className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-surface disabled:opacity-50">
          {busy ? "A entrar..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
