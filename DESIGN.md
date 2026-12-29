# DESIGN.md — alqinsidev.net Tactile Design System

Living design system spec for `alqinsidev.net` (and companion brand reference for `mavis.alqinsidev.net`).

---

## 1. Intent & Aesthetic

Calm, airy senior-engineering product craft paired with subtle tactile physicality (Duolingo press-feel meets Stripe/Linear restraint). Every interactive control and primary card has a crisp tactile lip, while supporting elements stay flat and borderless so content breathes.

- **Closed Tailwind v3 palette only:** `sky`, `yellow`, `gray`, `white` — zero custom hex themes or gradients.
- **Two fonts only:** **Montserrat** for all UI & prose, **JetBrains Mono** strictly for metrics, tags, timestamps, and micro-metadata.
- **Zero blur glows or gimmicks:** No `blur-3xl` halos, no glassmorphism blur cards, no macOS traffic-light dots, no `//` code-comment gimmicks.

---

## 2. The 20/80 Tactile Rule

Reserve tactile depth for the 20% of elements that carry primary interaction or card structure; keep the other 80% flat and quiet:

| Layer | Treatment |
|---|---|
| **Action Buttons** (CTAs, filter pills, Resume pill) | Full pill (`.pill-btn`, `rounded-full`) with 1px matching border + crisp **3px `box-shadow` tactile lip** (no dark 2px outer outline). Depresses `2px` on `:active`. |
| **Brand Logo & Footer Tiles** | Two-tone tactile `alqinsi` (`sky-500`) + `dev` (`yellow-300`) pill with `border-2 border-b-4` + `.tactile-press`. |
| **Top-Level Cards** (Capabilities, Projects, Skills, Milestones) | Solid `bg-white`, crisp **1px `border`** top/sides + **`border-b-4`** tactile bottom ledge, generous `p-7 lg:p-8`, hover lift via `.tactile-card`. |
| **Section Dividers** | Clean **1px hairline** (`border-b border-gray-200/80`, `border-sky-200/70`, `border-yellow-200/70`) — never `border-b-4`. |
| **Supporting UI** (Stats, Tech Tags, Eyebrows, Role Callouts, Icon Tiles) | **Borderless:** typographic metrics with `divide-x`, flat soft-tinted tags (`bg-sky-50/90` or `bg-gray-100/90`), plain uppercase eyebrows, `border-l-2 border-sky-400` role accents. |

---

## 3. Color & Surface Tokens

| Token | Classes | Role |
|---|---|---|
| **Sky Canvas** | `bg-sky-50` (`#F0F9FF`) + `border-b border-sky-200/70` | Hero sections (`/` and `/portfolio`), Contact CTA band, Experience band |
| **Warm Yellow Canvas** | `bg-yellow-50/70` + `border-b border-yellow-200/70` | About intro & Core Stack bands, Home "Across the Stack" band |
| **Pure White Canvas** | `bg-white` + `border-b border-gray-200/80` | Impact metrics strip, Featured Work, Portfolio grid, About "How I Think" band |
| **Dark Footer** | `bg-gray-800` + `border-t border-gray-700` | Root footer with `text-white`, `text-gray-300`, `text-gray-400` (WCAG AA compliant) |
| **Primary Pill** | `.pill-btn .pill-btn-primary` (`#0EA5E9` fill, `0 3px 0 #0284C7` lip + soft sky shadow) | Primary CTAs (`View Projects`, `Email Me`, `Live Demo`, active filter) |
| **Secondary Pill** | `.pill-btn .pill-btn-secondary` (`#FFFFFF` fill, `1px #BAE6FD` border, `0 3px 0 #E0F2FE` lip, `#0284C7` text) | Secondary CTAs (`Ask My AI (MAVIS)`, `All Projects`, `Read Case Study`) |
| **Neutral Pill** | `.pill-btn .pill-btn-neutral` (`#FFFFFF` fill, `1px #E5E7EB` border, `0 3px 0 #E5E7EB` lip, `#374151` text) | Inactive filter pills, `Replay` |
| **Dark Neutral Pill** | `.pill-btn .pill-btn-dark` (`#1F2937` fill, `0 3px 0 #111827` lip, `#FFFFFF` text) | Active `Manual` state in About `ThinkingFlow` (reserves yellow for AI node & Resume) |
| **Accent Yellow Pill** | `.pill-btn .pill-btn-accent` (`#FACC15` fill, `0 3px 0 #CA8A04` lip, `#111827` text) | Sticky Navbar `Resume` CTA |
| **Category Badge** | `rounded-lg bg-yellow-100 px-2.5 py-1 text-xs font-bold text-yellow-800` | Project lead category tag, `Current` timeline pill |
| **Tech Tag** | `rounded-lg bg-sky-50/90 px-2.5 py-1 font-mono text-xs font-medium text-sky-700` | Borderless stack chips (muted variant: `bg-gray-100/90 text-gray-600`) |

