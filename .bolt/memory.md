# Project memory

## Product intent & audience

- Upgrade (not redesign) of minchihq.com — Minchi, a premium connected business-management ecosystem for foreign business owners/investors in Sri Lanka (luxury hotels, resorts, villas, restaurants, multi-location businesses, high-profile professionals, investors).
- Five pillars now: Minchi Business, Minchi Apps, Minchi AI, Minchi Pro, Minchi IoT. Plus Work With Us (careers) page. No discontinued products (Minchi Drive, Minchi Operate as offering, Minchi Guest App); "Operate Team" only as internal team reference.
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
- Imagery: premium business environments/people, not tech screenshots. PageHero accepts custom SVG illustrations matching established style.
- Nav order (user-directed): Home, Solutions, Discover, Company + Let's Talk button; same in mobile menu. Solutions dropdown (Apps, Business, AI, Pro), Discover dropdown (How It Works, Serve), Company dropdown (About, Work, Contact).
- Footer columns: brand, Solutions, Discover, Company, **Access** (Privacy, Terms, Log in, Sign up — renamed back from "Legal" per user; no separate Access duplication).
- Homepage "The Minchi difference": four cards in a four-across row, including new "Eyes on the physical business" (IoT sensors) card; ecosystem card wording mentions sensors.
- Homepage pillars section ("The five pillars"): Minchi Business card spans full width on top, remaining four (Apps, AI, Pro, IoT) in a 2×2 grid — user-directed layout.
- Ecosystem homepage grid elsewhere: five cards (Business, Apps, AI, Pro, IoT) in 3-column grid (3+2); IoT card uses dark navy styling with full-width span via Reveal.
- How It Works: hero → "Five parts. Explained simply." cards → seven-step journey (including "Watch" IoT step with temperature-alert-to-chef animated scene) → "What actually lands in your hands" deliverables → collaboration strip now exactly **five cards**: Teams operate → Minchi organises → Professionals advise → AI answers → Sensors watch (the "The owners decide" 01 card removed per user).
- "Their shared portfolio in Sri Lanka" section simplified per user: white card with soft grey tiles and navy icons, replacing the heavy dark-navy block; user prefers simple over bold highlighting here.
- Accessibility baseline: reduced-motion support, semantic headings, aria-labels, accessible mobile menu, keyboard-accessible dropdowns with focus rings, linked form labels, decorative SVGs `aria-hidden`.
- Use existing animation classes only — `animate-ping-soft` doesn't exist; `pulse-soft` does.

## Decisions, constraints & rationale

- Routes: `/` (premium homepage), `/serve` (original homepage content intact), `/apps`, `/business`, `/ai`, `/pro`, `/iot`, `/work`, `/how-it-works`, `/about`, `/contact`, `/privacy`, `/terms`, 404. `/how` redirects to `/how-it-works`; `/solutions` overview removed.
- Solution pages interconnected via "Four connected parts. One ecosystem." links block.
- Contact page: FormSubmit AJAX, form + WhatsApp panel; honeypot + minimum fill-time bot protection (`_captcha: false`). Six interest chips.
- Work page CV form: FormSubmit AJAX with file attachment; same bot protections. FormSubmit 5 MB attachment limit; first submission requires one-time inbox activation — user must send a test application and confirm.
- SEO: SEO component on every route; canonical `https://minchihq.com`; sitemap.xml (includes `/iot`, `/work`), robots.txt; JSON-LD (real social profiles only); 1200×630 social preview + favicon.
- Search Console: verification meta tag (`d4qj17WBgT3qCfKflWYFOCprda5VdTCTwRwX94862h0`) added; sitemap submission after user verifies.
- Performance: preconnected Google Fonts; build ≈111 KB gzipped JS, 7 KB CSS.
- Security: no exposed secrets; `.env` git-ignored; Supabase installed but unused; deployment headers file (CSP, HSTS) effective only if host supports it.
- Stack: Vite + React; preserve integrations, forms, assets, wording.

## Open questions & assumptions

- Finance module inconsistency on Apps page (left as-is): "Live" status vs. under-development indicators; eight modules claimed but only seven named (Assets omitted).
- Homepage "Explore Our Ecosystem" points to `/serve` — not explicitly confirmed as target.
- "Discover" as group name for How/Serve was an assistant suggestion — user hasn't confirmed.
- Footer grid widths after renaming Legal→Access: brand + four link columns; user should confirm columns aren't cramped (assistant offered to widen).
- How It Works pacing: possible overlap between five-parts cards and collaboration strip; user hasn't reviewed since recent edits.
- Analytics: no GA4 yet — awaiting Measurement ID from user.
- CV form: needs live test submission + FormSubmit email activation confirmation.
- SPA 404s return HTTP 200; needs host server config for status codes.
- Host must confirm it honors the security headers file.
- Search Console verification pending deployment; sitemap submission to follow.
- Recommended live-browser checks: footer Access column, simplified portfolio section, five-card collaboration strip, homepage four-across difference row and 1+2×2 pillars layout, contact + CV form submissions.