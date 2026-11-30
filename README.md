# Kreateyo — Revenue Recovery Agency

Kreateyo is a revenue intelligence agency for B2B SaaS teams, agencies, local businesses, founder-led sales teams and enterprise revenue orgs. We don't generate new leads. We reopen the trials, proposals, conversations, customers and stalled deals already inside the pipeline a client has already paid for.

A $600/month base + performance-fee offer, a free recovery audit, Calendly booking, 150+ integrations and a fully themeable, animation-heavy landing page.

![Kreateyo dark hero](docs/screenshots/hero-dark.png)

## What's inside

- **Hero with torch light** — pointer-following spotlight, aura, lens halo and a brighter grid patch under the cursor. Responsive across desktop and mobile, with the Recovery OS feed positioned high on mobile.
- **Audnix-style cursor + ripple** — custom arrow cursor, cyan click ripple, subtle hover scale on buttons and native I-beam over form fields.
- **Recovery OS live feed** — anonymized operator replies, real avatars, statuses, recovered values and a sparkline that draws itself.
- **Audience coverage** — B2B SaaS, agencies, local/multi-location operators, founder-led teams and enterprise revenue orgs, each with pain, what we run, and the intelligence we read.
- **December window** — a live countdown and Q4-specific pain around budget freezes, champion handoffs and procurement queues.
- **Intelligence layer** — business dossier, conversation mining, buying-committee mapping, signal scoring, enrichment and CRM hygiene.
- **Editable offer ladder** — free Recovery Audit, Recovery Sprint ($600/mo + performance), Recovery OS ($800/mo + performance) and a custom embedded pod for agencies.
- **Real integrations** — 136 real provider logos in marquees, six filterable categories, and a read/write wiring diagram.
- **Proof** — recovery case cards with animated charts, radar and thread visuals; operator notes with portraits; a screenshot-style recovered reply and a verified-results panel.
- **Protocol, FAQ, CTA and contact** — approval-first workflow, performance fee mechanics, editorial FAQ, working contact form with mailto fallback.
- **Legal pages** — full Privacy, Terms and Security pages behind hash routes.
- **Waitlist + cookie consent** — the footer waitlist stores the email and device metadata locally and sends it through the form provider; a clean, theme-aware cookie card appears after a short delay.
- **SEO + LLM ready** — Open Graph/WhatsApp image, Twitter cards, JSON-LD Organization, ProfessionalService, offers and FAQ, `llms.txt`, `robots.txt`, `sitemap.xml`, web manifest and a generated Apple touch icon.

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

The footer waitlist stores entries in `localStorage` under `kreateyo_waitlist`, including device/browser/screen/timezone metadata only after the user joins. Cookie consent is stored under `kreateyo_cookie_consent`. There are no ad trackers.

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

The main page is `/`. Legal pages are hash routes so the site stays deployable as a static SPA:

- `/#/privacy`
- `/#/terms`
- `/#/security`

## Project structure

```
src/
  components/
    ui/                 reusable primitives (reveal, split words, counter, typing, marquee, magnetic button, icons)
    Hero.jsx            hero copy, stats, ticker
    HeroTorch.jsx       pointer-following torch + grid reveal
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
    forms.js            provider chain + mailto fallback
    waitlist.js         device metadata, waitlist + consent storage
public/
  og.png                1200x630 social share image
  favicon.svg
  apple-touch-icon.png
  llms.txt
  robots.txt
  sitemap.xml
  site.webmanifest
docs/screenshots/       README screenshots
scripts/                OG-card source and icon source
```

## Deployment notes

1. Deploy the Vite build to Vercel, Netlify or Cloudflare Pages.
2. Update `SITE_URL` in `src/lib/site.js`, the canonical URL and `og:image` URLs in `index.html` to the live domain so WhatsApp/LinkedIn fetch the preview from the right host.
3. Activate the FormSubmit email or swap in a valid Web3Forms key.
4. Set up `https://calendly.com/kreateyo` before launch (all CTAs currently point there).

## Notes on claims

Case studies are composite/anonymized outcomes and are labeled as such. The 68%, 458%, 73%, 44%, 78% and $1.2T figures are industry benchmarks or rounded recovery outcomes — not promises for any specific engagement. The audit is the only estimate that should inform a buying decision.

## Contact

- team@kreateyo.com
- https://calendly.com/kreateyo
- https://kreateyo.com
