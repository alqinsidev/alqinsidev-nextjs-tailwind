# Padlan Alqinsi — Personal Portfolio

Personal site for Padlan Alqinsi, software engineer. Next.js App Router, TypeScript, Tailwind CSS, and a Gemini-powered FAQ/chat playground.

Live: **[www.alqinsidev.net](https://www.alqinsidev.net)**

## Stack

| Layer     | Choice                                                                        | Version    |
| --------- | ----------------------------------------------------------------------------- | ---------- |
| Framework | Next.js (App Router)                                                          | 16.1.6     |
| UI        | React                                                                         | 19.2.4     |
| Language  | TypeScript                                                                    | 5.x        |
| Styling   | Tailwind CSS                                                                  | 3.3.0      |
| Animation | Framer Motion                                                                 | 12.x       |
| AI        | `@google/generative-ai` (Gemini)                                              | 0.21.x     |
| Markdown  | react-markdown + remark-gfm, remark-breaks                                    | 10.x / 4.x |
| Icons     | react-icons                                                                   | 5.x        |
| Analytics | Google Tag Manager via `@next/third-parties`, Cloudflare Web Analytics beacon | —          |
| Data      | Firebase Realtime Database (JSON over REST) + Firebase Storage (images)       | —          |

No database SDK — all data is read over HTTPS from Firebase REST endpoints inside route handlers.

## Pages

| Route         | File                          | What it does                                                                                                        |
| ------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/`           | `src/app/page.tsx`            | Landing hero                                                                                                        |
| `/about`      | `src/app/about/page.tsx`      | Background and profile                                                                                              |
| `/portfolio`  | `src/app/portfolio/page.tsx`  | Project grid from `/api/portfolio`, detail modal, asset carousel, floating link to printed portfolio (Google Drive) |
| `/playground` | `src/app/playground/page.tsx` | Gemini chat (`personalBotSection`, `chatBuble`) and FAQ manager (`customFaqSection`)                                |

Each page directory has its own `layout.tsx` for page-level metadata.

## API routes

| Route                | Method | Source of data                                                                       |
| -------------------- | ------ | ------------------------------------------------------------------------------------ |
| `/api/portfolio`     | GET    | `${REALTIME_DB_URL}/portfolio.json`                                                  |
| `/api/gemini/config` | GET    | `${REALTIME_DB_URL}/gemini.json`, minus `api_key`                                    |
| `/api/gemini/chat`   | POST   | Gemini `generateContent`                                                             |
| `/api/gemini/stream` | POST   | Gemini `generateContentStream`, emitted as SSE (`data: {"text":…}` … `data: [DONE]`) |

Request body for both Gemini routes: `{ history, question, systemInstruction }`.

## Layout

```
src/
├── app/
│   ├── layout.tsx              # root metadata, Montserrat, GTM, Cloudflare beacon, Navbar/Footer
│   ├── page.tsx                # landing
│   ├── about/                  # about page
│   ├── portfolio/              # portfolio page + projectCard, projectDetailModal
│   ├── playground/             # chat + FAQ components
│   └── api/                    # portfolio, gemini/{chat,stream,config}
├── components/                 # navbar, footer, modal, carousel
├── domain/response.ts          # Project, Asset types
└── services/
    ├── gemini.ts               # server-side Gemini model factory
    └── gemini-client.ts        # browser fetch wrappers for the API routes
```

Path alias: `@/*` → `src/*`.

## Getting started

Requires Node.js 20+ and Yarn (repo ships `yarn.lock`).

```bash
corepack enable            # only if yarn is not installed
yarn install
cp .env.example .env.local # fill in values
yarn dev                   # http://localhost:3000
```

### Environment variables

Server-only unless noted. Do not add `NEXT_PUBLIC_` to secrets.

| Variable                      | Scope  | Purpose                                           |
| ----------------------------- | ------ | ------------------------------------------------- |
| `REALTIME_DB_URL`             | server | Firebase Realtime DB base URL (no trailing slash) |
| `GENAI_API_KEY`               | server | Google AI Studio API key                          |
| `GEMINI_MODEL_NAME`           | server | Model id, defaults to `gemini-2.0-flash`          |
| `NEXT_PUBLIC_GA_ID`           | public | GTM/GA container id                               |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | public | Cloudflare Web Analytics token, optional          |

Firebase shape:

```json
{
  "portfolio": [
    {
      "name": "",
      "summary": "",
      "detail": "",
      "contribution": "",
      "tags": [""],
      "assets": [{ "name": "", "type": "image", "uri": "" }]
    }
  ],
  "gemini": {
    "parts": [{ "input": "", "output": "" }],
    "system_prompts": { "faq_section": "" }
  }
}
```

`api_key` under `gemini` is stripped by `/api/gemini/config` and is not read by the server; keep the key in env only.

## Scripts

| Command                           | Status                                                                                                                                                         |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `yarn dev`                        | works                                                                                                                                                          |
| `yarn build`                      | works                                                                                                                                                          |
| `yarn start`                      | works                                                                                                                                                          |
| `yarn format` / `yarn format:fix` | Prettier check/write                                                                                                                                           |
| `yarn lint`                       | **broken on Next 16** — `next lint` no longer exists, and the ESLint config fails to load (`@typescript-eslint` plugin cycle). Use `npx tsc --noEmit` for now. |

## Conventions

- Prettier: no semicolons, single quotes (including JSX), trailing commas, 2-space indent, 80 columns, `prettier-plugin-tailwindcss`. Not every file conforms yet.
- ESLint: `next/core-web-vitals` + `eslint:recommended` + `@typescript-eslint/recommended`; `react/no-unescaped-entities` is off.
- SVG imports become React components via `@svgr/webpack` (both Turbopack and webpack rules in `next.config.mjs`); use `?url` for a raw URL.
- Remote images must be registered in `images.remotePatterns` in `next.config.mjs`.
- Interactive code needs `"use client"`; route handlers and `services/gemini.ts` stay server-side.

## Notes

- `src/services/gemini.ts` and the two Gemini route handlers each build their own model/config; the route handlers are what the UI actually calls. Consolidating them is a known cleanup.
- `services/gemini.ts` defaults to `gemini-2.0-flash-exp`, the routes to `gemini-2.0-flash`. Set `GEMINI_MODEL_NAME` to pin one.
- No test suite, no CI.

## Contact

- Web: [www.alqinsidev.net](https://www.alqinsidev.net)
- LinkedIn: [linkedin.com/in/padlanalqinsi](https://linkedin.com/in/padlanalqinsi)
- Email: [contact@alqinsidev.net](mailto:contact@alqinsidev.net)

MIT licensed.
