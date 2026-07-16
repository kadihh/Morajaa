# AGENTS.md

Guidance for OpenCode (and other agents) working in this repo.

## Commands

- `npm install` — install dependencies.
- `npm run dev` — Vite dev server at http://localhost:5173.
- `npm run build` — production build (verify this passes after changes).
- `npm run preview` — serve the production build locally.

No test suite is configured; verify changes via `npm run build` and a manual
`npm run dev` check (flip, next/prev/shuffle, add/delete, export→import round-trip).

## Stack constraints

- **Tailwind CSS is pinned to v3.4.x** (`tailwind.config.js` + `postcss.config.js`
  + `@tailwind` directives in `src/index.css`). Do NOT upgrade to Tailwind v4 —
  v4 drops the JS config and uses `@tailwindcss/vite` + `@import "tailwindcss"`,
  which would break this setup.
- React 18, Vite 5. No global state library: persistence is a custom
  `useLocalStorage` hook, not Redux/Zustand.

## Behavior an agent must know (not obvious from filenames)

- **LocalStorage key** is `morajaa.deck` (see `src/utils/io.js` `STORAGE_KEY`).
  The deck is seeded from `src/data/defaultCards.js` only when storage is empty.
- **RTL is auto-detected per card face** via Arabic Unicode ranges in
  `src/utils/rtl.js` (`isArabic` / `directionFor`). New text inputs and card
  faces apply `dir="rtl"` and the `font-arabic` class automatically — preserve
  this when adding text-rendering surfaces.
- **JSON import validation** (`src/utils/io.js`): must be an array of objects
  each with string `front` and `back`. Invalid files are rejected with an inline
  error and never replace the current deck. Imported cards get a generated `id`.
- **Import replaces (not merges)** the entire deck. Shuffle reorders the array
  in place and resets to the first card.

## Conventions

- One component per file under `src/components`, default-exported.
- Cards are plain objects `{ id, front, back }`; `id` is optional in seed data
  but always present after normalization.
