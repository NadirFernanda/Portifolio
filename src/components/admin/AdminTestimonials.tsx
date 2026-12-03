"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminTestimonial, TestimonialStatus } from "@/lib/server/testimonialStore";

export function AdminTestimonials() {
  const router = useRouter();
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [filter, setFilter] = useState<TestimonialStatus | "all">("pending");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/testimonials", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) {
          router.replace("/admin/testimonials/login");
          return;
        }
        if (!response.ok) throw new Error("load failed");
        const data = (await response.json()) as { testimonials: AdminTestimonial[]; hasMore: boolean };
        if (!cancelled) {
          setItems(data.testimonials);
          setHasMore(data.hasMore);
        }
      })
      .catch(() => { if (!cancelled) setError("Não foi possível carregar os testemunhos."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [router]);

  async function loadMore() {
    setLoadingMore(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/testimonials?offset=${items.length}`, { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/admin/testimonials/login");
        return;
      }
      if (!response.ok) throw new Error("load failed");
      const data = (await response.json()) as { testimonials: AdminTestimonial[]; hasMore: boolean };
      setItems((current) => [...current, ...data.testimonials]);
      setHasMore(data.hasMore);
    } catch {
      setError("Não foi possível carregar mais testemunhos.");
    } finally {
      setLoadingMore(false);
    }
  }

  async function changeStatus(id: string, status: TestimonialStatus) {
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/testimonials/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("update failed");
      setItems((current) => current.map((item) => item.id === id ? { ...item, status, reviewed_at: status === "pending" ? null : new Date().toISOString() } : item));
    } catch {
      setError("Não foi possível guardar a decisão. Volte a tentar.");
    } finally {
      setBusyId(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/testimonials/logout", { method: "POST" });
    router.replace("/admin/testimonials/login");
    router.refresh();
  }

  const visible = filter === "all" ? items : items.filter((item) => item.status === filter);

  return (
    <main className="mx-auto max-w-5xl px-4 pt-28 pb-24 min-h-screen">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">Área reservada</p>
          <h1 className="mt-2 text-3xl font-bold text-text">Testemunhos</h1>
          <p className="mt-2 text-muted">Só os testemunhos aprovados aparecem no portfólio.</p>
        </div>
        <button onClick={logout} className="rounded-lg border border-border px-4 py-2 text-sm text-muted hover:text-text">Sair</button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(["pending", "approved", "rejected", "all"] as const).map((status) => (
          <button key={status} onClick={() => setFilter(status)} className={`rounded-lg border px-4 py-2 text-sm ${filter === status ? "border-primary bg-primary/10 text-primary" : "border-border text-muted"}`}>
            {status === "pending" ? "Pendentes" : status === "approved" ? "Aprovados" : status === "rejected" ? "Rejeitados" : "Todos"}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mt-6 text-sm text-red-400">{error}</p>}
      {loading ? <p className="mt-8 text-muted">A carregar...</p> : visible.length === 0 ? <p className="mt-8 text-muted">{hasMore ? "Ainda não há testemunhos desta categoria entre os carregados. Carregue mais para continuar a procurar." : "Não há testemunhos nesta categoria."}</p> : (
        <div className="mt-8 space-y-5">
          {visible.map((item) => (
            <article key={item.id} className="rounded-2xl border border-border bg-surface-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-text">{item.name}</h2>
                  <p className="text-sm text-muted">{[item.role, item.company].filter(Boolean).join(" · ") || "Sem cargo ou organização"}</p>
                  <p className="text-sm text-muted">{item.email}</p>
                </div>
                <div className="text-xs text-muted">{new Date(item.created_at).toLocaleString("pt-AO")}</div>
              </div>
              <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-text">{item.message}</p>
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
                {item.status !== "approved" && <button disabled={busyId === item.id} onClick={() => changeStatus(item.id, "approved")} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-surface disabled:opacity-50">Aprovar</button>}
                {item.status !== "rejected" && <button disabled={busyId === item.id} onClick={() => changeStatus(item.id, "rejected")} className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 disabled:opacity-50">Rejeitar</button>}
                {item.status !== "pending" && <button disabled={busyId === item.id} onClick={() => changeStatus(item.id, "pending")} className="rounded-lg border border-border px-4 py-2 text-sm text-muted disabled:opacity-50">Voltar a pendente</button>}
                <span className="ml-auto text-xs text-muted">{item.status === "pending" ? "Pendente" : item.status === "approved" ? "Publicado" : "Rejeitado"}</span>
              </div>
            </article>
          ))}
        </div>
      )}
      {!loading && hasMore && <button onClick={loadMore} disabled={loadingMore} className="mt-8 rounded-lg border border-border px-4 py-2 text-sm text-muted disabled:opacity-50">{loadingMore ? "A carregar..." : "Carregar mais"}</button>}
    </main>
  );
}
