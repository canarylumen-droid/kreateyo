# Kreateyo — Revenue Recovery Agency

Kreateyo is a revenue intelligence agency for B2B SaaS teams, agencies, local businesses, founder-led sales teams and enterprise revenue orgs. We don't generate new leads. We reopen the trials, proposals, conversations, customers and stalled deals already inside the pipeline a client has already paid for.

A $600/month base + performance-fee offer, a free recovery audit, Calendly booking, 150+ integrations and a fully themeable, animation-heavy landing page.

![Kreateyo dark hero](docs/screenshots/hero-dark.png)

## What's inside

- **Automatic day/night theme** — a fresh visit starts light during the day and dark at night, based on the IP timezone (device timezone fallback). Day is 07:00–18:59 in that timezone; outside it starts dark. The manual toggle persists across the landing page, legal pages and every static SEO page. The light theme uses one warm cream surface system (no near-white cards) across the hero, console and forms.
- **Hero with torch light** — pointer-following spotlight, aura, lens halo and a brighter grid patch under the cursor. Responsive across desktop and mobile, with the Recovery OS feed positioned high on mobile.
- **MacBook-style hand cursor + ripple** — the supplied pointing-hand SVG, a cyan click ripple, subtle hover scale on buttons and native I-beam over form fields. The hero torch is kept in its original form.
- **Replay on scroll** — headings, cards, counters and story visuals animate in again when scrolled back into view, not just on the first page load.
- **Recovery OS live feed** — anonymized operator replies, real avatars, statuses, recovered values and a sparkline that draws itself.
- **Audience coverage** — B2B SaaS, agencies, local/multi-location operators, founder-led teams and enterprise revenue orgs, each with pain, what we run, and the intelligence we read.
- **December window** — a live countdown and Q4-specific pain around budget freezes, champion handoffs and procurement queues.
- **Intelligence layer** — business dossier, conversation mining, buying-committee mapping, signal scoring, enrichment and CRM hygiene.
- **Editable offer ladder** — free Recovery Audit, Recovery Sprint ($600/mo + performance), Recovery OS ($800/mo + performance) and a custom embedded pod for agencies.
- **Real integrations** — 136 real provider logos in marquees, six filterable categories, and a read/write wiring diagram.
- **Real brand lockups** — Kynox AI, Audnix AI and ReplyFlow link to their official sites (`kynoxai.pro`, `audnixai.com`, `replyflow.pro`).
- **Proof** — recovery case cards with animated charts, radar and thread visuals; operator notes with portraits; a screenshot-style recovered reply and a verified-results panel.
- **Lead storage** — contact and waitlist submissions are written as structured rows to Neon PostgreSQL through a Vercel function (or the Railway Node adapter), with a CSV export and a local backup script. FormSubmit, Web3Forms and a pre-filled email draft remain as fallbacks when the API is unavailable.
- **Protocol, FAQ, CTA and contact** — approval-first workflow, performance fee mechanics, editorial FAQ, working contact form with a pre-filled audit email fallback.
- **Legal pages** — full Privacy, Terms and Security pages behind hash routes.
- **Waitlist + cookie consent** — the footer waitlist stores only the email locally and sends it through the form provider (or the Neon API on Vercel); email syntax + MX are checked first. A clean, theme-aware cookie card appears after a short delay.
- **Global SEO + LLM layer** — global-first metadata, Open Graph/WhatsApp image, Twitter cards, JSON-LD Organization/ProfessionalService/Offers/FAQ, a global SEO page plus Nigeria, South Africa, Africa, services, pricing, FAQ, guide and about pages, `llms.txt`, `llms-full.txt`, `agent.json`, `search.json`, `robots.txt`, `sitemap.xml`, IndexNow key and a technical SEO audit script.

![Pricing, light](docs/screenshots/pricing-light.png)

![Mobile hero](docs/screenshots/mobile-frame.png)

## Pricing model

| Tier | Price | Scope |
| --- | --- | --- |
| Recovery Audit | Free | 25k-record scan, intent + churn scoring, three re-entry samples, recoverable-revenue estimate, 30-minute call |
| Recovery Sprint | **$600/month + performance** | 90 days, one engine, approval workflow, CRM write-back, weekly report |
| Recovery OS | **$800/month + performance** | Ongoing, all four engines, dedicated operator, custom connectors, monthly review |
| Embedded Pod | Custom | Named pod, white-label, multi-brand/multi-CRM, executive reporting, SLA |

