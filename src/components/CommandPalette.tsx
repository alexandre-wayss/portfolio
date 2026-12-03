"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { contactInfo, dictionary, projects } from "@/content/data";
import { ui } from "@/content/ui";
import { projectIcon } from "./Desk";
import { PixelIcon, type PixelIconName } from "./PixelIcon";
import { useCommandPalette, useLanguage } from "./Providers";
import { useWorkspace } from "./Workspace";

interface PaletteItem {
  id: string;
  group: "sections" | "projects" | "actions" | "desk";
  label: string;
  hint?: string;
  keywords: string;
  icon: PixelIconName;
  onSelect: () => void;
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/** Spotlight: the ⌘K command palette in the stack's own chrome. */
function SpotlightDialog() {
  const { setOpen } = useCommandPalette();
  const { locale, toggleLocale } = useLanguage();
  const ws = useWorkspace();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const t = dictionary[locale].commandPalette;
  const navT = dictionary[locale].nav;
  const s = ui[locale].spotlight;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  const go = useCallback(
    (id: string) => {
      setOpen(false);
      window.setTimeout(() => ws.jumpTo(id), 0);
    },
    [setOpen, ws]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const sections: PaletteItem[] = [
      { id: "sec-home", group: "sections", label: "Home", hint: "#top", keywords: "home inicio topo alexandre", icon: "home", onSelect: () => go("top") },
      { id: "sec-projects", group: "sections", label: navT.projects, hint: "#projetos", keywords: "projetos projects work portfolio", icon: "folder", onSelect: () => go("projetos") },
      { id: "sec-stack", group: "sections", label: navT.stack, hint: "#stack", keywords: "stack skills tools ferramentas terminal react swift kotlin java", icon: "terminal", onSelect: () => go("stack") },
      { id: "sec-journey", group: "sections", label: navT.journey, hint: "#trajetoria", keywords: "trajetoria journey timeline unijui ctism", icon: "journey", onSelect: () => go("trajetoria") },
      { id: "sec-contact", group: "sections", label: navT.contact, hint: "#contato", keywords: "contato contact email linkedin github", icon: "mail", onSelect: () => go("contato") },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "projects",
      label: p.name,
      hint: p.subtitle[locale],
      keywords: `${p.name} ${p.tech.join(" ")} ${p.platforms.join(" ")}`,
      icon: projectIcon[p.slug],
      onSelect: () => go(`project-${p.slug}`),
    }));

    const actions: PaletteItem[] = [
      {
        id: "act-copy-email",
        group: "actions",
        label: copied ? t.emailCopiedToast : t.copyEmail,
        hint: contactInfo.email,
        keywords: "email copiar copy contato mail",
        icon: copied ? "check" : "copy",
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
        icon: "resume",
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
        icon: "doc",
        onSelect: () => {
          toggleLocale();
          setOpen(false);
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: "GitHub",
        hint: contactInfo.handle,
        keywords: "github repositorios code",
        icon: "github",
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
        icon: "linkedin",
        onSelect: () => {
          setOpen(false);
          window.open(contactInfo.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    const desk: PaletteItem[] = [
      {
        id: "desk-radio",
        group: "desk",
        label: ws.radio.playing ? s.radioOff : s.radioOn,
        hint: "lo-fi",
        keywords: "radio musica music lofi lo-fi play tocar som",
        icon: "tape",
        onSelect: () => {
          ws.radio.toggle();
          setOpen(false);
        },
      },
      {
        id: "desk-light",
        group: "desk",
        label: ws.scene === "night" ? s.dayMode : s.nightMode,
        hint: ui[locale].phases[ws.scene === "night" ? "dia" : "madrugada"],
        keywords: "luz light dia day noite night madrugada cafe cibercafe tema theme dark",
        icon: ws.scene === "night" ? "sun" : "moon",
        onSelect: () => {
          ws.setPref(ws.scene === "night" ? "day" : "night");
          setOpen(false);
        },
      },
      {
        id: "desk-1987",
        group: "desk",
        label: s.bitmode,
        hint: "1-bit",
        keywords: "1987 hypercard 1-bit retro mac classico",
        icon: "doc",
        onSelect: () => {
          ws.setBitmode(!ws.bitmode);
          setOpen(false);
        },
      },
    ];

    // Same order as the groups on screen, so ↑↓ walks the list top to bottom.
    return [...projectItems, ...sections, ...actions, ...desk];
  }, [copied, go, locale, navT, s, setOpen, t, toggleLocale, ws]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items.filter((i) => i.id !== "desk-1987");
    return items.filter(
      (item) =>
        normalize(item.label).includes(q) ||
        normalize(item.keywords).includes(q) ||
        normalize(item.hint ?? "").includes(q)
    );
  }, [items, query]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView?.({ block: "nearest" });
  }, [safeActiveIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
      event.preventDefault();
      filtered[safeActiveIndex].onSelect();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Tab") {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  const groups: Array<{ key: PaletteItem["group"]; title: string }> = [
    { key: "projects", title: t.projectsGroup },
    { key: "sections", title: t.sectionsGroup },
    { key: "actions", title: t.actionsGroup },
    { key: "desk", title: s.viewGroup },
  ];

  const activeId = filtered[safeActiveIndex] ? `spot-${filtered[safeActiveIndex].id}` : undefined;

  return (
    <div className="scrim spot-scrim" onPointerDown={(e) => e.target === e.currentTarget && setOpen(false)} onKeyDown={handleKeyDown}>
      <div role="dialog" aria-modal="true" aria-label={t.dialogLabel} className="win spotlight">
        <div className="spot-q">
          <PixelIcon name="search" size={24} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="spot-list"
            aria-activedescendant={activeId}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="spot-esc" onClick={() => setOpen(false)} aria-label={navT.closeMenu}>
            esc
          </button>
        </div>

        <div className="spot-list" id="spot-list" role="listbox" aria-label={t.dialogLabel} ref={listRef}>
          {filtered.length === 0 ? (
            <p className="spot-empty">{t.empty}</p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group.key);
              if (groupItems.length === 0) return null;
              return (
                <div key={group.key} role="group" aria-label={group.title} className="spot-group">
                  <div className="spot-group-title" aria-hidden="true">
                    {group.title}
                  </div>
                  {groupItems.map((item) => {
                    const idx = filtered.indexOf(item);
                    const isActive = idx === safeActiveIndex;
                    return (
                      <div
                        key={item.id}
                        id={`spot-${item.id}`}
                        role="option"
                        aria-selected={isActive}
                        className="spot-res"
                        onMouseMove={() => setActiveIndex(idx)}
                        onClick={item.onSelect}
                      >
                        <PixelIcon name={item.icon} size={24} />
                        <span className="spot-label">{item.label}</span>
                        {item.hint && <small className="spot-hint">{item.hint}</small>}
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="spot-foot">
          {t.shortcutHint} · {locale === "pt" ? "tente “1987”" : "try “1987”"}
        </div>
      </div>
    </div>
  );
}

export function CommandPalette() {
  const { open } = useCommandPalette();
  return open ? <SpotlightDialog /> : null;
}
