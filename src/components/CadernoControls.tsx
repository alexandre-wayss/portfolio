"use client";

import { Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cadernoCopy, projectUrl, updatePreferenceQuery } from "@/content/caderno";
import { contactInfo, projects, siteTitle } from "@/content/data";
import { useCommandPalette, useLanguage } from "./Providers";
import { useCopy } from "./useCopy";

const themeEvent = "portfolio-theme-change";
const themeKey = "portfolio-theme";

function readTheme() {
  return document.documentElement.dataset.theme === "late" ? "late" : "paper";
}

function subscribeTheme(notify: () => void) {
  function syncTheme(event: StorageEvent) {
    if (event.key !== themeKey && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === "late" ? "late" : "paper";
    notify();
  }

  window.addEventListener(themeEvent, notify);
  window.addEventListener("storage", syncTheme);
  return () => {
    window.removeEventListener(themeEvent, notify);
    window.removeEventListener("storage", syncTheme);
  };
}

function toggleTheme() {
  const nextTheme = readTheme() === "paper" ? "late" : "paper";
  document.documentElement.dataset.theme = nextTheme;
  try {
    window.localStorage.setItem(themeKey, nextTheme);
  } catch {
    // Applying the theme still works with storage disabled.
  }
  updatePreferenceQuery("tone", nextTheme);
  window.dispatchEvent(new Event(themeEvent));
}

export function useCadernoTitle(projectTitle?: string) {
  const { locale } = useLanguage();
  useEffect(() => {
    document.title = projectTitle ?? siteTitle[locale];
  }, [locale, projectTitle]);
}

export function CadernoTools() {
  const { locale, toggleLocale } = useLanguage();
  const { setOpen } = useCommandPalette();
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "paper" as const);
  const copy = cadernoCopy[locale];

  return (
    <div className="caderno-tools">
      <button type="button" aria-label={copy.search} title="⌘K / Ctrl+K" onClick={() => setOpen(true)}>
        <Search size={16} aria-hidden />
      </button>
      <button type="button" className="caderno-language" aria-label={copy.language} onClick={toggleLocale}>
        {copy.nextLocale}
      </button>
      <button type="button" aria-label={theme === "late" ? copy.paper : copy.night} onClick={toggleTheme}>
        <Sun className="caderno-sun" size={16} aria-hidden />
        <Moon className="caderno-moon" size={16} aria-hidden />
      </button>
    </div>
  );
}

export function CadernoContacts({ showStack = false }: { showStack?: boolean }) {
  const { locale } = useLanguage();
  const copy = cadernoCopy[locale];

  return (
    <div className="caderno-contact">
      <a className="caderno-resume" href={contactInfo.resumePdf} target="_blank" rel="noopener">{copy.resume}</a>
      <a href={contactInfo.github} target="_blank" rel="noopener">GitHub</a>
      <a href={contactInfo.linkedin} target="_blank" rel="noopener">LinkedIn</a>
      <a href={`mailto:${contactInfo.email}`}>E-mail</a>
      {showStack && <a href="#stack">Stack</a>}
    </div>
  );
}

export function CadernoFooter({ showContacts = false }: { showContacts?: boolean }) {
  const { locale } = useLanguage();
  const [copied, copyText] = useCopy();
  const copy = cadernoCopy[locale];

  return (
    <footer className="caderno-footer" id="contato">
      <p>{contactInfo.name}</p>
      <div className="caderno-footer-actions">
        {showContacts && <CadernoContacts />}
        <button type="button" className="caderno-text-button" onClick={() => copyText(contactInfo.email)}>
          {copy.copy}
        </button>
      </div>
      {copied && <p className="caderno-feedback" role="status">{copy.copied}</p>}
    </footer>
  );
}

type SearchResult =
  | { label: string; href: string; external?: boolean }
  | { label: string; run: () => void };

const searchable = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toLowerCase();

export function CadernoSearch() {
  const { locale, toggleLocale } = useLanguage();
  const { open, setOpen } = useCommandPalette();
  const [copied, copyText] = useCopy();
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const copy = cadernoCopy[locale];

  const results: SearchResult[] = [
    { label: copy.projects, href: "/#projetos" },
    { label: "Stack", href: "/#stack" },
    { label: copy.education, href: "/#formacao" },
    { label: copy.about, href: "/#sobre" },
    { label: copy.contact, href: "/#contato" },
    ...projects.map((project) => ({ label: project.name, href: projectUrl(project.slug) })),
    { label: copy.openResume, href: contactInfo.resumePdf, external: true },
    { label: copy.copy, run: () => copyText(contactInfo.email) },
    { label: copy.language, run: toggleLocale },
    { label: copy.changeTheme, run: toggleTheme },
  ];
  const matches = results.filter((result) => searchable(result.label).includes(searchable(query)));

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      element.showModal();
      field.current?.focus();
    } else if (!open && element.open) {
      element.close();
    }
  }, [open]);

  function close() {
    setOpen(false);
    setQuery("");
  }

  return (
    <>
      <dialog
        className="caderno-command"
        ref={dialog}
        aria-labelledby="caderno-command-title"
        onClose={close}
        onKeyDown={(event) => {
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[data-result]"));
          const focused = items.indexOf(document.activeElement as HTMLElement);
          if (event.key === "Enter" && event.target === field.current) {
            event.preventDefault();
            items[0]?.click();
          } else if (items.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault();
            const shift = event.key === "ArrowDown" ? 1 : -1;
            const next = focused < 0 ? (shift > 0 ? 0 : items.length - 1) : (focused + shift + items.length) % items.length;
            items[next].focus();
          }
        }}
      >
        <div className="caderno-command-top">
          <label id="caderno-command-title" htmlFor="caderno-query">{copy.goTo}</label>
          <button type="button" className="caderno-text-button" onClick={close}>{copy.close}</button>
        </div>
        <input
          id="caderno-query"
          ref={field}
          type="search"
          autoComplete="off"
          placeholder={copy.placeholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {matches.length ? (
          <ul>
            {matches.map((result) => (
              <li key={result.label}>
                {"run" in result ? (
                  <button type="button" data-result onClick={() => { close(); result.run(); }}>{result.label}</button>
                ) : result.external ? (
                  <a href={result.href} target="_blank" rel="noopener" data-result onClick={close}>{result.label}</a>
                ) : (
                  <Link href={result.href} data-result onClick={close}>{result.label}</Link>
                )}
              </li>
            ))}
          </ul>
        ) : <p className="caderno-command-empty">{copy.noResults}</p>}
      </dialog>
      {copied && <p className="caderno-feedback" role="status">{copy.copied}</p>}
    </>
  );
}
