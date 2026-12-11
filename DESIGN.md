# DESIGN.md — alqinsidev.net Tactile Redesign

Design storyboard + token spec for the full "tactile" (Duolingo-physicality) revamp.
Source of truth: `/Users/padlanalqinsi/Downloads/alqinsidev_net_tactile_design_system_storybook.html`
Visual reference: `prototype/tactile-revamp.html`

---

## 1. Intent

Replace the current flat/gradient portfolio UI with a tactile, playful "3D ledge" look. Every
interactive surface sits on a visible 4px bottom edge (`border-b-4` + darker bottom border) and
physically presses down on click. Zero custom colors — Tailwind v3 default palette only. No new
dependencies. Existing content and data flow (Firebase `/api/portfolio`, `/api/gemini/*`) stay
untouched.

## 2. Audience

Visitors/recruiters browsing a personal portfolio: primary persona is a hiring manager or fellow
engineer skimming for (a) who Padlan is, (b) proof of engineering work, (c) how to reach him or get
his resume. Secondary audience: the site owner (Padlan) who maintains content in Firebase.

## 3. Design Vision & Principles

1. **Physicality** — every button/card/tile is a "key" or "chip" with a 4px ledge. Hover lifts
   (`translateY(-1px)` press / `-3px` card), active press pushes down (`translateY(3px)` + ledge
   collapses to 2px).
2. **Playful restraint** — Duolingo-style chunkiness via `font-extrabold uppercase tracking-wider`,
   rounded-2xl/3xl corners, and the two-tone logo. No sparkles, no glow, no invented metrics.
3. **Zero custom colors** — only Tailwind v3 default `sky`, `yellow`, `gray` steps. New shades are
   forbidden; the token table below is closed.
4. **Two fonts only** — Montserrat for everything, JetBrains Mono for code/tech tags/status.
5. **Full-page section rhythm** — stacked sections each carry a distinct canvas tint and a
   `border-b-4` separator; footer closes with a dark `bg-gray-800` block.

---

## 4. Design Tokens

### 4.1 Surface + Border + Text tokens

Every surface is `{surface} {border} {text}`. Hover steps included where defined.

| Token | Surface | Border | Text | Role |
|---|---|---|---|---|
| **Primary Sky Action** | `bg-sky-500` `hover:bg-sky-400` | `border-2 border-sky-600 border-b-4 border-b-sky-700` | `text-white` | Main CTAs, primary buttons, active nav pill |
| **Sky Tinted Canvas** | `bg-sky-50` | `border-2 border-sky-200 border-b-4 border-b-sky-300` | `text-sky-800` | Hero backdrop, MAVIS section chrome |
| **Navbar Sky Accent** | `bg-sky-300` | `border-2 border-sky-400 border-b-4 border-b-sky-500` | `text-sky-950` | Mobile full-screen drawer, secondary highlights |
| **Warm Yellow Accent** | `bg-yellow-400` `hover:bg-yellow-300` | `border-2 border-yellow-500 border-b-4 border-b-yellow-600` | `text-gray-800` | Resume FAB, featured badge, `dev` logo pill |
| **About Warm Canvas** | `bg-yellow-50` | `border-2 border-yellow-200 border-b-4 border-b-yellow-300` | `text-gray-800` | About section, skill-tile backdrop |
| **Tactile Surface Card** | `bg-white` | `border-2 border-gray-200 border-b-4 border-b-gray-300` | `text-gray-700` | ProjectCard, experience nodes, base card |
| **Footer Dark Block** | `bg-gray-800` | `border-t-4 border-gray-950` | `text-gray-100` | Root footer |

**Footer note:** the footer uses a *top* ledge (`border-t-4 border-gray-950`) because it is the
page's bottom edge — there is nothing below it to cast a shadow onto. The dark "code snippet" card
variant (used inside gray-800 surfaces) is `border-2 border-gray-700 border-b-4 border-b-gray-950`.

### 4.2 Status badge / sub-pill variants