---

## 4. Typography & Spatial Scale

- **Fonts:** `Montserrat` (`400–900`, `--font-montserrat`) + `JetBrains Mono` (`500, 700`, `--font-jetbrains-mono`) attached to `<body>` in `src/app/layout.tsx`.
- **Type Scale:**
  - Hero H1: `text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-gray-900`
  - Page H1: `text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900`
  - Section H2: `text-2xl md:text-4xl font-extrabold tracking-tight text-gray-900`
  - Card H3: `text-lg md:text-2xl font-extrabold text-gray-900`
  - Body Lead: `text-base md:text-lg leading-relaxed text-gray-600`
  - Body Copy: `text-sm md:text-base leading-relaxed text-gray-600`
  - Eyebrow: `text-xs font-bold uppercase tracking-widest text-sky-600` (or `text-yellow-700` on yellow canvas)
  - Metric Figure: `font-mono text-3xl md:text-4xl font-bold tracking-tight text-sky-600`
- **Spatial Rhythm:**
  - Max width: `max-w-6xl mx-auto px-6 md:px-8`
  - Section vertical padding: `py-20 md:py-28` (hero: `py-16 md:py-24 lg:py-28`, metrics strip: `py-12 md:py-16`)
  - Grid gaps: `gap-6 lg:gap-8` (skill tiles: `gap-5 lg:gap-6`)
  - Card internal padding: `p-7 lg:p-8` (portfolio cards: `p-7 md:p-9 lg:p-10`)

---

## 5. Tactile Physics CSS (`src/app/globals.css`)

- **`.pill-btn`**: `rounded-full`, `text-xs font-extrabold uppercase tracking-[0.06em]`, springy `100ms` lift (`-1px` on hover, `+2px` press down collapsing bottom shadow lip from `3px` → `1px`), `2px solid #0ea5e9` `:focus-visible` ring.
- **`.tactile-press`**: Used for two-tone logo, mobile menu buttons, modal close button, and footer social tiles (`-1px` hover, `+3px` press).
- **`.tactile-card`**: Subtle `160ms` `-3px` hover lift on clickable/featured cards. Keep Framer Motion `y` transforms on an outer wrapper so inline `transform: none` never blocks `.tactile-card:hover`.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables CSS transitions, paired with `<MotionConfig reducedMotion='user'>` in root layout.

---

## 6. Page Architecture

- **Global Shell (`layout.tsx`, `navbar.tsx`, `footer.tsx`):**
  - Sticky `h-20` white navbar (`border-b border-gray-200/80 bg-white/90 backdrop-blur-md`): two-tone `alqinsi dev` logo left; calm `Home`, `About`, `Portfolio`, `MAVIS AI`, `Land` links + yellow `.pill-btn-accent` `Resume` pill right. Full-screen `bg-sky-50` accessible mobile drawer (`Escape` close, scroll lock, focus restoration).
  - Horizontal split `bg-gray-800` footer (name, role, email left; tactile social icon tiles + copyright right). No floating `ResumeFab`.
