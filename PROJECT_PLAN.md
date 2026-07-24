# iSmartRecruit Replica — Project Plan

A structural and visual replica of [ismartrecruit.com](https://www.ismartrecruit.com), built on Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion.

This project began as "RecruitPilot", a generic recruitment-SaaS starter. It has been rebuilt into an iSmartRecruit replica: the reusable component primitives were kept, and everything else — palette, copy, information architecture, page set — was replaced.

> **Note:** This is a local learning/practice build. Image assets from the real site (AI agent illustrations, customer logos, product screenshots, award badges) are not copied — they are recreated as CSS/SVG placeholders. Layout and structure match; artwork does not.

---

## Information Architecture

| Route | Purpose |
|---|---|
| `/` | Homepage — 11-section replica |
| `/features` | Features hub — platform + AI capabilities |
| `/features/applicant-tracking-system` | ATS product page |
| `/features/recruiting-crm` | Recruiting CRM product page |
| `/features/recruitment-automation` | Automation product page |
| `/ai` | AI capabilities — named agent roster + MCP connector |
| `/solutions/executive-search` | Retained search firms |
| `/solutions/recruitment-agencies` | Staffing & recruitment agencies |
| `/solutions/direct-employers` | In-house TA teams |
| `/pricing` | Two-segment pricing + comparison tables + FAQ |
| `/blog` | Knowledge hub listing |
| `/integrations` | Integration grid by category |
| `/about` | Company, awards, locations |
| `/demo` | Demo request |

---

## Phase Flow

### Phase 0 — Cleanup & Documentation ✅
Removed everything that doesn't belong on a marketing site so later phases build on a clean tree.

**Deleted:** `src/app/admin/`, `src/app/login/`, `src/app/api/auth/`, `src/app/api/admin/`, `src/components/admin/`, `src/components/forms/login-form.tsx`, `src/middleware.ts`, `Recruitment-SaaS-Docs/` (26 filler stubs with no real spec content), `PHASE_IMPLEMENTATION_PLAN.md`.

**Pruned:** `loginSchema` from validators; dashboard types from `types.ts`.

### Phase 1 — Design System Re-skin
Swap the mint-green language for iSmartRecruit's corporate blue.

- `tailwind.config.ts` — `brand` blue scale, `ink` neutrals, `accent` green, `amber`, `violet`
- `src/app/globals.css` — CSS vars, brand-blue focus ring, selection colour, marquee keyframes
- Self-host **Inter** via `next/font/google` (previously referenced by name only, so it never loaded)
- Button variants retuned; `lg` size added for hero CTAs

### Phase 2 — Content Layer & Shared Components
`src/lib/content.ts` is the single source of truth for all site copy.

Content: `navGroups`, `heroContent`, `customerLogos`, `platformTabs`, `aiAgents`, `aiCapabilities`, `mcpQueries`, `comparisonRows`, `audienceSolutions`, `caseStudies`, `testimonials`, `integrations`, `faqs`, `pricingSegments`, `comparisonTable`, `footerColumns`, `blogPosts`, `awards`, `officeLocations`.

New components: mega-menu `site-header`, 7-column `site-footer`, `announcement-bar`, `accordion`, `tabs`, `logo`, `avatar`, `star-rating`, `logo-marquee`, `testimonial-card`, `case-study-card`, `stat-band`, `cta-band`, `comparison-table`, `feature-grid`.

Reused unchanged: `Reveal`, `Badge`, `SectionHeader`, `FeatureIcon`, `cn()`, `ButtonLink`, both forms, both API routes.

### Phase 3 — Homepage
Eleven sections in order: hero → customer logos → platform tabs → AI workforce → MCP connector → differentiation table → audience cards → case studies → testimonials → integrations → FAQ + final CTA.

### Phase 4 — Feature, AI & Solution Pages
Eight pages sharing a template shape: hero → social proof → feature blocks → benefits → FAQ → CTA band.

### Phase 5 — Pricing, Blog, Integrations, About, Demo
Pricing carries the most structure: results band, segment tabs (Agencies / Corporate), plan cards, 7-category comparison table, testimonials, awards, FAQ accordion.

### Phase 6 — SEO, Polish & Verification
Metadata, sitemap, robots, accessibility pass (landmarks, heading order, `aria-expanded`, reduced motion), responsive pass at 375 / 768 / 1280px, component tests.

---

## Commands

```bash
npm run dev         # dev server on :3000
npm run typecheck   # strict TS
npm run lint
npm run test
npm run build
```

> On Windows PowerShell, use `npm.cmd` if `npm.ps1` is blocked by execution policy.

---

## Notes

- **Pricing:** the real site hides dollar amounts behind "Get Custom Pricing". The replica keeps that pattern rather than inventing prices — tier limits (candidate counts, active jobs) carry the differentiation.
- **Forms:** demo and newsletter submissions are validated with Zod and stored in an in-memory mock store (`src/lib/server/mock-db.ts`). Non-persistent by design; swap for a real database when needed.
