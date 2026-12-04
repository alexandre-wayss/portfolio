export type Locale = "pt" | "en";

export type Localized<T = string> = Record<Locale, T>;

export type Platform = "web" | "macos" | "android" | "backend";

export type ProjectSlug = "mastersync" | "brisa" | "masterstudy" | "appetit" | "nutritionistapi";

export interface ProjectLink {
  kind: "live" | "code" | "download" | "docs";
  href: string;
  label: Localized;
}

export interface ProjectMedia {
  id: string;
  kind: "image" | "video";
  src: string;
  /** First frame shown before a video plays (and instead of it under reduced motion). */
  poster?: string;
  width: number;
  height: number;
  /** Phone screenshots render narrower, in a rounded device shape. */
  device?: "phone";
  caption: Localized;
  alt: Localized;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  platforms: Platform[];
  /** Backdrop the screens sit on, sampled from the app's own palette. */
  plate: string;
  plateTone: "dark" | "light";
  context: Localized;
  subtitle: Localized;
  summary: Localized;
  highlights: Localized<string[]>;
  tech: string[];
  links: ProjectLink[];
  media: ProjectMedia[];
}

export interface ExtraProject {
  id: string;
  name: string;
  description: Localized;
  tech: string[];
  href: string;
}

export interface StackItem {
  name: string;
  project?: ProjectSlug;
}

export interface StackGroup {
  id: string;
  title: Localized;
  items: StackItem[];
}

export interface Principle {
  title: Localized;
  detail: Localized;
}

export interface TimelineEntry {
  period: Localized;
  title: Localized;
  org: string;
  detail: Localized;
  current?: boolean;
}

export interface SiteDictionary {
  nav: {
    projects: string;
    stack: string;
    journey: string;
    contact: string;
    resume: string;
    menu: string;
    closeMenu: string;
    primaryLabel: string;
    commandHint: string;
    languageLabel: string;
  };
  hero: {
    availability: string;
    statement: string;
    background: string;
    resumeCta: string;
    emailCta: string;
    emailCopied: string;
    indexLabel: string;
  };
  projectsSection: {
    title: string;
    intro: string;
    contributionTitle: string;
    techTitle: string;
    alsoTitle: string;
    screensLabel: string;
  };
  stackSection: {
    title: string;
    intro: string;
    usedIn: string;
    studyingTitle: string;
    roadmapCta: string;
  };
  journeySection: {
    title: string;
    bio: string;
    principlesTitle: string;
    timelineTitle: string;
  };
  contactSection: {
    title: string;
    intro: string;
    emailLabel: string;
    copyAction: string;
    copiedAction: string;
    resumeLabel: string;
    resumeMeta: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    dialogLabel: string;
    sectionsGroup: string;
    projectsGroup: string;
    actionsGroup: string;
    copyEmail: string;
    emailCopiedToast: string;
    downloadResume: string;
    switchLanguage: string;
    shortcutHint: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
}
