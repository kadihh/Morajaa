# AGENTS.md

Guidance for OpenCode (and other agents) working in this repo.

## Commands

- `npm install` — install dependencies.
- `npm run dev` — Vite dev server at http://localhost:5173.
- `npm run build` — production build (verify this passes after changes).
- `npm run preview` — serve the production build locally.
- `npm run lint` — ESLint (flat config, `eslint.config.js`).
- `npm run format` — Prettier write; `npm run format:check` to verify.

No test suite is configured; verify changes via `npm run build` + `npm run lint`
and a manual `npm run dev` check (flip, next/prev/shuffle, add/delete,
export→import round-trip, dark mode toggle).

## Stack constraints

- **Tailwind CSS is pinned to v3.4.x** (`tailwind.config.js` + `postcss.config.js`
  + `@tailwind` directives in `src/index.css`). Do NOT upgrade to Tailwind v4 —
  v4 drops the JS config and uses `@tailwindcss/vite` + `@import "tailwindcss"`,
  which would break this setup.
- React 18, Vite 5. No global state library: persistence is a custom
  `useLocalStorage` hook, not Redux/Zustand.

## Behavior an agent must know (not obvious from filenames)

- **LocalStorage keys:**
  - `morajaa.deck` — the flashcard deck (see `src/utils/io.js` `STORAGE_KEY`).
  - `morajaa.theme` — color theme (`"dark"` or `"light"`, default `"dark"`).
  - `morajaa.installDismissed` — `"1"` once the user dismisses the install
    prompt (see `src/components/InstallPrompt.jsx`).
- **The deck starts empty.** `src/data/defaultCards.js` exports `[]`. Users build
  their deck via the sidebar or JSON import.
- **RTL is auto-detected per card face** via Arabic Unicode ranges in
  `src/utils/rtl.js` (`isArabic` / `directionFor`). New text inputs and card
  faces apply `dir="rtl"` and the `font-arabic` class automatically — preserve
  this when adding text-rendering surfaces.
- **JSON import validation** (`src/utils/io.js`): must be an array of objects
  each with string `front` and `back`. Invalid files are rejected with an inline
  error and never replace the current deck. Imported cards get a generated `id`.
- **Import replaces (not merges)** the entire deck. Shuffle reorders the array
  in place and resets to the first card.
- **Dark mode** uses Tailwind's `darkMode: "class"` strategy. A blocking
  `<script>` in `index.html` reads `morajaa.theme` from localStorage and applies
  the `dark` class before React mounts to prevent a flash.
- **The UI is Arabic-only (RTL).** All strings live in `src/i18n.js` as a single
  exported `t` object; `<html lang="ar" dir="rtl">` is set statically in
  `index.html`. Do not add a language switcher or second locale.
- **`useLocalStorage` accepts an optional third `validator` parameter.** Pass
  `null` for non-deck data (theme). The default validator is
  `isValidDeck` for backward compatibility.
- **Deck card list shows only the front face.** The back/answer is hidden in
  the `DeckManager` sidebar list to avoid spoilers.

## Conventions

- One component per file under `src/components`, default-exported.
- Cards are plain objects `{ id, front, back }`; `id` is optional in seed data
  but always present after normalization.
- All UI strings live in `src/i18n.js` (single Arabic `t` object). Components
  receive `t` (the strings object) as a prop from `App.jsx`. Never hardcode
  user-facing text in components.
- Dark mode classes use Tailwind's `dark:` prefix. Every color class that
  changes between themes must have a `dark:` variant.
