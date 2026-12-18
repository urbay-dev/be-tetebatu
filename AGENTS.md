# Agent Guidance: Wega (Tetebatu Tourism)

This repository is a split project containing a Node.js/Express backend and a React/Vite frontend.

## Project Structure
- `backend/`: Node.js REST API
  - Entry: `src/server.ts`
  - DB: Prisma with Supabase
- `frontend/`: React + TypeScript + Vite
  - Entry: `src/main.tsx`
  - Styling: Tailwind CSS 4 (via `@tailwindcss/vite`)

## Backend Workflow
- **Environment**: Copy `.env.example` to `.env` in `backend/`.
- **DB Setup**:
  1. `cd backend && npm install`
  2. `npx prisma migrate dev`
  3. `npm run seed`
- **Development**: `npm run dev` (runs via `tsx`).
- **Build**: `npm run build` (produces `dist/server.js`).

## Frontend Workflow
- **Development**: `cd frontend && npm run dev`.
- **Linting**: Uses `oxlint` for fast linting (`npm run lint`).
- **Build**: `npm run build` (TypeScript check + Vite build).
- **Architecture**: 
  - UI is a single-page port with some routing for `/explore`.
  - Shared components (`Navbar`, `Footer`) are in `src/components/`.
  - Local data/content lives in `src/data/`.

## Critical Notes
- **Frontend State**: The frontend is largely a "UI-only port". Search and some logic operate on bundled data in `src/data/`.
- **Database**: Always run `prisma generate` (handled by `postinstall`) after installing dependencies.
- **Deploy**: Both folders have `vercel.json`, indicating independent deployment to Vercel.
