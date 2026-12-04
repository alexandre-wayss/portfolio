import type { Locale } from "./types";

/** Interface copy for the Wayss.stack workspace (menus, desk, radio, easter eggs). */
export interface StackUi {
  app: string;
  menus: { file: string; edit: string; card: string; go: string; view: string };
  file: { resume: string; github: string; linkedin: string };
  edit: { copyEmail: string; copied: string };
  view: { light: string; auto: string; day: string; night: string; bitmode: string };
  go: { prev: string; next: string };
  aboutTitle: string;
  aboutBody: string[];
  phases: Record<"amanhecer" | "dia" | "entardecer" | "noite" | "madrugada", string>;
  cardOf: (n: number, total: number) => string;
  lastCard: string;
  nextCard: string;
  keysHint: string;
  prevCardLabel: string;
  nextCardLabel: string;
  place: string;
  session: (machine: string) => string;
  radio: {
    title: string;
    play: string;
    pause: string;
    dayStation: string;
    nightStation: string;
    synth: string;
    layers: Record<"piano" | "batida" | "vinil" | "chuva" | "teclado", string>;
    volume: string;
    live: string;
    layersLabel: string;
  };
  desk: {
    terminal: string;
    tape: string;
    readme: string;
    trash: string;
    note: string;
    noteBody: string;
    rain: string;
    coffee: string;
    ticketTitle: string;
    ticket: Array<[string, string]>;
  };
  trash: { title: string; empty: string; intro: string; items: string[] };
  terminal: {
    title: string;
    studying: string;
    roadmap: string;
    roadmapHint: string;
    inputLabel: string;
    typeHelp: string;
    help: string[];
    notFound: (cmd: string) => string;
    opening: (what: string) => string;
    hire: string[];
    whoami: string;
    coffee: string;
  };
  projects: {
    getInfo: string;
    kind: string;
    platforms: string;
    video: string;
    screenOf: (i: number, n: number) => string;
    showScreen: (caption: string) => string;
    also: string;
    items: (n: number) => string;
    name: string;
    description: string;
    tags: string;
  };
  contact: { lastCard: string; backHome: string; download: string };
  dock: { resume: string; radio: string; spotlight: string };
  spotlight: { radioOn: string; radioOff: string; bitmode: string; dayMode: string; nightMode: string; viewGroup: string };
}

