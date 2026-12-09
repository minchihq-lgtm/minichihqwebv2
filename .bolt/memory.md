# Project memory

## Product intent & audience

- Upgrade (not redesign) of minchihq.com — Minchi, a premium connected business-management ecosystem for foreign business owners/investors in Sri Lanka (luxury hotels, resorts, villas, restaurants, multi-location businesses, high-profile professionals, investors).
- Four pillars: Minchi Business, Minchi Apps, Minchi AI, Minchi Pro. No discontinued products (Minchi Drive, Minchi Operate as offering, Minchi Guest App); "Operate Team" only as internal team reference.
- Eight Apps modules plus a distinct central Finance module; Foods is not merged with Sales; the six `/serve` audience segments stay on that page (no separate pages).
- Login/signup links point to the separate app at business.minchihq.com (not part of this site).

## Brand personality & voice

- Premium, confident, partner-like tone; explicitly avoid SaaS/tech-landing-page look.
- Hero: "Your business deserves a better way to operate." CTAs: "Partner with Minchi" / "Explore Our Ecosystem".
- Brand language: **Business. Refreshed.** / **Let's Refresh.**
- Do not invent achievements, credentials, legal claims, or tracking IDs.

## Visual design & UX direction

- Strict preservation: existing design system (fonts, colors, gradients, spacing, buttons, cards, animations, layouts) reused everywhere; no new design language.
- Palette: ~90% white, Navy `#15162A`, Orange `#FF5C1A`, Yellow `#FFCB01`, orange-to-yellow gradient accent.
- Imagery: premium business environments/people, not tech screenshots.
- Nav: Home, Serve, Solutions (dropdown: Apps, Business, AI, Pro — desktop hover + mobile expand), How, About, Contact + Let's Talk button. Footer links to all main/solution pages in original style.
- Accessibility baseline in place: reduced-motion support, semantic headings, aria-labels on icon buttons, accessible mobile menu, keyboard-accessible Solutions dropdown with focus ring, form labels programmatically linked; decorative SVGs `aria-hidden`.

## Decisions, constraints & rationale

- Original homepage content moved intact to `/serve`; new premium homepage at `/`. Routes: `/serve`, `/apps`, `/business`, `/ai`, `/pro`, `/how-it-works`, `/about`, `/contact`, `/privacy`, `/terms`, 404 page. `/how` redirects to `/how-it-works`.
- Solutions Overview page (`/solutions`) removed; dropdown/footer references cleaned; homepage "Explore Our Ecosystem" buttons currently point to `/serve` (alternative targets offered, unconfirmed).
- Four solution pages interconnected via "Four connected parts. One ecosystem." links block.
- Contact page: FormSubmit AJAX, main form + WhatsApp panel layout preserved; honeypot + minimum fill-time bot protection (`_captcha: false` remains). Interest chips: six categories.
- SEO: SEO component (title/description/canonical/OG/Twitter/robots) on every route; canonical `https://minchihq.com`; sitemap.xml (11 pages), robots.txt; Organization/WebSite/WebPage/BreadcrumbList JSON-LD (real social profiles only); generated 1200×630 social preview + favicon from existing logo.
- Search Console: `google-site-verification` meta tag (`d4qj17WBgT3qCfKflWYFOCprda5VdTCTwRwX94862h0`) added to head, confirmed in build. Sitemap submission to happen after user verifies.
- Performance: Google Fonts preconnected stylesheet links in HTML head; build ≈111 KB gzipped JS, 7 KB CSS.
- Security: no exposed secrets in frontend; `.env` git-ignored; Supabase dependency installed but unused on the site; deployment headers file added (CSP allowing Google Fonts + FormSubmit, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame protection) — effective only if host supports headers file format.
- Stack: Vite + React; preserve integrations, forms, assets, wording.

## Open questions & assumptions

- Finance module inconsistency on Apps page (unresolved, left as-is): "Live" status vs. platform indicators showing Web/Android/iOS under development; eight modules claimed but only seven named (Assets omitted).
- Homepage "Explore Our Ecosystem" destination (`/serve`) not explicitly confirmed.
- Analytics: no GA4 tracking yet — awaiting GA4 Measurement ID (format `G-XXXXXXXXXX`) from user; Search Console verification tag added.
- SPA 404s return HTTP 200; proper status codes need host server config.
- Security headers require confirmation that the host honors the headers file.
- Search Console verification pending until site is deployed; sitemap submission to follow.
- Live-browser verification still recommended: Solutions dropdown on mobile, contact form submission, visual pass.