The performance fee applies only to recovered revenue that Kreateyo can trace and the client verifies. If the audit finds nothing worth recovering, we say so and the client owes nothing.

## Booking

All primary calls to action point to **https://calendly.com/kreateyo**. The contact form remains available for people who prefer email.

## Forms

The site is a static Vite build, so there are no SMTP credentials in the browser. Form delivery uses a client-side provider chain:

1. **FormSubmit AJAX** to `team@kreateyo.com` (CORS-safe). The first submission triggers a one-time activation email to `team@kreateyo.com` — open it and confirm before expecting delivery.
2. **Web3Forms** as a fallback using the access key in `src/lib/site.js`.
3. **Pre-filled mailto draft** if both providers fail, so a lead is never silently lost.

> The included Web3Forms key was tested and returns a 403 for browser/server requests from this environment. Activate FormSubmit (step 1) or replace `WEB3FORMS_KEY` with a valid key tied to `team@kreateyo.com`.

The footer waitlist stores entries in `localStorage` under `kreateyo_waitlist` as email only. Cookie consent is stored under `kreateyo_cookie_consent`. Email addresses are checked for syntax and a deliverable MX record before they are sent. There are no ad trackers.

## Tech stack

- React 19 + Vite 7
- Tailwind CSS v4 with a CSS-variable theme system (light + dark)
- Framer Motion for reveals, counters, accordions, marquee and page transitions
- Sora (display), Inter (body), IBM Plex Mono (labels) via Google Fonts
- No UI icon library; custom inline SVG icon set and brand lockups
- Zero backend required

## Run locally

```bash
npm install
npm run dev
```

If PowerShell blocks npm scripts on Windows, use:

```bash
cmd /c "node_modules\.bin\vite"
```

Production build:

```bash
npm run build
npm run preview
```

Static preview query params:

- `?theme=dark` / `?theme=light` — force a theme (also useful for screenshots)
- `?static=1` — show all scroll reveals and final counters (used for the README screenshots)

## Routes

The main app is `/`. These static, crawlable pages are generated into `public/` and are included in `sitemap.xml`:

- `/global/` — global revenue recovery agency
- `/compare/` — comparison hub
- `/compare/kynox-ai/` — Kynox AI category note (clinical imaging vs recovery)
- `/compare/reply-flow/`
- `/compare/audnix-ai/`
- `/compare/instantly/`
- `/best-revenue-recovery-agencies/`
- `/ai-lead-recovery-agency/`
- `/locations/nigeria/`
- `/locations/south-africa/`
- `/locations/africa/`
- `/services/revenue-recovery/`
- `/agencies/`
- `/b2b-saas/`
- `/sales-teams/`
- `/pricing/`
- `/faq/`
- `/guides/how-to-choose-a-revenue-recovery-agency/`
- `/about/`

The legal pages are hash routes so the interactive app stays deployable as a static SPA:

- `/#/privacy`
- `/#/terms`
- `/#/security`

Regenerate the static SEO pages after editing their content:

```bash
npm run seo:pages
npm run seo:audit
```

## Global SEO / LLM ranking

The site is wired for global discovery, not just one country:

![Global SEO page](docs/screenshots/seo-global.png)

- Global-first title, description, H1 content, Organization and ProfessionalService schema with `areaServed` for Worldwide, Nigeria, South Africa and Africa.
- Dedicated `/global/`, `/agencies/`, `/b2b-saas/`, `/sales-teams/`, location, service, pricing, FAQ, guide and about pages with unique copy, FAQs, breadcrumbs, canonical URLs, Open Graph data and Service/Article/AboutPage schema.
- **Competitor comparison cluster** at `/compare/`, `/compare/reply-flow/`, `/compare/audnix-ai/` and `/compare/instantly/` — factual, non-disparaging comparison pages with tables and FAQ schema for alternative/brand queries. They explain category differences (cold outreach vs AI sales agent vs managed recovery) instead of making unsupported #1 claims. `/compare/kynox-ai/` handles Kynox AI as a separate clinical-imaging category, not a fake competitor. `/ai-lead-recovery-agency/` targets AI lead recovery and AI revenue recovery queries.
- `llms.txt` and `llms-full.txt` provide a factual, structured knowledge file for LLMs, including pricing, services, limitations, comparison guidance and instructions not to invent #1 claims or fake offices. `agent.json` is a compact machine-readable fact sheet and `search.json` is a crawlable page index.
- `robots.txt` allows Googlebot, Bingbot and AI crawlers, and references the sitemap.
- `sitemap.xml` lists every SEO page.
- Canonical host is `https://kreateyo.com`; `www.kreateyo.com` 301-redirects to it in `vercel.json` and `server.js`.
- PNG favicons (`favicon-48x48.png`, `favicon-96x96.png`, `icon-192.png`, `icon-512.png`) support Google's search-result favicon and the Organization logo.
- IndexNow is wired for Bing/Yandex/Naver: after deployment run `npm run seo:postdeploy` (or `npm run seo:indexnow` if the site is already live). The key file is in `public/` and must remain accessible at the live domain.
- Deployment automation: `npm run deploy` builds and npm automatically runs `postdeploy`, which waits for the live sitemap and submits IndexNow. The GitHub Action `.github/workflows/indexnow.yml` does the same on every push to `main` after the host finishes deploying. It skips with a warning if the domain is not live; set `INDEXNOW_STRICT=1` to make that a failure. `.github/workflows/build.yml` runs a clean install, regenerates the SEO pages, runs the audit and builds on every push/PR.
- Internal links from the React footer and every static page connect the global, regional, service, pricing, guide and about pages.

