# AGENTS.md

Personal portfolio site. Next.js 16 App Router + React 19 + TypeScript + Tailwind 3. Content and Gemini prompts live in Firebase Realtime Database, fetched over REST from server route handlers. No ORM, no tests, no CI.

## Commands

```bash
yarn dev            # dev server, :3000
yarn build          # next build (verified working)
yarn start          # serve production build
yarn format:fix     # prettier --write
npx tsc --noEmit    # type check — the only reliable check
```

`yarn lint` is broken: `next lint` was removed in Next 16, and `.eslintrc.json` fails to load (plugin cycle between `eslint-config-next` and `@typescript-eslint`). Do not run it expecting a result; if lint matters, fix the config first (`next/core-web-vitals` + flat config for ESLint 9) as its own change.

`yarn` is not installed on this machine; use `corepack enable` or `npx`. `yarn.lock` is the source of truth for deps.

## Map

```
src/app/layout.tsx          root metadata, Montserrat, GTM, Cloudflare beacon, Navbar/Footer
src/app/page.tsx            landing
src/app/{about,portfolio,playground}/   page + own layout.tsx
src/app/api/portfolio/      GET projects from Firebase
src/app/api/gemini/chat/    POST non-streaming answer
src/app/api/gemini/stream/  POST SSE stream, data: {"text":…} … data: [DONE]
src/app/api/gemini/config/  GET prompts, strips api_key
src/components/             navbar, footer, modal, carousel
src/domain/response.ts      Project, Asset
src/services/gemini.ts      server-side model factory (not imported by routes — see below)
src/services/gemini-client.ts  browser fetch wrappers for the API routes
```

Alias `@/*` → `src/*`.

## Rules for changes

- Client components need `"use client"`. Route handlers and `services/gemini.ts` must stay server-only.
- Never import `@google/generative-ai` into a client component; go through `/api/gemini/*` via `gemini-client.ts`.
- Never expose `GENAI_API_KEY` or `REALTIME_DB_URL` to the client. Only `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_CF_BEACON_TOKEN` are public. `api_key` in Firebase `gemini` node is stripped by `/api/gemini/config` — do not stop stripping it.
- New remote image hosts must be added to `images.remotePatterns` in `next.config.mjs`, or `next/image` throws.
- SVGs import as React components via `@svgr/webpack` (rules for both Turbopack and webpack in `next.config.mjs`); append `?url` for a plain URL.
- Prettier: no semicolons, single quotes including JSX, trailing commas, 2 spaces, 80 cols, `prettier-plugin-tailwindcss`. Match surrounding file even where it drifts from the config.

## Known debt (leave alone unless asked)

- Gemini model setup, safety settings, and generation config are duplicated in `src/services/gemini.ts`, `api/gemini/chat/route.ts`, and `api/gemini/stream/route.ts`. Routes are what the UI uses.
- Model default mismatch: `gemini.ts` uses `gemini-2.0-flash-exp`, routes use `gemini-2.0-flash`. `GEMINI_MODEL_NAME` should be set in env.
- `.env.example` still lists `NEXT_PUBLIC_*` names; runtime reads unprefixed `REALTIME_DB_URL`, `GENAI_API_KEY`, `GEMINI_MODEL_NAME`.
- `popmotion` is a redundant dependency alongside `framer-motion`.
- 26 files fail `yarn format` check.

## Env

| Name                          | Scope                                             |
| ----------------------------- | ------------------------------------------------- |
| `REALTIME_DB_URL`             | server, Firebase RTDB base URL, no trailing slash |
| `GENAI_API_KEY`               | server, Google AI Studio key                      |
| `GEMINI_MODEL_NAME`           | server, defaults to `gemini-2.0-flash`            |
| `NEXT_PUBLIC_GA_ID`           | public                                            |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | public, optional                                  |

`.env` and `.env*.local` are gitignored. Do not commit them.
