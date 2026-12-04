"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useTranslation } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/translations";

const NAV_IDS = ["home", "about", "projects", "skills", "experience", "testimonials", "contact"];

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "pt", label: "PT" },
  { code: "fr", label: "FR" },
];

export function Navbar({ showTestimonials }: { showTestimonials: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(NAV_IDS);
  const { lang, setLang, t } = useTranslation();
  const pathname = usePathname();
  const isHome = pathname === `/${lang}`;
  const highlightedSection = isHome ? activeSection : pathname.startsWith(`/${lang}/projects`) ? "projects" : "";
  const href = (id: string) => isHome ? `#${id}` : `/${lang}#${id}`;

  const navLinks = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.nav.skills },
    { id: "experience", label: t.nav.experience },
    ...(showTestimonials ? [{ id: "testimonials", label: t.nav.testimonials }] : []),
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-xl border-b border-border shadow-xl shadow-surface/50"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href={href("home")} className="flex items-center gap-1.5">
          <span className="text-sm font-black font-mono">
            <span className="text-primary">fernanda</span>
            <span className="text-muted">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={href(link.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                  highlightedSection === link.id
                    ? "text-primary bg-primary/10"
                    : "text-muted hover:text-text hover:bg-surface-light"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Language switcher + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center font-mono text-xs">
            {LANGUAGES.map((l, i) => (
              <div key={l.code} className="flex items-center">
                {i > 0 && <span className="text-border mx-1">·</span>}
                <button
                  onClick={() => setLang(l.code)}
                  className={cn(
                    "px-1.5 py-1 rounded transition-colors",
                    lang === l.code
                      ? "text-primary font-semibold"
                      : "text-muted/60 hover:text-muted"
                  )}
                >
                  {l.label}
                </button>
              </div>
            ))}
          </div>

          <a
            href={href("contact")}
            className="inline-flex items-center gap-2 rounded-xl border border-primary/50 text-primary hover:bg-primary hover:text-surface hover:border-primary px-4 py-1.5 text-sm font-bold transition-all"
          >
            {t.nav.hireMe}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-muted hover:text-primary transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-surface backdrop-blur-xl overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={href(link.id)}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    highlightedSection === link.id
                      ? "text-primary bg-primary/10"
                      : "text-muted hover:text-text hover:bg-surface-light"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={href("contact")}
                onClick={() => setMenuOpen(false)}
                className="block text-center rounded-xl bg-primary text-surface font-bold px-4 py-2.5 text-sm"
              >
                {t.nav.hireMe}
              </a>
            </li>
          </ul>

          {/* Mobile language switcher */}
          <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => { setMenuOpen(false); setLang(l.code); }}
                className={cn(
                  "font-mono text-sm font-medium transition-colors",
                  lang === l.code ? "text-primary" : "text-muted/60 hover:text-muted"
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
