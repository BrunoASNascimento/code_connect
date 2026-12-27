# CLAUDE.md

This file provides guidance to AI coding agents working in this repository.
Keep this file in sync with `AGENTS.md` and `GEMINI.md`.

## Overview

`code-connect` is a pnpm workspace monorepo (Alura course) containing two frontend apps:

- `apps/next-app` — Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + TypeScript 5 + ESLint 10
- `apps/react-app` — Vite 8 + React 19 + TypeScript 7 + Oxlint

## Requirements

- **Node.js**: `22` (`.nvmrc`, `engines.node`: `>=22 <23`)
- **pnpm**: `12.31.0` (`packageManager`, `engines.pnpm`: `>=10`)

Workspaces are defined in `pnpm-workspace.yaml` (`apps/*`). Note that `allowBuilds` explicitly disables build scripts for `sharp` and `unrs-resolver`.

## Common Commands

Run all commands from the repository root:

```bash
# Both apps
pnpm dev            # Run dev servers in parallel
pnpm build          # Build all apps recursively
pnpm lint           # Lint all apps recursively

# Next.js app (apps/next-app)
pnpm dev:next
pnpm build:next
pnpm start:next
pnpm lint:next

# React app (apps/react-app)
pnpm dev:react
pnpm build:react
pnpm lint:react
pnpm preview:react
```

## Project Structure

```text
code_connect/
├── apps/
│   ├── next-app/
│   │   ├── AGENTS.md              # Auto-managed by `next dev` — do not remove its blocks
│   │   ├── eslint.config.mjs      # Flat ESLint config (next/core-web-vitals, next/typescript)
│   │   ├── next.config.ts         # Turbopack CSS loader + cacheComponents + partialPrefetching
│   │   ├── tsconfig.json          # Path alias `@/*` -> `./src/*`
│   │   └── src/app/               # App Router (`layout.tsx`, `page.tsx`, `globals.css`)
│   └── react-app/
│       ├── .oxlintrc.json         # Oxlint config (react, typescript, oxc plugins)
│       ├── tsconfig.json          # Project references -> tsconfig.app.json, tsconfig.node.json
│       ├── vite.config.ts         # Vite + @vitejs/plugin-react
│       └── src/                   # `main.tsx`, `App.tsx`, CSS, assets
├── .nvmrc
├── package.json
└── pnpm-workspace.yaml
```

## App-Specific Patterns & Conventions

### `apps/next-app`

- **Read `apps/next-app/AGENTS.md` before changing Next.js code.** Next.js 16.5.3 has breaking changes; consult `apps/next-app/node_modules/next/dist/docs/` before writing Next.js-specific code.
- Keep the `<!-- BEGIN:nextjs-agent-rules -->` and `<!-- BEGIN:nextjs-agent-upgrade -->` blocks in `apps/next-app/AGENTS.md` intact (`next dev` re-adds them).
- `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`, and wires Tailwind CSS v4 via `@tailwindcss/turbopack`.
- `tsconfig.json` uses `"strict": true` and path alias `@/*` mapped to `./src/*`.
- Layouts use Next.js typed props (e.g., `LayoutProps<"/">`) and `next/font/google` (`Geist`, `Geist_Mono`) with CSS variables mapped in `src/app/globals.css` (`@theme inline`).
- Lint uses ESLint 10 flat config (`eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`).

### `apps/react-app`

- ESM package (`"type": "module"`).
- Build runs `tsc -b && vite build`.
- TypeScript 7 (`~7.1.2`) in `tsconfig.app.json` enforces:
  - `verbatimModuleSyntax: true` (use `import type` for type-only imports)
  - `erasableSyntaxOnly: true` (avoid enums/parameter properties/namespaces that require emit)
  - `allowImportingTsExtensions: true` (local imports include `.tsx`/`.ts`, e.g., `./App.tsx`)
  - `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`
- Lint uses `oxlint` with `react`, `typescript`, and `oxc` plugins (`react/rules-of-hooks` is an error; `react/only-export-components` is a warning).

## Before Finishing Changes

Run the relevant checks for the app(s) you modified:

```bash
pnpm lint:next && pnpm build:next
pnpm lint:react && pnpm build:react
```
