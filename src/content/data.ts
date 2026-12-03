import type {
  ExtraProject,
  Locale,
  Principle,
  Project,
  ProofMetric,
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

export const dictionary: Record<Locale, SiteDictionary> = {
  pt: {
    nav: {
      projects: "Projetos",
      stack: "Stack",
      journey: "Trajetória",
      contact: "Contato",
      resume: "Currículo",
      menu: "Abrir menu",
      closeMenu: "Fechar menu",
      commandHint: "Atalho rápido",
    },
    hero: {
      status: "Aberto a estágio em desenvolvimento",
      eyebrow: "Desenvolvedor · Web, macOS & Android",
      titleStart: "Construo produtos reais ",
      titleAccent: "da ideia à entrega.",
      subtitle:
        "Estudante do 6º semestre de Ciência da Computação na UNIJUÍ e técnico pelo CTISM/UFSM. Desenvolvo apps nativos e aplicações web em React integradas a APIs, com foco em acabamento, testes e distribuição.",
      primaryCta: "Explorar projetos",
      secondaryCta: "Baixar currículo",
      copyEmail: "Copiar e-mail",
      emailCopied: "E-mail copiado!",
      showcaseBadge: "Destaque · macOS + Android",
      showcaseCaption: "masterSync — controle local sem nuvem",
    },
    projectsSection: {
      eyebrow: "01 / PROJETOS",
      title: "Produtos publicados e código aberto",
      subtitle:
        "Projetos reais com telas capturadas em execução, releases públicos, testes automatizados e foco no que construí na prática.",
      filters: {
        all: "Todos",
        web: "Web",
        macos: "macOS",
        android: "Android",
      },
      alsoHeading: "Também no GitHub",
    },
    stackSection: {
      eyebrow: "02 / STACK & ARQUITETURA",
      title: "Ferramentas que uso para entregar",
      subtitle:
        "Da interface reativa ao empacotamento nativo e CI/CD. Clique em uma tecnologia destacada para ir direto ao projeto em que ela roda.",
      projectHint: "Ver no projeto",
      deepeningTitle: "Aprofundando agora",
      deepeningCta: "Ver roadmap no GitHub",
    },
    journeySection: {
      eyebrow: "03 / TRAJETÓRIA & ABORDAGEM",
      title: "Base técnica sólida e prática constante",
      bio: "Comecei programando para a web no ensino técnico pelo CTISM/UFSM, segui para Ciência da Computação na UNIJUÍ e transformei estudos em produtos reais — mantendo apps desktop, mobile e web com releases automatizados e código público.",
      principlesTitle: "Como eu trabalho",
      timelineTitle: "Linha do tempo",
    },
    contactSection: {
      eyebrow: "04 / CONTATO",
      availability: "Disponível para estágio em desenvolvimento",
      title: "Vamos construir algo juntos?",
      subtitle:
        "Se você procura alguém com base sólida, autonomia para investigar bugs e capricho do código à entrega final, me chama por aqui.",
      emailLabel: "E-mail direto",
      copyAction: "Copiar",
      copiedAction: "Copiado",
      sendEmail: "Enviar e-mail",
      resumeLabel: "Currículo em PDF",
      resumeMeta: "1 página · atualizado",
    },
    commandPalette: {
      placeholder: "Ir para seção, abrir projeto ou copiar contato...",
      empty: "Nenhum comando encontrado.",
      sectionsGroup: "Seções",
      projectsGroup: "Projetos",
      actionsGroup: "Ações rápidas",
      copyEmail: "Copiar e-mail de contato",
      emailCopiedToast: "Copiado para a área de transferência",
      downloadResume: "Baixar currículo (PDF)",
      switchLanguage: "Switch to English (EN)",
      openCode: "Código no GitHub",
      openLive: "Abrir no ar",
      shortcutHint: "↑↓ navegar · Enter selecionar · Esc fechar",
    },
    footer: {
      builtWith: "Desenvolvido com Next.js, TypeScript, Tailwind CSS e Framer Motion.",
      backToTop: "Voltar ao topo",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      stack: "Stack",
      journey: "Journey",
      contact: "Contact",
      resume: "Resume",
      menu: "Open menu",
      closeMenu: "Close menu",
      commandHint: "Quick palette",
    },
    hero: {
      status: "Open to software engineering internships",
      eyebrow: "Developer · Web, macOS & Android",
      titleStart: "Building real products ",
      titleAccent: "from idea to release.",
      subtitle:
        "6th-semester Computer Science student at UNIJUÍ and CTISM/UFSM IT technician. I build native macOS/Android apps, React web applications, and API integrations with automated testing and clean delivery.",
      primaryCta: "Explore projects",
      secondaryCta: "Download resume",
      copyEmail: "Copy email",
      emailCopied: "Email copied!",
      showcaseBadge: "Featured · macOS + Android",
      showcaseCaption: "masterSync — local-first device sync",
    },
    projectsSection: {
      eyebrow: "01 / PROJECTS",
      title: "Shipped products & open source",
      subtitle:
        "Real applications with live captures, public releases, automated tests, and clear ownership of what I built.",
      filters: {
        all: "All",
        web: "Web",
        macos: "macOS",
        android: "Android",
      },
      alsoHeading: "Also on GitHub",
    },
    stackSection: {
      eyebrow: "02 / STACK & ARCHITECTURE",
      title: "Tools I use to ship",
      subtitle:
        "From reactive web interfaces to native packaging and CI/CD. Click a linked technology to jump directly to the project using it.",
      projectHint: "View project",
      deepeningTitle: "Currently deepening",
      deepeningCta: "View roadmap on GitHub",
    },
    journeySection: {
      eyebrow: "03 / JOURNEY & APPROACH",
      title: "Strong fundamentals and consistent shipping",
      bio: "I started building for the web during my technical degree at CTISM/UFSM, moved into Computer Science at UNIJUÍ, and turned side projects into shipped software across desktop, mobile, and web.",
      principlesTitle: "How I work",
      timelineTitle: "Timeline",
    },
    contactSection: {
      eyebrow: "04 / CONTACT",
      availability: "Open to software engineering internships",
      title: "Let's build something together?",
      subtitle:
        "If you're looking for an intern who cares about root-cause debugging, readable code, automated tests, and polished user experience, reach out anytime.",
      emailLabel: "Direct email",
      copyAction: "Copy",
      copiedAction: "Copied",
      sendEmail: "Send email",
      resumeLabel: "Resume PDF",
      resumeMeta: "1 page · up to date",
    },
    commandPalette: {
      placeholder: "Jump to section, open project, or copy contact...",
      empty: "No matching command.",
      sectionsGroup: "Sections",
      projectsGroup: "Projects",
      actionsGroup: "Quick actions",
      copyEmail: "Copy contact email",
      emailCopiedToast: "Copied to clipboard",
      downloadResume: "Download resume (PDF)",
      switchLanguage: "Mudar para Português (PT)",
      openCode: "GitHub repository",
      openLive: "Open live site",
      shortcutHint: "↑↓ navigate · Enter select · Esc close",
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
      backToTop: "Back to top",
    },
  },
};

export const proofMetrics: ProofMetric[] = [
  {
    value: "4",
    label: {
      pt: "Produtos públicos no GitHub",
      en: "Public products on GitHub",
    },
  },
  {
    value: "Web · Mac · Android",
    label: {
      pt: "Entrega web e nativa multiplataforma",
      en: "Cross-platform web & native delivery",
    },
  },
  {
    value: "100",
    label: {
      pt: "Acessibilidade no Lighthouse (Appetit)",
      en: "Lighthouse Accessibility score (Appetit)",
    },
  },
  {
    value: "CI/CD",
    label: {
      pt: "Releases .dmg/.apk e testes E2E",
      en: ".dmg/.apk releases & E2E tests",
    },
  },
];

export const projects: Project[] = [
  {
    slug: "mastersync",
    index: "01",
    name: "masterSync",
    platforms: ["macos", "android"],
    frameType: "macos",
    frameTitle: "masterSync · macOS + Android",
    subtitle: {
      pt: "Seu Android integrado ao Mac pela rede local",
      en: "Your Android integrated into macOS over local Wi-Fi",
    },
    summary: {
      pt: "Dois apps nativos — um para macOS e outro para Android — que sincronizam notificações, SMS, fotos, arquivos, área de transferência e espelhamento de tela direto pela rede local, sem nuvem.",
      en: "Two native apps — macOS and Android — that sync notifications, SMS, photos, files, clipboard, and interactive screen mirroring directly over local Wi-Fi with zero cloud servers.",
    },
    highlights: {
      pt: [
        "Conexão criptografada com pareamento por QR code e certificate pinning entre os dispositivos.",
        "Códigos 2FA copiados automaticamente no Mac e removidos da área de transferência após 2 minutos.",
        "Controle via ADB sem fio e scrcpy com releases automáticos (.dmg e .apk) e suíte de testes nos dois lados.",
      ],
      en: [
        "Encrypted local connection with QR-code pairing and TLS certificate pinning between devices.",
        "2FA codes synced to macOS clipboard and automatically cleared after 2 minutes for security.",
        "Wireless ADB + scrcpy control with automated .dmg and .apk releases and tests on both platforms.",
      ],
    },
    tech: ["Swift", "SwiftUI", "AppKit", "Kotlin", "Jetpack Compose", "Material 3", "ADB"],
    links: [
      {
        kind: "live",
        href: "https://mastersync-site.vercel.app",
        label: { pt: "Site", en: "Website" },
      },
      {
        kind: "code",
        href: "https://github.com/masterCorehub/masterSync",
        label: { pt: "Código", en: "Code" },
      },
      {
        kind: "download",
        href: "https://github.com/masterCorehub/masterSync/releases/latest",
        label: { pt: "Baixar release", en: "Download release" },
      },
    ],
    media: [
      {
        id: "tour",
        src: "/projects/mastersync/tour-escuro.gif",
        tabLabel: { pt: "Tour animado", en: "Live tour" },
        alt: {
          pt: "Demonstração animada das telas do masterSync: visão geral, SMS, fotos, arquivos e apps",
          en: "Animated tour of masterSync screens: overview, SMS, photos, files, and apps",
        },
      },
      {
        id: "overview",
        src: "/projects/mastersync/visao-geral-escuro.webp",
        tabLabel: { pt: "Visão geral", en: "Overview" },
        alt: {
          pt: "Tela de visão geral do masterSync no macOS mostrando status do dispositivo Android conectado",
          en: "masterSync macOS overview screen showing connected Android device status",
        },
      },
      {
        id: "sms",
        src: "/projects/mastersync/sms-escuro.webp",
        tabLabel: { pt: "Mensagens SMS", en: "SMS" },
        alt: {
          pt: "Interface de leitura e envio de SMS no macOS pelo masterSync",
          en: "masterSync macOS SMS reading and reply interface",
        },
      },
      {
        id: "files",
        src: "/projects/mastersync/arquivos-escuro.webp",
        tabLabel: { pt: "Arquivos", en: "Files" },
        alt: {
          pt: "Navegador de arquivos do Android dentro do app macOS do masterSync",
          en: "Android file browser inside the masterSync macOS app",
        },
      },
    ],
  },
  {
    slug: "brisa",
    index: "02",
    name: "Brisa",
    platforms: ["macos"],
    frameType: "macos",
    frameTitle: "Brisa · macOS Native",
    subtitle: {
      pt: "Foco, sons ambientes e rotinas na barra de menus",
      en: "Focus, ambient soundscapes, and routines in the macOS menu bar",
    },
    summary: {
      pt: "Aplicativo nativo para macOS que combina sons ambientes, síntese de áudio em tempo real, timer Pomodoro com tela de pausa e automação de janelas — 100% local, sem conta ou rastreamento.",
      en: "Native macOS app combining ambient soundscapes, real-time audio synthesis, a Pomodoro timer with break screen, and workspace window routines — 100% local with no accounts or tracking.",
    },
    highlights: {
      pt: [
        "Ruídos coloridos e tons binaurais sintetizados em tempo real via AVFoundation, além de gravações naturais.",
        "Modos de trabalho que abrem apps, reposicionam janelas e reduzem distrações em um clique.",
        "Integração nativa com Atalhos, Siri, Spotlight, filtros de Foco, teclas de mídia e widgets de mesa.",
      ],
      en: [
        "Real-time synthesized colored noise and binaural beats using AVFoundation alongside natural recordings.",
        "Workspace modes that launch apps, arrange windows, and hide distractions in a single click.",
        "Native integration with Shortcuts, Siri, Spotlight, Focus filters, media keys, and desktop widgets.",
      ],
    },
    tech: ["Swift", "SwiftUI", "AVFoundation", "App Intents", "macOS"],
    links: [
      {
        kind: "code",
        href: "https://github.com/masterCorehub/brisa",
        label: { pt: "Código", en: "Code" },
      },
      {
        kind: "download",
        href: "https://github.com/masterCorehub/brisa/releases/latest",
        label: { pt: "Baixar .dmg", en: "Download .dmg" },
      },
    ],
    media: [
      {
        id: "main",
        src: "/projects/brisa/brisa-main.webp",
        tabLabel: { pt: "Biblioteca de sons", en: "Sound mixer" },
        alt: {
          pt: "Tela principal do Brisa no macOS com controles de sons ambientes e mixagem",
          en: "Brisa main macOS screen showing ambient sound library and mixer controls",
        },
      },
      {
        id: "break",
        src: "/projects/brisa/brisa-break-screen.webp",
        tabLabel: { pt: "Tela de pausa", en: "Break screen" },
        alt: {
          pt: "Tela de pausa do timer Pomodoro no Brisa",
          en: "Brisa Pomodoro break screen overlay",
        },
      },
      {
        id: "widget",
        src: "/projects/brisa/brisa-widget.gif",
        tabLabel: { pt: "Widget interativo", en: "Desktop widget" },
        alt: {
          pt: "Demonstração animada do widget de mesa do Brisa no macOS",
          en: "Animated preview of the Brisa macOS desktop widget",
        },
      },
    ],
  },
  {
    slug: "masterstudy",
    index: "03",
    name: "masterStudy",
    platforms: ["web", "macos"],
    frameType: "browser",
    frameTitle: "master-study-three.vercel.app",
    subtitle: {
      pt: "Organização de estudos offline-first com IA local",
      en: "Offline-first study workspace with local AI",
    },
    summary: {
      pt: "Aplicação web e desktop (Electron) que reúne disciplinas, tarefas, hábitos, leitor de PDF/EPUB e ferramentas de revisão espaçada com IA rodando localmente via Ollama.",
      en: "Web and Electron desktop application unifying courses, tasks, habits, PDF/EPUB reader, and spaced-repetition tools powered by local AI via Ollama.",
    },
    highlights: {
      pt: [
        "Corrigi falhas de sincronização com Supabase que afetavam o registro de hábitos e a exclusão de disciplinas.",
        "Ajustei testes E2E no Playwright e adicionei verificações de exportação e restauração de backups JSON.",
        "Leitor de PDF/EPUB integrado com flashcards, guias de estudo via Ollama e OCR de área da tela no desktop.",
      ],
      en: [
        "Fixed Supabase sync bugs affecting habit tracking and course deletion.",
        "Expanded Playwright E2E test coverage and added validation for JSON backup export and restore.",
        "Integrated PDF/EPUB reader, Ollama-generated flashcards, and desktop screen-region OCR shortcuts.",
      ],
    },
    tech: ["React", "JavaScript", "Vite", "Electron", "Supabase", "Ollama", "Playwright"],
    links: [
      {
        kind: "live",
        href: "https://master-study-three.vercel.app",
        label: { pt: "Abrir app", en: "Open app" },
      },
      {
        kind: "code",
        href: "https://github.com/masterCorehub/masterStudy",
        label: { pt: "Código", en: "Code" },
      },
    ],
    media: [
      {
        id: "demo",
        src: "/projects/masterstudy/demo.gif",
        tabLabel: { pt: "Demo rápida", en: "Quick demo" },
        alt: {
          pt: "Demonstração animada do masterStudy criando tarefas e navegando entre disciplinas",
          en: "Animated demo of masterStudy creating tasks and switching courses",
        },
      },
      {
        id: "today",
        src: "/projects/masterstudy/hoje.webp",
        tabLabel: { pt: "Painel Hoje", en: "Today view" },
        alt: {
          pt: "Painel diário do masterStudy com tarefas, hábitos e cronograma",
          en: "masterStudy daily dashboard with tasks, habits, and schedule",
        },
      },
      {
        id: "reader",
        src: "/projects/masterstudy/leitor.webp",
        tabLabel: { pt: "Leitor PDF/EPUB", en: "PDF/EPUB reader" },
        alt: {
          pt: "Leitor de documentos e anotações do masterStudy",
          en: "masterStudy document reader and annotation view",
        },
      },
      {
        id: "studio",
        src: "/projects/masterstudy/estudio.webp",
        tabLabel: { pt: "Estúdio IA", en: "AI studio" },
        alt: {
          pt: "Estúdio de estudos com geração local por IA no masterStudy",
          en: "masterStudy local AI study generation studio",
        },
      },
    ],
  },
  {
    slug: "appetit",
    index: "04",
    name: "Appetit",
    platforms: ["web"],
    frameType: "browser",
    frameTitle: "appetit-liard.vercel.app",
    subtitle: {
      pt: "Cardápio e acompanhamento de pedidos em tempo real",
      en: "French bistro menu and live order tracking",
    },
    summary: {
      pt: "Projeto acadêmico em equipe de um bistrô francês fictício: o cliente navega pelo cardápio, monta o carrinho, envia o pedido e acompanha o preparo em tempo real.",
      en: "Team academic web application for a French bistro: browse dishes, build a cart, submit orders, and track kitchen status in real time.",
    },
    highlights: {
      pt: [
        "Minha entrega: integração do checkout e acompanhamento com a API REST em Spring Boot e histórico salvo no navegador.",
        "Atualização automática do status do pedido a cada 5 segundos com linha do tempo de preparo.",
        "Nota 100 de acessibilidade no Lighthouse em desktop e mobile, com fluxo em equipe via branches e Pull Requests.",
      ],
      en: [
        "My ownership: integrated checkout and order tracking with the Spring Boot REST API and implemented browser order history.",
        "Live order status polling every 5 seconds with a step-by-step preparation timeline.",
        "Achieved 100 Lighthouse Accessibility on desktop and mobile while collaborating via Git branches and Pull Requests.",
      ],
    },
    tech: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "Spring Boot"],
    links: [
      {
        kind: "live",
        href: "https://appetit-liard.vercel.app",
        label: { pt: "Site no ar", en: "Live site" },
      },
      {
        kind: "code",
        href: "https://github.com/so-fmcs/appetit",
        label: { pt: "Código", en: "Code" },
      },
    ],
    media: [
      {
        id: "home",
        src: "/projects/appetit/home-desktop.webp",
        tabLabel: { pt: "Home + Mobile", en: "Home + Mobile" },
        alt: {
          pt: "Página inicial do Appetit no desktop com fachada de bistrô e carrossel de pratos",
          en: "Appetit desktop homepage featuring bistro storefront and dish carousel",
        },
        mobileOverlaySrc: "/projects/appetit/home-mobile.webp",
        mobileOverlayAlt: {
          pt: "Versão mobile responsiva da página inicial do Appetit",
          en: "Responsive mobile view of the Appetit homepage",
        },
      },
      {
        id: "menu",
        src: "/projects/appetit/pratos-desktop.webp",
        tabLabel: { pt: "Cardápio", en: "Menu" },
        alt: {
          pt: "Página de cardápio do Appetit com categorias e pratos",
          en: "Appetit menu page with dish categories",
        },
      },
      {
        id: "order",
        src: "/projects/appetit/pedido-desktop.webp",
        tabLabel: { pt: "Checkout", en: "Checkout" },
        alt: {
          pt: "Tela de checkout e envio de pedido do Appetit",
          en: "Appetit order checkout screen",
        },
      },
      {
        id: "tracking",
        src: "/projects/appetit/meus-pedidos-desktop.webp",
        tabLabel: { pt: "Meus pedidos", en: "Order history" },
        alt: {
          pt: "Histórico e acompanhamento de status dos pedidos no Appetit",
          en: "Appetit order history and live status tracking",
        },
      },
    ],
  },
];