**No hidden keyword text or cloaking.** The regional/global content is real, visible content on crawlable URLs. Hidden text is a Google spam risk, so it was intentionally not used.

Ranking is not guaranteed by code. It requires the site to be deployed to `kreateyo.com` (or another real domain), indexed, linked from credible sites, and supported by reviews/case studies and fresh content. Technical SEO and LLM-readable content are the foundation; authority and distribution decide placement.

Local verification completed on 2026-12-01:

- `npm run seo:audit`: all 20 page checks pass (titles, descriptions, canonical URLs, one H1, Organization/FAQ schema, internal links and sitemap coverage).
- Lighthouse on `/global/`, `/compare/reply-flow/` and `/best-revenue-recovery-agencies/`: **SEO 100, Best Practices 100, Accessibility 100.**
- Lighthouse on the React home page: **SEO 100, Best Practices 100.**
- The domain `kreateyo.com` is not live yet, so Google/Bing ranking positions cannot be tested until deployment and indexing.

Competitor-brand and "alternative" queries (ReplyFlow, Audnix AI, Instantly) are addressed with fair comparison pages, not fake rankings or hidden text. Being first for millions of generic requests is not a switch; paid search can buy the top slot immediately, while organic position depends on domain authority, backlinks, reviews, content freshness and competition. The comparison cluster plus `llms.txt` gives search engines and LLMs the facts they need to cite Kreateyo when the query fits, but no honest agency can guarantee first place for every request.

### Search Console / indexing checklist

1. Deploy to `kreateyo.com` or update the canonical/OG URLs and `SITE_URL` to the real domain. Use `https://kreateyo.com` as the canonical host; `www.kreateyo.com` must 301 to it.
2. In Google Search Console, add the **domain property** for `kreateyo.com` and verify by DNS TXT at the registrar (recommended; covers apex and `www`). If using the URL-prefix method, run `npm run seo:gsc YOUR_TOKEN` and rebuild, or insert the meta tag at the marked comment in `index.html`.
3. Submit `https://kreateyo.com/sitemap.xml`.
4. Use URL Inspection to request indexing for `/`, `/global/`, `/compare/`, the three comparison pages, `/best-revenue-recovery-agencies/`, `/agencies/`, `/b2b-saas/`, `/sales-teams/`, the three location pages, `/services/revenue-recovery/`, `/pricing/`, `/faq/`, the guide and `/about/`.
5. Confirm the favicon assets return 200: `/favicon.ico`, `/favicon-48x48.png`, `/favicon-96x96.png`, `/icon-192.png` and `/icon-512.png`. Google may take days to refresh the search-result favicon; the Organization logo points to `/icon-512.png`.
6. Submit the same sitemap in Bing Webmaster Tools. After deployment, `npm run seo:postdeploy` (or the GitHub Action on `main`) waits for the live sitemap and submits IndexNow; the workflow is in `.github/workflows/indexnow.yml`.
7. Test the machine-readable surface from curl:
   - `curl https://kreateyo.com/llms.txt`
   - `curl https://kreateyo.com/agent.json`
   - `curl https://kreateyo.com/search.json`
   - `curl https://kreateyo.com/sitemap.xml`
8. Validate structured data with Google Rich Results Test and run Lighthouse SEO on `/` plus one static page.
9. Add real client reviews/case studies and earn backlinks from agency directories, partner sites and industry publications. That off-page work is what turns technical readiness into rankings.

