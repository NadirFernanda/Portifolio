"use client";

import { ArrowUp } from "lucide-react";
import { ContactButton } from "@/components/ui/ContactButton";
import { contactLinks } from "@/data/contact";
import { person } from "@/data/person";
import { useTranslation } from "@/i18n/LanguageContext";
import { pageCopy } from "@/i18n/pageCopy";

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useTranslation();
  const copy = pageCopy[lang];

  return (
    <footer className="border-t border-border bg-surface-card">
      <div className="border-b border-border px-4 py-10 text-center">
        <div className="mx-auto max-w-2xl">
          {person.availableForWork && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              {copy.footerAvailable}
            </span>
          )}
          <h2 className="mb-2 text-2xl font-black text-text sm:text-3xl">{copy.footerTitle}</h2>
          <p className="mb-6 text-sm text-muted">{copy.footerDescription}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={`/${lang}#contact`} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-surface transition-all hover:bg-primary-dark">
              {copy.footerContact}
            </a>
            {contactLinks.filter((link) => link.type === "cv").map((link) => (
              <ContactButton key={link.id} link={link} variant="outline" size="md" showLabel />
            ))}
          </div>
        </div>
      </div>
      <div className="px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <span className="font-mono text-sm font-black"><span className="text-primary">fernanda</span><span className="text-muted">.dev</span></span>
            <span className="text-xs text-muted">© {year} {person.name} · Built with Next.js</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {contactLinks.filter((link) => ["github", "linkedin", "email"].includes(link.type)).map((link) => (
                <ContactButton key={link.id} link={link} variant="ghost" size="sm" showLabel={false} />
              ))}
            </div>
            <a href={`/${lang}#home`} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-primary/40 hover:text-primary" aria-label={copy.footerTop}>
              <ArrowUp className="h-3 w-3" />{copy.footerTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
