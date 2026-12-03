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
};

export const cadernoCopy = {
  pt: {
    intro: "Desenvolvo apps para macOS, Android e web. Criei o",
    introEnd: "um app que conecta o Android ao Mac pela rede local.",
    educationIntro: "Estudo Ciência da Computação na UNIJUÍ e comecei a desenvolver para a web no curso técnico em Informática para Internet do CTISM/UFSM.",
    availability: "Estou procurando estágio em desenvolvimento.",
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
    intro: "I build apps for macOS, Android, and the web. I created",
    introEnd: "an app that connects Android phones to Macs over a local network.",
    educationIntro: "I’m studying Computer Science at UNIJUÍ and got my start in web development during my technical training at CTISM/UFSM.",
    availability: "I’m seeking a software development internship.",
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