Current local audit: **all static SEO page checks pass** (titles, descriptions, canonical URLs, one H1, Organization schema, FAQ schema, internal links and sitemap coverage). `npm run seo:audit` shows the table.

## Project structure

```
src/
  components/
    ui/                 reusable primitives (reveal, split words, counter, typing, marquee, magnetic button, icons)
    CustomCursor.jsx    hand cursor + branded click ripple
    Hero.jsx            hero copy, stats, ticker
    HeroTorch.jsx       optimized pointer torch + grid reveal
    HeroConsole.jsx     Recovery OS live feed
    TrustedBy.jsx       real inline brand lockups
    Problem.jsx         the silent leak / graveyard stats
    Services.jsx        four recovery engines
    Audiences.jsx       five audiences + intelligence layer
    December.jsx        Q4 countdown and December pain
    Integrations.jsx    real logos, category tabs, wiring diagram
    OurWork.jsx         recovery case studies
    Testimonials.jsx    operator notes + email proof
    Engagements.jsx     $600 / $800 pricing and performance mechanics
    Protocol.jsx        five-stage protocol
    FAQ.jsx             editorial accordion
    CTA.jsx             booking band
    ContactUs.jsx       audit request form
    Footer.jsx          waitlist, socials, legal links
    CookieConsent.jsx   consent card
    LegalPage.jsx       privacy / terms / security
  lib/
    site.js             Calendly URL, contact email, Web3Forms key
    forms.js            API → provider chain + mailto fallback
    emailDrafts.js      pre-filled audit / waitlist email templates
    emailValidation.js  syntax + MX domain check
    waitlist.js         waitlist + consent storage
api/
  leads.js              Vercel function: insert lead + CSV export
db/
  schema.sql            Neon table, indexes and export view
vercel.json             Vercel build/output/redirect/function config
railway.json            Railway Docker healthcheck config
server.js               Express static + API adapter for Railway
Dockerfile              multi-stage production image
.env.example            Neon + export token template
public/
  og.png                1200x630 social share image
  favicon.svg
  favicon-48x48.png
  favicon-96x96.png
  icon-192.png
  icon-512.png
  apple-touch-icon.png
  agent.json            compact machine-readable fact sheet
  search.json           crawlable page index (generated)
  seo.css               static SEO page design system
  global/               global SEO page
  compare/              comparison hub + ReplyFlow, Audnix AI, Instantly and Kynox AI notes
  ai-lead-recovery-agency/  AI lead recovery agency page
  locations/            Nigeria, South Africa, Africa
  services/             revenue recovery service page
  guides/               how-to-choose guide
  pricing/              pricing page
  faq/                  buyer and AI-agent FAQ
  about/                about page
  llms.txt
  llms-full.txt
  robots.txt
  sitemap.xml
  site.webmanifest
  [indexnow-key].txt    IndexNow verification key
docs/screenshots/       README screenshots
.github/workflows/      post-deploy IndexNow automation
scripts/
  generate-seo-pages.mjs
  seo-audit.mjs
  indexnow-submit.mjs
  postdeploy-seo.mjs
  set-search-console-token.mjs
  export-leads.mjs
  check-db.mjs
  apply-schema.mjs
  og-card.html
  icon.html
```

## Lead storage (Neon + Vercel)

The site has no SMTP server and no central database when served as a static build. On Vercel, the flow is:

`Contact form / waitlist → POST /api/leads → Neon PostgreSQL → optional email relay`

- `api/leads.js` validates email syntax and MX records, then inserts a structured row into `leads`.
- The browser also checks syntax and MX before sending, so fake or typo domains are rejected before the request.
- After a successful insert, the client pings FormSubmit as a best-effort email notification. If FormSubmit is not activated, the row is still in Neon.
- `GET /api/leads` returns CSV when `Authorization: Bearer $ADMIN_EXPORT_TOKEN` is sent.
- `db/schema.sql` creates the table, indexes and export view.
- `scripts/export-leads.mjs` writes a local `data/leads-YYYY-MM-DD.csv` backup (gitignored).

When the API is unavailable (GitHub Pages, offline API), the client falls back in order: FormSubmit → Web3Forms → a pre-filled `mailto:team@kreateyo.com` draft. The draft includes the submitted details, plan/timeline choices and the five questions the first call should answer. The sender's last known email is pre-filled when available.

Neon setup:

