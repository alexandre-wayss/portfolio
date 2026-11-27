"use client";

import React, { useEffect, useState } from "react";
import { ArrowDownToLine, Command, Menu, X } from "lucide-react";
import { contactInfo, dictionary } from "@/content/data";
import { useCommandPalette, useLanguage } from "./Providers";

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { setOpen } = useCommandPalette();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = dictionary[locale].nav;

  const navItems = [
    { href: "#projetos", label: t.projects },
    { href: "#stack", label: t.stack },
    { href: "#trajetoria", label: t.journey },
    { href: "#contato", label: t.contact },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-surface font-display text-xs font-bold tracking-tighter text-ink">
            AW
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent"
            />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            Alexandre Wayss
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Idioma / Language"
            className="flex items-center rounded-lg border border-white/10 bg-surface p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("pt")}
              aria-pressed={locale === "pt"}
              className={`rounded-md px-2 py-1 font-medium transition-colors ${
                locale === "pt"
                  ? "bg-surface-2 text-ink shadow-xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-md px-2 py-1 font-medium transition-colors ${
                locale === "en"
                  ? "bg-surface-2 text-ink shadow-xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.commandHint}
            title={`${t.commandHint} (⌘K)`}
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-surface px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-white/20 hover:text-ink lg:inline-flex"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href={contactInfo.resumePdf}
            download
            className="hidden items-center gap-1.5 rounded-lg border border-white/12 bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:inline-flex"
          >
            <span>{t.resume}</span>
            <ArrowDownToLine className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t.closeMenu : t.menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-surface text-ink transition-colors hover:border-white/20 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.06] bg-surface/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-white/[0.05] hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href={contactInfo.resumePdf}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-between rounded-lg border border-white/10 bg-surface-2 px-3 py-2.5 text-sm font-medium text-ink"
            >
              <span>{t.resume} (PDF)</span>
              <ArrowDownToLine className="h-4 w-4 text-accent" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
