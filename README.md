# Lamha · لمحة — Flashcard Review

A modern, production-ready flashcard app built with **React + Vite +
Tailwind CSS**. Study vocabulary (or any other pairs): cards flip in 3D,
your deck persists to LocalStorage, and you can back it up or share it via
JSON import/export.

> **Arabic UI**: the interface is Arabic (RTL).

![Status](https://img.shields.io/badge/build-passing-brightgreen)
[![Live](https://img.shields.io/badge/live-lamha.pages.dev-blue)](https://lamha.pages.dev)
![React](https://img.shields.io/badge/React-18-61dafb)
![Vite](https://img.shields.io/badge/Vite-5-646cff)

## Related projects

More apps by the same author:

- **Lamha · لمحة** — this project: <https://lamha.pages.dev>
- All other apps: <https://zinedev.pages.dev>

## Features

- **3D flip card** — click, swipe, or press `Enter`/`Space`/`Escape` to reveal the back.
- **Study controls** — Next, Previous, Shuffle.
- **Progress tracker** — "Card X of N" with a visual bar.
- **Creator sidebar** — add new cards and delete existing ones (answers stay hidden).
- **LocalStorage persistence** — your deck survives reloads.
- **JSON import/export** — download the deck, or import a validated JSON file.
- **RTL support** — Arabic text is auto-detected and rendered right-to-left.
- **Dark / light mode** — toggle between themes (default: dark, no flash on load).
- **Arabic UI** — right-to-left interface.
- **PWA** — installable, works offline via a service worker.
- **Responsive** — mobile-first layout down to small phones.
- **Accessibility** — ARIA progress bar, keyboard navigation, `prefers-reduced-motion` support.
- **Empty deck by default** — no sample cards; users build their own deck.

## Live demo

> <https://lamha.pages.dev/>

## Getting started

```bash
npm install
npm run dev      # start Vite dev server (http://localhost:5173)
```

Build and preview for production:

```bash
npm run build
npm run preview
```

Quality checks:

```bash
npm run lint
npm run format
```

Tests (Vitest + React Testing Library, jsdom):

```bash
npm test          # single run
npm run test:watch
```

## Storage

The deck, theme, and install-prompt dismissal live in LocalStorage under
`lamha.deck`, `lamha.theme`, and `lamha.installDismissed`. On first launch
after an upgrade, legacy `morajaa.*` keys are migrated automatically, so no
data is lost.

## JSON import schema

Imported files must be a JSON **array** of objects, each with string `front` and
`back` keys:

```json
[{ "front": "Hello", "back": "مرحباً" }]
```

Invalid files are rejected with an inline error and never replace the current deck.
Import **replaces** (does not merge) the existing deck.

## Tech stack

- **React 18 + Vite 5** — fast HMR and builds.
- **Tailwind CSS 3.4** — utility-first styling with `dark:` class strategy.
- **LocalStorage** — custom `useLocalStorage` hook, no state library.
- **PWA** — hand-rolled `manifest.json` + `sw.js` (no plugin), installable offline.
- **Vitest + Testing Library** — unit and component tests in jsdom.
- **CSP** — a Content-Security-Policy meta is injected into the production
  build (dev is untouched so HMR keeps working).

## Project structure

```
src/
  App.jsx                 # state + wiring
  main.jsx                # React entry + legacy storage migration + SW registration
  index.css               # Tailwind + flip-card styles
  i18n.js                 # Arabic UI strings (single `t` object)
  data/defaultCards.js    # seed deck (empty by default)
  hooks/
    useLocalStorage.js    # localStorage persistence with optional validation
    useDarkMode.js        # dark/light theme hook
  utils/
    rtl.js                # Arabic detection -> dir
    io.js                 # validate / export / import
    migrate.js            # one-time morajaa.* -> lamha.* key migration
  test/
    setup.js              # jest-dom matchers + matchMedia stub
  components/
    Flashcard.jsx         # 3D flip card
    DeckManager.jsx       # add + list/delete (answers hidden)
    ProgressBar.jsx
    StudyControls.jsx
    Toolbar.jsx           # export/import + dark mode toggle
    InstallPrompt.jsx     # "Install app" prompt (beforeinstallprompt)
    Footer.jsx            # contact + other-projects links
  *.test.js(x)            # colocated unit + component tests
public/
  theme.js                # blocking no-flash theme script (external, CSP-safe)
  manifest.json           # PWA manifest
  sw.js                   # service worker
```

## Contact

- Email: **send.zine@gmail.com**
- My other apps: <https://zinedev.pages.dev>

## License

All rights reserved.
