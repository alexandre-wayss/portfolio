import type {
  ExtraProject,
  Locale,
  Principle,
  Project,
  SiteDictionary,
  StackGroup,
  TimelineEntry,
} from "./types";

export const contactInfo = {
  name: "Alexandre Wayss",
  handle: "@alexandre-wayss",
  email: "alexandre.wayss@sou.unijui.edu.br",
  github: "https://github.com/alexandre-wayss",
  linkedin: "https://www.linkedin.com/in/alexandre-wayss/",
  roadmap: "https://github.com/alexandre-wayss/engineering-roadmap",
  resumePdf: "/curriculo-alexandre-wayss.pdf",
} as const;

export const siteTitle: Record<Locale, string> = {
  pt: "Alexandre Wayss, desenvolvedor de apps nativos e web",
  en: "Alexandre Wayss, native and web app developer",
};

export const dictionary: Record<Locale, SiteDictionary> = {
  pt: {
    nav: {
      projects: "Projetos",
      stack: "Ferramentas",
      journey: "Trajetória",
      contact: "Contato",
      resume: "Currículo",
      menu: "Abrir menu",
      closeMenu: "Fechar menu",
      primaryLabel: "Seções",
      commandHint: "Abrir atalhos",
      languageLabel: "Idioma",
    },
    hero: {
      availability: "Procurando estágio em desenvolvimento",
      statement:
        "Faço apps nativos para macOS e Android e aplicações web, do primeiro esboço ao release público.",
      background:
        "Estudante do 6º semestre de Ciência da Computação na UNIJUÍ e técnico em Informática para Internet pelo CTISM/UFSM.",
      resumeCta: "Baixar currículo",
      emailCta: "Copiar e-mail",
      emailCopied: "E-mail copiado",
      indexLabel: "Projetos em destaque",
    },
    projectsSection: {
      title: "Projetos",
      intro:
        "Quatro produtos que estão no ar ou com release público. As telas são capturas reais dos apps rodando.",
      contributionTitle: "O que eu fiz",
      techTitle: "Feito com",
      alsoTitle: "Também no GitHub",
      screensLabel: "Telas do",
    },
    stackSection: {
      title: "Ferramentas",
      intro:
        "O que eu uso para entregar. As sublinhadas levam ao projeto em que aparecem.",
      usedIn: "usado em",
      studyingTitle: "Estudando agora",
      roadmapCta: "Ver roadmap de estudos",
    },
    journeySection: {
      title: "Trajetória",
      bio: "Comecei programando para a web no curso técnico do CTISM/UFSM, segui para Ciência da Computação na UNIJUÍ e passei a transformar estudo em produto: apps para desktop, celular e web, com código aberto e releases automatizados.",
      principlesTitle: "Como eu trabalho",
      timelineTitle: "Linha do tempo",
    },
    contactSection: {
      title: "Contato",
      intro:
        "Se o seu time procura um estagiário que investiga a causa dos bugs, escreve testes e cuida do acabamento até a entrega, me escreva.",
      emailLabel: "E-mail",
      copyAction: "Copiar",
      copiedAction: "Copiado",
      resumeLabel: "Currículo",
      resumeMeta: "PDF, 1 página",
    },
    commandPalette: {
      placeholder: "Ir para uma seção, abrir um projeto ou copiar o e-mail",
      empty: "Nenhum comando encontrado.",
      dialogLabel: "Spotlight",
      sectionsGroup: "Seções",
      projectsGroup: "Projetos",
      actionsGroup: "Ações",
      copyEmail: "Copiar e-mail",
      emailCopiedToast: "E-mail copiado",
      downloadResume: "Baixar currículo (PDF)",
      switchLanguage: "Switch to English",
      shortcutHint: "↑↓ para navegar, Enter para abrir, Esc para fechar",
    },
    footer: {
      builtWith: "Feito com Next.js, TypeScript e Tailwind CSS.",
      backToTop: "Voltar ao topo",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      stack: "Tools",
      journey: "Journey",
      contact: "Contact",
      resume: "Resume",
      menu: "Open menu",
      closeMenu: "Close menu",
      primaryLabel: "Sections",
      commandHint: "Open shortcuts",
      languageLabel: "Language",
    },
    hero: {
      availability: "Looking for a software engineering internship",
      statement:
        "I build native apps for macOS and Android and web applications, from first sketch to public release.",
      background:
        "6th-semester Computer Science student at UNIJUÍ, with an IT technician degree in Web Development from CTISM/UFSM.",
      resumeCta: "Download resume",
      emailCta: "Copy email",
      emailCopied: "Email copied",
      indexLabel: "Featured projects",
    },
    projectsSection: {
      title: "Projects",
      intro:
        "Four products that are live or have a public release. Every screen is a real capture of the running app.",
      contributionTitle: "What I built",
      techTitle: "Built with",
      alsoTitle: "Also on GitHub",
      screensLabel: "Screens of",
    },
    stackSection: {
      title: "Tools",
      intro: "What I use to ship. Underlined ones link to the project they appear in.",
      usedIn: "used in",
      studyingTitle: "Studying now",
      roadmapCta: "See study roadmap",
    },
    journeySection: {
      title: "Journey",
      bio: "I started building for the web in the technical program at CTISM/UFSM, moved on to Computer Science at UNIJUÍ, and began turning study into products: desktop, mobile and web apps with open source code and automated releases.",
      principlesTitle: "How I work",
      timelineTitle: "Timeline",
    },
    contactSection: {
      title: "Contact",
      intro:
        "If your team needs an intern who digs into the root cause of bugs, writes tests and cares about the finish all the way to release, write to me.",
      emailLabel: "Email",
      copyAction: "Copy",
      copiedAction: "Copied",
      resumeLabel: "Resume",
      resumeMeta: "PDF, 1 page",
    },
    commandPalette: {
      placeholder: "Jump to a section, open a project or copy the email",
      empty: "No matching command.",
      dialogLabel: "Spotlight",
      sectionsGroup: "Sections",
      projectsGroup: "Projects",
      actionsGroup: "Actions",
      copyEmail: "Copy email",
      emailCopiedToast: "Email copied",
      downloadResume: "Download resume (PDF)",
      switchLanguage: "Mudar para português",
      shortcutHint: "↑↓ to move, Enter to open, Esc to close",
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript and Tailwind CSS.",
      backToTop: "Back to top",
    },
  },
};