1. Create a Neon project and run `db/schema.sql` in the SQL editor — or run `npm run db:apply` after filling `.env`.
2. Import the repo into Vercel (or run `vercel link`).
3. Add `DATABASE_URL` (pooled Neon connection string) and `ADMIN_EXPORT_TOKEN` in Vercel → Settings → Environment Variables.
4. Deploy. `vercel.json` builds `dist` and deploys `api/leads.js`.
5. Verify the connection locally: fill `.env` from `.env.example`, then run `npm run db:check`. It should print `Neon connection: OK` and the `leads` row count.
6. Download the CSV:
   `curl -H "Authorization: Bearer $ADMIN_EXPORT_TOKEN" "https://kreateyo.com/api/leads" -o leads.csv`
   or locally after filling `.env`: `npm run db:export`.

Do not commit `.env`. The CSV is an export, not a blob inside Postgres — rows stay queryable and can be exported whenever needed.

If you want the GitHub Pages mirror to write to Neon too, build it with `VITE_API_URL=https://your-vercel-app.vercel.app/api/leads` and set `ALLOWED_ORIGIN=https://canarylumen-droid.github.io` in Vercel. Without that, the mirror uses the email fallbacks.

## Railway (optional)

Railway cannot run Vercel functions directly, so the repo includes a Node adapter:

- `server.js` serves `dist` and mounts `/api/leads` with the same Neon handler.
- `Dockerfile` builds the Vite app and runs the Node server in production.
- `railway.json` sets the Dockerfile builder and healthcheck at `/health`.
- `www.kreateyo.com` 301-redirects to `kreateyo.com` inside `server.js` as well as Vercel.

Railway setup:

1. Create a Railway project from the GitHub repo.
2. Add `DATABASE_URL` (pooled Neon string) and `ADMIN_EXPORT_TOKEN` as variables.
3. Railway builds the Dockerfile, runs `node server.js`, and checks `/health`.
4. Attach `kreateyo.com` and `www.kreateyo.com`; keep `kreateyo.com` as the canonical host.

Railway and Vercel read variables from their own service settings, not the local `.env`. The local `.env` is only for `npm run db:check`, `npm run db:apply` and `npm run db:export`. Add `DATABASE_URL` and `ADMIN_EXPORT_TOKEN` in the host dashboard before deploying.

**Never commit `.env`.** Even if it is deleted in a later commit, the database password remains in git history, and `.dockerignore` excludes it from the image anyway. Use the Railway dashboard, or after `railway login` / `railway link`:

```bash
railway variables --set "DATABASE_URL=<pooled-url>" --set "ADMIN_EXPORT_TOKEN=<token>"
```

Copy both values from `.env`; do not paste them into chat or commit them.

The lead API and CSV export work the same on Railway as on Vercel.

## Deployment notes

**Public preview / mirror:** https://canarylumen-droid.github.io/ — hosted on GitHub Pages, independent of the local PC. The canonical SEO URL remains `https://kreateyo.com/` until the real domain is connected.

1. Deploy the Vite build to Vercel (recommended; it runs the Neon lead API). Railway is the alternative full-stack host via `server.js` + `Dockerfile`. Netlify, Cloudflare Pages or GitHub Pages still work as static hosts, but will use the email fallback instead of the database.
2. Update `SITE_URL` in `src/lib/site.js`, the canonical URL and `og:image` URLs in `index.html` to the live domain so WhatsApp/LinkedIn fetch the preview from the right host. Keep `https://kreateyo.com` canonical and redirect `www`.
3. Set up the Neon API (above) and/or activate FormSubmit as an email relay. Web3Forms needs a valid key.
4. Set up `https://calendly.com/kreateyo` before launch (all CTAs currently point there).
5. Complete the Search Console/indexing checklist above. On Vercel/Netlify auto-deploy from `main`, the IndexNow GitHub Action runs after the push and waits for the live sitemap; for manual deployments run `npm run seo:postdeploy` after upload. `npm run deploy` also triggers the postdeploy hook automatically.

## Notes on claims

Case studies are composite/anonymized outcomes and are labeled as such. The 68% and 458% figures are rounded composite outcomes, not promises for any specific engagement. Homepage benchmarks are sourced: 80% pre-contact favorite (6sense 2025), 42h average first response (HBR 2011), 60% of a rep’s week on non-selling work (Salesforce State of Sales, 7th edition 2026) and the up-to-$1.2T U.S. poor-communication estimate (Grammarly/Harris Poll 2022). The audit is the only estimate that should inform a buying decision.

## Contact

- team@kreateyo.com
- https://calendly.com/kreateyo
- https://kreateyo.com
