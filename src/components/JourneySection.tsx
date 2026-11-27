"use client";

import React from "react";
import { dictionary, principles, timeline } from "@/content/data";
import { useLanguage } from "./Providers";

export function JourneySection() {
  const { locale } = useLanguage();
  const t = dictionary[locale].journeySection;

  return (
    <section
      id="trajetoria"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{t.bio}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Principles */}
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              {t.principlesTitle}
            </h3>
            <div className="mt-4 space-y-3">
              {principles.map((item) => (
                <div
                  key={item.number}
                  className="surface-card rounded-2xl p-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {item.number}
                    </span>
                    <h4 className="font-display text-base font-semibold text-ink sm:text-lg">
                      {item.title[locale]}
                    </h4>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-muted">
                    {item.detail[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical timeline */}
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              {t.timelineTitle}
            </h3>
            <div className="relative mt-4 space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-white/[0.1]">
              {timeline.map((entry) => (
                <div key={entry.org} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 -left-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                      entry.current
                        ? "border-accent bg-accent/25 shadow-[0_0_12px_rgba(255,69,58,0.65)]"
                        : "border-white/25 bg-canvas"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        entry.current ? "bg-accent" : "bg-muted"
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-medium text-accent">
                      {entry.period[locale]}
                    </span>
                    <span className="font-mono text-xs text-subtle">
                      {entry.org}
                    </span>
                  </div>

                  <h4 className="mt-1 font-display text-lg font-semibold text-ink">
                    {entry.title[locale]}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {entry.detail[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
