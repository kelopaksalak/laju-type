# laju-type

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="80" alt="Vite" />
  &nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="80" alt="React" />
</p>

A minimal typing test with support for both **English** and **Bahasa Malaysia** word banks.

![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite) ![React](https://img.shields.io/badge/React_19-61DAFB?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript_6-3178C6?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss)

## Features

- **Two modes** — Timed (15/30/45/60s) and Errors (stop after exceeding a word-error limit)
- **Dual language** — Switch between English and Bahasa Malaysia word banks
- **5 themes** — Dark, Rose, Retro, Ocean, Violet (persisted to `localStorage`)
- **WPM & accuracy** — Calculated live; shown at the end of each test
- **Desktop only** — Shows a device warning on screens narrower than 768px
- **No bloat** — Single-page app, zero external dependencies beyond React and Tailwind

## Usage

| Action | Key |
|---|---|
| Start typing | Any letter key |
| Advance to next word | `Space` |
| Reset test | `Tab` |
| Backspace | `Backspace` |

Preferences (duration, error level, theme) are saved to `localStorage` and persist across sessions.

## Commands

```sh
npm run dev      # Start Vite dev server
npm run build    # Type-check with tsc -b, then build with Vite
npm run lint     # Run oxlint
npm run preview  # Preview the production build
```

## Tech Stack

- [Vite 8](https://vite.dev) — Build tool
- [React 19](https://react.dev) — UI library
- [TypeScript 6](https://www.typescriptlang.org) — Type checking
- [Tailwind CSS v4](https://tailwindcss.com) — Styling (CSS-only, no PostCSS config)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) — Linting

## Architecture

```
src/
├── main.tsx                     Entry point
├── App.tsx                      Root component, page routing, device check
├── index.css                    Tailwind import, custom font, blink keyframe
├── components/
│   ├── Playground.tsx           English typing test
│   └── PlaygroundBM.tsx         Bahasa Malaysia typing test
└── lib/
    ├── words.ts                 English word bank + generator
    └── words-bm.ts              Bahasa Malaysia word bank + generator
```

The app uses hash-based routing (`#/` for English, `#/bahasa` for BM). All state is local to each component — no global state management needed.


