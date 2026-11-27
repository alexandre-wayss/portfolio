export type Locale = "pt" | "en";

export type Platform = "web" | "macos" | "android";

export type ProjectSlug = "mastersync" | "brisa" | "masterstudy" | "appetit";

export interface ProjectLink {
  kind: "live" | "code" | "download";
  href: string;
  label: Record<Locale, string>;
}

export interface ProjectMedia {
  id: string;
  src: string;
  tabLabel: Record<Locale, string>;
  alt: Record<Locale, string>;
  mobileOverlaySrc?: string;
  mobileOverlayAlt?: Record<Locale, string>;
}

export interface Project {
  slug: ProjectSlug;
  index: string;
  name: string;
  platforms: Platform[];
  frameType: "macos" | "browser";
  frameTitle: string;
  subtitle: Record<Locale, string>;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  tech: string[];
  links: ProjectLink[];
  media: ProjectMedia[];
}

export interface ExtraProject {
  id: string;
  name: string;
  description: Record<Locale, string>;
  tech: string[];
  href: string;
  label: Record<Locale, string>;
}

export interface StackItem {
  name: string;
  project?: ProjectSlug;
}

export interface StackGroup {
  id: string;
  icon: "globe" | "laptop" | "database" | "shield";
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  items: StackItem[];
}

export interface Principle {
  number: string;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface TimelineEntry {
  period: Record<Locale, string>;
  title: Record<Locale, string>;
  org: string;
  detail: Record<Locale, string>;
  current?: boolean;
}

export interface ProofMetric {
  value: string;
  label: Record<Locale, string>;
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
    commandHint: string;
  };
  hero: {
    status: string;
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    copyEmail: string;
    emailCopied: string;
    showcaseBadge: string;
    showcaseCaption: string;
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      web: string;
      macos: string;
      android: string;
    };
    alsoHeading: string;
  };
  stackSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    projectHint: string;
    deepeningTitle: string;
    deepeningCta: string;
  };
  journeySection: {
    eyebrow: string;
    title: string;
    bio: string;
    principlesTitle: string;
    timelineTitle: string;
  };
  contactSection: {
    eyebrow: string;
    availability: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    copyAction: string;
    copiedAction: string;
    sendEmail: string;
    resumeLabel: string;
    resumeMeta: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    sectionsGroup: string;
    projectsGroup: string;
    actionsGroup: string;
    copyEmail: string;
    emailCopiedToast: string;
    downloadResume: string;
    switchLanguage: string;
    openCode: string;
    openLive: string;
    shortcutHint: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
}
