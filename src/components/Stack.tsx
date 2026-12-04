"use client";

import React, { useState } from "react";
import { dictionary, extraProjects, platformLabel, projects } from "@/content/data";
import type { Locale, Project } from "@/content/types";
import { CARD_IDS, ui } from "@/content/ui";
import { projectIcon } from "./Desk";
import { PixelIcon } from "./PixelIcon";
import { useLanguage } from "./Providers";
import { Screen } from "./Screen";
import { TitleBar } from "./Win";

function MediaViewer({ project, locale }: { project: Project; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const d = dictionary[locale].projectsSection;
  const t = ui[locale].projects;
  const media = project.media[index];
  if (!media) return null;

  return (
    <div className="media" role="group" aria-label={`${d.screensLabel} ${project.name}`}>
      <div className={`plate plate-${project.plateTone}`} style={{ backgroundColor: project.plate }}>
        <Screen key={media.id} media={media} locale={locale} className="plate-screen" />
      </div>
      <p className="cap" aria-live="polite">
        <span>{media.caption[locale]}</span>
        <span className="mono-num">{t.screenOf(index + 1, project.media.length)}</span>
      </p>
      <div className="film">
        {project.media.map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={i === index}
            aria-label={t.showScreen(m.caption[locale])}
            onClick={() => setIndex(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.poster ?? m.src} alt="" loading="lazy" decoding="async" width={76} height={52} />
            {m.kind === "video" && (
              <span className="film-play">
                <PixelIcon name="play" size={16} />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, n }: { project: Project; n: number }) {
  const { locale } = useLanguage();
  const d = dictionary[locale].projectsSection;
  const t = ui[locale];
  const headingId = `project-${project.slug}-title`;
  const plats = project.platforms.map((p) => platformLabel[p]).join(" · ");

  return (
    <article id={`project-${project.slug}`} className="win pile card-proj" aria-labelledby={headingId}>
      <TitleBar title={`${project.name} — ${t.cardOf(n, CARD_IDS.length).toLowerCase()}`} />
      <div className="proj-body">
        <MediaViewer project={project} locale={locale} />
        <div className="info">
          <div>
            <div className="proj-title">
              <span className="pj-icon" aria-hidden="true">
                <PixelIcon name={projectIcon[project.slug]} size={40} />
              </span>
              <h2 id={headingId}>{project.name}</h2>
            </div>
            <p className="sub">{project.subtitle[locale]}</p>
            <dl className="getinfo" aria-label={t.projects.getInfo}>
              <dt>{t.projects.kind}</dt>
              <dd>{project.context[locale]}</dd>
              <dt>{t.projects.platforms}</dt>
              <dd>{plats}</dd>
            </dl>
          </div>
          <p className="sum">{project.summary[locale]}</p>
          <div>
            <h3 className="label">{d.contributionTitle}</h3>
            <ul className="did">
              {project.highlights[locale].map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label">{d.techTitle}</h3>
            <ul className="tags">
              {project.tech.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="links">
            {project.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn sm ${i === 0 ? "default" : ""}`}
              >
                <PixelIcon name={link.kind === "download" ? "download" : link.kind === "code" ? "github" : "external"} size={14} />
                {link.label[locale]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function AlsoOnGitHub() {
  const { locale } = useLanguage();
  const t = ui[locale].projects;
  return (
    <section id="also" className="win pile also" aria-labelledby="also-title">
      <TitleBar title={<span id="also-title">{`${t.also} — ${t.items(extraProjects.length)}`}</span>} />
      <div className="list-head" aria-hidden="true">
        <span />
        <span>{t.name}</span>
        <span>{t.description}</span>
        <span>{t.tags}</span>
        <span />
      </div>
      <ul className="rows">
        {extraProjects.map((x) => (
          <li key={x.id}>
            <a className="row" href={x.href} target="_blank" rel="noopener noreferrer">
              <PixelIcon name="folder" size={22} />
              <b>{x.name}</b>
              <span className="desc">{x.description[locale]}</span>
              <span className="row-tags">{x.tech.join(" · ")}</span>
              <PixelIcon name="external" size={12} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectCards() {
  const { locale } = useLanguage();
  return (
    <div id="projetos" className="stack-group" aria-label={dictionary[locale].projectsSection.title} role="region">
      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} n={i + 2} />
      ))}
      <AlsoOnGitHub />
    </div>
  );
}
