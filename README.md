# Perigee — An Atlas of Artificial Satellites

Interactive front-end web application built with React, Vite, and Tailwind CSS for **Módulo 2A (TDW / MCTW)**.

- **Live Deployment:** `https://tdw-mp2-carlos-teixeira.pages.dev`
- **Repository:** `https://github.com/CarlT09/tdw-mp2-carlos-teixeira`
- **Author:** Carlos Teixeira 121439

## Features & Architecture

- **Editorial Atlas Design System:** Warm paper (`#F1E8D4`) and deep navy ink (`#0F1B3D`) contrast registers, sharp `0px` geometry, custom flat-vector SVG plates (`HeroEarth`, `SatelliteArt`, `OrbitDiagram`, `AltitudeLadder`), and custom themed scrollbars.
- **Live Orbital Data (`CelesTrak` + `TanStack Query`):** Real-time NORAD GP satellite groups and individual satellite lookups (`CATNR`), computing orbital altitude, period, and zone (`LEO`, `MEO`, `GEO`, `HEO`) in plain English.
- **Nested Modal Routes & URL State (`React Router`):** Shareable detail modals (`/types/:id`, `/active/:id`) that preserve background scroll position, custom auto-dismiss alerts for missing IDs, and URL-synced search, family/orbit filters, sorting, and view mode (`Carousel` / `Index`).
- **Infinite Scrolling:** Batched incremental loading (`useInfiniteQuery`) across both Index and Carousel views, with offscreen SVG animation pausing.
- **Authentication & Protected Watchlist (`Firebase Auth` + `Context + useReducer`):** Email/Password and Google sign-in protecting `/saved`, where explorers can save satellites and keep personal observation notes.
- **Resilience & CI/CD:** Loading skeletons, offline-ready `ErrorState` with retry, `ErrorBoundary`, Vitest + Testing Library unit/integration tests, and GitHub Actions CI/CD deploying to Cloudflare Pages.

## Environment Setup

Copy `.env.example` to `.env.local` and fill in your Firebase Web App credentials:

```bash
cp .env.example .env.local
```

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start Vite development server
npm run build      # Build production bundle to dist/
npm run preview    # Preview production bundle
npm run lint       # Run ESLint
npm run format     # Format files with Prettier
npm run format:check
npm test           # Run Vitest test suite
```