- **Home (`/`):**
  1. `HomeHero` (`bg-sky-50`): `Senior Full-Stack AI Engineer` pill, headline, concrete proof paragraph, primary `View Projects →` pill and secondary `Ask My AI (MAVIS)` and `Explore Land` pills, inline LinkedIn/GitHub/Email links, framed portrait card (`Bandung, Indonesia · Remote / Onsite`).
  2. Impact Metrics Strip (`bg-white`): borderless 4-column typographic strip (`600K+`, `2M+`, `17K`, `7+`) with `lg:divide-x`.
  3. Across the Stack (`bg-yellow-50/70`): 3 equal tactile pillar cards (`AI & RAG Systems`, `Backend Services`, `Web & Mobile Apps`).
  4. Recent Work (`bg-white`): top 3 projects from Firebase RTDB (`SteveAI`, `SIPGN`, `JABAR AI`), uniform heights (`line-clamp-3`), up to 3 muted mono tags, deep-linked `/portfolio#<slug>` links.
  5. Contact Band (`bg-sky-50/70`): white tactile panel with 2 pill CTAs (`Email Me`, `Ask MAVIS AI`).
- **Portfolio (`/portfolio`):**
  - Hero (`bg-sky-50`): text left (`Selected Projects`), bespoke 4:3 isometric illustration right (`/images/portfolio-hero.jpg`).
  - Filter bar (`role="group"` + `aria-pressed` pill tabs with counts): `All Projects`, `AI & LLM`, `Backend & Scale`, `Full-Stack & Mobile`.
  - Project cards: 2-column **7/5 desktop grid** (content + editorial `border-l-2` `My Role` callout + naturally-sized `.pill-btn` actions left; `Carousel` or full-bleed local `/images/*.jpg` showcase right).
  - Case Study Modal (`ProjectDetailModal`): clean white header (no traffic-light dots), `max-w-2xl` readable markdown body, `Escape` + backdrop close, automatic focus move & opener restoration.
- **About (`/about`):**
  1. Intro (`bg-yellow-50/70`): centered `max-w-2xl` bio, 4 inline/2x2 metrics, `Explore Projects →` pill CTA.
  2. How I Think (`bg-white`): interactive `ThinkingFlow` Manual → Automated pipeline (`Meeting Notes`, `Ask Your Data`, `Incident Triage`) with yellow reserved for the bounded `AI Node`, anchored by the standalone `border-l-4 border-sky-500` `"Rule I Work By"` blockquote.
  3. Core Stack (`bg-yellow-50/70`): 3×2 grid of `SkillTile` cards (single-line mono sub-tags on desktop & mobile).
  4. Experience (`bg-sky-50/60`): `Journey` serpentine timeline (`lg+`, `PAD_Y = 145`, outer `-translate-y-1/2` wrapper) / left-rail vertical list (`<lg`, zero left-edge clipping).
- **OpenGraph (`/opengraph-image`):** Statically prerendered `1200×630` card via `next/og` mirroring the `sky-50` canvas, two-tone `alqinsi dev` badge, `Senior Full-Stack AI Engineer` pill, and 3-metric white tactile card.

---

## 7. Illustration Style Guide (`public/images/*.jpg`)

All custom portfolio visuals (`portfolio-hero.jpg`, `steveai-showcase.jpg`, `sipgn-showcase.jpg`, `mavis-showcase.jpg`) follow one unified art direction:
- 4:3 landscape, 2.5D clean tactile product aesthetic (Duolingo meets Linear).
- Uniform `#F0F9FF` (`bg-sky-50`) background edge-to-edge so `object-contain` blends seamlessly without borders or cropping.
- Only `#FFFFFF` cards, `#0EA5E9`/`#38BDF8` sky connectors, `#FDE047`/`#FACC15` yellow accents, soft slate shadows, and **zero text or numbers**.

## 8. Connected spatial portfolio

[Alqinsi Land](https://land.alqinsidev.net) is the interactive edition, sharing this visual language.
For known portfolio projects, cards expose a quiet **Explore in 3D** link using the verified slug-to-project-ID mapping in `src/lib/land-links.ts`.
The 2D portfolio remains the canonical accessible route and its content remains sourced from Neon; unknown projects have no invalid 3D link.
Land links open separately and preserve the portfolio session. The spatial client uses its own [HUD guide](https://github.com/alqinsidev/alqinsi-land/blob/main/DESIGN.md) with the same palette, fonts and tactile rule.
