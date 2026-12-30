# AGENTS.md — FORVALA Engineering & Agent Guidelines

> **Repository**: `forvala` (Personal Portfolio, Research Hub & Digital Flagship)  
> **Author**: Fathan Orvala (`atangorp`)  
> **Mission**: *"In Every Flow, We Build For Value"*

---

## 1. Core Philosophy & Anti-AI-Slop Manifesto

This repository is an editorial, Swiss-brutalist digital flagship for an Informatics Engineering student, AI Trainer, and Computer Vision researcher.

### Strict Anti-AI-Slop Rules:
1. **NO Generic AI Tropes**:
   - Never use saturated neon purples, greens, or cyan gradients on buttons and borders.
   - Never use rounded cartoonish badges, generic arcade fonts, or stock SVG illustrations.
   - Never use placeholder text, lorem ipsum, or meaningless decorative filler.
2. **YES Editorial Minimalism & Architectural Rigor**:
   - High contrast monochrome foundations (`#ffffff` and `#000000` / `#0a0a0a`).
   - 1px hairline borders (`border-black/[0.06]`, `border-white/[0.08]`).
   - Extreme typographic hierarchy: monumental headings (`text-5xl` to `text-8xl`, `tracking-[-0.05em]`) contrasted with technical micro-copy (`text-[9px]` to `text-[11px]`, `tracking-[0.25em]`, uppercase).
   - Technical rigor: all interactive components must reflect real engineering data (telemetry, planar homography, model benchmarks, pipeline latencies).

---

## 2. Tech Stack & Environment

- **Framework**: Next.js 16 (App Router + Turbopack).
- **Styling**: Tailwind CSS (strictly tokenized, no arbitrary utility soup).
- **Animation**: Framer Motion.
- **Audio Engine**: Native Web Audio API (programmatic audio synthesis only; zero external audio assets).
- **Deployment**: Vercel (`main` branch automated deployment).

---

## 3. Directory Structure

```
forvala/
├── public/                 # Static media & optimized imagery
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout (fonts, providers, smooth scroll)
│   │   ├── page.tsx        # Curated long-scroll homepage (Hero to Footer)
│   │   ├── projects/       # Dedicated Projects catalog & architecture breakdowns
│   │   ├── research/       # Academic lab, n8n architecture, & publications
│   │   ├── arcade/         # Fullscreen Dino Runner Arcade Simulator
│   │   └── deck/           # Interactive pitch deck presentation
│   ├── components/
│   │   ├── hero/           # Modular hero components (Desktop vs Mobile isolated)
│   │   │   ├── Hero.tsx            # Smart orchestrator (Zero Phantom Execution)
│   │   │   ├── HeroDesktop.tsx     # 12-column desktop grid & magnetic elements
│   │   │   ├── HeroMobile.tsx      # Mobile portrait & landscape compact views
│   │   │   ├── InteractivePhoto.tsx# Desktop 3D alpha scan photo
│   │   │   ├── MobileIDCard.tsx    # Mobile gesture drag cards
│   │   │   └── types.ts            # Shared hero types
│   │   ├── arcade/         # Swiss-Brutalist Dino Runner Arcade Simulator
│   │   │   ├── DinoGame.tsx        # Canvas runner simulation engine
│   │   │   ├── ArcadeModal.tsx     # Brutalist dark-glass modal container
│   │   │   └── sound.ts            # Programmatic acoustic audio synth
│   │   └── ui/             # Reusable UI primitives & shared modals
│   └── lib/
│       └── animations.ts   # Shared cubic-bezier easing tokens
├── AGENTS.md               # This operating manual
├── DESIGN.md               # Visual design system specifications
└── README.md
```

---

## 4. Performance, Anti-Lag & Memory Mandates (Strict Solid 60–120 FPS)

1. **Absolute Anti-Lag Mandate (Silky Smooth Performance)**:
   - The website must NEVER feel sluggish, heavy, or laggy on any client hardware (MacBook, Windows, iPhone, Android).
   - Solid 60–120 FPS target for all scrolling, hover states, and animations.
   - Any component or animation that induces dropped frames, micro-stuttering, or high CPU/GPU fan spin must be immediately refactored or removed.
2. **Strict Ban on `mix-blend-difference` on High-Frequency Loops**:
   - NEVER use `mix-blend-mode: difference` or `mix-blend-difference` on elements tied to `mousemove`, pointer drag, scroll listeners, or `requestAnimationFrame` loops (e.g., custom cursors).
   - *Technical Reason*: Per-frame difference blending triggers full-viewport GPU re-compositing and repaints 60–120 times/sec, causing severe frame drops and device heating.
   - Use hardware-accelerated transforms (`translate3d`, `opacity`, `will-change: transform`) and class-based tone switching instead.
3. **Zero Phantom Execution**:
   - Desktop and Mobile physics loops must NEVER run concurrently in memory. Use conditional viewport mounting (`isDesktop ? <HeroDesktop /> : <HeroMobile />`) so unrendered viewports do not waste CPU/GPU cycles.
4. **No Cascading CSS Filter / Blur Spam**:
   - Never stack multiple nested full-viewport `backdrop-blur` layers or heavy box-shadow chains on moving/scrolled DOM nodes.
5. **Zero Asset Bloat**:
   - Interactive games and audio must use native Canvas 2D and programmatic Web Audio API synthesizers (`src/components/arcade/sound.ts`). Zero heavy third-party gaming bundles or external `.mp3` files.

---

## 5. Navigation & Header Hierarchy

The Header serves as a curated portal to the flagship hubs:
- **Logo**: Direct link to `/` with smooth transition.
- **OVERVIEW**: Link / anchor to the narrative scroll.
- **PROJECTS**: Link to `/projects` (Never clutter the header with sub-project links).
- **RESEARCH**: Link to `/research` (Academic lab, workflow automation, and publications).
- **ARCADE**: Tactile nav item launching the Dino Runner Simulator.
- **ENGAGE**: Magnetic CTA button triggering the contact modal.
- *(Note: Do NOT place `Deck` in the main header).*

---

## 6. Git & Commit Guidelines

Follow Conventional Commits strictly:
- `feat(scope)`: New user-facing capability.
- `fix(scope)`: Bug fix or responsive correction.
- `refactor(scope)`: Structural or architectural clean-up.
- `perf(scope)`: Performance, frame-rate, or bundle optimization.
- `docs(scope)`: Documentation or design spec update.

Always run `npm run build` to verify 0 TypeScript and build errors before committing and pushing.
