# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Includes DTC website — a stunning luxury dark-themed website for Dharamdas Trading Company, a sofa hardware and accessories business in Bengaluru, India.

## Artifacts

### dtc-website (React + Vite)
- **Preview Path**: `/`
- **Purpose**: Full company website for Dharamdas Trading Company (DTC) / Dharamdas Fancy Centre
- **Theme**: Dark luxury — deep charcoal backgrounds, gold (#C9A84C) accents, Playfair Display serif + Inter sans-serif typography
- **Sections**: Ticker bar → Navbar → Hero (parallax) → About → Categories (12 product categories) → Brands ticker → Catalogue (20 pages) → Contact (2 locations + form) → Footer
- **Data sourced from**: DT_Catalogue-01 PDF (20 pages, image-based)
- **Contact info from PDF**: +91 99000 00278, ramdharamdas@gmail.com, VV Puram & Ullal Main Road Bengaluru

### api-server
- Express 5 API server
- No endpoints added beyond health check (not needed for this static site)

### mockup-sandbox
- Canvas design environment

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Frontend**: React + Vite + Tailwind + Framer Motion
- **Animations**: Framer Motion, CSS scroll-triggered reveal animations, parallax

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
