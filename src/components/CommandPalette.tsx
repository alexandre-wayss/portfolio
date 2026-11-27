"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Hash,
  Languages,
  Search,
  X,
} from "lucide-react";
import { contactInfo, dictionary, projects } from "@/content/data";
import { useCommandPalette, useLanguage } from "./Providers";

interface PaletteItem {
  id: string;
  group: "sections" | "projects" | "actions";
  label: string;
  hint?: string;
  keywords: string;
  icon: "hash" | "project" | "copy" | "download" | "lang" | "external";
  onSelect: () => void;
}

function CommandPaletteDialog() {
  const { setOpen } = useCommandPalette();
  const { locale, toggleLocale } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = dictionary[locale].commandPalette;
  const navT = dictionary[locale].nav;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, []);

  const jumpTo = useCallback(
    (hash: string) => {
      setOpen(false);
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: "smooth" });
    },
    [setOpen]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const sectionItems: PaletteItem[] = [
      {
        id: "sec-projects",
        group: "sections",
        label: navT.projects,
        hint: "#projetos",
        keywords: "projetos projects work portfolio",
        icon: "hash",
        onSelect: () => jumpTo("#projetos"),
      },
      {
        id: "sec-stack",
        group: "sections",
        label: navT.stack,
        hint: "#stack",
        keywords: "stack skills tools react swift kotlin java",
        icon: "hash",
        onSelect: () => jumpTo("#stack"),
      },
      {
        id: "sec-journey",
        group: "sections",
        label: navT.journey,
        hint: "#trajetoria",
        keywords: "trajetoria journey timeline unijui ctism",
        icon: "hash",
        onSelect: () => jumpTo("#trajetoria"),
      },
      {
        id: "sec-contact",
        group: "sections",
        label: navT.contact,
        hint: "#contato",
        keywords: "contato contact email linkedin github",
        icon: "hash",
        onSelect: () => jumpTo("#contato"),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "projects",
      label: project.name,
      hint: project.tech.slice(0, 3).join(" · "),
      keywords: `${project.name} ${project.tech.join(" ")} ${project.platforms.join(" ")}`,
      icon: "project",
      onSelect: () => jumpTo(`#project-${project.slug}`),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-copy-email",
        group: "actions",
        label: copied ? t.emailCopiedToast : t.copyEmail,
        hint: contactInfo.email,
        keywords: "email copiar copy contato mail",
        icon: "copy",
        onSelect: () => {
          navigator.clipboard?.writeText(contactInfo.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 700);
        },
      },
      {
        id: "act-resume",
        group: "actions",
        label: t.downloadResume,
        hint: "PDF",
        keywords: "curriculo resume pdf download cv",
        icon: "download",
        onSelect: () => {
          setOpen(false);
          const link = document.createElement("a");
          link.href = contactInfo.resumePdf;
          link.download = "curriculo-alexandre-wayss.pdf";
          link.click();
        },
      },
      {
        id: "act-lang",
        group: "actions",
        label: t.switchLanguage,
        hint: locale === "pt" ? "PT → EN" : "EN → PT",
        keywords: "idioma language english portugues pt en",
        icon: "lang",
        onSelect: () => {
          toggleLocale();
          setOpen(false);
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: "GitHub",
        hint: "@alexandre-wayss",
        keywords: "github repositorios code",
        icon: "external",
        onSelect: () => {
          setOpen(false);
          window.open(contactInfo.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "actions",
        label: "LinkedIn",
        hint: "Alexandre Wayss",
        keywords: "linkedin perfil profile",
        icon: "external",
        onSelect: () => {
          setOpen(false);
          window.open(contactInfo.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [copied, jumpTo, locale, navT, setOpen, t, toggleLocale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
      event.preventDefault();
      filtered[safeActiveIndex].onSelect();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    }
  };

  const renderIcon = (icon: PaletteItem["icon"]) => {
    switch (icon) {
      case "hash":
        return <Hash className="h-4 w-4 text-muted" aria-hidden="true" />;
      case "project":
        return <FolderGit2 className="h-4 w-4 text-accent" aria-hidden="true" />;
      case "copy":
        return copied ? (
          <Check className="h-4 w-4 text-status" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
        );
      case "download":
        return <FileDown className="h-4 w-4 text-muted" aria-hidden="true" />;
      case "lang":
        return <Languages className="h-4 w-4 text-muted" aria-hidden="true" />;
      case "external":
        return <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />;
    }
  };

  const groups: Array<{ key: PaletteItem["group"]; title: string }> = [
    { key: "sections", title: t.sectionsGroup },
    { key: "projects", title: t.projectsGroup },
    { key: "actions", title: t.actionsGroup },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      onClick={() => setOpen(false)}
      onKeyDown={handleKeyDown}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="surface-card-elevated w-full max-w-xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            className="w-full bg-transparent text-sm text-ink placeholder:text-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={navT.closeMenu}
            className="rounded-md p-1 text-muted transition-colors hover:bg-white/[0.06] hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted">{t.empty}</p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group.key);
              if (groupItems.length === 0) return null;
              return (
                <div key={group.key} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-subtle">
                    {group.title}
                  </div>
                  {groupItems.map((item) => {
                    const idx = filtered.indexOf(item);
                    const isActive = idx === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.onSelect}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-white/[0.08] text-ink"
                            : "text-muted hover:bg-white/[0.04] hover:text-ink"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          {renderIcon(item.icon)}
                          <span className="font-medium text-ink">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span className="font-mono text-xs text-subtle">{item.hint}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-white/[0.06] bg-canvas/60 px-4 py-2 font-mono text-[11px] text-subtle">
          {t.shortcutHint}
        </div>
      </div>
    </div>
  );
}

export function CommandPalette() {
  const { open } = useCommandPalette();
  return open ? <CommandPaletteDialog /> : null;
}
