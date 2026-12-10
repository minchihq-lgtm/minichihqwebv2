# Project memory

## Product intent & audience

- Upgrade (not redesign) of minchihq.com — Minchi, a premium connected business-management ecosystem for foreign business owners/investors in Sri Lanka (luxury hotels, resorts, villas, restaurants, multi-location businesses, high-profile professionals, investors).
- Four pillars: Minchi Business, Minchi Apps, Minchi AI, Minchi Pro. Plus Minchi IoT (live) and Work With Us (careers) pages. No discontinued products (Minchi Drive, Minchi Operate as offering, Minchi Guest App); "Operate Team" only as internal team reference.
- Eight Apps modules plus a distinct central Finance module; Foods not merged with Sales; six `/serve` audience segments stay on that page.
- Login/signup links point to business.minchihq.com (separate app, not part of this site).
- Minchi is "A Keenfor Company" — parent brand relationship shown in word mark.

## Brand personality & voice

- Premium, confident, partner-like tone; explicitly avoid SaaS/tech-landing-page look.
- Hero: "Your business deserves a better way to operate." CTAs: "Partner with Minchi" / "Explore Our Ecosystem". Brand language: **Business. Refreshed.** / **Let's Refresh.**
- Do not invent achievements, credentials, legal claims, or tracking IDs.
- How It Works content is written in plain, everyday language for visitors unfamiliar with the ecosystem ("Our team, working for you", "Answers, not spreadsheets", etc.).

## Visual design & UX direction

- Strict preservation of existing design system (fonts, colors, gradients, spacing, buttons, cards, animations); no new design language.
- Palette: ~90% white, Navy `#15162A`, Orange `#FF5C1A`, Yellow `#FFCB01`, orange-to-yellow gradient accent.
- Imagery: premium business environments/people, not tech screenshots. PageHero accepts custom SVG illustrations matching established style (e.g., Business, IoT, Work heroes).
- Nav order (user-directed): Home, Solutions, Discover, Company + Let's Talk button; same in mobile menu. Solutions dropdown (Apps, Business, AI, Pro), Discover dropdown (How It Works, Serve), Company dropdown (About, Work, Contact).
- Footer columns: brand, Solutions, Discover, Company, Legal. Legal column now contains Privacy, Terms, Log in, Sign up (user-requested merge of the former "Access" section — no separate Access column).
- Homepage ecosystem section: five cards (Business, Apps, AI, Pro, IoT) in a 3-column grid (3+2 arrangement); IoT card uses dark navy styling with full-width span handling via Reveal component.
- How It Works page structure: hero → "Five parts. Explained simply." plain-language cards (what each part is + who it's for) → seven-step journey (now including "Watch" IoT step with animated scene of a temperature alert reaching a chef) → "What actually lands in your hands" section (monthly deliverables for owners) → collaboration strip with six roles including "Sensors watch".
- Accessibility baseline: reduced-motion support, semantic headings, aria-labels, accessible mobile menu, keyboard-accessible dropdowns with focus rings, linked form labels, decorative SVGs `aria-hidden`.
- Use existing animation classes only — `animate-ping-soft` doesn't exist; `pulse-soft` does.

## Decisions, constraints & rationale

- Routes: `/` (new premium homepage), `/serve` (original homepage content intact), `/apps`, `/business`, `/ai`, `/pro`, `/iot`, `/work`, `/how-it-works`, `/about`, `/contact`, `/privacy`, `/terms`, 404. `/how` redirects to `/how-it-works`; `/solutions` overview removed.
- Solution pages interconnected via "Four connected parts. One ecosystem." links block.
- Homepage reflects IoT addition: five ecosystem parts, five-step flow, stats read "5 connected sections — Business, Apps, AI, Pro and IoT".
- Contact page: FormSubmit AJAX, form + WhatsApp panel; honeypot + minimum fill-time bot protection (`_captcha: false`). Six interest chips.
- Work page CV form: FormSubmit AJAX with file attachment; same bot protections. FormSubmit 5 MB attachment limit; first submission requires one-time inbox activation — user must send a test application and confirm.
- SEO: SEO component on every route; canonical `https://minchihq.com`; sitemap.xml (includes `/iot`, `/work`), robots.txt; JSON-LD (real social profiles only); 1200×630 social preview + favicon. How It Works meta description refreshed to mention the five parts.
- Search Console: verification meta tag (`d4qj17WBgT3qCfKflWYFOCprda5VdTCTwRwX94862h0`) added; sitemap submission after user verifies.
- Performance: preconnected Google Fonts; build ≈111 KB gzipped JS, 7 KB CSS.
- Security: no exposed secrets; `.env` git-ignored; Supabase installed but unused; deployment headers file (CSP, HSTS, etc.) — effective only if host supports it.
- Stack: Vite + React; preserve integrations, forms, assets, wording.

## Open questions & assumptions

- Finance module inconsistency on Apps page (left as-is): "Live" status vs. under-development platform indicators; eight modules claimed but only seven named (Assets omitted).
- Homepage "Explore Our Ecosystem" points to `/serve` — not explicitly confirmed as target.
- "Discover" as group name for How/Serve was an assistant suggestion — user hasn't confirmed.
- Homepage ecosystem grid is 3+2; user hasn't reviewed the balance.
- How It Works page is longer now; user hasn't reviewed pacing — possible overlap between the five-parts cards and the collaboration strip; may need trimming.
- Analytics: no GA4 yet — awaiting Measurement ID from user.
- CV form: needs live test submission + FormSubmit email activation confirmation.
- SPA 404s return HTTP 200; needs host server config for status codes.
- Host must confirm it honors the security headers file.
- Search Console verification pending deployment; sitemap submission to follow.
- Recommended live-browser checks: footer Legal column, How It Works new sections, homepage five-card layout, contact + CV form submissions.