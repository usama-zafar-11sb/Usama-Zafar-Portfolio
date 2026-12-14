# AI Agent Instructions

This repository is a frontend-only React and TypeScript portfolio. Keep it independently runnable as a static Vite application.

## Architecture

- The Vite app and its frontend dependencies live in `client/`.
- Portfolio content is bundled in `client/src/lib/portfolio-data.ts`; static public assets belong in `client/public/`.
- Do not add a backend, database, API calls, authentication, or upload services.
- Use Tailwind CSS for styling, React hooks for UI state, and preserve the existing Framer Motion animations and Radix UI primitives.

## Workflow

- Use `npm run dev`, `npm run build`, and `npm run typecheck` from the repository root.
- Keep source changes focused and update the README when setup or content editing changes.
- Verify frontend builds and type checks after implementation changes.
