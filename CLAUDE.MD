# CLAUDE.MD - Portfolio Project Guide

## Project Overview

Hunter Bastian's personal portfolio website. Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 3 (shadcn / Radix / Base UI), Framer Motion + `motion`, Three.js via `@react-three/fiber`, MDX projects in `content/projects`.

**Source of truth:** `PRODUCT.md` (audiences, brand, anti-references) and `design.md` ("Quiet Field Notebook" tokens) win over this file wherever the two disagree. Read them before design or copy work.

## Commands

```bash
# Development
npm run dev              # Dev server on 127.0.0.1:3000 (use this, not dev:turbo)
npm run dev:turbo        # Turbopack dev mode — not the supported path, avoid

# Building
npm run build            # Production build
npm run build:analyze    # Build with bundle analysis (ANALYZE=true)
npm run start            # Start production server

# Quality
npm run lint             # ESLint
npx tsc --noEmit         # Type check
npm test                 # All unit tests: src/lib/*.test.mts + theme regressions (Node test runner)
npm run test:snake       # Snake game tests only
npm run optimize-images  # Optimize images via scripts/optimize-images.js
npm run lighthouse       # Lighthouse audit (requires local server running first)
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── about/                # About page
│   ├── projects/[slug]/      # Dynamic project pages
│   └── api/                  # API routes
├── components/
│   ├── AnimatedHomePage.tsx  # Main homepage animation orchestrator
│   ├── HeroCanvas.tsx        # Three.js 3D hero scene
│   ├── HeroCanvasWrapper.tsx # SSR-safe wrapper for HeroCanvas
│   ├── Footer.tsx
│   ├── FooterSnakeEasterEgg.tsx
│   ├── Header.tsx
│   └── ScrollToTop.tsx       # Floating back-to-top button
├── lib/
│   ├── projects.ts           # MDX project loading utilities
│   ├── motion.ts             # Framer Motion variants
│   └── snake.ts              # Snake game logic
└── types/
    └── project.ts            # Project type definitions
content/
└── projects/                 # MDX files (one per project)
public/
└── images/optimized/projects/ # Optimized webp project images
```

## Adding Projects

Create `content/projects/your-project.mdx` with this frontmatter:

```mdx
---
title: "Project Title"
displayTitle: "Override label on card"   # optional
description: "Short description."
category: "Mobile Design"
tags: ["UI Design", "Mobile Design"]
image: "/images/optimized/projects/your-image.webp"
video: "/images/projects/hover.mp4"      # optional hover video
demo: ""
github: ""
figjam: ""                               # optional FigJam slide link
featured: false                          # true = large card in grid
date: "2025-01-01"
---
```

Blog posts go in `content/blog/your-slug.mdx` with frontmatter: `title`, `description`, `date`, `tags` (optional). Blog nav link is prepared but hidden — add `{ name: 'BLOG', href: '/blog' }` to `PAGE_NAV` in `Header.tsx` to enable.

Run `npm run optimize-images` before adding new images.

## Motion System

Spring-first animation approach. Constants live in `src/lib/motion.ts`:
- `MOTION_EASE_SOFT [0.16, 1, 0.3, 1]` — default entrance/reveal ease
- `MOTION_EASE_EXIT [0.4, 0, 0.7, 0.2]` — exit transitions
- `MOTION_SPRING_SMOOTH { stiffness: 170, damping: 26, mass: 1 }` — interactive/layout elements
- `motionDurationMs()` / `motionDelayMs()` — helpers that respect `prefers-reduced-motion`

Animation orchestration uses the Interface Craft storyboard pattern: named timing constants, stage-driven sequencing via a single integer state, config objects at the top of the file.

## Icons

Uses `nucleo-pixel-essential` — React SVG icon library. Tree-shakeable ESM imports:
```tsx
import { IconChevronLeft, IconTag } from 'nucleo-pixel-essential'
<IconChevronLeft size={12} />
```
`IconProps` extends `SVGProps<SVGSVGElement>` with `size` and `title` props.

## Typography

All fonts are self-hosted (`next/font/local` in `src/app/layout.tsx`, `@font-face` in `globals.css` / `cards.css`). OFL licenses sit beside the files in `public/fonts/`.