export const platformLabel: Record<Project["platforms"][number], string> = {
  web: "Web",
  macos: "macOS",
  android: "Android",
  backend: "Backend",
};

export const projects: Project[] = [
  {
    slug: "mastersync",
    name: "masterSync",
    platforms: ["macos", "android"],
    plate: "#1b2130",
    plateTone: "dark",
    context: { pt: "Projeto pessoal", en: "Personal project" },
    subtitle: {
      pt: "Seu Android integrado ao Mac pela rede local",
      en: "Your Android phone, integrated with your Mac over local Wi-Fi",
    },
    summary: {
      pt: "Dois apps nativos, um para macOS e outro para Android, que sincronizam notificações, SMS, fotos, arquivos, área de transferência e espelhamento de tela direto pela rede local, sem servidor na nuvem.",
      en: "Two native apps, one for macOS and one for Android, that sync notifications, SMS, photos, files, clipboard and interactive screen mirroring directly over local Wi-Fi, with no cloud server.",
    },
    highlights: {
      pt: [
        "Conexão criptografada com pareamento por QR code e certificate pinning entre os dispositivos.",
        "Códigos 2FA copiados automaticamente no Mac e apagados da área de transferência depois de 2 minutos.",
        "Controle via ADB sem fio e scrcpy, com releases automáticos (.dmg e .apk) e testes dos dois lados.",
      ],
      en: [
        "Encrypted connection with QR-code pairing and certificate pinning between devices.",
        "2FA codes copied to the Mac automatically and cleared from the clipboard after 2 minutes.",
        "Wireless ADB and scrcpy control, with automated .dmg and .apk releases and tests on both sides.",
      ],
    },
    tech: ["Swift", "SwiftUI", "AppKit", "Kotlin", "Jetpack Compose", "Material 3", "ADB"],
    links: [
      { kind: "live", href: "https://mastersync-site.vercel.app", label: { pt: "Site", en: "Website" } },
      { kind: "code", href: "https://github.com/masterCorehub/masterSync", label: { pt: "Código", en: "Code" } },
      {
        kind: "download",
        href: "https://github.com/masterCorehub/masterSync/releases/latest",
        label: { pt: "Baixar release", en: "Download release" },
      },
    ],
    media: [
      {
        id: "tour",
        kind: "video",
        src: "/projects/mastersync/tour-escuro.mp4",
        poster: "/projects/mastersync/tour-escuro-poster.webp",
        width: 1000,
        height: 640,
        caption: { pt: "Tour pelas telas do app para Mac", en: "Tour of the Mac app" },
        alt: {
          pt: "Vídeo curto passando pelas telas do masterSync: visão geral, SMS, fotos, arquivos e apps",
          en: "Short video going through masterSync screens: overview, SMS, photos, files and apps",
        },
      },
      {
        id: "overview",
        kind: "image",
        src: "/projects/mastersync/visao-geral-escuro.webp",
        width: 1100,
        height: 816,
        caption: { pt: "Visão geral do celular conectado", en: "Overview of the connected phone" },
        alt: {
          pt: "Tela de visão geral do masterSync no macOS com o status do Android conectado",
          en: "masterSync overview screen on macOS showing the connected Android device",
        },
      },
      {
        id: "sms",
        kind: "image",
        src: "/projects/mastersync/sms-escuro.webp",
        width: 1100,
        height: 653,
        caption: { pt: "SMS lidos e respondidos no Mac", en: "SMS read and answered on the Mac" },
        alt: {
          pt: "Tela de leitura e envio de SMS do masterSync no macOS",
          en: "masterSync SMS reading and reply screen on macOS",
        },
      },
      {
        id: "files",
        kind: "image",
        src: "/projects/mastersync/arquivos-escuro.webp",
        width: 1100,
        height: 746,
        caption: { pt: "Arquivos do Android abertos no Mac", en: "Android files browsed from the Mac" },
        alt: {
          pt: "Navegador de arquivos do Android dentro do app do masterSync para macOS",
          en: "Android file browser inside the masterSync macOS app",
        },
      },
    ],
  },
  {
    slug: "brisa",
    name: "Brisa",
    platforms: ["macos"],
    plate: "#16211c",
    plateTone: "dark",
    context: { pt: "Projeto pessoal", en: "Personal project" },
    subtitle: {
      pt: "Foco, sons ambientes e rotinas na barra de menus do Mac",
      en: "Focus, ambient sound and routines in the Mac menu bar",
    },
    summary: {
      pt: "App nativo para macOS que junta sons ambientes, síntese de áudio em tempo real, timer Pomodoro com tela de pausa e rotinas que organizam as janelas. Funciona 100% local, sem conta e sem rastreamento.",
      en: "A native macOS app that combines ambient sound, real-time audio synthesis, a Pomodoro timer with a break screen and routines that arrange your windows. Fully local, with no account and no tracking.",
    },
    highlights: {
      pt: [
        "Ruídos coloridos e tons binaurais sintetizados em tempo real com AVFoundation, ao lado de gravações da natureza.",
        "Modos de trabalho que abrem apps, reposicionam janelas e escondem distrações com um clique.",
        "Integração com Atalhos, Siri, Spotlight, filtros de Foco, teclas de mídia e widgets de mesa.",
      ],
      en: [
        "Colored noise and binaural tones synthesized in real time with AVFoundation, alongside nature recordings.",
        "Work modes that open apps, arrange windows and hide distractions in one click.",
        "Integration with Shortcuts, Siri, Spotlight, Focus filters, media keys and desktop widgets.",
      ],
    },
    tech: ["Swift", "SwiftUI", "AVFoundation", "App Intents", "WidgetKit"],
    links: [
      { kind: "code", href: "https://github.com/masterCorehub/brisa", label: { pt: "Código", en: "Code" } },
      {
        kind: "download",
        href: "https://github.com/masterCorehub/brisa/releases/latest",
        label: { pt: "Baixar .dmg", en: "Download .dmg" },
      },
    ],
    media: [
      {
        id: "main",
        kind: "image",
        src: "/projects/brisa/brisa-main.webp",
        width: 1600,
        height: 1136,
        caption: { pt: "Biblioteca de sons e mixer", en: "Sound library and mixer" },
        alt: {
          pt: "Tela principal do Brisa no macOS com a biblioteca de sons ambientes",
          en: "Brisa main screen on macOS with the ambient sound library",
        },
      },
      {
        id: "break",
        kind: "image",
        src: "/projects/brisa/brisa-break-screen.webp",
        width: 1600,
        height: 1000,
        caption: { pt: "Tela de pausa do Pomodoro", en: "Pomodoro break screen" },
        alt: {
          pt: "Tela de pausa do timer Pomodoro do Brisa",
          en: "Brisa Pomodoro break screen",
        },
      },
      {
        id: "widget",
        kind: "video",
        src: "/projects/brisa/brisa-widget.mp4",
        poster: "/projects/brisa/brisa-widget-poster.webp",
        width: 852,
        height: 572,
        caption: { pt: "Widget de mesa interativo", en: "Interactive desktop widget" },
        alt: {
          pt: "Vídeo curto do widget de mesa do Brisa sendo usado no macOS",
          en: "Short video of the Brisa desktop widget in use on macOS",
        },
      },
    ],
  },
  {
    slug: "masterstudy",
    name: "masterStudy",
    platforms: ["web", "macos"],
    plate: "#211912",
    plateTone: "dark",
    context: { pt: "Projeto pessoal", en: "Personal project" },
    subtitle: {
      pt: "Organização de estudos offline-first, com IA rodando no seu computador",
      en: "Offline-first study planner, with AI running on your own computer",
    },
    summary: {
      pt: "Aplicação web e desktop (Electron) que reúne disciplinas, tarefas, hábitos, um leitor de PDF e EPUB e ferramentas de revisão espaçada com IA local via Ollama.",
      en: "A web and desktop (Electron) app that brings together courses, tasks, habits, a PDF and EPUB reader and spaced-repetition tools powered by local AI through Ollama.",
    },
    highlights: {
      pt: [
        "Corrigi falhas de sincronização com o Supabase que afetavam o registro de hábitos e a exclusão de disciplinas.",
        "Ajustei os testes E2E no Playwright e adicionei verificações de exportação e restauração de backups em JSON.",
        "Leitor de PDF e EPUB integrado a flashcards, guias de estudo gerados pelo Ollama e OCR de uma área da tela.",
      ],
      en: [
        "Fixed Supabase sync bugs that broke habit tracking and course deletion.",
        "Reworked the Playwright E2E tests and added checks for JSON backup export and restore.",
        "PDF and EPUB reader tied to flashcards, Ollama-generated study guides and screen-region OCR.",
      ],
    },
    tech: ["React", "JavaScript", "Vite", "Electron", "Supabase", "Ollama", "Playwright"],
    links: [
      { kind: "live", href: "https://master-study-three.vercel.app", label: { pt: "Abrir app", en: "Open app" } },
      { kind: "code", href: "https://github.com/masterCorehub/masterStudy", label: { pt: "Código", en: "Code" } },
    ],
    media: [
      {
        id: "demo",
        kind: "video",
        src: "/projects/masterstudy/demo.mp4",
        poster: "/projects/masterstudy/demo-poster.webp",
        width: 1280,
        height: 860,
        caption: { pt: "Criando tarefas e trocando de disciplina", en: "Creating tasks and switching courses" },
        alt: {
          pt: "Vídeo curto do masterStudy criando tarefas e navegando entre disciplinas",
          en: "Short video of masterStudy creating tasks and switching courses",
        },
      },
      {
        id: "today",
        kind: "image",
        src: "/projects/masterstudy/hoje.webp",
        width: 1280,
        height: 860,
        caption: { pt: "Painel do dia", en: "Today view" },
        alt: {
          pt: "Painel diário do masterStudy com tarefas, hábitos e agenda",
          en: "masterStudy daily dashboard with tasks, habits and schedule",
        },
      },
      {
        id: "reader",
        kind: "image",
        src: "/projects/masterstudy/leitor.webp",
        width: 1600,
        height: 1089,
        caption: { pt: "Leitor de PDF e EPUB", en: "PDF and EPUB reader" },
        alt: {
          pt: "Leitor de documentos com anotações do masterStudy",
          en: "masterStudy document reader with annotations",
        },
      },
      {
        id: "studio",
        kind: "image",
        src: "/projects/masterstudy/estudio.webp",
        width: 1280,
        height: 860,
        caption: { pt: "Estúdio de estudo com IA local", en: "Study studio with local AI" },
        alt: {
          pt: "Estúdio do masterStudy gerando material de estudo com IA local",
          en: "masterStudy studio generating study material with local AI",
        },
      },
    ],
  },
  {
    slug: "appetit",
    name: "Appetit",
    platforms: ["web"],
    plate: "#e6dac6",
    plateTone: "light",
    context: { pt: "Projeto acadêmico em equipe, UNIJUÍ", en: "Team academic project, UNIJUÍ" },
    subtitle: {
      pt: "Cardápio e acompanhamento de pedidos em tempo real",
      en: "Menu and live order tracking for a bistro",
    },
    summary: {
      pt: "Site de um bistrô francês fictício: o cliente navega pelo cardápio, monta o carrinho, envia o pedido e acompanha o preparo em tempo real.",
      en: "Website for a fictional French bistro: customers browse the menu, build a cart, place the order and follow its preparation in real time.",
    },
    highlights: {
      pt: [
        "Minha parte: integrei o checkout e o acompanhamento à API REST em Spring Boot e salvei o histórico no navegador.",
        "Status do pedido atualizado a cada 5 segundos, com uma linha do tempo do preparo.",
        "Nota 100 de acessibilidade no Lighthouse em desktop e celular, com trabalho em equipe por branches e pull requests.",
      ],
      en: [
        "My part: wired checkout and order tracking to the Spring Boot REST API and stored order history in the browser.",
        "Order status refreshed every 5 seconds, with a step-by-step preparation timeline.",
        "100 Lighthouse accessibility score on desktop and mobile, built as a team through branches and pull requests.",
      ],
    },
    tech: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "Spring Boot"],
    links: [
      { kind: "live", href: "https://appetit-liard.vercel.app", label: { pt: "Abrir site", en: "Open site" } },
      { kind: "code", href: "https://github.com/so-fmcs/appetit", label: { pt: "Código", en: "Code" } },
    ],
    media: [
      {
        id: "home",
        kind: "image",
        src: "/projects/appetit/home-desktop.webp",
        width: 1440,
        height: 900,
        caption: { pt: "Página inicial", en: "Home page" },
        alt: {
          pt: "Página inicial do Appetit no desktop com a fachada do bistrô",
          en: "Appetit desktop home page with the bistro storefront",
        },
      },
      {
        id: "mobile",
        kind: "image",
        src: "/projects/appetit/home-mobile.webp",
        width: 600,
        height: 1298,
        device: "phone",
        caption: { pt: "Versão para celular", en: "Mobile version" },
        alt: {
          pt: "Página inicial do Appetit na versão para celular",
          en: "Appetit home page on mobile",
        },
      },
      {
        id: "menu",
        kind: "image",
        src: "/projects/appetit/pratos-desktop.webp",
        width: 1440,
        height: 900,
        caption: { pt: "Cardápio", en: "Menu" },
        alt: {
          pt: "Página de cardápio do Appetit com categorias de pratos",
          en: "Appetit menu page with dish categories",
        },
      },
      {
        id: "order",
        kind: "image",
        src: "/projects/appetit/pedido-desktop.webp",
        width: 1440,
        height: 900,
        caption: { pt: "Checkout", en: "Checkout" },
        alt: {
          pt: "Tela de checkout e envio do pedido no Appetit",
          en: "Appetit checkout screen",
        },
      },
      {
        id: "tracking",
        kind: "image",
        src: "/projects/appetit/meus-pedidos-desktop.webp",
        width: 1440,
        height: 900,
        caption: { pt: "Acompanhamento dos pedidos", en: "Order tracking" },
        alt: {
          pt: "Histórico e status dos pedidos no Appetit",
          en: "Appetit order history and live status",
        },
      },
    ],
  },
  {
    slug: "nutritionistapi",
    name: "NutritionistAPI",
    platforms: ["backend"],
    plate: "#421529",
    plateTone: "dark",
    context: { pt: "Projeto pessoal", en: "Personal project" },
    subtitle: {
      pt: "API REST para gestão de consultórios de nutrição",
      en: "REST API for nutrition clinics",
    },
    summary: {
      pt: "A API reúne cadastro de pacientes, prontuário, histórico de medidas, planos alimentares versionados e um catálogo de alimentos. Cada consultório acessa os próprios registros. O projeto usa dados fictícios.",
      en: "The API covers patient registration, clinical records, measurement history, versioned meal plans, and a food catalog. Each clinic can access its own records. The project uses fictional data.",
    },
    highlights: {
      pt: [
        "Validei tokens JWT emitidos pelo Keycloak e apliquei permissões por papel e consultório, com trilha de auditoria.",
        "Modelei a publicação de planos alimentares com controle de concorrência e preservei o histórico das versões.",
        "Documentei as operações em OpenAPI e escrevi testes de integração com PostgreSQL via Testcontainers.",
      ],
      en: [
        "Validated JWTs issued by Keycloak and enforced clinic-level and role-based permissions, with an audit trail.",
        "Added concurrency controls to meal plan publishing and preserved version history.",
        "Documented the endpoints in OpenAPI and wrote PostgreSQL integration tests with Testcontainers.",
      ],
    },
    tech: ["Java", "Spring Boot", "PostgreSQL", "Keycloak", "OpenAPI", "Docker", "Testcontainers"],
    links: [
      { kind: "code", href: "https://github.com/alexandre-wayss/nutritionistapi", label: { pt: "Código", en: "Code" } },
      { kind: "docs", href: "https://github.com/alexandre-wayss/nutritionistapi/blob/main/openapi/openapi.yaml", label: { pt: "Especificação OpenAPI", en: "OpenAPI specification" } },
    ],
    media: [],
  },
];

