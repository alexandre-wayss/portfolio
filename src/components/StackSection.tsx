"use client";

import React from "react";
import { ArrowUpRight, Compass, Database, Globe, Laptop, ShieldCheck } from "lucide-react";
import { contactInfo, currentlyDeepening, dictionary, stackGroups } from "@/content/data";
import type { StackGroup } from "@/content/types";
import { useLanguage } from "./Providers";

function DomainIcon({ icon }: { icon: StackGroup["icon"] }) {
  switch (icon) {
    case "globe":
      return <Globe className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "laptop":
      return <Laptop className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "database":
      return <Database className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />;
  }
}

export function StackSection() {
  const { locale } = useLanguage();
  const t = dictionary[locale].stackSection;

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-t border-white/[0.06] bg-surface/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {stackGroups.map((group) => (
            <div
              key={group.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-surface-2">
                    <DomainIcon icon={group.icon} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {group.title[locale]}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {group.description[locale]}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) =>
                  item.project ? (
                    <a
                      key={item.name}
                      href={`#project-${item.project}`}
                      title={`${t.projectHint}: ${item.project}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface-2 px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent/50 hover:bg-accent/10"
                    >
                      <span>{item.name}</span>
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span
                      key={item.name}
                      className="rounded-lg border border-white/[0.06] bg-canvas/70 px-3 py-1.5 font-mono text-xs text-muted"
                    >
                      {item.name}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Currently deepening banner */}
        <div className="surface-card mt-4 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink">
              <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{t.deepeningTitle}</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {currentlyDeepening.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-white/[0.08] bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <a
            href={contactInfo.roadmap}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-ink transition-colors hover:text-accent"
          >
            <span>{t.deepeningCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
