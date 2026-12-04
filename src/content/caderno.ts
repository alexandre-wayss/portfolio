import type { Localized, ProjectSlug } from "./types";

export const projectContributions: Record<ProjectSlug, Localized> = {
  mastersync: {
    pt: "Desenvolvi os dois apps nativos e o pareamento por QR.",
    en: "I built both native apps and the QR pairing flow.",
  },
  brisa: {
    pt: "Implementei a síntese de áudio e as rotinas de foco.",
    en: "I built the audio synthesis and focus routines.",
  },
  masterstudy: {
    pt: "Corrigi falhas de sincronização e testei a restauração de backups.",
    en: "I fixed sync bugs and tested backup restoration.",
  },
  appetit: {
    pt: "Em equipe, integrei o checkout e o acompanhamento de pedidos à API.",
    en: "On a team, I connected checkout and order tracking to the API.",
  },
  nutritionistapi: {
    pt: "Implementei o isolamento dos dados por consultório e o versionamento de planos alimentares.",
    en: "I isolated clinic data and implemented meal plan versioning.",
  },
};

export const cadernoCopy = {
  pt: {
    intro: "Sou Alexandre Wayss, estudante de Ciência da Computação na UNIJUÍ. Comecei a desenvolver para a web no curso técnico em Informática para Internet do CTISM/UFSM. Desde então, criei e publiquei apps para macOS, Android e web.",
    projectsIntro: "Gosto de criar ferramentas para tarefas que fazem parte da minha rotina. Criei o",
    masterSyncDescription: "para acessar notificações e arquivos do Android no Mac pela rede local. Desenvolvi o",
    studyHubDescription: "para organizar anotações e tarefas e transformar materiais de aula em flashcards com IA local. No",
    brisaDescription: ", reuni sons ambientes, timer Pomodoro e rotinas de foco em um app para macOS que posso controlar pela barra de menus.",
    availability: "Tenho mais prática com Swift e React e venho aprofundando Java com Spring Boot. Minha base em programação, estruturas de dados e integração com APIs me ajuda a aprender outras linguagens e a contribuir com a stack da equipe. Busco oportunidades em engenharia de software em que eu possa desenvolver funcionalidades, aprender com revisões de código e acompanhar as entregas até a produção.",
    skip: "Pular para o conteúdo",
    projects: "Projetos",
    resume: "Currículo",
    search: "Buscar atalhos",
    education: "Formação",
    about: "Sobre",
    contact: "Contato",
    studying: "Estudando agora",
    technologies: "Tecnologias",
    screens: "Telas de",
    description: "Como funciona",
    contribution: "O que fiz",
    language: "Mudar para inglês",
    nextLocale: "EN",
    paper: "Mudar para Paper",
    night: "Mudar para Late Night",
    goTo: "Ir para",
    close: "Fechar",
    placeholder: "Buscar projeto ou ação",
    noResults: "Nenhum resultado. Tente outro termo.",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
    openResume: "Abrir currículo em PDF",
    changeTheme: "Trocar tema",
  },
  en: {
    intro: "I’m Alexandre Wayss, a Computer Science student at UNIJUÍ. I started building websites during my technical program at CTISM/UFSM. Since then, I’ve built and released apps for macOS, Android, and the web.",
    projectsIntro: "I like building tools for things I do every day. I created",
    masterSyncDescription: "to access Android notifications and files from my Mac over a local network. I built",
    studyHubDescription: "to organize notes and assignments and use local AI to turn course materials into flashcards. With",
    brisaDescription: ", I brought ambient sounds, a Pomodoro timer, and focus routines into a macOS app I can control from the menu bar.",
    availability: "Most of my hands-on experience is with Swift and React, and I’m building on that with Java and Spring Boot. My foundation in programming, data structures, and API integration helps me pick up new languages and work with the tools a team uses. I’m looking for opportunities in software engineering where I can build features, learn from code reviews, and see my work through to production.",
    skip: "Skip to content",
    projects: "Projects",
    resume: "Résumé",
    search: "Search shortcuts",
    education: "Education",
    about: "About",
    contact: "Contact",
    studying: "Currently studying",
    technologies: "Technologies",
    screens: "Screens from",
    description: "How it works",
    contribution: "What I did",
    language: "Switch to Portuguese",
    nextLocale: "PT",
    paper: "Switch to Paper",
    night: "Switch to Late Night",
    goTo: "Go to",
    close: "Close",
    placeholder: "Search projects or actions",
    noResults: "No results. Try a different search.",
    copy: "Copy email",
    copied: "Email copied",
    openResume: "Open résumé PDF",
    changeTheme: "Change theme",
  },
} as const;

export function projectUrl(slug: ProjectSlug) {
  return `/projetos/${slug}`;
}

export function updatePreferenceQuery(name: "lang" | "tone", value: string) {
  const url = new URL(window.location.href);
  url.searchParams.set(name, value);
  window.history.replaceState(window.history.state, "", url);
}
