"use client";

import React from "react";
import { contactInfo, dictionary, platformLabel, projects } from "@/content/data";
import { CARD_IDS, ui } from "@/content/ui";
import { PixelIcon, type PixelIconName } from "./PixelIcon";
import { useLanguage } from "./Providers";
import { MiniRadio, RadioWindow } from "./Radio";
import { useCopy } from "./useCopy";
import { TitleBar } from "./Win";
import { useNow, useWorkspace } from "./Workspace";

export const projectIcon: Record<string, PixelIconName> = {
  mastersync: "sync",
  brisa: "brisa",
  masterstudy: "study",
  appetit: "appetit",
  nutritionistapi: "terminal",
};

function DeskClock() {
  const { locale } = useLanguage();
  const { phase } = useWorkspace();
  const now = useNow();
  const t = ui[locale];
  const time = now ? now.toLocaleTimeString(locale === "pt" ? "pt-BR" : "en-US", { hour: "2-digit", minute: "2-digit", hour12: false }) : "--:--";
  return (
    <div className="desk-clock" aria-hidden="true">
      <span suppressHydrationWarning>{time}</span>
      <small>
        {t.place} · {t.phases[phase]}
      </small>
    </div>
  );
}

function DeskIcons() {
  const { locale } = useLanguage();
  const { radio, setDialog } = useWorkspace();
  const t = ui[locale];
  return (
    <ul className="desk-icons" aria-label={locale === "pt" ? "Mesa" : "Desktop"}>
      <li>
        <a className="dicon" href="#stack">
          <PixelIcon name="terminal" size={48} />
          <span>{t.desk.terminal}</span>
        </a>
      </li>
      <li>
        <button type="button" className="dicon" onClick={radio.toggle} aria-pressed={radio.playing}>
          <PixelIcon name="tape" size={48} />
          <span>{t.desk.tape}</span>
        </button>
      </li>
      <li>
        <a className="dicon" href="#trajetoria">
          <PixelIcon name="doc" size={48} />
          <span>{t.desk.readme}</span>
        </a>
      </li>
      <li>
        <button type="button" className="dicon" onClick={() => setDialog("trash")}>
          <PixelIcon name="trash" size={48} />
          <span>{t.desk.trash}</span>
        </button>
      </li>
    </ul>
  );
}

function NightProps() {
  const { locale } = useLanguage();
  const now = useNow();
  const t = ui[locale].desk;
  const time = now ? now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "";
  return (
    <div className="night-props" aria-hidden="true">
      <div className="ticket">
        <b>{t.ticketTitle}</b>
        <span className="ticket-machine">{ui[locale].session("07")}</span>
        <hr />
        {t.ticket.map(([k, v]) => (
          <span className="ticket-row" key={k}>
            <span>{k}</span>
            <span>{v}</span>
          </span>
        ))}
      </div>
      <div className="window-pane">
        <span className="lamp-post" />
        <span className="pane-sign">CAFÉ<br />ABERTO</span>
      </div>
      <span className="pane-label" suppressHydrationWarning>
        {t.rain} · {time}
      </span>
      <div className="mug">
        <span className="steam" />
        <PixelIcon name="mug" size={48} />
        <span>{t.coffee}</span>
      </div>
    </div>
  );
}

function DayProps() {
  const { locale } = useLanguage();
  const t = ui[locale].desk;
  return (
    <div className="note" aria-hidden="true">
      <b>{t.note}</b>
      {t.noteBody}
    </div>
  );
}

function HomeCard() {
  const { locale } = useLanguage();
  const ws = useWorkspace();
  const [copied, copy] = useCopy();
  const d = dictionary[locale];
  const t = ui[locale];
  const next = projects[0].name;

  return (
    <section id="top" className="win pile home" aria-labelledby="home-title">
      <TitleBar title="Alexandre Wayss.stack" />
      <div className="home-card">
        <div className="home-main">
          <MiniRadio />
          <h1 id="home-title">
            Alexandre{" "}
            <br />
            Wayss
          </h1>
          <p className="lede">{d.hero.statement}</p>
          <p className="bgtext">{d.hero.background}</p>
          <p className="avail">
            <i aria-hidden="true" />
            {d.hero.availability}
          </p>
          <div className="home-actions">
            <button type="button" className="btn default" onClick={() => copy(contactInfo.email)} aria-live="polite">
              <PixelIcon name={copied ? "check" : "mail"} size={18} />
              {copied ? d.hero.emailCopied : d.hero.emailCta}
            </button>
            <a className="btn" href={contactInfo.resumePdf} download>
              <PixelIcon name="download" size={18} />
              {d.hero.resumeCta}
            </a>
          </div>
        </div>
        <nav className="home-index" aria-label={d.hero.indexLabel}>
          <h2 className="label">{d.hero.indexLabel}</h2>
          <ul>
            {projects.map((p) => (
              <li key={p.slug}>
                <a className="pj" href={`#project-${p.slug}`}>
                  <span className="pj-icon">
                    <PixelIcon name={projectIcon[p.slug]} size={40} />
                  </span>
                  <span className="pj-text">
                    <b>{p.name}</b>
                    <small>
                      {p.platforms.map((x) => platformLabel[x]).join(" · ")}
                      {p.slug === "appetit" ? (locale === "pt" ? " · em equipe" : " · team") : ""}
                    </small>
                  </span>
                  <PixelIcon name="arrowRight" size={14} className="pj-go" />
                </a>
              </li>
            ))}
          </ul>
          <a className="more" href="#also">
            + 2 {locale === "pt" ? "no GitHub" : "on GitHub"} · Java Exercises, Engineering Roadmap
          </a>
        </nav>
      </div>
      <div className="cardnav">
        <button type="button" className="arw" aria-label={t.prevCardLabel} aria-disabled="true" disabled>
          <PixelIcon name="arrowLeft" size={12} />
        </button>
        <button type="button" className="arw" aria-label={t.nextCardLabel} onClick={() => ws.jumpTo(CARD_IDS[1])}>
          <PixelIcon name="arrowRight" size={12} />
        </button>
        <span className="ticks" aria-hidden="true">
          {CARD_IDS.map((id, i) => (
            <i key={id} className={i === ws.current ? "on" : ""} />
          ))}
        </span>
        <span className="cardnav-next">
          {t.nextCard}: {next}
        </span>
        <span className="cardnav-hint">{t.keysHint}</span>
      </div>
    </section>
  );
}

export function Desk() {
  const { scene } = useWorkspace();
  return (
    <div className="desk">
      <DeskClock />
      {scene === "night" ? <NightProps /> : <DayProps />}
      <HomeCard />
      <RadioWindow />
      <DeskIcons />
    </div>
  );
}
