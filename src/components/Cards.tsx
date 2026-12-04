"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  contactInfo,
  currentlyStudying,
  dictionary,
  principles,
  projects,
  stackGroups,
  timeline,
} from "@/content/data";
import { CARD_IDS, ui } from "@/content/ui";
import { PixelIcon, type PixelIconName } from "./PixelIcon";
import { useLanguage } from "./Providers";
import { useCopy } from "./useCopy";
import { TitleBar } from "./Win";
import { useWorkspace } from "./Workspace";

const projectName = (slug?: string) => projects.find((p) => p.slug === slug)?.name;
const folderName = (id: string, locale: "pt" | "en") =>
  ({
    web: "web/",
    native: locale === "pt" ? "nativo-e-desktop/" : "native-and-desktop/",
    data: locale === "pt" ? "dados-e-integracao/" : "data-and-integration/",
    quality: locale === "pt" ? "qualidade-e-entrega/" : "quality-and-delivery/",
  })[id] ?? `${id}/`;

type Line = { kind: "in" | "out"; text: string };

export function ToolsTerminal() {
  const { locale } = useLanguage();
  const ws = useWorkspace();
  const d = dictionary[locale].stackSection;
  const t = ui[locale].terminal;
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const prompt = "alexandre@wayss ~ %";

  useEffect(() => {
    if (lines.length) endRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const [head, ...rest] = cmd.toLowerCase().split(/\s+/);
    const arg = rest.join(" ");
    const out: string[] = [];
    let clear = false;
    switch (head) {
      case "":
        break;
      case "help":
      case "ajuda":
        out.push(...t.help);
        break;
      case "ls":
        out.push(projects.map((p) => p.name).join("   ") + "   java-exercises   engineering-roadmap");
        break;
      case "open":
      case "abrir":
      case "cd": {
        const p = projects.find((x) => x.slug === arg || x.name.toLowerCase() === arg);
        if (p) {
          out.push(t.opening(p.name));
          window.setTimeout(() => ws.jumpTo(`project-${p.slug}`), 350);
        } else if (arg.includes("roadmap")) {
          out.push(t.opening("engineering-roadmap"));
          window.open(contactInfo.roadmap, "_blank", "noopener,noreferrer");
        } else out.push(t.notFound(`${head} ${arg}`.trim()));
        break;
      }
      case "whoami":
        out.push(t.whoami);
        break;
      case "contato":
      case "contact":
        out.push(t.opening(locale === "pt" ? "Contato" : "Contact"));
        window.setTimeout(() => ws.jumpTo("contato"), 350);
        break;
      case "cv":
      case "curriculo":
      case "resume": {
        out.push(t.opening("curriculo-alexandre-wayss.pdf"));
        const a = document.createElement("a");
        a.href = contactInfo.resumePdf;
        a.download = "curriculo-alexandre-wayss.pdf";
        a.click();
        break;
      }
      case "sudo":
        out.push(...t.hire);
        window.setTimeout(() => ws.jumpTo("contato"), 900);
        break;
      case "coffee":
      case "cafe":
      case "café":
        out.push(t.coffee);
        break;
      case "lofi":
      case "radio":
        ws.radio.toggle();
        out.push(ws.radio.playing ? "♪ off" : "♪ on");
        break;
      case "1987":
        ws.setBitmode(!ws.bitmode);
        out.push("hello, 1987.");
        break;
      case "clear":
        clear = true;
        break;
      default:
        out.push(t.notFound(head));
    }
    setLines((prev) =>
      clear ? [] : [...prev, { kind: "in" as const, text: cmd }, ...out.map((text) => ({ kind: "out" as const, text }))].slice(-40)
    );
    if (cmd) setHistory((h) => [cmd, ...h].slice(0, 20));
    setHIndex(-1);
  };

  return (
    <section id="stack" className="win pile term" aria-labelledby="stack-title">
      <TitleBar title={`${t.title} — ${ui[locale].cardOf(CARD_IDS.indexOf("stack") + 1, CARD_IDS.length).toLowerCase()}`} />
      <div className="scr">
        <h2 id="stack-title">{d.title}</h2>
        <p className="term-dim">{d.intro}</p>
        <p className="term-line">
          <span className="term-p">{prompt}</span> tree --{locale === "pt" ? "projeto" : "project"} {locale === "pt" ? "ferramentas/" : "tools/"}
        </p>
        <div className="tree">
          {stackGroups.map((g) => (
            <div key={g.id}>
              <h3>{folderName(g.id, locale)}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item.name}>
                    {item.project ? (
                      <a href={`#project-${item.project}`}>
                        <u>{item.name}</u> <em>→ {projectName(item.project)}</em>
                      </a>
                    ) : (
                      <span>{item.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="term-line">
          <span className="term-p">{prompt}</span> cat {t.studying}
        </p>
        <ul className="studying" aria-label={d.studyingTitle}>
          {currentlyStudying.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="term-line">
          <span className="term-p">{prompt}</span> open{" "}
          <a href={contactInfo.roadmap} target="_blank" rel="noopener noreferrer">
            <u>{t.roadmap}</u>
          </a>{" "}
          <span className="term-dim">{t.roadmapHint}</span>
        </p>
        <div className="term-log" aria-live="polite">
          {lines.map((l, i) => (
            <p key={i} className={l.kind === "in" ? "term-line" : "term-out"}>
              {l.kind === "in" && <span className="term-p">{prompt} </span>}
              {l.text}
            </p>
          ))}
          <div ref={endRef} />
        </div>
        <form
          className="term-input"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            setValue("");
          }}
        >
          <label htmlFor="term-cmd" className="term-p">
            {prompt}
          </label>
          <input
            id="term-cmd"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length) {
                e.preventDefault();
                const n = Math.min(history.length - 1, hIndex + 1);
                setHIndex(n);
                setValue(history[n]);
              } else if (e.key === "ArrowDown" && hIndex >= 0) {
                e.preventDefault();
                const n = hIndex - 1;
                setHIndex(n);
                setValue(n >= 0 ? history[n] : "");
              }
            }}
            aria-label={t.inputLabel}
            placeholder={t.typeHelp}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
    </section>
  );
}

const principleIcons: PixelIconName[] = ["search", "terminal", "tape"];

export function JourneyCard() {
  const { locale } = useLanguage();
  const d = dictionary[locale].journeySection;
  return (
    <section id="trajetoria" className="win pile journey" aria-labelledby="journey-title">
      <TitleBar title={`${d.title} — ${ui[locale].cardOf(CARD_IDS.indexOf("trajetoria") + 1, CARD_IDS.length).toLowerCase()}`} />
      <div className="journey-body">
        <div className="journey-l">
          <h2 id="journey-title">{d.title}</h2>
          <p className="bio">{d.bio}</p>
          <h3 className="label">{d.principlesTitle}</h3>
          <ul className="principles">
            {principles.map((p, i) => (
              <li key={p.title.pt}>
                <PixelIcon name={principleIcons[i]} size={26} />
                <span>
                  <b>{p.title[locale]}</b>
                  <span>{p.detail[locale]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="field">
          <h3 className="label">{d.timelineTitle}</h3>
          <ol className="tl">
            {timeline.map((e) => (
              <li key={e.title.pt} className={e.current ? "now" : undefined}>
                <span className="tl-dot" aria-hidden="true" />
                <span>
                  <span className="tl-per">{e.period[locale]}</span>
                  <b>{e.title[locale]}</b>
                  <span className="tl-org">{e.org}</span>
                  <span className="tl-detail">{e.detail[locale]}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function ContactCard() {
  const { locale } = useLanguage();
  const [copied, copy] = useCopy();
  const d = dictionary[locale];
  const t = ui[locale];
  return (
    <section id="contato" className="win pile contact" aria-labelledby="contact-title">
      <TitleBar title={t.contact.lastCard} />
      <div className="contact-body">
        <div>
          <h2 id="contact-title">{d.contactSection.title}</h2>
          <p className="intro">{d.contactSection.intro}</p>
        </div>
        <div className="contact-fields">
          <div className="fld">
            <h3 className="label">{d.contactSection.emailLabel}</h3>
            <div className="fld-row">
              <a className="fld-box" href={`mailto:${contactInfo.email}`}>
                {contactInfo.email}
              </a>
              <button type="button" className="btn sm default" onClick={() => copy(contactInfo.email)}>
                <PixelIcon name={copied ? "check" : "copy"} size={14} />
                <span aria-live="polite">{copied ? d.contactSection.copiedAction : d.contactSection.copyAction}</span>
              </button>
            </div>
          </div>
          <div className="fld">
            <h3 className="label">{d.contactSection.resumeLabel}</h3>
            <a className="file" href={contactInfo.resumePdf} download>
              <PixelIcon name="resume" size={40} />
              <span>
                <b>curriculo-alexandre-wayss.pdf</b>
                <small>{d.contactSection.resumeMeta}</small>
              </span>
              <span className="btn sm" aria-hidden="true">
                <PixelIcon name="download" size={14} />
                {t.contact.download}
              </span>
            </a>
          </div>
          <div className="social">
            <a className="btn sm" href={contactInfo.github} target="_blank" rel="noopener noreferrer">
              <PixelIcon name="github" size={16} />
              GitHub
            </a>
            <a className="btn sm" href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
              <PixelIcon name="linkedin" size={16} />
              LinkedIn
            </a>
            <span className="handle">{contactInfo.handle}</span>
          </div>
        </div>
        <footer className="end">
          <span>
            {locale === "pt" ? "Fim da pilha." : "End of the stack."} {d.footer.builtWith}
          </span>
          <a href="#top">
            <PixelIcon name="arrowLeft" size={11} /> {t.contact.backHome}
          </a>
        </footer>
      </div>
    </section>
  );
}