| Variant | Classes |
|---|---|
| **Featured (yellow)** | `px-3 py-1 rounded-xl bg-yellow-300 border-b-2 border-yellow-500 text-gray-800 text-xs font-extrabold uppercase tracking-wider` |
| **Sky status** | `px-3 py-1 rounded-xl bg-sky-100 border-b-2 border-sky-300 text-sky-700 text-xs font-extrabold uppercase tracking-wider` |
| **Mono tech tag** | `px-3 py-1 rounded-xl bg-sky-50 text-sky-700 border-2 border-sky-200 font-mono text-xs font-bold` |
| **LVL badge** | `px-2.5 py-1 rounded-xl bg-yellow-300 border-b-2 border-yellow-500 text-gray-800 text-[10px] font-extrabold` |

---

## 5. Typography Scale

Fonts (via `next/font/google`): **Montserrat** weights 400/500/600/700/800/900, **JetBrains Mono**
weights 500/700. Root body `text-gray-700`.

| Role | Classes |
|---|---|
| Hero Display (H1) | `text-4xl md:text-6xl font-extrabold tracking-tight text-gray-800 leading-tight` |
| Section Heading (H2) | `text-3xl md:text-4xl font-extrabold tracking-tight text-gray-800` |
| Card Title (H3) | `text-xl md:text-2xl font-extrabold text-gray-800` |
| Body Lead | `text-base md:text-lg font-normal text-gray-600 leading-relaxed` |
| Body Small | `text-sm font-normal text-gray-600 leading-relaxed` |
| Chunky UI Label / Nav | `text-xs font-extrabold uppercase tracking-wider` |
| Mono Tag / Status | `font-mono text-xs font-bold uppercase tracking-widest text-gray-500` |
| Mono Micro | `font-mono text-[10px] font-bold uppercase tracking-widest` |

---

## 6. Tactile Physics CSS

Add to `src/app/globals.css` verbatim (no Tailwind keyframes needed):

```css
.tactile-press {
  transition: transform 90ms cubic-bezier(0.34, 1.56, 0.64, 1),
    background-color 150ms ease,
    border-color 150ms ease;
}
.tactile-press:hover {
  transform: translateY(-1px);
}
.tactile-press:active {
  transform: translateY(3px);
  border-bottom-width: 2px !important;
  margin-bottom: 2px;
}

.tactile-card {
  transition: transform 160ms cubic-bezier(0.34, 1.56, 0.64, 1),
    border-color 160ms ease;
}
.tactile-card:hover {
  transform: translateY(-3px);
}

@media (prefers-reduced-motion: reduce) {
  .tactile-press,
  .tactile-card {
    transition: none;
  }
}
```

Also restore `-webkit-tap-highlight-color: transparent;` on `body` and set
`body { background-color: #f8fafc; }` (Tailwind `slate-50`).

---

## 7. Storyboard / Flow

```mermaid
flowchart TD
  N[Navbar — fixed, h-20, white, border-b-4 sky-200] --> H[Home / landing]
  N --> A[About]
  N --> P[Portfolio]
  N --> PG[Playground]
  H --> |scroll| A
  A --> |scroll| P
  P --> |scroll| PG
  F[Footer — gray-800, border-t-4 gray-950] <--> |all pages| N
  R[Resume FAB — fixed bottom-right, yellow, all pages] -.-> |tooltip| D[Download resume PDF]

  subgraph Mobile
    N --> |hamburger| MD[Full-screen sky-300 drawer]
    MD --> |tap link / Escape| N
  end

  subgraph Portfolio
    PC[ProjectCard] --> |Read more| MOD[ProjectDetailModal]
  end
```

Routing is real routes (not anchors): `/`, `/about`, `/portfolio`, `/playground`. The prototype's
`#top/#about/#projects/#playground` anchors are prototype-only; production uses `next/link`.

---

## 8. Page-by-Page Storyboard

### 8.0 Shared layout shell

- `<body class="antialiased">` — add `antialiased`.
- `<Navbar />` fixed top, `<Footer />` fixed flow at bottom, `{children}` between, Resume FAB
  rendered once in `layout.tsx` (not per-page).

### 8.1 Home (`src/app/page.tsx`)

Section order:
1. **Hero** — `bg-sky-50 border-b-4 border-sky-200`. Container
   `max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-10`.
   Left: status chip → H1 → lead → two CTAs. Right: portrait card.
