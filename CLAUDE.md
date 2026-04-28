# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
```

No test runner is configured yet.

## Stack

- **Next.js 16.2.4** with App Router — this is a breaking-change version; read `node_modules/next/dist/docs/` before writing any Next.js-specific code
- **React 19.2.4**
- **TypeScript 5**
- **Tailwind CSS v4** — configured via `postcss.config.mjs` and `@tailwindcss/postcss`; no `tailwind.config.js` file
- **ESLint 9** — flat config in `eslint.config.mjs` using `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`

## Project Structure

```
src/app/          # App Router root
  layout.tsx      # Root layout with Geist font variables and base body classes
  page.tsx        # Home page
  globals.css     # Global styles (Tailwind base)
public/           # Static assets
```

All routes live under `src/app/`. The root layout sets `--font-geist-sans` and `--font-geist-mono` CSS variables via `next/font/google`.
