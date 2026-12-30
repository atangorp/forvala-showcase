# FORVALA — Production Portfolio & Engineering Hub (Public Showcase)

> **Sanitized public showcase of [`forvala.me`](https://www.forvala.me).**  
> The main production repository and personal archives (`cv/`, `paper/`, `sertif/`, internship notes, and historical commits) are kept private for security and privacy. This snapshot contains the live Next.js application source, design system specs, Supabase SQL schema, and AI-agent engineering guidelines with zero credentials or personal documents.

---

## Live Deployment

- **Production:** [https://www.forvala.me](https://www.forvala.me)
- **Author:** Fathan Orvala ([@atangorp](https://github.com/atangorp)) · [LinkedIn](https://linkedin.com/in/fathan-orvala-8622a9326)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lenis
- **Backend / Data:** Supabase (PostgreSQL + RLS migrations), Next.js Route Handlers (`/api/notify`)
- **Audio & Interactive:** Native Canvas 2D + programmatic Web Audio API (`src/components/arcade/sound.ts`) — zero external audio assets
- **Deployment:** Vercel

---

## Key Engineering Highlights

1. **AI-Native Engineering Guidelines (`AGENTS.md` & `DESIGN.md`)**  
   Explicit repository constraints governing visual discipline, component modularity, frame-rate budgets, and commit hygiene—designed for productive daily collaboration with AI coding agents.
2. **60–120 FPS Performance Discipline**
   - Conditional viewport mounting (`HeroDesktop` vs `HeroMobile`) to eliminate phantom physics loops.
   - Banned `mix-blend-difference` on high-frequency pointer/scroll loops to avoid full-viewport GPU repaints.
   - Hardware-accelerated transforms (`translate3d`, `opacity`) instead of stacked full-viewport blurs.
3. **Hardened Notification Route (`src/app/api/notify/route.ts`)**
   - Environment-only credentials (returns `503` when unconfigured; no hardcoded fallbacks).
   - Same-origin validation (`Origin` / `Referer` / `Sec-Fetch-Site`), optional `NOTIFY_SHARED_SECRET`, per-IP rate limiting, strict payload caps, and sanitized error responses.
4. **Database Schema & Privacy Migrations (`supabase/`)**  
   Includes `schema.sql` and migrations (e.g., removing stored guestbook emails and enforcing server-side admin flags).

---

## Directory Structure

```text
├── AGENTS.md               # Engineering, anti-lag & AI-agent guidelines
├── DESIGN.md               # Design system & typographic specification
├── .env.example            # Environment variable template (no real values)
├── public/                 # Static imagery & icons (personal PDFs excluded)
├── scripts/                # Favicon & OG image tooling
├── supabase/               # SQL schema & privacy migrations
└── src/
    ├── app/                # App Router pages (/, /projects, /research, /arcade, /deck, /design, /api)
    ├── components/         # Modular UI, hero (desktop/mobile isolated), arcade engine
    ├── data/               # Structured contact & content modules
    └── lib/                # Supabase client & shared animation tokens
```

---

## Run Locally

```bash
git clone https://github.com/atangorp/forvala-showcase.git
cd forvala-showcase
npm install
cp .env.example .env.local
# Optional: configure Supabase & Telegram env vars in .env.local
# Without them, the guestbook renders an honest empty state and /api/notify returns 503.
npm run dev
```

Build check:

```bash
npm run build
```

---

## Notes on Public Snapshot

- `cv/`, `paper/`, `sertif/`, and `public/*.pdf` are omitted from this public showcase; the deployed site serves public PDFs directly on `forvala.me`.
- `.env.example` contains placeholder keys only. Never commit real credentials.

## License

[MIT](LICENSE) © 2026 Fathan Orvala
