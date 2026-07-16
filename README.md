# Morajaa — Flashcard Review

A modern, production-ready flashcard app built with **React + Vite + Tailwind CSS**.
Perfect for studying Arabic–English vocabulary (and any other pairs). Cards flip in
3D, persist to LocalStorage, and can be backed up or shared via JSON import/export.

## Features

- **3D flip card** — click to reveal the back.
- **Study controls** — Next, Previous, Shuffle.
- **Progress tracker** — "Card X of N" with a visual bar.
- **Creator sidebar** — add new cards and view/delete existing ones.
- **LocalStorage persistence** — seeded with 3 Arabic–English sample cards on first load.
- **JSON import/export** — download the deck, or import a validated JSON file.
- **RTL support** — Arabic text is auto-detected and rendered right-to-left.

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

## JSON import schema

Imported files must be a JSON **array** of objects, each with string `front` and
`back` keys:

```json
[
  { "front": "Hello", "back": "مرحباً" }
]
```

Invalid files are rejected with an inline error and do not replace the current deck.

## Project structure

```
src/
  App.jsx                 # state + wiring
  main.jsx                # React entry
  index.css              # Tailwind + flip-card styles
  data/defaultCards.js   # seed deck
  hooks/useLocalStorage.js
  utils/rtl.js           # Arabic detection -> dir
  utils/io.js            # validate / export / import
  components/
    Flashcard.jsx        # 3D flip card
    DeckManager.jsx      # add + list/delete
    ProgressBar.jsx
    StudyControls.jsx
    Toolbar.jsx          # export/import
```