export const extraProjects: ExtraProject[] = [
  {
    id: "java-exercises",
    name: "Java Exercises",
    description: {
      pt: "Exercícios documentados em Java 21, incluindo terminal bancário e simulador de investimentos com validação de entrada.",
      en: "Documented Java 21 programming exercises, including a banking CLI and an investment simulator with input validation.",
    },
    tech: ["Java 21", "OOP", "CLI"],
    href: "https://github.com/alexandre-wayss/java-exercises",
    label: { pt: "Ver repositório", en: "View repository" },
  },
  {
    id: "engineering-roadmap",
    name: "Engineering Roadmap",
    description: {
      pt: "Plano público de estudos e anotações práticas sobre Java, Linux, Docker, AWS e fundamentos de SRE.",
      en: "Public study roadmap and hands-on notes covering Java, Linux, Docker, AWS, and SRE fundamentals.",
    },
    tech: ["Java", "Linux", "Docker", "AWS", "SRE"],
    href: "https://github.com/alexandre-wayss/engineering-roadmap",
    label: { pt: "Ver roadmap", en: "View roadmap" },
  },
];

export const stackGroups: StackGroup[] = [
  {
    id: "web",
    icon: "globe",
    title: { pt: "Web & Frontend", en: "Web & Frontend" },
    description: {
      pt: "Interfaces acessíveis, tipadas e responsivas com foco em performance e clareza.",
      en: "Accessible, typed, and responsive interfaces focused on speed and clarity.",
    },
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
    icon: "laptop",
    title: { pt: "Apps Nativos & Desktop", en: "Native & Desktop" },
    description: {
      pt: "Experiências nativas no ecossistema Apple, Android e desktop empacotado.",
      en: "Native experiences across macOS, Android, and packaged desktop software.",
    },
    items: [
      { name: "Swift", project: "brisa" },
      { name: "SwiftUI", project: "mastersync" },
      { name: "Kotlin", project: "mastersync" },
      { name: "Jetpack Compose", project: "mastersync" },
      { name: "Electron", project: "masterstudy" },
    ],
  },
  {
    id: "backend",
    icon: "database",
    title: { pt: "Dados & Integração", en: "Data & Integration" },
    description: {
      pt: "Consumo de APIs REST, persistência local, autenticação e sincronização.",
      en: "Consuming REST APIs, local persistence, authentication, and sync.",
    },
    items: [
      { name: "Supabase", project: "masterstudy" },
      { name: "SQLite / SQL" },
      { name: "APIs REST", project: "appetit" },
    ],
  },
  {
    id: "quality",
    icon: "shield",
    title: { pt: "Qualidade & Entrega", en: "Quality & Delivery" },
    description: {
      pt: "Testes automatizados, pipelines de build, releases e fluxo colaborativo.",
      en: "Automated testing, build pipelines, releases, and collaborative Git workflows.",
    },
    items: [
      { name: "Playwright E2E", project: "masterstudy" },
      { name: "Git & GitHub", project: "appetit" },
      { name: "GitHub Actions", project: "mastersync" },
      { name: "Vercel", project: "appetit" },
      { name: "Lighthouse A11y", project: "appetit" },
    ],
  },
];

