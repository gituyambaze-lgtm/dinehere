# DineHere — Stage 01 Public Website Architecture & Engineering Deliverables

**Product:** DineHere (`https://dinehere.rw`)  
**Slogan:** Better dining starts here.  
**Philosophy:** Identify automatically. Ask only when necessary.  

---

## 1. Mandatory Preliminary Review & Conflicting Requirements Resolution

1. **Repository inspection**: At project start, `/home/gilbert/Documents/Project/dinehere` contained `documents/` (15 Markdown + PDF specs `DH-01` through `DH-15`, `manifest.json`, brand PNGs, and UI reference images) alongside empty `public/images/` and `src/` folders.
2. **Original brand asset**: Located `documents/images/brands/logo.png` (1254×1254 RGBA with transparent background) and copied it verbatim to `public/brand/logo.png`. Proportions and transparency are preserved without redrawing.
3. **Resolving spec vs. AI-reference-image conflicts**:
   - **Color palette**: Reference mockups contained unapproved green/blue/yellow status pills and white text on `#F4511E` buttons. Implementation enforces `#F4511E`, `#181818`, and `#FFFFFF` (plus controlled tonal neutrals) exclusively, using charcoal `#181818` text on `#F4511E` primary buttons (`5.11:1` WCAG 2.2 AA contrast).
   - **Fabricated data prohibited**: Reference mockups included placeholder statistics (`250+ Restaurants`, `50,000+ Happy diners`, `+42% Growth`), synthetic reviews (`4.8 (326)`), `"Reserve Table"` buttons, and unverified contact emails/phones/socials. All fabricated stats, fake reviews, fake contact details, and unsupported reservation buttons were excluded.
   - **Pricing reconciliation**: `DH-04` and `DH-13` list proposed pilot assumptions (`Core 25,000 RWF`, `Growth 50,000 RWF`, `Pro 90,000 RWF`), differing from AI pricing mockups. `src/config/pricing.ts` sources plans centrally and labels all prices as **Proposed Pilot Validation Preview — Not a Binding Commercial Offer**.
   - **Legal document governance**: `DH-14` identifies entity registration, data-residency approval (Rwanda Law No. 058/2021), and legal counsel sign-off as pre-launch gates. Legal policies use controlled `published` / `draft` / `in_review` / `superseded` states, omit fabricated effective dates (`effectiveDate: null`), and display a Development Preview notice.

## 2. SSR / Pre-Rendering Evaluation for SEO

- **Evaluation**: A pure client-rendered SPA lacks route-specific metadata in initial HTTP responses for crawlers and social link previews.
- **Stage 01 Implementation**: `scripts/generate-seo.mjs` executes at build time after `vite build` to emit route-specific static HTML shells (`dist/<route>/index.html`) with canonical URLs, Open Graph tags, and route titles/descriptions, plus `dist/sitemap.xml` alongside `public/robots.txt`. Dynamic `SeoHead` updates client-side navigation metadata and JSON-LD structured data (`Organization` on `/`, `Restaurant` only on non-fixture verified/published restaurant profiles), while applying `noindex, nofollow` to `/search`, `/login`, `/maintenance`, archived legal versions, and development fixtures.
- **Stage 02+ Recommendation**: When dynamic live tenant profiles scale beyond build-time static generation, serve `/restaurants/:slug` and `/legal/:policySlug` via edge middleware / SSR hydration or a dedicated server-side meta-injection worker on approved lawful infrastructure.

## 3. Screen-to-Route Mapping

| ID | Screen | Route(s) |
|---|---|---|
| DH-001 | Master Landing Page | `/` |
| DH-002 | Restaurant Discovery | `/discover` |
| DH-003 | Search Results & Advanced Filters | `/search` |
| DH-004 | Public Restaurant Profile | `/restaurants/:restaurantSlug` |
| DH-005 | Branch Selection & Details | `/restaurants/:restaurantSlug/branches`, `/restaurants/:restaurantSlug/branches/:branchSlug` |
| DH-006 | DineHere for Businesses | `/business` |
| DH-007 | Pricing & Subscription Plans | `/pricing` |
| DH-008 | About DineHere & How It Works | `/about`, `/how-it-works` |
| DH-009 | Business Partnership & Demo Request | `/partnerships` |
| DH-010 | Public Terms, Policies & Legal Center | `/legal`, `/legal/:policySlug`, `/legal/archive/:policySlug/:version` |
| System | Access Entry, 404, Error, Maintenance | `/login`, `*`, `GlobalErrorBoundary`, `/maintenance` |

## 4. Environment Configuration

Copy `.env.example` to `.env.local` and configure only public `VITE_` variables:

- `VITE_SUPABASE_URL` — Project API URL (when lawful hosting region is approved per DH-14).
- `VITE_SUPABASE_ANON_KEY` — Public anon key only (**never** service-role secrets).
- `VITE_USE_DEV_FIXTURES` — `true` for local/demo fixture preview; set `false` in production.
- `VITE_MAINTENANCE_MODE` — `true` to route all traffic to `MaintenancePage`.

## 5. Known Limitations & Stage 02 Launch Blockers

1. **Lawful Hosting & DPO Registration (DH-14)**: Production Supabase/Vercel hosting and cross-border data storage require Rwanda DPO registration and authorization before processing real customer PII or live partnership inquiries.
2. **Legal Entity & Counsel Sign-off**: Legal policies in Stage 01 remain Development Preview drafts pending entity registration, verified corporate contact details, and qualified counsel review.
3. **Commercial Pricing Approval**: Displayed RWF subscription prices are proposed planning baselines pending pilot validation.
4. **Stage 02 Scope Boundary**: Staff authentication, live table session opening/closing, cart checkout, payment provider adapters, and kitchen display queues are intentionally out of Stage 01 scope and are marked clearly as Stage 02+ capabilities.
