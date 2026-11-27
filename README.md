# Portfólio — Alexandre Wayss

Portfólio pessoal de **Alexandre Wayss**, estudante do 6º semestre de Ciência da Computação na UNIJUÍ e técnico em Informática para Internet pelo CTISM/UFSM, aberto a oportunidades de estágio em desenvolvimento.

## Visão geral

- **Estética Precision Dark**: fundo grafite profundo (`#09090B`), superfícies em camadas com bordas `1px`, destaque crimson (`#FF453A`) e molduras de janela macOS/browser para telas e GIFs reais dos projetos.
- **Bilíngue (PT-BR / EN)**: alternância instantânea no topo com persistência em `localStorage` e atualização de `<html lang>`.
- **Paleta de comandos (`⌘K` / `Ctrl+K`)**: navegação rápida por seções, projetos, cópia de e-mail, download de currículo e troca de idioma.
- **Projetos em destaque**:
  - **masterSync** — integração local entre Android e macOS (Swift, SwiftUI, Kotlin, Jetpack Compose)
  - **Brisa** — foco, sons ambientes sintetizados e Pomodoro no macOS (Swift, SwiftUI, AVFoundation)
  - **masterStudy** — organização de estudos offline-first com IA local (React, Electron, Supabase, Ollama, Playwright)
  - **Appetit** — cardápio e acompanhamento de pedidos em tempo real (React, Tailwind CSS, Spring Boot)

## Stack

- **Framework:** Next.js (App Router, static export via `output: 'export'`)
- **Linguagem:** TypeScript (strict)
- **Estilização:** Tailwind CSS v4
- **Animações e ícones:** Framer Motion, Lucide React
- **Testes:** Vitest, Testing Library, Playwright

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Verificação e testes

```bash
npm run lint    # Verificação de lint (ESLint + Next.js)
npm test        # Testes unitários e de componentes (Vitest)
npm run build   # Build estático em out/
npm run e2e     # Testes end-to-end em desktop e mobile (Playwright)
```