- **DM Sans** (`--font-dm-sans`, variable 100–1000): body copy and interface text. Tailwind `font-sans`, `font-inter` and `font-header` all resolve to it.
- **Paper Mono** (`--font-paper-mono`, variable 100–800): dates, labels, technical text. Tailwind `font-mono`. The legacy `--font-geist-mono` and `--font-geist-pixel-square` variables are aliased to Paper Mono in `globals.css`.
- **PP Mondwest**: display accents (`@font-face` in `globals.css`).
- **Kuronuri 10**: serif bio text on the dark cards pages (`/`, `/projects`, `/cv`), loaded from `@lihbr/kuronuri` in `cards.css`.
- **HB Redaction**: serif accent (`font-redaction`).

Note: `design.md` still lists Geist Mono / Geist Pixel Square in its typography tokens; the code now renders Paper Mono through those variables.

Fluid sizing via `clamp()` in `tailwind.config.ts`.

## Gotchas

- **Use `npm run dev`, not `dev:turbo`** — production builds use webpack (`next build --webpack`), so dev on the same bundler
- **WATCHPACK_POLLING** is set in dev commands for filesystem watch reliability
- **Node 22.14.0** (see `.nvmrc`). CI should read the version from `.nvmrc`; `npm test` relies on `--experimental-strip-types`, which needs Node 22.6+
- **Three.js SSR**: Always use `HeroCanvasWrapper` (not `HeroCanvas` directly) for SSR safety
- **MDX errors**: Verify frontmatter fields and component imports; check `src/lib/projects.ts` for loading logic
- **Performance budget**: `.lighthousebudgets.json` — run `npm run build:analyze` after significant changes
- **`overflow-hidden` clips box shadows**: Framer Motion height-animation wrappers use `overflow-hidden`. Add padding (`pb-6`) to `contentClassName` to create space *inside* the clip boundary so child shadows render.
- **`CollapsibleSection` shadow clipping**: Use `contentClassName="mt-4 pb-6"` (not outer section padding) to prevent box shadows being clipped by the animation wrapper's `overflow-hidden`.
- **Profile picture**: `public/images/profilepicture.webp` — 200×200 WebP, 13KB. Regenerate with `sharp` if updating; keep dimensions ≤200px.
- **No frosted glass on Endeavors or Contact cards** — user explicitly reverted this; don't re-add.
- **No dark mode toggle** — user decided against it; site respects `prefers-color-scheme` only.
- **No PixelateHover or DepthCard** — removed in 2026-03-22 session, files deleted. Don't re-add.
- **Nav links**: Info, Work, Email, LinkedIn — Email is mailto, LinkedIn is external. No padding boxes, matches coordinates text style.
- **shadcn Card** used for Projects, Experience, Education panels — no ring/outline on cards.
- **About page** is split: `page.tsx` (server, metadata) + `AboutPageClient.tsx` (client, TextReveal animations).

## Color System

Tokens live in `globals.css` (`:root`, written in `oklch`) and follow `design.md`: warm paper canvas, soft ink, sparse green/blue accents. Don't hard-code hex values from this file; read the current tokens.

Two page families render differently:
- **Dark cards pages** (`/`, `/projects`, `/cv`): `html[data-cards-portfolio]`, canvas `#0E0E0D`, ink `#EDEBE6`, styles in `cards.css`. Set by the boot script in `layout.tsx`.
- **Light showcase pages** (`/playground`, 404): `html[data-home-showcase]`, canvas `HOME_SHOWCASE_CANVAS` from `src/lib/home-showcase.ts`.

No dark mode toggle (see Gotchas).

## Deployment

Vercel, auto-deploys from `master` branch. Set `NEXT_PUBLIC_GTM_ID` in Vercel environment variables when needed.

## Git

- Main branch: `master`
- Reference `CHANGELOG.md` for version history

## Verification

Run `npm run build` after multi-file changes. Run `npm run lint` before commits. For visual changes, run `npm run dev` and check in Dia browser.

## Skill routing

When the user's request matches an available skill, ALWAYS invoke it using the Skill
tool as your FIRST action. Do NOT answer directly, do NOT use other tools first.
The skill has specialized workflows that produce better results than ad-hoc answers.

Key routing rules:
- Product ideas, "is this worth building", brainstorming → invoke office-hours
- Bugs, errors, "why is this broken", 500 errors → invoke investigate
- Ship, deploy, push, create PR → invoke ship
- QA, test the site, find bugs → invoke qa
- Code review, check my diff → invoke review
- Update docs after shipping → invoke document-release
- Weekly retro → invoke retro
- Design system, brand → invoke design-consultation
- Visual audit, design polish → invoke design-review
- Architecture review → invoke plan-eng-review