export const ui: Record<Locale, StackUi> = {
  pt: {
    app: "Wayss.stack",
    menus: { file: "Arquivo", edit: "Editar", card: "Cartão", go: "Ir", view: "Visualizar" },
    file: { resume: "Baixar currículo (PDF)", github: "Abrir GitHub", linkedin: "Abrir LinkedIn" },
    edit: { copyEmail: "Copiar e-mail", copied: "E-mail copiado" },
    view: {
      light: "Luz da mesa",
      auto: "Automática (pela hora)",
      day: "Sempre dia",
      night: "Sempre madrugada",
      bitmode: "Voltar para 1987",
    },
    go: { prev: "Cartão anterior", next: "Próximo cartão" },
    aboutTitle: "Sobre o Wayss.stack",
    aboutBody: [
      "Wayss.stack, versão 2026.",
      "Uma pilha de cartões feita à mão por Alexandre Wayss em Ijuí, RS.",
      "Inspirada no HyperCard (1987), no Mac clássico e em madrugadas de código.",
      "Feita com Next.js, TypeScript e Tailwind CSS. Ícones desenhados pixel a pixel, música sintetizada no seu navegador.",
    ],
    phases: { amanhecer: "amanhecer", dia: "dia", entardecer: "entardecer", noite: "noite", madrugada: "madrugada" },
    cardOf: (n, total) => `Cartão ${n} de ${total}`,
    lastCard: "último cartão",
    nextCard: "próximo",
    keysHint: "role, use ← → ou ⌘K",
    prevCardLabel: "Cartão anterior",
    nextCardLabel: "Próximo cartão",
    place: "Ijuí, RS",
    session: (machine) => `Máquina ${machine}`,
    radio: {
      title: "Rádio lo-fi",
      play: "Tocar rádio lo-fi",
      pause: "Pausar rádio lo-fi",
      dayStation: "Fim de tarde, Ijuí",
      nightStation: "Madrugada no café",
      synth: "sintetizado aqui, agora",
      layers: { piano: "piano", batida: "batida", vinil: "vinil", chuva: "chuva", teclado: "teclado" },
      volume: "Volume",
      live: "lo-fi ao vivo",
      layersLabel: "Camadas",
    },
    desk: {
      terminal: "Terminal",
      tape: "fita.lofi",
      readme: "Leia-me",
      trash: "Lixeira",
      note: "lembrete.txt",
      noteBody: "Aceito café, bugs difíceis e estágio em desenvolvimento.",
      rain: "chuva lá fora",
      coffee: "café nº 2",
      ticketTitle: "Cibercafé Wayss",
      ticket: [
        ["café coado", "×2"],
        ["pão de queijo", "×1"],
        ["wi-fi", "lofi-ate-tarde"],
        ["status", "codando"],
      ],
    },
    trash: {
      title: "Lixeira",
      empty: "Esvaziar",
      intro: "Bugs que eu já corrigi e joguei fora:",
      items: [
        "sync-do-supabase-perdendo-habitos.bug",
        "disciplina-que-nao-apagava.bug",
        "teste-e2e-instavel.flaky",
        "codigo-2fa-esquecido-no-clipboard.txt",
        "datas-de-formacao-trocadas.bug",
      ],
    },
    terminal: {
      title: "Terminal — alexandre@wayss: ~/ferramentas",
      studying: "estudando-agora.txt",
      roadmap: "roadmap-de-estudos",
      roadmapHint: "# abre o GitHub",
      inputLabel: "Comando do terminal",
      typeHelp: "digite help",
      help: [
        "help                 mostra esta ajuda",
        "ls                   lista os projetos",
        "open <projeto>       abre o cartão (ex.: open brisa)",
        "whoami               quem está do outro lado",
        "contato              vai para o último cartão",
        "cv                   baixa o currículo",
        "clear                limpa a tela",
      ],
      notFound: (cmd) => `zsh: comando não encontrado: ${cmd}. Tente help.`,
      opening: (what) => `abrindo ${what}…`,
      hire: [
        "[sudo] senha para recrutador: ********",
        "Permissão concedida. Enviando para o cartão de Contato…",
      ],
      whoami: "alexandre wayss · ciência da computação @ unijuí · 6º semestre · procurando estágio",
      coffee: "Preparando café… ☐☐☐☐ (é só um terminal, mas a intenção vale)",
    },
    projects: {
      getInfo: "Obter informações",
      kind: "Contexto",
      platforms: "Plataformas",
      video: "vídeo",
      screenOf: (i, n) => `${i} / ${n}`,
      showScreen: (caption) => `Mostrar: ${caption}`,
      also: "Também no GitHub",
      items: (n) => `${n} itens`,
      name: "Nome",
      description: "Descrição",
      tags: "Tipo",
    },
    contact: { lastCard: "Contato — último cartão", backHome: "Voltar ao Home", download: "Baixar" },
    dock: { resume: "Currículo (PDF)", radio: "Rádio lo-fi", spotlight: "Spotlight ⌘K" },
    spotlight: {
      radioOn: "Tocar rádio lo-fi",
      radioOff: "Pausar rádio lo-fi",
      bitmode: "Voltar para 1987",
      dayMode: "Luz: sempre dia",
      nightMode: "Luz: sempre madrugada",
      viewGroup: "Mesa",
    },
  },
  en: {
    app: "Wayss.stack",
    menus: { file: "File", edit: "Edit", card: "Card", go: "Go", view: "View" },
    file: { resume: "Download resume (PDF)", github: "Open GitHub", linkedin: "Open LinkedIn" },
    edit: { copyEmail: "Copy email", copied: "Email copied" },
    view: {
      light: "Desk light",
      auto: "Automatic (by the hour)",
      day: "Always day",
      night: "Always late night",
      bitmode: "Go back to 1987",
    },
    go: { prev: "Previous card", next: "Next card" },
    aboutTitle: "About Wayss.stack",
    aboutBody: [
      "Wayss.stack, version 2026.",
      "A stack of cards handmade by Alexandre Wayss in Ijuí, Brazil.",
      "Inspired by HyperCard (1987), the classic Mac and late-night coding.",
      "Built with Next.js, TypeScript and Tailwind CSS. Icons drawn pixel by pixel, music synthesized in your browser.",
    ],
    phases: { amanhecer: "dawn", dia: "day", entardecer: "dusk", noite: "night", madrugada: "late night" },
    cardOf: (n, total) => `Card ${n} of ${total}`,
    lastCard: "last card",
    nextCard: "next",
    keysHint: "scroll, use ← → or ⌘K",
    prevCardLabel: "Previous card",
    nextCardLabel: "Next card",
    place: "Ijuí, Brazil",
    session: (machine) => `Machine ${machine}`,
    radio: {
      title: "Lo-fi radio",
      play: "Play lo-fi radio",
      pause: "Pause lo-fi radio",
      dayStation: "Late afternoon, Ijuí",
      nightStation: "Late night at the café",
      synth: "synthesized here, now",
      layers: { piano: "piano", batida: "beat", vinil: "vinyl", chuva: "rain", teclado: "keys" },
      volume: "Volume",
      live: "live lo-fi",
      layersLabel: "Layers",
    },
    desk: {
      terminal: "Terminal",
      tape: "tape.lofi",
      readme: "Read Me",
      trash: "Trash",
      note: "reminder.txt",
      noteBody: "Will take coffee, hard bugs and a software internship.",
      rain: "rain outside",
      coffee: "coffee no. 2",
      ticketTitle: "Wayss Cybercafé",
      ticket: [
        ["drip coffee", "×2"],
        ["cheese bread", "×1"],
        ["wi-fi", "lofi-ate-tarde"],
        ["status", "coding"],
      ],
    },
    trash: {
      title: "Trash",
      empty: "Empty",
      intro: "Bugs I already fixed and threw away:",
      items: [
        "supabase-sync-losing-habits.bug",
        "course-that-would-not-delete.bug",
        "flaky-e2e-test.flaky",
        "2fa-code-left-on-clipboard.txt",
        "swapped-graduation-dates.bug",
      ],
    },
    terminal: {
      title: "Terminal — alexandre@wayss: ~/tools",
      studying: "studying-now.txt",
      roadmap: "study-roadmap",
      roadmapHint: "# opens GitHub",
      inputLabel: "Terminal command",
      typeHelp: "type help",
      help: [
        "help                 show this help",
        "ls                   list the projects",
        "open <project>       open its card (e.g. open brisa)",
        "whoami               who is on the other side",
        "contact              jump to the last card",
        "cv                   download the resume",
        "clear                clear the screen",
      ],
      notFound: (cmd) => `zsh: command not found: ${cmd}. Try help.`,
      opening: (what) => `opening ${what}…`,
      hire: [
        "[sudo] password for recruiter: ********",
        "Permission granted. Sending you to the Contact card…",
      ],
      whoami: "alexandre wayss · computer science @ unijuí · 6th semester · looking for an internship",
      coffee: "Brewing coffee… ☐☐☐☐ (it is only a terminal, but it's the thought that counts)",
    },
    projects: {
      getInfo: "Get info",
      kind: "Context",
      platforms: "Platforms",
      video: "video",
      screenOf: (i, n) => `${i} / ${n}`,
      showScreen: (caption) => `Show: ${caption}`,
      also: "Also on GitHub",
      items: (n) => `${n} items`,
      name: "Name",
      description: "Description",
      tags: "Kind",
    },
    contact: { lastCard: "Contact — last card", backHome: "Back to Home", download: "Download" },
    dock: { resume: "Resume (PDF)", radio: "Lo-fi radio", spotlight: "Spotlight ⌘K" },
    spotlight: {
      radioOn: "Play lo-fi radio",
      radioOff: "Pause lo-fi radio",
      bitmode: "Go back to 1987",
      dayMode: "Light: always day",
      nightMode: "Light: always late night",
      viewGroup: "Desk",
    },
  },
};

/** Card order of the stack; ids are the section anchors. */
export const CARD_IDS = [
  "top",
  "project-mastersync",
  "project-brisa",
  "project-masterstudy",
  "project-appetit",
  "project-nutritionistapi",
  "stack",
  "trajetoria",
  "contato",
] as const;