2. **About/Skills strip** — `bg-yellow-50 border-b-4 border-yellow-200` (same composition as About
   page skills grid; reuse the SkillTile component).
3. **Featured Projects** — `bg-white border-b-4 border-gray-200`, heading + 3-col grid of
   ProjectCard.
4. **MAVIS Playground teaser** — `bg-sky-100 border-b-4 border-sky-300`, the MAVIS chat card
   (shared component), max-w-xl centered.

Responsive: hero stacks column on mobile (`flex-col`, center text) → row on `lg:`. Skills grid
`grid-cols-1 sm:grid-cols-2`. Projects `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.

Interaction: hero CTAs `tactile-press`; cards `tactile-card`.

### 8.2 About (`src/app/about/page.tsx`)

- Canvas: `bg-yellow-50 border-b-4 border-yellow-200`.
- Container `max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16`.
- Layout `flex flex-col lg:flex-row gap-10`:
  - Left (`lg:w-1/2`): H2 "PADLAN ALQINSI", role line `text-sm font-bold uppercase tracking-wider text-yellow-700`,
    4 body paragraphs `text-sm text-gray-600 leading-relaxed`.
  - Right (`lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start`): 6 SkillTile cards.
- The current standalone portrait image is replaced by the skill grid (the portrait lives in the
  Home hero). See Open Questions §13.

### 8.3 Portfolio (`src/app/portfolio/page.tsx`)

- Section 1 (intro): `bg-sky-50 border-b-4 border-sky-200`. Two-column on `md:`: left banner image
  (keep existing Firebase SVG), right H1 "MY PORTFOLIO" + 2 intro paragraphs.
- Section 2 (grid): `bg-white border-b-4 border-gray-200`. `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5`
  of ProjectCard, fed by `/api/portfolio` (unchanged data flow).
- Resume FAB moved to `layout.tsx` (global).

### 8.4 Playground (`src/app/playground/page.tsx`)

- Canvas: `bg-sky-100 border-b-4 border-sky-300`.
- Two sections stacked:
  1. **MAVIS chat** (PersonalBotSection) — `max-w-xl mx-auto` MAVIS card (shared component).
  2. **FAQ chat** (CustomFaqSection) — same card shell, plus FAQ management sidebar
     (`lg:w-1/4`) on desktop, stacked on mobile.
- Keep the streaming Gemini logic and `sendGTMEvent` untouched — restyle only.

---

## 9. Shared Components

### 9.1 Navbar (`src/components/navbar/navbar.tsx`)

```text
<header class="fixed top-0 left-0 right-0 z-50 h-20 bg-white/95 backdrop-blur-sm border-b-4 border-sky-200">
  <div class="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-3">
    [two-tone logo link]   [desktop nav]   [hamburger md:hidden]