export const extraProjects: ExtraProject[] = [
  {
    id: "java-exercises",
    name: "Java Exercises",
    description: {
      pt: "Exercícios documentados em Java 21, incluindo um terminal bancário e um simulador de investimentos com validação de entrada.",
      en: "Documented Java 21 exercises, including a banking CLI and an investment simulator with input validation.",
    },
    tech: ["Java 21", "OOP", "CLI"],
    href: "https://github.com/alexandre-wayss/java-exercises",
  },
  {
    id: "engineering-roadmap",
    name: "Engineering Roadmap",
    description: {
      pt: "Plano público de estudos com anotações práticas sobre Java, Linux, Docker, AWS e fundamentos de SRE.",
      en: "Public study plan with hands-on notes on Java, Linux, Docker, AWS and SRE fundamentals.",
    },
    tech: ["Java", "Linux", "Docker", "AWS", "SRE"],
    href: "https://github.com/alexandre-wayss/engineering-roadmap",
  },
];

export const stackGroups: StackGroup[] = [
  {
    id: "web",
    title: { pt: "Web", en: "Web" },
    items: [
      { name: "React", project: "masterstudy" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "JavaScript", project: "appetit" },
      { name: "Tailwind CSS", project: "appetit" },
      { name: "Vite", project: "masterstudy" },
    ],
  },
  {
    id: "native",
    title: { pt: "Nativo e desktop", en: "Native and desktop" },
    items: [
      { name: "Swift", project: "brisa" },
      { name: "SwiftUI", project: "mastersync" },
      { name: "Kotlin", project: "mastersync" },
      { name: "Jetpack Compose", project: "mastersync" },
      { name: "Electron", project: "masterstudy" },
    ],
  },
  {
    id: "data",
    title: { pt: "Dados e integração", en: "Data and integration" },
    items: [
      { name: "Supabase", project: "masterstudy" },
      { name: "Java", project: "nutritionistapi" },
      { name: "Spring Boot", project: "nutritionistapi" },
      { name: "PostgreSQL", project: "nutritionistapi" },
      { name: "SQLite e SQL" },
      { name: "APIs REST", project: "nutritionistapi" },
    ],
  },
  {
    id: "quality",
    title: { pt: "Qualidade e entrega", en: "Quality and delivery" },
    items: [
      { name: "Playwright", project: "masterstudy" },
      { name: "Git e GitHub", project: "appetit" },
      { name: "GitHub Actions", project: "mastersync" },
      { name: "Vercel", project: "appetit" },
      { name: "Lighthouse", project: "appetit" },
    ],
  },
];

