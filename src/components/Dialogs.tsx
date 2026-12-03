"use client";

import React, { useEffect, useRef, useState } from "react";
import { ui } from "@/content/ui";
import { PixelIcon } from "./PixelIcon";
import { useLanguage } from "./Providers";
import { TitleBar } from "./Win";
import { useWorkspace } from "./Workspace";

/** A small modal window in the stack's own chrome (About, Trash). */
function ModalWindow({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const { locale } = useLanguage();
  const closeLabel = `${locale === "pt" ? "Fechar" : "Close"} ${title}`;
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab" && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button, a"));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, []);

  return (
    <div className="scrim" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className="win modal">
        <TitleBar title={title} zoom={false}>
          <button type="button" className="tb-closebtn" onClick={onClose} aria-label={closeLabel}>
            <PixelIcon name="close" size={10} />
          </button>
        </TitleBar>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function About() {
  const { locale } = useLanguage();
  const { setDialog } = useWorkspace();
  const t = ui[locale];
  return (
    <ModalWindow title={t.aboutTitle} onClose={() => setDialog(null)}>
      <div className="about">
        <span className="about-mark" aria-hidden="true">W</span>
        <div>
          {t.aboutBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn sm default" onClick={() => setDialog(null)}>
          OK
        </button>
      </div>
    </ModalWindow>
  );
}

function Trash() {
  const { locale } = useLanguage();
  const { setDialog } = useWorkspace();
  const t = ui[locale].trash;
  const [items, setItems] = useState(t.items);
  return (
    <ModalWindow title={t.title} onClose={() => setDialog(null)}>
      <p>{items.length ? t.intro : locale === "pt" ? "Lixeira vazia. Nenhum bug à vista." : "Trash is empty. No bugs in sight."}</p>
      <ul className="trash-list">
        {items.map((i) => (
          <li key={i}>
            <PixelIcon name="doc" size={18} />
            {i}
          </li>
        ))}
      </ul>
      <div className="modal-actions">
        <button type="button" className="btn sm" disabled={!items.length} onClick={() => setItems([])}>
          {t.empty}
        </button>
        <button type="button" className="btn sm default" onClick={() => setDialog(null)}>
          OK
        </button>
      </div>
    </ModalWindow>
  );
}

export function Dialogs() {
  const { dialog } = useWorkspace();
  if (dialog === "about") return <About />;
  if (dialog === "trash") return <Trash />;
  return null;
}
