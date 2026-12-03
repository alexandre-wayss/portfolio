# Portfólio — Alexandre Wayss

Portfólio pessoal de **Alexandre Wayss**, estudante do 6º semestre de Ciência da Computação na UNIJUÍ e técnico em Informática para Internet pelo CTISM/UFSM, aberto a oportunidades de estágio em desenvolvimento.

## Visão geral

- **Identidade Wayss.stack**: o portfólio é uma pilha de cartões no espírito do HyperCard (1987) sobre a mesa de um Mac. Papel creme, tinta grafite, sálvia e ardósia, dithering 1-bit e grão analógico; títulos em Pixelify Sans, texto em Atkinson Hyperlegible Next e dados em Martian Mono. Ícones pixel desenhados à mão (`src/components/PixelIcon.tsx`).
- **Madrugada automática**: entre 21h e 5h a mesa vira um cibercafé noturno (luminária, chuva na janela, comprovante da máquina 07). A luz pode ser fixada em Visualizar → Luz da mesa.
- **Navegação**: página única rolável; menu bar (Arquivo, Editar, Cartão, Ir, Visualizar), dock com as seções (vira barra de abas no celular), setas ← → para folhear e ⌥1–⌥5 para pular de seção.
- **Spotlight (`⌘K` / `Ctrl+K`)**: seções, projetos, copiar e-mail, baixar currículo, trocar idioma, tocar o rádio e mudar a luz.
- **Rádio lo-fi**: música sintetizada no navegador com Web Audio (`src/lib/lofi.ts`), sem arquivos de áudio; só toca quando o visitante pede.
- **Terminal de ferramentas**: responde a `help`, `ls`, `open <projeto>`, `whoami`, `cv`, `contato`.
- **Bilíngue (PT-BR / EN)**: alternância instantânea com persistência em `localStorage` e atualização de `<html lang>`.
- **Easter eggs**: a Lixeira guarda bugs corrigidos, a marca W abre o "Sobre", e "1987" no Spotlight (ou o código Konami) volta ao 1-bit puro.
- **Projetos em destaque**:
  - **masterSync** — integração local entre Android e macOS (Swift, SwiftUI, Kotlin, Jetpack Compose)
  - **Brisa** — foco, sons ambientes sintetizados e Pomodoro no macOS (Swift, SwiftUI, AVFoundation)
  - **masterStudy** — organização de estudos offline-first com IA local (React, Electron, Supabase, Ollama, Playwright)
  - **Appetit** — cardápio e acompanhamento de pedidos em tempo real (React, Tailwind CSS, Spring Boot)

## Stack

- **Framework:** Next.js (App Router, static export via `output: 'export'`)
- **Linguagem:** TypeScript (strict)
- **Estilização:** Tailwind CSS v4
- **Animação e ícones:** CSS (respeitando `prefers-reduced-motion`) e ícones pixel autorais em SVG
- **Áudio:** Web Audio API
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
