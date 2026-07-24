# iSmartRecruit.com — Live-Site Research Report

**Purpose:** A structured study of https://www.ismartrecruit.com/ for the goal of building a
visual replica. Based on direct research of the live site (homepage, `/features`, pricing,
`/applicant-tracking-system`, `/recruiting-crm-software`, `/about-us`, `/request-demo`) in
July 2026.

> **IP note:** The layout, component system, and interaction patterns documented here are
> freely reusable. The brand name, logos, product screenshots, award badges, client logos,
> testimonials, and marketing copy are iSmartRecruit's intellectual property — fine to mirror
> for private learning/practice, but swap them for your own before anything goes public or
> commercial.

---

## 1. Executive summary

iSmartRecruit.com is a **B2B SaaS marketing website** (lead-generation site) for an AI
recruitment platform that bundles three products into one: an **Applicant Tracking System
(ATS)**, a **Recruiting / Executive-Search CRM**, and **Recruitment Automation + AI agents**.

- **Primary goal of the site:** drive "Get a Demo" requests. There is no self-serve signup;
  pricing is hidden behind "Get Custom Pricing."
- **Design language:** clean, spacious, corporate **blue**, card-heavy, lots of white space,
  modern geometric sans-serif, product-dashboard screenshots, illustrated avatars.
- **Structure:** one long-form homepage + repeatable **product**, **solution**, and
  **content** page templates. Roughly a dozen distinct page types cover the whole site.
- **Recurring trust devices used site-wide:** "10,000+ recruiters in 70+ countries," review
  ratings (G2 4.8 / Capterra 4.7 / GetApp 4.8), 6 review-platform badges, 6 award badges,
  and result stats (36% lower time-to-hire, 45% more productivity, 39% better candidate
  satisfaction, 30% lower cost).

## 2. Business & positioning

| Aspect | Detail |
|---|---|
| Product | AI-first ATS + Recruiting CRM + Automation, "one platform, not three tools" |
| Buyer personas | (1) Executive Search / retained firms, (2) Recruitment & staffing agencies, (3) Direct employers / in-house TA |
| Company | CEO Amit Ghodasara; Director of Ops Bhavik Boghani |
| Offices | US (Maryland), UK (Harrow), Mexico, India (Gujarat) |
| Scale claims | 2,950+ clients · 9,850+ users · 98,950+ jobs filled · 70+ countries |
| Headline feature push (2026) | "MCP Connector" — search/compare candidates from inside ChatGPT & Claude |

## 3. Sitemap & information architecture

| Page | Path (original) | Layout template |
|---|---|---|
| Home | `/` | Unique long-form landing |
| Features (all) | `/features` | Category-grid + inline testimonials |
| Pricing | `/best-talent-acquisition-software-pricing` | Two-persona pricing + comparison tables |
| Applicant Tracking System | `/applicant-tracking-system` | **Product template** |
| Recruiting CRM Software | `/recruiting-crm-software` | **Product template** |
| Executive Search Software | `/executive-search-software` | **Product template** |
| Request Demo | `/request-demo` | Form + trust rail |
| About Us | `/about-us` | Mission / stats / leadership |
| Solutions: Staffing / RPO / High-Volume / Startups | (various) | **Solution template** (×4) |
| Integrations | (browse-all) | Logo/category grid |
| Blog listing | `/blog…` | Card grid + category filter + pagination (37 pages) |
| Case Studies | (various) | Card grid |
| Legal | Privacy / Terms / policies | Long-form text |
| Login | external app | Link out |

**Template reuse is the key insight:** the 3 product pages share one template; the 4 solution
pages share another. Build two templates + data files instead of seven bespoke pages.

## 4. Global chrome (every page)

**Announcement bar (top, dismissible):** rocket icon + "iSmartRecruit MCP Is Now Live! …
in ChatGPT & Claude" + "Learn More."