export const currentlyDeepening = ["Java 21", "Linux", "Docker", "AWS", "SRE"];

export const principles: Principle[] = [
  {
    number: "01",
    title: {
      pt: "Corrigir a causa raiz antes de enfeitar.",
      en: "Fix the root cause before polishing.",
    },
    detail: {
      pt: "Antes de corrigir, reproduzo o erro e investigo sincronização, estado e contratos de API até entender o problema inteiro.",
      en: "Before fixing, I reproduce the bug and dig into sync, state, and API contracts until the whole failure mode makes sense.",
    },
  },
  {
    number: "02",
    title: {
      pt: "Teste automatizado dá confiança para mudar.",
      en: "Automated tests make iteration safe.",
    },
    detail: {
      pt: "De testes unitários a fluxos E2E com Playwright, garanto que backup, checkout e integrações continuem íntegros.",
      en: "From unit tests to Playwright E2E flows, I verify backups, checkouts, and integrations stay reliable.",
    },
  },
  {
    number: "03",
    title: {
      pt: "Produto acabado vai até o empacotamento.",
      en: "Finished software includes distribution.",
    },
    detail: {
      pt: "README claro, screenshots reais, acessibilidade medida e releases automáticos fazem parte da entrega.",
      en: "Clear READMEs, real screenshots, measured accessibility, and automated releases are part of shipping.",
    },
  },
];

