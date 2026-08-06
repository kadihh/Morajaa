# Morajaa · مراجعة — Flashcard Review

A modern, production-ready bilingual flashcard app built with **React + Vite +
Tailwind CSS**. Study Arabic–English vocabulary (or any other pairs): cards flip
in 3D, your deck persists to LocalStorage, and you can back it up or share it via
JSON import/export.

> **Arabic-first**: the default UI language is Arabic (RTL), with English one tap
> away.

![Status](https://img.shields.io/badge/build-passing-brightgreen)
![React](https://img.shields.io/badge/React-18-61dafb)
![Vite](https://img.shields.io/badge/Vite-5-646cff)

## Related projects

More apps by the same author:

- **Morajaa · مراجعة** — this project: <https://github.com/zine-codes/lamha>
- **دفتري (Daftari)** — private RTL notes PWA: <https://github.com/zine-codes/daftari>
- **مريح (Murih)** — turn PDFs into dark mode, 100% client-side: <https://github.com/zine-codes/murih>

## Features

- **3D flip card** — click, swipe, or press `Enter`/`Space`/`Escape` to reveal the back.
- **Study controls** — Next, Previous, Shuffle.
- **Progress tracker** — "Card X of N" with a visual bar.
- **Creator sidebar** — add new cards and delete existing ones (answers stay hidden).
- **LocalStorage persistence** — your deck survives reloads.
- **JSON import/export** — download the deck, or import a validated JSON file.
- **RTL support** — Arabic text is auto-detected and rendered right-to-left.
- **Dark / light mode** — toggle between themes (default: dark, no flash on load).
- **Arabic-first UI** — Arabic is the default language; switch to English anytime.
- **PWA** — installable, works offline via a service worker.
- **Responsive** — mobile-first layout down to small phones.
- **Accessibility** — ARIA progress bar, keyboard navigation, `prefers-reduced-motion` support.
- **Empty deck by default** — no sample cards; users build their own deck.

## Live demo

> Demo URL coming soon — the project links in the footer will point to it once
> deployed.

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

## Project structure

```
src/
  App.jsx                 # state + wiring
  main.jsx                # React entry + service worker registration
  index.css               # Tailwind + flip-card styles
  i18n.js                 # translation dictionary (en/ar) + useLanguage hook
  data/defaultCards.js    # seed deck (empty by default)
  hooks/
    useLocalStorage.js    # localStorage persistence with optional validation
    useDarkMode.js        # dark/light theme hook
  utils/
    rtl.js                # Arabic detection -> dir
    io.js                 # validate / export / import
  components/
    Flashcard.jsx         # 3D flip card
    DeckManager.jsx       # add + list/delete (answers hidden)
    ProgressBar.jsx
    StudyControls.jsx
    Toolbar.jsx           # export/import + dark mode toggle + language switcher
    InstallPrompt.jsx     # "Install app" prompt (beforeinstallprompt)
    Footer.jsx            # contact + other-projects links
```

## Contact

- Email: **send.zine@gmail.com**
- GitHub: [github.com/zine-codes](https://github.com/zine-codes)

## License

All rights reserved.
