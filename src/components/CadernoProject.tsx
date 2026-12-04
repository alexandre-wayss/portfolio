"use client";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cadernoCopy, projectContributions } from "@/content/caderno";
import { platformLabel } from "@/content/data";
import type { Project } from "@/content/types";
import { CadernoFooter, CadernoTools, useCadernoTitle } from "./CadernoControls";
import { useLanguage } from "./Providers";

function ProjectMedia({ project }: { project: Project }) {
  const { locale } = useLanguage();
  const items = [...project.media].sort((a, b) => Number(a.kind === "video") - Number(b.kind === "video"));
  const [active, setActive] = useState(0);
  const item = items[active];
  if (!item) return null;
  const tabId = (index: number) => `${project.slug}-tab-${index}`;
  const panelId = (index: number) => `${project.slug}-panel-${index}`;

  return (
    <div className="caderno-media">
      {items.map((media, index) => (
        <figure
          className="caderno-media-panel"
          id={panelId(index)}
          key={media.id}
          role="tabpanel"
          aria-labelledby={tabId(index)}
          hidden={index !== active}
        >
          {index === active && (item.kind === "video" ? (
            // Mount a video only while its tab is selected, so a hidden clip cannot keep playing.
            <video controls playsInline preload="none" poster={item.poster} aria-label={item.alt[locale]} width={item.width} height={item.height}>
              <source src={item.src} type="video/mp4" />
            </video>
          ) : (
            <Image src={item.src} alt={item.alt[locale]} width={item.width} height={item.height} loading="eager" />
          ))}
        </figure>
      ))}
      <div className="caderno-tabs" role="tablist" aria-label={`${cadernoCopy[locale].screens} ${project.name}`}>
        {items.map((media, index) => (
          <button
            type="button"
            role="tab"
            key={media.id}
            id={tabId(index)}
            aria-selected={active === index}
            aria-controls={panelId(index)}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const positions: Partial<Record<string, number>> = {
                ArrowLeft: (index - 1 + items.length) % items.length,
                ArrowRight: (index + 1) % items.length,
                Home: 0,
                End: items.length - 1,
              };
              const next = positions[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setActive(next);
              document.getElementById(tabId(next))?.focus();
            }}
          >
            {media.caption[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CadernoProject({ project }: { project: Project }) {
  const { locale } = useLanguage();
  const copy = cadernoCopy[locale];
  useCadernoTitle(`${project.name} · Alexandre Wayss`);

  return (
    <>
      <a className="caderno-skip" href="#conteudo">{copy.skip}</a>
      <header className="caderno-wrap caderno-project-top">
        <Link href="/#projetos"><ArrowLeft size={16} aria-hidden />{copy.projects}</Link>
        <CadernoTools />
      </header>
      <main className="caderno-wrap" id="conteudo">
        <article className="caderno-detail">
          <header className="caderno-detail-heading">
            {project.slug !== "appetit" && (
              <Image className="caderno-detail-icon" src={project.slug === "nutritionistapi" ? "/projects/nutritionistapi/icon.svg" : `/projects/${project.slug}/icon.webp`} width={40} height={40} alt="" />
            )}
            <h1>{project.name}</h1>
            <p className="caderno-detail-subtitle">{project.subtitle[locale]}.</p>
            <p className="caderno-meta">{project.platforms.map((item) => platformLabel[item]).join(" · ")} · {project.context[locale]}</p>
            <p className="caderno-detail-contribution">{projectContributions[project.slug][locale]}</p>
            <div className="caderno-project-links">
              {project.links.map((link) => (
                <a key={link.kind} href={link.href} target="_blank" rel="noopener">{link.label[locale]}<ArrowUpRight size={14} aria-hidden /></a>
              ))}
            </div>
          </header>
          <ProjectMedia project={project} />
          <section className="caderno-detail-section">
            <h2>{copy.description}</h2>
            <p>{project.summary[locale]}</p>
          </section>
          <section className="caderno-detail-section">
            <h2>{copy.contribution}</h2>
            <ul className="caderno-highlights">
              {project.highlights[locale].map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </section>
          <section className="caderno-detail-section" id="tecnologias">
            <h2>{copy.technologies}</h2>
            <p>{project.tech.join(" · ")}</p>
          </section>
        </article>
        <CadernoFooter showContacts />
      </main>
    </>
  );
}
