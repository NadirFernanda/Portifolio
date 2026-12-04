"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LockKeyhole, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTranslation } from "@/i18n/LanguageContext";
import { testimonialCopy } from "@/data/testimonialCopy";
import type { PublicTestimonial } from "@/lib/server/testimonialStore";

const emptyForm = { name: "", email: "", role: "", company: "", message: "", consent: false, website: "" };

export function TestimonialsSection() {
  const { lang } = useTranslation();
  const t = testimonialCopy[lang];
  const [items, setItems] = useState<PublicTestimonial[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/testimonials", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("load failed");
        const data = (await response.json()) as { testimonials: PublicTestimonial[] };
        if (!cancelled) setItems(data.testimonials);
      })
      .catch(() => { if (!cancelled) setItems([]); });
    return () => { cancelled = true; };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("submit failed");
      setForm(emptyForm);
      setState("success");
    } catch {
      setState("error");
    }
  }

  const input = "mt-2 w-full rounded-lg border border-border bg-surface-light px-4 py-3 text-sm text-text outline-none focus:border-primary";

  return (
    <section id="testimonials" className="bg-surface-light/30 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label={t.label} title={t.title} description={t.description} />
        {items.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl border border-border bg-surface-card p-6">
                <Quote className="mb-4 h-6 w-6 text-primary/50" aria-hidden="true" />
                <blockquote className="flex-1 whitespace-pre-wrap text-sm leading-relaxed text-muted">“{item.message}”</blockquote>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-text">{item.name}</p>
                  {(item.role || item.company) && <p className="text-xs text-muted">{[item.role, item.company].filter(Boolean).join(" · ")}</p>}
                </div>
              </article>
            ))}
          </div>
        ) : <p className="text-center text-sm text-muted">{t.noItems}</p>}

        <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-border bg-surface-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-text">{t.formTitle}</h3>
            <Link
              href="/admin/testimonials/login"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              {t.moderationLink}
            </Link>
          </div>
          <form onSubmit={submit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-muted">{t.name}
                <input className={input} required minLength={2} maxLength={100} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </label>
              <label className="text-sm text-muted">{t.email}
                <input className={input} type="email" required maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
              </label>
              <label className="text-sm text-muted">{t.role}
                <input className={input} maxLength={100} value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
              </label>
              <label className="text-sm text-muted">{t.company}
                <input className={input} maxLength={100} value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
              </label>
            </div>
            <p className="text-xs text-muted">{t.emailHint}</p>
            <label className="block text-sm text-muted">{t.message}
              <textarea className={input} required minLength={20} maxLength={1200} rows={5} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
            </label>
            <label className="flex items-start gap-3 text-sm text-muted">
              <input type="checkbox" required checked={form.consent} onChange={(event) => setForm({ ...form, consent: event.target.checked })} className="mt-1 accent-primary" />
              <span>{t.consent}</span>
            </label>
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => setForm({ ...form, website: event.target.value })} /></label>
            </div>
            {state === "success" && <p role="status" className="text-sm text-green-400">{t.success}</p>}
            {state === "error" && <p role="alert" className="text-sm text-red-400">{t.error}</p>}
            <button type="submit" disabled={state === "submitting"} className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-surface disabled:opacity-50">
              {state === "submitting" ? t.submitting : t.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
