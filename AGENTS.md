# AGENTS.md

Personal portfolio site (`alqinsidev.net`) for Padlan Alqinsi — Senior Full-Stack AI Engineer. Next.js 16 App Router + React 19 + TypeScript + Tailwind 3. Portfolio project data lives in Firebase Realtime Database (`/portfolio.json`) as the single source of truth, fetched server-side with 5-minute ISR (`revalidate = 300`). Interactive AI chat lives in the sibling app (`alqinsidev-mavis` at `https://mavis.alqinsidev.net`); `/playground` permanently redirects (`308`) there. No ORM, no tests, no CI.

## Commands

```bash
corepack yarn dev       # dev server, :3000
corepack yarn build     # next build (verified working)
corepack yarn start     # serve production build
corepack yarn format:fix  # prettier --write
npx tsc --noEmit        # type check — the only reliable check
```

`yarn lint` is broken: `next lint` was removed in Next 16, and `.eslintrc.json` fails to load (plugin cycle between `eslint-config-next` and `@typescript-eslint`). Do not run it expecting a result; if lint matters, fix the config first (`next/core-web-vitals` + flat config for ESLint 9) as its own change.

`yarn` is not installed globally on this machine; use `corepack yarn` or `npx`. `yarn.lock` is the source of truth for deps.

## Map

```
src/app/layout.tsx              root metadata (alternates.canonical, OG/Twitter), Montserrat + JetBrains Mono, guarded GTM/CF beacon, Navbar/Footer
src/app/opengraph-image.tsx     statically prerendered 1200x630 tactile OG share card (next/og)
src/app/globals.css             Tailwind directives + .pill-btn / .tactile-press / .tactile-card physics
src/app/page.tsx                Home (RSC, revalidate = 300): hero, impact strip, Across the Stack, Recent Work top 3, contact CTA
src/app/about/                  About page + layout: intro, How I Think (ThinkingFlow + "Rule I Work By" quote), Core Stack (6 tiles), serpentine Journey
src/components/about/ThinkingFlow.tsx  interactive Manual -> Automated workflow pipeline (client motion)
src/app/portfolio/              Portfolio page (RSC, revalidate = 300) + layout + components (portfolioList, projectCard, projectDetailModal)
src/app/api/portfolio/route.ts  GET projects via getPortfolioProjects()
src/components/home/HomeHero.tsx  hero section (client motion)
src/components/navbar/          fixed Navbar (two-tone logo, links, yellow Resume pill, accessible mobile drawer) + NavLink
src/components/footer/          horizontal split dark footer (identity + social icon tiles)
src/components/carousel/        project image carousel (handles full-bleed /images/* visuals vs remote screenshots)
src/components/ui/              Journey (serpentine desktop lg+ / vertical mobile timeline), SkillTile
src/domain/response.ts          Project, Asset interfaces
src/lib/links.ts                centralized external URLs (resume, mavis, linkedin, github, x, email)
src/services/portfolio.ts       server-only Firebase RTDB loader, slugifyProject(), inferProjectCategory()
public/images/                  local 4:3 showcase assets (portfolio-hero.jpg, steveai-showcase.jpg, sipgn-showcase.jpg, mavis-showcase.jpg)
```

Alias `@/*` → `src/*`.

## Rules for changes

- Client components need `"use client"`. `src/services/portfolio.ts` and `src/app/api/*` must stay server-only.
- Never expose `REALTIME_DB_URL` to the client. Only `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_CF_BEACON_TOKEN` are public.
- Portfolio content lives in Firebase RTDB (`/portfolio.json`) as the single source of truth — do not hardcode project entries in code.
- Keep `alternates: { canonical: './' }` in root `metadata` (never hardcode `<link rel='canonical'>` in `<head>`).
- Keep `/playground` → `https://mavis.alqinsidev.net` `308` redirect in `next.config.mjs`.
- New remote image hosts must be added to `images.remotePatterns` in `next.config.mjs`, or `next/image` throws.
- SVGs import as React components via `@svgr/webpack` (rules for both Turbopack and webpack in `next.config.mjs`); append `?url` for a plain URL.
- Follow `DESIGN.md` (closed `sky`/`yellow`/`gray` palette, 20/80 tactile rule, `.pill-btn` buttons, Montserrat + JetBrains Mono).
- Prettier: no semicolons, single quotes including JSX, trailing commas, 2 spaces, 80 cols, `prettier-plugin-tailwindcss`. Match surrounding file even where it drifts from the config.

## Known debt (leave alone unless asked)

- `.env.example` still lists legacy `NEXT_PUBLIC_*` and Gemini names; runtime reads unprefixed `REALTIME_DB_URL` plus optional `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_CF_BEACON_TOKEN`.
- Unused dependencies still in `package.json`: `@google/generative-ai`, `remark-breaks`, and `popmotion` (redundant alongside `framer-motion`).
- `next.config.mjs` sets `images.dangerouslyAllowLocalIP: true`.
- Several files fail `yarn format` check.

## Env

| Name                          | Scope                                             |
| ----------------------------- | ------------------------------------------------- |
| `REALTIME_DB_URL`             | server, Firebase RTDB base URL, no trailing slash |
| `NEXT_PUBLIC_GA_ID`           | public, optional                                  |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | public, optional                                  |

`.env` and `.env*.local` are gitignored. Do not commit them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
