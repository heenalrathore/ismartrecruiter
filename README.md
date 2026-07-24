# iSmartRecruit Replica

A structural and visual replica of [ismartrecruit.com](https://www.ismartrecruit.com) — an AI-first recruitment software marketing site — built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS and Framer Motion.

> **This is a local learning/practice build.** For visual fidelity, the real site's public image assets (the Aimi mascot, customer logos, named-agent portraits, integration icons, award badges, favicon) are bundled under [`public/assets/`](public/assets/) and referenced via `next/image`. These remain iSmartRecruit's property and are used here only for a personal replica — not for redistribution.

## Phase 7 — Pixel-match pass

The homepage and all inner pages were re-skinned to the real iSmartRecruit 2.0 look: the blue→purple→magenta gradient hero with the flying Aimi mascot and audience pill-tabs, amber / gradient CTAs, the dark MCP announcement bar, a dark on-brand footer, and three functional front-end widgets — the Aimi chat bubble, the floating CTA rail, and a cookie-consent banner (persisted in `localStorage`). Design tokens live in [`tailwind.config.ts`](tailwind.config.ts); the hero is [`src/components/marketing/home-hero.tsx`](src/components/marketing/home-hero.tsx) and the shared inner-page hero is [`src/components/marketing/page-hero.tsx`](src/components/marketing/page-hero.tsx).

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the full phase-by-phase build plan.

## Stack

- **Next.js 15** — App Router, server components by default
- **React 19** + **TypeScript** (strict, with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`)
- **Tailwind CSS** — custom `brand` / `ink` / `accent` design tokens
- **Framer Motion** — scroll reveals, reduced-motion aware
- **Zod** — shared validation between client forms and API routes
- **Vitest** + Testing Library

## Routes

| Route | Description |
|---|---|
| `/` | Homepage — 11 sections |
| `/features` | Features hub |
| `/features/applicant-tracking-system` | ATS product page |
| `/features/recruiting-crm` | Recruiting CRM product page |
| `/features/recruitment-automation` | Automation product page |
| `/ai` | AI agent roster + MCP Connector |
| `/solutions/executive-search` | Retained search firms |
| `/solutions/recruitment-agencies` | Staffing & recruitment agencies |
| `/solutions/direct-employers` | In-house TA teams |
| `/pricing` | Two-segment pricing + comparison tables |
| `/blog` | Knowledge hub (filterable by category) |
| `/integrations` | Integration grid + data migration |
| `/about` | Company, awards, offices |
| `/demo` | Demo request form |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run test       # vitest run
```

> On Windows PowerShell, use `npm.cmd` if `npm.ps1` is blocked by execution policy.

## Project structure

```
src/
├─ app/                    routes, API handlers, sitemap & robots
├─ components/
│  ├─ ui/                  Button, Badge, Accordion, Tabs, Avatar, Logo, StarRating
│  ├─ marketing/           page sections, cards, tables, hero & product templates
│  ├─ navigation/          header (mega-menu), footer, announcement bar
│  ├─ forms/               demo & newsletter forms
│  └─ motion/              scroll reveal wrapper
└─ lib/
   ├─ content.ts           ALL site copy and data — the single source of truth
   ├─ types.ts             shared TypeScript types
   ├─ validators.ts        Zod schemas
   └─ server/
      ├─ supabase.ts       service-role Supabase client (server-only)
      └─ repository.ts     lead & newsletter data access (Supabase inserts)
```

To change any copy on the site, edit [`src/lib/content.ts`](src/lib/content.ts) — the pages read everything from there.

## Database (Supabase)

The demo-request and newsletter forms persist to a **Supabase (Postgres)** database — **real data only,
no mock fallback**. All writes happen server-side in the API route handlers using the **service-role key**
(bypasses RLS, never exposed to the browser). If Supabase credentials are missing, a form submission
returns a `500` rather than silently storing to a throwaway store.

Data access is isolated behind [`src/lib/server/repository.ts`](src/lib/server/repository.ts), which uses
the service-role client from [`src/lib/server/supabase.ts`](src/lib/server/supabase.ts).

### Setup (Supabase CLI)

1. Create a free project at [supabase.com](https://supabase.com).
2. Copy [`.env.example`](.env.example) to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and
   `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API).
3. Push the schema to your cloud database (uses a Personal Access Token + DB password):

   ```bash
   SUPABASE_ACCESS_TOKEN=<pat> npx supabase link --project-ref <ref> --password <db-password>
   SUPABASE_ACCESS_TOKEN=<pat> SUPABASE_DB_PASSWORD=<db-password> npx supabase db push
   ```

   The migration in [`supabase/migrations/`](supabase/migrations/) creates the `leads` and
   `newsletter_subscribers` tables with Row Level Security enabled (deny-by-default).

## Notes

- **Pricing** follows the real site's pattern of hiding dollar amounts behind "Get Custom Pricing". Tier limits (candidate counts, active jobs) carry the differentiation.
- **Forms** validate with Zod on both the client and the server, then persist via Supabase (see [Database](#database-supabase) above).
