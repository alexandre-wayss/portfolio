"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cadernoCopy, projectContributions, projectUrl } from "@/content/caderno";
import { contactInfo, currentlyStudying, projects, stackGroups, timeline } from "@/content/data";
import type { Project } from "@/content/types";
import { CadernoContacts, CadernoFooter, CadernoTools, useCadernoTitle } from "./CadernoControls";
import { useLanguage } from "./Providers";
import { TechnologyTags } from "./TechnologyTags";

const education = timeline.filter(({ org }) => org === "UNIJUÍ" || org === "CTISM/UFSM").reverse();

const coverMedia = {
  masterstudy: ["today"],
  appetit: ["home", "mobile"],
} as const;

function ProjectCover({ project }: { project: Project }) {
  const { slug } = project;

  // The art direction comes from the prototype. App captures come from the project data.
  const illustrations = {
    mastersync: { src: "/projects/mastersync/sculpture.webp", width: 720, height: 510, eager: true },
    brisa: { src: "/projects/brisa/icon.webp", width: 240, height: 240, eager: false },
    nutritionistapi: { src: "/projects/nutritionistapi/icon.svg", width: 64, height: 64, eager: false },
  };

  let contents;
  if (slug === "mastersync" || slug === "brisa" || slug === "nutritionistapi") {
    const { src, width, height, eager } = illustrations[slug];
    contents = <Image src={src} alt="" width={width} height={height} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />;
  } else {
    contents = coverMedia[slug].map((id) => {
      const media = project.media.find((item) => item.id === id);
      if (!media) return null;
      return <Image key={id} src={media.src} width={media.width} height={media.height} alt="" />;
    });
  }

  return <div className={`caderno-cover cover-${slug}`}>{contents}</div>;
}

function Profile() {
  const { locale } = useLanguage();
  const copy = cadernoCopy[locale];

  return (
    <section id="sobre" className="caderno-intro" aria-labelledby="alexandre">
      <div className="caderno-heading">
        <h1 id="alexandre">{contactInfo.name}</h1>
        <CadernoTools />
      </div>
      <div className="caderno-bio">
        <p>{copy.intro}</p>
        <p>
          {copy.projectsIntro} <Link href={projectUrl("mastersync")}>masterSync</Link>{" "}
          {copy.masterSyncDescription} <Link href={projectUrl("masterstudy")}>StudyHub</Link>{" "}
          {copy.studyHubDescription} <Link href={projectUrl("brisa")}>Brisa</Link>{copy.brisaDescription}
        </p>
        <p>{copy.availability}</p>
      </div>
      <CadernoContacts showStack />
    </section>
  );
}

function ProfileStack() {
  const { locale } = useLanguage();
  const copy = cadernoCopy[locale];

  return (
    <section className="caderno-facts" id="stack" aria-labelledby="stack-titulo">
      <h2 id="stack-titulo">Stack</h2>
      <dl>
        {stackGroups.map((group) => (
          <div className="caderno-fact-row" key={group.id}>
            <dt>{group.title[locale]}</dt>
            <dd>
              <ul className="caderno-fact-links" role="list">
                {group.items.map(({ name, project }) => (
                  <li key={name}>
                    {project ? <Link href={projectUrl(project)}>{name}</Link> : name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
        <div className="caderno-fact-row">
          <dt>{copy.studying}</dt>
          <dd>
            <p>{currentlyStudying.join(" · ")}</p>
          </dd>
        </div>
      </dl>
    </section>
  );
}

function ProfileEducation() {
  const { locale } = useLanguage();
  const copy = cadernoCopy[locale];

  return (
    <section className="caderno-facts" id="formacao" aria-labelledby="formacao-titulo">
      <h2 id="formacao-titulo">{copy.education}</h2>
      <dl>
        {education.map((entry) => (
          <div className="caderno-fact-row" key={entry.org}>
            <dt>{entry.org}</dt>
            <dd>
              <p>{entry.title[locale]}</p>
              <p className="caderno-meta">{entry.period[locale]}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Caderno() {
  const { locale } = useLanguage();
  const copy = cadernoCopy[locale];
  useCadernoTitle();

  return (
    <>
      <a className="caderno-skip" href="#conteudo">{copy.skip}</a>
      <main className="caderno-wrap" id="conteudo">
        <Profile />
        <ProfileStack />
        <section className="caderno-work" id="projetos" aria-labelledby="projetos-titulo">
          <h2 id="projetos-titulo">{copy.projects}</h2>
          <ul className="caderno-project-list" role="list">
            {projects.map((project) => {
              const title = `${project.slug}-nome`;
              return (
                <li key={project.slug} id={`project-${project.slug}`}>
                  <article aria-labelledby={title}>
                    <Link className="caderno-project-link" href={projectUrl(project.slug)} aria-labelledby={title}>
                      <ProjectCover project={project} />
                      <div className="caderno-caption">
                        <h3 id={title}>{project.name}<ArrowRight size={14} aria-hidden /></h3>
                        <p>{project.subtitle[locale]}. {projectContributions[project.slug][locale]}</p>
                      </div>
                    </Link>
                    <TechnologyTags technologies={project.tech} label={`${copy.technologies} · ${project.name}`} />
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
        <ProfileEducation />
        <CadernoFooter />
      </main>
    </>
  );
}