```

- Logo (clickable, `tactile-press`):
  `flex items-center rounded-2xl border-2 border-sky-600 border-b-4 border-b-sky-700 overflow-hidden font-extrabold text-base md:text-lg tracking-tight`
  - `alqinsi` pill: `bg-sky-500 text-white px-2.5 py-1 md:px-3`
  - `dev` pill: `bg-yellow-300 text-gray-800 px-2 md:px-2.5 py-1`
- Desktop nav (`hidden md:flex items-center gap-2`):
  - Active: `px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-sky-100 text-sky-700 border-2 border-sky-300 border-b-4 border-b-sky-400`
  - Inactive: `px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider text-gray-600 border-2 border-transparent hover:text-sky-600 hover:bg-sky-50`
- Hamburger (`md:hidden`, `tactile-press`):
  `p-3 rounded-2xl bg-sky-100 text-sky-700 border-2 border-sky-200 border-b-4 border-b-sky-300`
- Nav links: Home `/`, About `/about`, Portfolio `/portfolio`, Playground `/playground`.

### 9.2 Mobile sky drawer

Replaces the current animated hamburger overlay. `AnimatePresence` + slide, `bg-sky-300`.

```text
<AnimatePresence>
  {open && (
    <motion.div  initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}
                 transition={{type:"spring", stiffness:300, damping:30}}
                 class="fixed inset-0 z-[60] bg-sky-300 flex flex-col p-5 md:hidden"
                 role="dialog" aria-modal="true" aria-label="Menu">
      [header row: logo + close button]
      [nav: stacked full-width white tactile buttons]
      [footer: font-mono micro "alqinsidev.net"]
```

- Close button: `p-3 rounded-2xl bg-white text-sky-700 border-2 border-sky-400 border-b-4 border-b-sky-600 tactile-press`
- Nav buttons:
  `w-full py-3.5 rounded-2xl bg-white text-sky-700 text-center font-extrabold text-sm uppercase tracking-wider border-2 border-sky-400 border-b-4 border-b-sky-600 tactile-press`
- Footer label: `text-center font-mono text-[11px] font-bold uppercase tracking-widest text-sky-900`
- Drawer closes on: link tap, close button, `Escape`, backdrop click.

### 9.3 Footer (`src/components/footer/footer.tsx`)

```text
<footer class="bg-gray-800 border-t-4 border-gray-950 text-gray-200">
  <div class="max-w-6xl mx-auto px-4 md:px-6 py-12 flex flex-col items-center gap-5">
    [two-tone logo] [5 social tiles] [mono copyright]
```

- Social tile: `w-11 h-11 rounded-xl bg-gray-700 border-2 border-gray-600 border-b-4 border-b-gray-900 flex items-center justify-center tactile-press`
  hover text: LinkedIn `hover:text-blue-400`, GitHub `hover:text-white`, Instagram
  `hover:text-pink-400`, X `hover:text-sky-400`, Email `hover:text-red-400`.
- Copyright: `font-mono text-[11px] uppercase tracking-widest text-gray-400` → `© 2026 alqinsidev.net`.

### 9.4 Resume FAB (global, in `layout.tsx`)

```text
<div class="fixed bottom-6 right-4 md:right-6 z-40 flex items-center gap-3 group">
  [tooltip: hidden md:block, AnimatePresence on hover/focus]
  [yellow medallion link]
```

- Tooltip: `px-4 py-2 rounded-2xl bg-gray-800 text-white text-xs font-extrabold uppercase tracking-wider border-2 border-gray-700 border-b-4 border-b-gray-950 whitespace-nowrap`
  (text "Check my printed portfolio!"; `group-hover`/`group-focus-within` reveal).
- Medallion (`<a>`): `w-14 h-14 rounded-full bg-yellow-400 hover:bg-yellow-300 text-gray-800 border-2 border-yellow-500 border-b-4 border-b-yellow-600 flex items-center justify-center shadow-lg tactile-press`
  with `FaFileLines` icon (`react-icons/fa`).
- href stays the existing Google Drive resume URL.

---

## 10. Component Inventory (exact classes)

### TactileButton (variants + sizes)

Base: `inline-flex items-center justify-center gap-2.5 font-extrabold uppercase tracking-wider tactile-press cursor-pointer select-none`

| Variant | Classes |
|---|---|
| primary | `bg-sky-500 hover:bg-sky-400 text-white border-2 border-sky-600 border-b-4 border-b-sky-700` |
| secondary | `bg-white hover:bg-sky-50 text-sky-600 border-2 border-sky-200 border-b-4 border-b-sky-300` |
| accent | `bg-yellow-400 hover:bg-yellow-300 text-gray-800 border-2 border-yellow-500 border-b-4 border-b-yellow-600` |
| ghost | `bg-transparent hover:bg-gray-100 text-gray-600 border-2 border-transparent hover:border-gray-200` |

| Size | Classes |
|---|---|
| sm | `px-4 py-2 text-xs rounded-xl` |
| md | `px-6 py-3 text-sm rounded-2xl` |
| lg | `px-8 py-4 text-base rounded-2xl` |

### Two-tone logo

`flex items-center rounded-2xl border-2 border-sky-600 border-b-4 border-b-sky-700 overflow-hidden font-extrabold text-base md:text-lg tracking-tight`
— `alqinsi`: `bg-sky-500 text-white px-2.5 py-1 md:px-3` — `dev`: `bg-yellow-300 text-gray-800 px-2 md:px-2.5 py-1`

### ProjectCard

```text
<article class="flex flex-col justify-between rounded-3xl bg-white p-6 border-2 border-gray-200 border-b-4 border-b-gray-300 hover:border-sky-400 hover:border-b-sky-500 tactile-card">
  <div>
    [badge: yellow-300 or sky-100 status pill]
    <h3 class="text-xl md:text-2xl font-extrabold text-gray-800 mb-2">{name}</h3>
    <p class="text-sm font-normal text-gray-600 leading-relaxed mb-5">{summary}</p>
  </div>
  <div>
    [tech tags: flex flex-wrap gap-2 mb-5]
    <div class="flex items-center gap-3 pt-4 border-t-2 border-gray-100">
      [Live Demo button: primary, flex-1] [Code button: ghost, flex-1]
```

- Live Demo: `flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold uppercase tracking-wider border-2 border-sky-600 border-b-4 border-b-sky-700 tactile-press`
- Code: `inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white hover:bg-gray-50 text-gray-700 text-xs font-extrabold uppercase tracking-wider border-2 border-gray-200 border-b-4 border-b-gray-300 tactile-press`
- Read-more modal trigger: `text-sky-600 hover:underline cursor-pointer font-bold` inside contribution block.
- Existing `Carousel` stays but re-styled: arrows become `tactile-press` white tiles; indicators
  `bg-sky-500` active / `bg-gray-300` idle; image container `rounded-2xl border-2 border-gray-200 border-b-4 border-b-gray-300`.

### SkillTile

```text
<div class="rounded-2xl bg-white border-2 border-yellow-300 border-b-4 border-b-yellow-400 p-4 flex items-center justify-between gap-3 tactile-card">
  <div class="flex items-center gap-3">
    <div class="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 border-2 border-sky-200 flex items-center justify-center text-base">[icon]</div>
    <div>
      <div class="text-sm font-extrabold text-gray-800">{name}</div>
      <div class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{category}</div>
    </div>
  </div>
  <span class="px-2.5 py-1 rounded-xl bg-yellow-300 border-b-2 border-yellow-500 text-gray-800 text-[10px] font-extrabold">LVL {n}</span>
</div>
```

Skills (from prototype): Golang Services (LVL 5), TypeScript & Next.js (LVL 4), Python &
Automation (LVL 5), C/C++/C# (LVL 4), LLM & RAG Pipelines (LVL 4), Docker & Kubernetes (LVL 4).

### MAVIS chat card (shared)

```text
<div class="max-w-xl mx-auto w-full rounded-3xl bg-white border-2 border-sky-300 border-b-4 border-b-sky-400 overflow-hidden shadow-sm">
  [header  ] <div class="bg-sky-50 border-b-2 border-sky-200 px-5 py-3.5 flex items-center justify-between">
               [avatar w-10 h-10 rounded-2xl bg-sky-500 border-b-4 border-sky-700 text-white] [name + status]
               [Clear: px-3 py-1.5 rounded-xl bg-white text-gray-600 border-2 border-gray-200 border-b-4 border-b-gray-300 text-[11px] font-extrabold uppercase tactile-press]
  [feed    ] <div class="p-5 space-y-3.5 h-72 overflow-y-auto bg-white" aria-live="polite">
  [presets ] <div class="px-5 py-2.5 bg-sky-50/70 border-t-2 border-sky-100 flex flex-wrap gap-2"> (pill buttons)
  [input   ] <form class="p-3.5 bg-white border-t-2 border-gray-100 flex items-center gap-2">
```

- Status dot: `w-2 h-2 rounded-full bg-sky-500` next to `Online` label
  `text-[11px] font-bold text-sky-700`.
- User bubble: `max-w-[82%] px-4 py-3 rounded-2xl bg-sky-500 text-white border-2 border-sky-600 border-b-4 border-b-sky-700 text-xs md:text-sm font-semibold`
- Assistant bubble: `max-w-[85%] px-4 py-3 rounded-2xl bg-gray-100 text-gray-800 border-2 border-gray-200 border-b-4 text-xs md:text-sm leading-relaxed`
- Preset pill: `px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 text-sky-700 border-2 border-sky-200 border-b-4 border-b-sky-300 text-[11px] font-extrabold tactile-press`
- Input: `flex-1 px-4 py-2.5 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-sky-400 focus:bg-white focus:outline-none text-xs font-bold text-gray-700`
- Send: `px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white border-2 border-sky-600 border-b-4 border-b-sky-700 text-xs font-extrabold uppercase tracking-wider tactile-press`

### ProjectDetailModal + FAQ Modal

- Overlay: `fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4`
- Panel: `w-full max-w-[820px] max-h-[90vh] bg-white rounded-3xl border-2 border-gray-300 border-b-4 border-b-gray-400 overflow-hidden shadow-xl`
- Keep macOS-style titlebar (red/yellow/green dots) but titlebar becomes
  `flex items-center justify-between bg-gray-100 px-4 py-2 border-b-2 border-gray-200`.
- Close buttons become `tactile-press` tiles.

### FAQ management sidebar (CustomFaqSection)

- Card: `rounded-2xl bg-white border-2 border-gray-200 border-b-4 border-b-gray-300 p-6`
- "Add New FAQ": primary TactileButton `md` full width.
- FAQ list item: `border-2 border-gray-200 border-b-4 border-b-gray-300 rounded-xl p-3 bg-gray-50`

---

## 11. Motion Spec

**Primary press physics = CSS classes** (`.tactile-press`, `.tactile-card`) — no JS, reduced-motion
safe. framer-motion is kept ONLY for entrance/exit + the existing animations, not duplicated for
press.

| Where | framer-motion mapping |
|---|---|
| TactileButton (if JS press desired instead of CSS) | `whileHover={{y:-1}}` `whileTap={{y:3}}` `transition={{type:"spring", stiffness:600, damping:30}}` |
| Resume FAB | `whileHover={{scale:1.1, y:-2}}` `whileTap={{scale:0.95, y:2}}` (spring 600/30) |
| ProjectCard / SkillTile lift | prefer `.tactile-card` CSS; framer equiv `whileHover={{y:-3}}` |
| Hero entrance | keep existing variants (fade/x), retime to `duration: 0.6` max |
| Carousel crossfade | `AnimatePresence mode="wait"`, opacity only, `duration:0.3` |

**AnimatePresence applies at:**
1. Mobile drawer (slide x 100%→0, spring 300/30).
2. Resume FAB tooltip (opacity + x 20→0, `duration:0.2`).
3. Carousel image swap (opacity crossfade).
4. Chat bubbles (`opacity` fade, bot delay `0.3`).

**Reduced motion:** wrap app in `<MotionConfig reducedMotion="user">` in `layout.tsx`; CSS already
handles `.tactile-press`/`.tactile-card` via the media query.

---

## 12. Accessibility

- **Contrast:** `text-gray-700` on `bg-white` (7:1+), `text-gray-800` on `bg-yellow-300`/`bg-sky-100`
  (7:1+), `text-white` on `bg-sky-500` (4.6:1 — use for large/bold text and buttons only), white on
  `bg-gray-800` (10:1+). Do not use `text-gray-400` for meaningful copy on white.
- **Focus:** all buttons/links keep default focus ring AND add `focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2`.
  Never remove outline without a visible replacement.
- **Reduced motion:** `.tactile-*` transitions off via CSS; `MotionConfig reducedMotion="user"` for framer.
- **Drawer keyboard:** `Escape` closes; `aria-expanded` on hamburger; `role="dialog" aria-modal="true"`
  on drawer; focus moves to close button on open, returns to hamburger on close; body scroll locked
  (`overflow-hidden`).
- **Modal keyboard:** keep existing `Escape`/Enter handling; add focus trap; `aria-modal`.
- **Touch targets:** minimum 44×44px — all tiles/buttons above meet or exceed (hamburger `p-3`,
  social `w-11 h-11`, FAB `w-14 h-14`).
- **Images:** keep descriptive `alt` text. No decorative emoji in copy (the FAQ banner emoji 👋 is
  removed).

---

## 13. Migration Notes (current → tactile)

| Current | Tactile target |
|---|---|
| `bg-gradient-to-b from-sky-200 to-sky-100` (Home hero) | `bg-sky-50 border-b-4 border-sky-200` |
| `font-bold` / `font-extralight` scattered | `font-extrabold` + `tracking-tight` (headings) / `font-normal text-gray-600` (body) |
| `rounded-lg` buttons | `rounded-2xl` + `border-2 border-b-4` ledge |
| `bg-sky-600` resume FAB (portfolio page) | yellow-400 FAB, moved to `layout.tsx`, global |
| Navbar hamburger (animated bars + bg-sky-300 overlay) | sky-300 full-screen drawer with white tactile buttons |
| Navbar links `Home/About/Portfolio/MAVIS AI` | `Home/About/Portfolio/Playground` |
| `NavLink` active `bg-gray-700` | `bg-sky-100 text-sky-700 border-sky-300 border-b-4 border-b-sky-400` |
| Footer text links only | gray-700 tactile social tiles + logo + mono copyright |
| `Badge` `bg-gray-400` pill | mono tech tag `bg-sky-50 ... font-mono` |
| `ChatBuble` gradient bubbles + "AI" avatar | sky/gray tactile bubbles (avatar optional) |
| `Modal` flat border | `border-2 border-gray-300 border-b-4 border-b-gray-400 rounded-3xl` |
| Montserrat weight 400 only (`layout.tsx`) | Montserrat 400–900 + JetBrains Mono via `next/font/google` |
| `globals.css` bare directives | + `.tactile-press` / `.tactile-card` / reduced-motion / body bg |

**Do not change:** `/api/portfolio` fetch, `/api/gemini/*` streaming, `sendGTMEvent`, Firebase
content, `domain/response.ts` types, metadata/GTM in `layout.tsx`.

---

## 14. Engineering Handoff — Files

**Create**
- `src/components/ui/TactileButton.tsx` — variants/sizes above.
- `src/components/ui/Logo.tsx` — two-tone logo.
- `src/components/ui/ResumeFab.tsx` — yellow FAB + tooltip (global).
- `src/components/ui/SkillTile.tsx` — skill tile.
- `src/components/ui/MavisChatCard.tsx` — shared chat card shell (header/feed/presets/input).

**Modify**
- `src/app/globals.css` — tactile CSS + body styles.
- `src/app/layout.tsx` — add JetBrains Mono + Montserrat weights, `antialiased`,
  `<MotionConfig reducedMotion="user">`, render `<ResumeFab />`, keep GTM/metadata.
- `src/components/navbar/navbar.tsx` — tactile navbar + drawer.
- `src/components/navbar/navLink.tsx` — tactile active/inactive pills.
- `src/components/footer/footer.tsx` — tactile dark footer.
- `src/components/modal.tsx` — tactile panel.
- `src/components/carousel/carousel.tsx` — tactile arrows/indicators/frame.
- `src/app/page.tsx` — hero + section rhythm (Home).
- `src/app/about/page.tsx` — bio + skills grid.
- `src/app/portfolio/page.tsx` — intro + card grid, remove inline FAB.
- `src/app/portfolio/components/projectCard.tsx` — tactile card, badges, buttons.
- `src/app/portfolio/components/projectDetailModal.tsx` — tactile panel.
- `src/app/playground/page.tsx` — canvas tint + spacing.
- `src/app/playground/components/personalBotSection.tsx` — use MavisChatCard.
- `src/app/playground/components/customFaqSection.tsx` — tactile FAQ card + sidebar + modal.
- `src/app/playground/components/chatBuble.tsx` — tactile bubbles.

---

## 15. Resolved Decisions

1. **Nav "MAVIS AI" external link** → footer tile only. Nav stays Home/About/Portfolio/Playground.
2. **About portrait** → drop from About. Portrait lives only in Home hero.
3. **Home scope** → full one-page scroll: Hero → About strip → Projects grid → MAVIS teaser.
4. **Tooltip copy** → "Check my printed portfolio!".
5. **MAVIS card height** → unify both chat cards on `h-72` feed height.
6. **LVL badges** → keep playful "LVL n" gamification labels.
