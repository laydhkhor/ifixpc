# Repository Guidelines

## Project Structure & Module Organization

This is a Vite React TypeScript app. The application entry point is `src/main.tsx`, with routing defined in `src/App.tsx`. Page-level screens live in `src/pages/`, reusable UI sections and layout pieces live in `src/components/`, shared data lives in `src/data/`, and shared TypeScript declarations live in `src/types.ts`. Global styles are in `src/index.css`. Static or design assets should go in `assets/` or `src/assets/` depending on whether they are imported by source code.

The `context/` directory contains architecture and operating notes for future expansion. If adding larger features, read those files first and keep new code aligned with their feature-first guidance.

## Build, Test, and Development Commands

- `pnpm install`: install dependencies.
- `pnpm run dev`: start the Vite dev server on port `3000` and host `0.0.0.0`.
- `pnpm run build`: create the production build in `dist/`.
- `pnpm run preview`: serve the production build locally for verification.
- `pnpm run lint`: run TypeScript validation with `tsc --noEmit`.
- `pnpm run clean`: remove generated `dist` and `server.js` files.

This repository uses pnpm and tracks `pnpm-lock.yaml`.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Name components and pages in PascalCase, such as `ServiceCard.tsx` and `PricingPage.tsx`. Keep route-level composition in `src/App.tsx`, page components in `src/pages/`, and reusable sections in `src/components/`. Prefer clear props and explicit shared types over `any`. Keep imports consistent with nearby files, and run `pnpm run lint` before handing off changes.

## Testing Guidelines

No automated test framework is currently configured. For now, treat `pnpm run lint` and `pnpm run build` as required checks. When adding tests, place component or page tests near the code they cover or in a future `tests/` directory, and use descriptive names such as `ServiceCard.test.tsx`.

## Commit & Pull Request Guidelines

Git history is not available in this working directory, so no repository-specific commit convention could be confirmed. Use short, imperative commit messages, for example `Add pricing page CTA`. Pull requests should include a concise summary, screenshots for UI changes, linked issues when relevant, and the commands run for verification.

## Security & Configuration Tips

Do not commit secrets. Use `.env.example` to document required variables and keep local values in `.env.local`.
