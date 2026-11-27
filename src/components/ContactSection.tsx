"use client";

import React, { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { contactInfo, dictionary } from "@/content/data";
import { useLanguage } from "./Providers";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function ContactSection() {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);
  const t = dictionary[locale].contactSection;
  const footerT = dictionary[locale].footer;

  const handleCopy = () => {
    navigator.clipboard?.writeText(contactInfo.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contato"
      className="scroll-mt-20 border-t border-white/[0.06] bg-surface/35 pt-20 pb-12 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card-elevated relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-accent/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {t.eyebrow}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-canvas/70 px-3 py-1 text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-status" aria-hidden="true" />
                <span>{t.availability}</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {t.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                {t.subtitle}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Direct email card */}
              <div className="rounded-2xl border border-white/[0.08] bg-canvas/80 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                  {t.emailLabel}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span className="break-all">{contactInfo.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-white/25"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-status" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copied ? t.copiedAction : t.copyAction}</span>
                  </button>
                </div>
              </div>

              {/* Links grid */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-canvas/80 p-4 text-sm font-medium text-ink transition-colors hover:border-white/20 hover:bg-surface-2"
                >
                  <span className="flex items-center gap-2">
                    <LinkedInIcon className="h-4 w-4 text-accent" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>

                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-canvas/80 p-4 text-sm font-medium text-ink transition-colors hover:border-white/20 hover:bg-surface-2"
                >
                  <span className="flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4 text-accent" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>
              </div>

              {/* Resume download */}
              <a
                href={contactInfo.resumePdf}
                download
                className="flex items-center justify-between rounded-2xl border border-accent/30 bg-accent/10 p-4 transition-colors hover:bg-accent/15"
              >
                <div>
                  <div className="text-sm font-semibold text-ink">{t.resumeLabel}</div>
                  <div className="font-mono text-xs text-muted">{t.resumeMeta}</div>
                </div>
                <ArrowDownToLine className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span className="font-mono text-muted">© 2026 {contactInfo.name}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{footerT.builtWith}</span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-muted transition-colors hover:text-ink"
          >
            <span>{footerT.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