export const timeline: TimelineEntry[] = [
  {
    period: { pt: "2020 — 2023", en: "2020 — 2023" },
    title: {
      pt: "Técnico em Informática para Internet",
      en: "IT Technician for Internet",
    },
    org: "CTISM · UFSM",
    detail: {
      pt: "Base prática em desenvolvimento web, lógica de programação, bancos de dados e projetos completos.",
      en: "Hands-on foundation in web development, programming fundamentals, databases, and full projects.",
    },
  },
  {
    period: { pt: "2023 — Atual", en: "2023 — Present" },
    title: {
      pt: "Bacharelado em Ciência da Computação",
      en: "B.Sc. in Computer Science",
    },
    org: "UNIJUÍ · 6º semestre",
    detail: {
      pt: "Aprofundamento em estruturas de dados, engenharia de software, sistemas e projetos acadêmicos em equipe.",
      en: "Deepening knowledge in data structures, software engineering, systems, and team academic projects.",
    },
  },
  {
    period: { pt: "2026", en: "2026" },
    title: {
      pt: "Apps públicos para Web, macOS e Android",
      en: "Public apps across Web, macOS & Android",
    },
    org: "masterCorehub · so-fmcs",
    detail: {
      pt: "Lancei e mantenho masterSync, Brisa e masterStudy com releases públicos e testes automatizados. Na UNIJUÍ, desenvolvi o Appetit em equipe.",
      en: "Shipped and maintain masterSync, Brisa, and masterStudy with public releases and automated tests. At UNIJUÍ, built Appetit as part of a team.",
    },
  },
  {
    period: { pt: "Agora", en: "Now" },
    title: {
      pt: "Buscando estágio em desenvolvimento",
      en: "Seeking a software engineering internship",
    },
    org: "Web · Mobile · Desktop",
    detail: {
      pt: "Pronto para contribuir em times reais com React, apps nativos, integração com APIs REST e testes, enquanto aprofundo Java, backend e cloud.",
      en: "Ready to contribute on real teams with React, native apps, REST API integration, and testing, while deepening Java, backend, and cloud.",
    },
    current: true,
  },
];
