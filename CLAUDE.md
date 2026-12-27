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

## Frontend Conventions

Applies to both `apps/next-app` and `apps/react-app`:

### Atomic Design

Organize UI components following Atomic Design under `src/components/`:

- **`atoms/`** — Smallest reusable building blocks (buttons, inputs, labels, icons, badges). No business logic or data fetching.
- **`molecules/`** — Simple combinations of atoms serving a single purpose (form field with label + error, search bar, avatar with name).
- **`organisms/`** — Complex, self-contained UI sections (header, navigation bar, login form, post card/feed).
- **`templates/`** — Page-level layout skeletons composing organisms without real data.
- **Pages / Routes** — Wire real data and state into templates (`src/app/**/page.tsx` in `next-app`, `src/pages/` in `react-app`).

Dependency direction must flow strictly downward: `pages` → `templates` → `organisms` → `molecules` → `atoms`. Lower layers must never import from higher layers.

### Styling (Tailwind CSS)

- Use **Tailwind CSS** utility classes for styling across frontend apps.
- Reuse design tokens / CSS variables (e.g., `@theme inline` in `apps/next-app/src/app/globals.css`) rather than duplicating hard-coded colors, spacing, or typography.
- Avoid creating ad-hoc custom CSS files when Tailwind utilities cover the case.
- Keep conditional class composition clean and readable (avoid deeply nested ternary strings).
- `apps/next-app` already has Tailwind CSS v4 configured; `apps/react-app` does not yet have Tailwind installed.

### Component Testing

- **Every component must have a test covering its essential use**:
  - Core rendering with default/required props.
  - Primary user interactions (clicks, input changes, form submission, keyboard actions).
  - Key visual/behavioral states (loading, error, disabled, empty) and conditional branches.
- Test behavior from the user's perspective (roles, labels, visible text) rather than internal implementation details.
- Colocate tests next to the component (e.g., `Button.test.tsx` alongside `Button.tsx`).
- No test runner is currently configured in either `package.json`—when introducing the first tests in an app, confirm/configure the test setup and add a `test` script.

## Backend & API Conventions (REST Principles)

Applies to any backend service or API routes (e.g., Next.js Route Handlers under `src/app/api/**/route.ts` or future apps in `apps/`):

- **Resource-oriented URIs**: Use plural nouns and lowercase kebab-case for resources (e.g., `/api/users`, `/api/posts/:id/comments`). Never put verbs in URL paths (`/getUsers`, `/createPost`).
- **HTTP methods & semantics**:
  - `GET` — Read resources (safe and idempotent; no side effects).
  - `POST` — Create a new resource (or trigger a non-idempotent action).
  - `PUT` — Replace a resource completely (idempotent).
  - `PATCH` — Partially update a resource.
  - `DELETE` — Remove a resource (idempotent).
- **Accurate HTTP status codes**:
  - `200 OK` (successful read/update), `201 Created` (include `Location` header when applicable), `204 No Content` (successful delete/empty response).
  - `400 Bad Request` (malformed request), `401 Unauthorized` (unauthenticated), `403 Forbidden` (authenticated but not allowed), `404 Not Found`, `409 Conflict`, `422 Unprocessable Entity` (validation failure).
  - `500 Internal Server Error` (never leak stack traces or internal secrets).
- **Statelessness**: Each request must carry all context needed to process it (e.g., auth tokens in headers); do not rely on server-side session state between requests.
- **Consistent JSON representations**: Set `Content-Type: application/json`, use a consistent schema for responses and error payloads (e.g., `{ error, message, details? }`), and validate all inputs at the boundary.
- **Collection querying**: Support filtering, sorting, and pagination via query parameters (e.g., `?page=1&limit=20&sort=-createdAt`).
- **Versioning & caching**: Version public APIs cleanly when breaking changes occur (e.g., `/api/v1/...`), and use standard caching headers (`Cache-Control`, `ETag`) where appropriate.

## Git Conventions (Conventional Commits)

All commits across the monorepo (root, `apps/next-app`, `apps/react-app`, and any future projects) must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```text
<type>(<optional scope>): <description>

[optional body]

[optional footer(s)]
```

- **Types**:
  - `feat` — New feature
  - `fix` — Bug fix
  - `refactor` — Code change that neither fixes a bug nor adds a feature
  - `test` — Adding or updating tests
  - `style` — Formatting/styling changes with no logic change
  - `docs` — Documentation changes
  - `perf` — Performance improvements
  - `build` — Build system or dependency changes
  - `ci` — CI/CD configuration changes
  - `chore` — Other maintenance tasks
- **Scopes** (recommended): `next-app`, `react-app`, `api`, `root`, or a specific feature/component name.
- **Rules**:
  - Write descriptions in the imperative, present tense, lowercase, and without a trailing period (e.g., `feat(next-app): add post card molecule`).
  - Mark breaking changes with `!` after the type/scope (e.g., `feat(api)!: rename user endpoint`) and/or a `BREAKING CHANGE:` footer.
  - Keep commits atomic and focused on a single logical change.

## Before Finishing Changes

Run the relevant checks for the app(s) you modified:

```bash
pnpm lint:next && pnpm build:next
pnpm lint:react && pnpm build:react
```

- Confirm new/updated frontend components follow Atomic Design, use Tailwind CSS, and have tests covering their essential use (run tests once a test script is configured).
- Confirm any backend/API changes follow the REST principles above.
- Ensure commits follow Conventional Commits.
