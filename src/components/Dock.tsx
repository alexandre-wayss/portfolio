"use client";

import React from "react";
import { contactInfo, dictionary } from "@/content/data";
import { ui } from "@/content/ui";
import { PixelIcon, type PixelIconName } from "./PixelIcon";
import { useCommandPalette, useLanguage } from "./Providers";
import { useWorkspace } from "./Workspace";

/** Card index → dock tool. Projects 1–4 and "also" light the Projects tool. */
const toolFor = (card: number) => (card === 0 ? 0 : card <= 4 ? 1 : card - 3);

export function Dock() {
  const { locale } = useLanguage();
  const { setOpen } = useCommandPalette();
  const ws = useWorkspace();
  const nav = dictionary[locale].nav;
  const t = ui[locale].dock;
  const active = toolFor(ws.current);

  const tools: Array<{ href: string; icon: PixelIconName; label: string }> = [
    { href: "#top", icon: "home", label: "Home" },
    { href: "#projetos", icon: "folder", label: nav.projects },
    { href: "#stack", icon: "terminal", label: nav.stack },
    { href: "#trajetoria", icon: "journey", label: nav.journey },
    { href: "#contato", icon: "mail", label: nav.contact },
  ];

  return (
    <nav className="dock" aria-label={nav.primaryLabel}>
      <ul>
        {tools.map((tool, i) => (
          <li key={tool.href}>
            <a className="tool" href={tool.href} aria-current={i === active ? "true" : undefined}>
              <PixelIcon name={tool.icon} size={38} />
              <span className="tool-label">{tool.label}</span>
            </a>
          </li>
        ))}
        <li className="dock-sep" aria-hidden="true" />
        <li className="dock-extra">
          <a className="tool" href={contactInfo.resumePdf} download>
            <PixelIcon name="resume" size={38} />
            <span className="tool-label">{t.resume}</span>
          </a>
        </li>
        <li className="dock-extra">
          <button type="button" className="tool" onClick={ws.radio.toggle} aria-pressed={ws.radio.playing}>
            <PixelIcon name="tape" size={38} />
            <span className="tool-label">{t.radio}</span>
          </button>
        </li>
        <li className="dock-extra">
          <button type="button" className="tool" onClick={() => setOpen(true)}>
            <PixelIcon name="search" size={38} />
            <span className="tool-label">{t.spotlight}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
