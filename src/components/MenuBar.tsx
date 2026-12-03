"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { contactInfo, dictionary, projects } from "@/content/data";
import type { Locale } from "@/content/types";
import { CARD_IDS, ui } from "@/content/ui";
import { PixelIcon } from "./PixelIcon";
import { useCommandPalette, useLanguage } from "./Providers";
import { useCopy } from "./useCopy";
import { useNow, useWorkspace, type LightPref } from "./Workspace";

type Item =
  | { kind: "action"; label: string; onSelect: () => void; disabled?: boolean; shortcut?: string; checked?: boolean; role?: "menuitemradio" | "menuitemcheckbox" }
  | { kind: "link"; label: string; href: string; download?: boolean; external?: boolean; shortcut?: string }
  | { kind: "sep" }
  | { kind: "label"; label: string };

interface MenuDef {
  id: string;
  label: string;
  items: Item[];
}

function Menu({
  def,
  open,
  onOpen,
  onClose,
  anyOpen,
}: {
  def: MenuDef;
  open: boolean;
  onOpen: (focusFirst: boolean) => void;
  onClose: (refocus: boolean) => void;
  anyOpen: boolean;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const focusItem = (dir: 1 | -1 | "first" | "last") => {
    const items = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>("[role^='menuitem']:not([aria-disabled='true'])") ?? []
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    let next = 0;
    if (dir === "first") next = 0;
    else if (dir === "last") next = items.length - 1;
    else next = (idx + dir + items.length) % items.length;
    items[next].focus();
  };

  useEffect(() => {
    if (open && listRef.current?.dataset.focusFirst === "1") focusItem("first");
  }, [open]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusItem(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusItem(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusItem("first");
    } else if (e.key === "End") {
      e.preventDefault();
      focusItem("last");
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose(true);
      btnRef.current?.focus();
    } else if (e.key === "Tab") {
      onClose(false);
    }
  };

  return (
    <div className="menu" onMouseEnter={() => anyOpen && !open && onOpen(false)}>
      <button
        ref={btnRef}
        type="button"
        className="menu-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => (open ? onClose(false) : onOpen(false))}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(true);
          }
        }}
      >
        {def.label}
      </button>
      {open && (
        <ul
          ref={listRef}
          role="menu"
          aria-label={def.label}
          className="dropdown"
          data-focus-first="1"
          onKeyDown={onListKey}
        >
          {def.items.map((item, i) => {
            if (item.kind === "sep") return <li key={i} role="separator" className="sep" />;
            if (item.kind === "label") return <li key={i} role="presentation" className="menu-label">{item.label}</li>;
            if (item.kind === "link")
              return (
                <li key={i} role="none">
                  <a
                    role="menuitem"
                    tabIndex={-1}
                    href={item.href}
                    download={item.download || undefined}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={() => onClose(false)}
                  >
                    <span>{item.label}</span>
                    {item.shortcut && <kbd>{item.shortcut}</kbd>}
                  </a>
                </li>
              );
            return (
              <li key={i} role="none">
                <button
                  type="button"
                  role={item.role ?? "menuitem"}
                  aria-checked={item.role ? !!item.checked : undefined}
                  tabIndex={-1}
                  aria-disabled={item.disabled || undefined}
                  onClick={() => {
                    if (item.disabled) return;
                    onClose(false);
                    item.onSelect();
                  }}
                >
                  <span className="check" aria-hidden="true">{item.checked ? <PixelIcon name="check" size={11} /> : null}</span>
                  <span>{item.label}</span>
                  {item.shortcut && <kbd>{item.shortcut}</kbd>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function LanguageToggle() {
  const { locale, setLocale } = useLanguage();
  const t = dictionary[locale].nav;
  const options: Locale[] = ["pt", "en"];
  return (
    <div role="group" aria-label={t.languageLabel} className="lang">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={locale === o} onClick={() => setLocale(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

function SessionTimer() {
  const { startedAt } = useWorkspace();
  const now = useNow(1000);
  const s = now ? Math.max(0, Math.floor((now.getTime() - startedAt) / 1000)) : 0;
  const p = (n: number) => String(n).padStart(2, "0");
  return (
    <span className="mono-num">
      {p(Math.floor(s / 3600))}:{p(Math.floor(s / 60) % 60)}:{p(s % 60)}
    </span>
  );
}

export function MenuBar() {
  const { locale } = useLanguage();
  const { setOpen: setSpotlight } = useCommandPalette();
  const ws = useWorkspace();
  const now = useNow();
  const [openId, setOpenId] = useState<string | null>(null);
  const [copied, copy] = useCopy();
  const barRef = useRef<HTMLDivElement>(null);
  const t = ui[locale];
  const nav = dictionary[locale].nav;

  useEffect(() => {
    if (!openId) return;
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openId]);

  const close = useCallback(() => setOpenId(null), []);

  const cardNames = [
    "Home",
    ...projects.map((p) => p.name),
    nav.stack,
    nav.journey,
    nav.contact,
  ];

  const lightItem = (p: LightPref, label: string): Item => ({
    kind: "action",
    role: "menuitemradio",
    label,
    checked: ws.pref === p,
    onSelect: () => ws.setPref(p),
  });

  const menus: MenuDef[] = [
    {
      id: "file",
      label: t.menus.file,
      items: [
        { kind: "link", label: t.file.resume, href: contactInfo.resumePdf, download: true },
        { kind: "sep" },
        { kind: "link", label: t.file.github, href: contactInfo.github, external: true },
        { kind: "link", label: t.file.linkedin, href: contactInfo.linkedin, external: true },
      ],
    },
    {
      id: "edit",
      label: t.menus.edit,
      items: [
        { kind: "action", label: copied ? t.edit.copied : t.edit.copyEmail, onSelect: () => copy(contactInfo.email) },
      ],
    },
    {
      id: "card",
      label: t.menus.card,
      items: cardNames.map((name, i) => ({
        kind: "action" as const,
        role: "menuitemradio" as const,
        label: name,
        checked: ws.current === i,
        onSelect: () => ws.jumpTo(CARD_IDS[i]),
      })),
    },
    {
      id: "go",
      label: t.menus.go,
      items: [
        { kind: "action", label: "Home", shortcut: "⌥1", onSelect: () => ws.jumpTo("top") },
        { kind: "action", label: nav.projects, shortcut: "⌥2", onSelect: () => ws.jumpTo("projetos") },
        { kind: "action", label: nav.stack, shortcut: "⌥3", onSelect: () => ws.jumpTo("stack") },
        { kind: "action", label: nav.journey, shortcut: "⌥4", onSelect: () => ws.jumpTo("trajetoria") },
        { kind: "action", label: nav.contact, shortcut: "⌥5", onSelect: () => ws.jumpTo("contato") },
        { kind: "sep" },
        { kind: "action", label: t.go.prev, shortcut: "←", disabled: ws.current === 0, onSelect: () => ws.step(-1) },
        { kind: "action", label: t.go.next, shortcut: "→", disabled: ws.current === CARD_IDS.length - 1, onSelect: () => ws.step(1) },
      ],
    },
    {
      id: "view",
      label: t.menus.view,
      items: [
        { kind: "label", label: t.view.light },
        lightItem("auto", t.view.auto),
        lightItem("day", t.view.day),
        lightItem("night", t.view.night),
        { kind: "sep" },
        {
          kind: "action",
          role: "menuitemcheckbox",
          label: t.view.bitmode,
          checked: ws.bitmode,
          onSelect: () => ws.setBitmode(!ws.bitmode),
        },
      ],
    },
  ];

  // ⌥1…⌥5 jump between sections, like the Go menu promises.
  useEffect(() => {
    const ids = ["top", "projetos", "stack", "trajetoria", "contato"];
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || e.metaKey || e.ctrlKey) return;
      const n = Number(e.code.replace("Digit", ""));
      if (n >= 1 && n <= 5) {
        e.preventDefault();
        ws.jumpTo(ids[n - 1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ws]);

  const time = now ? now.toLocaleTimeString(locale === "pt" ? "pt-BR" : "en-US", { hour: "2-digit", minute: "2-digit" }) : "--:--";
  const date = now
    ? now.toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US", { weekday: "short", day: "numeric", month: "short" }).replace(/\./g, "")
    : "";

  return (
    <header className="menubar" ref={barRef}>
      <button type="button" className="mark" onClick={() => ws.setDialog("about")} aria-label={t.aboutTitle}>
        W
      </button>
      <span className="app-name">{t.app}</span>
      <nav className="menus" aria-label={locale === "pt" ? "Menus do Wayss.stack" : "Wayss.stack menus"}>
        {menus.map((m) => (
          <Menu
            key={m.id}
            def={m}
            open={openId === m.id}
            anyOpen={openId !== null}
            onOpen={() => setOpenId(m.id)}
            onClose={close}
          />
        ))}
      </nav>
      <div className="mb-right">
        {ws.scene === "night" && (
          <span className="session">
            <i aria-hidden="true" />
            {t.session("07")} · <SessionTimer />
          </span>
        )}
        <span className="mb-phase">
          <PixelIcon name={ws.scene === "night" ? "moon" : "sun"} size={16} />
          {t.phases[ws.phase]}
        </span>
        <button
          type="button"
          className="mb-icon"
          aria-pressed={ws.radio.playing}
          aria-label={ws.radio.playing ? t.radio.pause : t.radio.play}
          onClick={ws.radio.toggle}
        >
          <PixelIcon name="note" size={16} />
          <span className="mb-icon-label">{ws.radio.playing ? (locale === "pt" ? "tocando" : "playing") : null}</span>
        </button>
        <button type="button" className="mb-icon" aria-label={nav.commandHint} onClick={() => setSpotlight(true)}>
          <PixelIcon name="search" size={16} />
          <kbd className="mb-kbd">⌘K</kbd>
        </button>
        <LanguageToggle />
        <time className="mb-clock" suppressHydrationWarning>
          {date} · {time}
        </time>
      </div>
    </header>
  );
}
