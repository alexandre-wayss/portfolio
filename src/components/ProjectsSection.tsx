"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Code2, Globe } from "lucide-react";
import { dictionary, extraProjects, projects } from "@/content/data";
import type { Locale, Platform, Project } from "@/content/types";
import { DeviceFrame } from "./DeviceFrame";
import { useLanguage } from "./Providers";

type FilterValue = "all" | Platform;

function ProjectFeatureCard({
  project,
  locale,
  reversed,
}: {
  project: Project;
  locale: Locale;
  reversed: boolean;
}) {
  const [activeMediaId, setActiveMediaId] = useState(project.media[0]?.id ?? "");
  const activeMedia =
    project.media.find((item) => item.id === activeMediaId) ?? project.media[0];

  const getLinkIcon = (kind: Project["links"][number]["kind"]) => {
    switch (kind) {
      case "live":
        return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
      case "code":
        return <Code2 className="h-3.5 w-3.5" aria-hidden="true" />;
      case "download":
        return <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />;
    }
  };

  return (
    <article
      id={`project-${project.slug}`}
      className="surface-card scroll-mt-24 rounded-2xl p-5 sm:p-7 lg:p-8"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Visual showcase */}
        <div className={`min-w-0 lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
          {activeMedia && (
            <DeviceFrame
              frameType={project.frameType}
              title={project.frameTitle}
              src={activeMedia.src}
              alt={activeMedia.alt[locale]}
              mobileOverlaySrc={activeMedia.mobileOverlaySrc}
              mobileOverlayAlt={activeMedia.mobileOverlayAlt?.[locale]}
            />
          )}

          {/* Screen selector tabs */}
          {project.media.length > 1 && (
            <div
              role="tablist"
              aria-label={`${project.name} screens`}
              className="mt-5 flex flex-wrap gap-1.5"
            >
              {project.media.map((mediaItem) => {
                const isSelected = mediaItem.id === activeMedia?.id;
                return (
                  <button
                    key={mediaItem.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMediaId(mediaItem.id)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      isSelected
                        ? "border-accent/40 bg-accent/15 text-ink"
                        : "border-white/[0.07] bg-canvas/60 text-muted hover:border-white/20 hover:text-ink"
                    }`}
                  >
                    {mediaItem.tabLabel[locale]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Project details */}
        <div className={`min-w-0 lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-accent">
              {project.index}
            </span>
            <span className="text-subtle" aria-hidden="true">
              ·
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-md border border-white/[0.08] bg-canvas/80 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  {platform === "macos"
                    ? "macOS"
                    : platform === "android"
                      ? "Android"
                      : "Web"}
                </span>
              ))}
            </div>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent/95">
            {project.subtitle[locale]}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            {project.summary[locale]}
          </p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights[locale].map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/[0.07] bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-5">
            {project.links.map((link) => {
              const isPrimary = link.kind === "live";
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isPrimary
                      ? "bg-accent text-white hover:bg-accent-hover"
                      : "border border-white/12 bg-surface-2 text-ink hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  {getLinkIcon(link.kind)}
                  <span>{link.label[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { locale } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const t = dictionary[locale].projectsSection;

  const filterOptions: Array<{ value: FilterValue; label: string }> = [
    { value: "all", label: t.filters.all },
    { value: "web", label: t.filters.web },
    { value: "macos", label: t.filters.macos },
    { value: "android", label: t.filters.android },
  ];

  const visibleProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.platforms.includes(filter));
  }, [filter]);

  return (
    <section id="projetos" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.subtitle}</p>
          </div>

          {/* Platform filter segmented control */}
          <div
            role="group"
            aria-label="Filtrar projetos por plataforma"
            className="inline-flex self-start rounded-xl border border-white/[0.08] bg-surface p-1 sm:self-auto"
          >
            {filterOptions.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={active}
                  className={`relative rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-surface-2 border border-white/10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {visibleProjects.map((project, index) => (
            <ProjectFeatureCard
              key={project.slug}
              project={project}
              locale={locale}
              reversed={index % 2 === 1}
            />
          ))}
        </div>

        {/* Secondary GitHub repositories */}
        <div className="mt-14">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
            {t.alsoHeading}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {extraProjects.map((extra) => (
              <a
                key={extra.id}
                href={extra.href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-white/20 hover:bg-surface-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display text-lg font-semibold text-ink">
                      {extra.name}
                    </h4>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors group-hover:text-accent">
                      <span>{extra.label[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {extra.description[locale]}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {extra.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.06] bg-canvas/70 px-2 py-0.5 font-mono text-[11px] text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
