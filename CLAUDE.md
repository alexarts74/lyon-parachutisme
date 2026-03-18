# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Lyon Parachutisme — a Next.js 16 website built with React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — run ESLint (flat config with core-web-vitals + typescript rules)

## Architecture

- **Next.js App Router** — all routes live under `app/`
- **Styling** — Tailwind CSS v4 via `@tailwindcss/postcss` plugin (configured in `postcss.config.mjs`)
- **Path aliases** — `@/*` maps to the project root (configured in `tsconfig.json`)
- **Fonts** — Sora (headings, `--font-heading`) and Inter (body, `--font-body`) loaded via `next/font/google` in `app/layout.tsx`
- **Design** — Light theme (white background), sky-600 (#0284c7) accent color, dark hero sections with background images, dark footer (gray-900)
- **Images** — Static images in `public/images/` (hero backgrounds, service cards, aircraft)