**Sticky navbar:**
- Left: logo.
- Center: **Features** (mega-dropdown), **Pricing**, **Blog**, **Resources** (mega-dropdown).
  - *Features* dropdown, two columns — **AI Capabilities** (AI Agents, AI Matching, Generative
    AI, Conversational AI, MCP Connector) and **Platform Capabilities** (Applicant Tracking,
    Recruiting CRM, Recruitment Automation, Recruitment Marketing, Reporting & Compliance, Team
    Collaboration); footer links: See all features, Browse integrations, Data migration,
    On-Premise.
  - *Resources* dropdown — Blogs, Job Descriptions, Podcasts, Webinars, Glossary, E-Books, Case
    Studies, FAQs + "Recruiting Essentials."
- Right: language selector (EN / ES / DE / FR), **Login**, **Get a Demo** (primary button).

**Footer (5 columns):** (1) logo + "Next-Gen Recruitment with AI" tagline; (2) **Products**;
(3) **Resources** (Alternatives, Comparisons, Refer a Friend, Reseller/VAR, Readiness
Screening, Write for Us); (4) **Company** (About, Awards, Words of Trust, Careers, Press Kit,
GDPR Assessment, Status, Vote for Feature, Terms, Risk/Incident/Vulnerability policies, Privacy);
(5) **Contact** (support/sales/partnership emails + 4 offices). Bottom strip: social (LinkedIn,
X, YouTube, Facebook), app-store badges, 6 award badges, "© 2026 iSmartRecruit." Plus a
cookie-consent banner and a floating "Ask AI About iSmartRecruit" widget.

## 5. Homepage anatomy (12 sections, in order)

1. **Announcement bar** — MCP live.
2. **Hero** — H1 "AI Recruitment Software for Search Specialists, Recruiters & Talent
   Acquisition Teams"; sub "10,000+ … in 70+ countries"; CTAs "Get a Demo" + "Explore AI
   Capabilities"; five "AI Professional" avatars + animated flying avatar.
3. **Client logo marquee** — "Trusted by executive search firms, agencies & employers
   globally"; infinite scroll of 15+ logos.
4. **Product overview (tabbed)** — "ATS, Recruitment CRM, AI — one platform, not three tools";
   3 tabs (ATS / CRM / Automation), each with feature bullets + "Explore" link.
5. **AI workforce** — "Your AI recruitment workforce — Named, specific, working 24/7"; 7 named
   agents with portraits (Aira, Sam, Hector, Victor, Martha, Peter, Grace) + sub-blocks for
   Generative AI, Conversational AI, AI Matching, MCP Connector.
6. **Differentiation comparison table** — "Not all recruitment software is built the same";
   rows = capabilities, columns = Traditional ATS / Competitors-with-AI / iSmartRecruit 2.0.
7. **Use-case cards** — "Built for how you recruit"; 3 cards (Executive Search / Recruitment &
   Staffing / Direct Employers) + links to Staffing, RPO, High-Volume, Startups.
8. **Case studies** — "Real results from real recruitment teams"; 3 featured cards with stats.
9. **Testimonials carousel** — 6 rotating quotes with headshots.
10. **Integrations grid** — "Fits the stack you already use"; 23+ logos + "Browse all" / "How
    data migration works."
11. **FAQ accordion** — "Questions recruiters ask before switching"; 6 Q&A.
12. **Final CTA** — "Start with a demo. Switch when you're ready"; 3 cards (Book demo / See
    pricing / On-premise).

## 6. Repeatable templates

### Product template (ATS / CRM / Executive Search)
`Hero (H1 + sub + "Get a Demo" + product screenshot)` → `review-ratings strip` → `pain-points
list` → `3 AI-feature cards` → `alternating text/screenshot feature rows` → `secondary feature
cards (interview / onboarding / portal)` → `GDPR/compliance section` → `~12 benefit bullets` →
`FAQ accordion` → `"AI Orbit" teaser` → `data-migration band` → `video CTA (play overlay)` →
`bottom CTA band` → `footer`.

### Solution template (Staffing / RPO / High-Volume / Startups)
`Hero` → `social proof` → `persona-specific feature blocks` → `benefits` → `FAQ` → `CTA band`.