export const currentlyStudying = ["Docker", "AWS", "SRE", "React", "Spring Boot"];

export const principles: Principle[] = [
  {
    title: {
      pt: "Corrigir a causa antes de enfeitar.",
      en: "Fix the cause before polishing.",
    },
    detail: {
      pt: "Reproduzo o erro e investigo sincronização, estado e contratos de API até entender a falha inteira.",
      en: "I reproduce the bug and dig into sync, state and API contracts until the whole failure makes sense.",
    },
  },
  {
    title: {
      pt: "Teste automatizado dá coragem para mudar.",
      en: "Automated tests make change safe.",
    },
    detail: {
      pt: "De testes unitários a fluxos E2E no Playwright, garanto que backup, checkout e integrações continuem funcionando.",
      en: "From unit tests to Playwright E2E flows, I make sure backups, checkout and integrations keep working.",
    },
  },
  {
    title: {
      pt: "Produto pronto inclui o empacotamento.",
      en: "Finished software includes shipping it.",
    },
    detail: {
      pt: "README claro, capturas reais, acessibilidade medida e releases automáticos fazem parte da entrega.",
      en: "A clear README, real screenshots, measured accessibility and automated releases are part of the job.",
    },
  },
];

export const timeline: TimelineEntry[] = [
  {
    period: { pt: "2020–2023", en: "2020–2023" },
    title: {
      pt: "Técnico em Informática para Internet",
      en: "IT technician, Web Development",
    },
    org: "CTISM/UFSM",
    detail: {
      pt: "Base prática em desenvolvimento web, lógica de programação, bancos de dados e projetos completos.",
      en: "Hands-on grounding in web development, programming logic, databases and complete projects.",
    },
  },
  {
    period: { pt: "2023–hoje", en: "2023–now" },
    title: {
      pt: "Bacharelado em Ciência da Computação",
      en: "B.Sc. in Computer Science",
    },
    org: "UNIJUÍ",
    detail: {
      pt: "Estruturas de dados, engenharia de software, sistemas e projetos acadêmicos em equipe.",
      en: "Data structures, software engineering, systems and team academic projects.",
    },
  },
  {
    period: { pt: "2026", en: "2026" },
    title: {
      pt: "Apps públicos para web, macOS e Android",
      en: "Public apps for web, macOS and Android",
    },
    org: "masterCorehub, so-fmcs",
    detail: {
      pt: "Lancei e mantenho o masterSync, o Brisa e o masterStudy com releases públicos e testes automatizados. Na UNIJUÍ, desenvolvi o Appetit em equipe.",
      en: "Launched and maintain masterSync, Brisa and masterStudy with public releases and automated tests. At UNIJUÍ, built Appetit as part of a team.",
    },
  },
  {
    period: { pt: "Agora", en: "Now" },
    title: {
      pt: "Procurando estágio em desenvolvimento",
      en: "Looking for a software engineering internship",
    },
    org: "Web, mobile, desktop",
    detail: {
      pt: "Pronto para contribuir em um time com React, apps nativos, APIs REST e testes, enquanto aprofundo Java, backend e cloud.",
      en: "Ready to contribute to a team with React, native apps, REST APIs and testing, while going deeper into Java, backend and cloud.",
    },
    current: true,
  },
];