## 7. Key page specifics

**Features (`/features`)** — H1 "Every tool your recruitment team needs, in one connected
platform." Six category blocks (Recruitment Marketing, ATS, Recruiting CRM, AI Features,
Recruitment Automation, Integrations), each a feature grid with an inline testimonial; trust
strip; competitor-comparison band; final "Ready to see it in action?" CTA.

**Pricing** — H1 "Talent Acquisition Software for Agencies & In-House Teams…." Two persona
blocks: **Agency** (Startup / Professional) and **Corporate** (Starter / Growth *[Most Popular]*
/ Pro). All prices are "$XX per user/month" placeholders with **"Get Custom Pricing"** CTAs.
Below: large module-grouped **feature-comparison tables** with check icons, result stats, logos,
testimonials, award badges, 14-item FAQ.

**Request Demo** — H1 "Get a Personalised Walkthrough" (45-min tailored session). Fields:
First Name*, Last Name, Company, Email*, Phone, Message, Select Staff (round-robin), Time Zone*,
availability slot picker; submit "Request a Free Demo." Side trust rail: ratings, testimonial,
10-logo carousel, result-stat grid, FAQ.

**About** — H1 "We are on a mission to smartly transform Corporate HRs, Staffing Agencies and
Executive Search Firms." Mission intro → stat band → leadership cards → vision/mission boxes →
office-location cards → demo-video CTA.

## 8. Design system (observed)

- **Palette:** primary **blue** (nav accents, CTA buttons, links); alternating **white /
  very-light-gray** section backgrounds; dark-charcoal body text; subtle gradient overlays.
- **Typography:** modern geometric **sans-serif**; bold headings, medium subheads, ~14–16px
  body.
- **Buttons:** primary = solid blue / white text / rounded; secondary = tinted with blue text;
  link-style CTAs with arrow icons.
- **Feel:** clean, spacious, card-heavy; illustrated cartoon avatars; dashboard screenshots;
  one icon per feature.

> Exact hex codes, font family, spacing scale, and radii aren't derivable from fetched
> markdown — capture them from the live site's computed styles (browser devtools) for a truly
> pixel-perfect match.

## 9. Reusable component inventory (for a component-based rebuild)

Announcement bar · sticky navbar with **mega-menu** · 5-column footer · cookie banner ·
floating AI widget · **infinite logo marquee** · **tabbed feature switcher** · **testimonial
carousel** · **FAQ accordion** · **comparison table** · stat band · review-badge strip ·
award-badge row · **video-with-play-overlay** · alternating text/image feature rows · 3-up card
grids · pricing plan cards · demo form + trust rail.

## 10. Recommended build mapping (Next.js + Tailwind)

- **Next.js App Router** — file routes map 1:1 to the sitemap; one root `layout.tsx` supplies
  the announcement bar + navbar + footer to all pages.
- **Content-as-data** — put every headline, feature bullet, testimonial, logo, and stat in
  typed `lib/content` objects; render sections from data. Pixel-perfect today, trivial to
  rebrand later.
- **Two shared templates** (Product, Solution) collapse ~7 pages into 2 components + data files.
- **Tailwind config** as the single home for design tokens (colors, font, spacing, radius).
- **Framer Motion** for marquee / carousel / accordion / tab / scroll-reveal animation.
- **react-hook-form + zod** for the demo form; POST to a stub API route (the real endpoint is
  private).

## 11. Status of the replica in this repository

A working replica already exists in this project and, as of this report:

- ✅ `npm run typecheck` — passes with no errors
- ✅ `npm run build` — succeeds; **21 routes** prerender cleanly
- 14 page routes + 2 API routes; content-driven; SEO (sitemap/robots) in place
- Detailed architecture handover in `docs/handover/` (HTML + PDF)

For build/run/architecture details of the replica itself, see `PROJECT_PLAN.md` and
`docs/handover/handover.html`. This document is the **research on the live site**; those cover
the **replica implementation**.
