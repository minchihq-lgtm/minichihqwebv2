# Project memory

## Product intent & audience

- Project: upgrade (not redesign) of minchihq.com — Minchi, a connected business-management ecosystem for premium clients (management + people + technology + professional expertise).
- Target audience: foreign business owners/investors in Sri Lanka; luxury hotels, resorts, villas, restaurants; established and multi-location businesses; high-profile professionals; investors launching/expanding.
- Ecosystem pillars: Minchi Apps, Minchi Business (back office), Minchi AI, Minchi Pro (independent professionals — accounting, audit, tax, legal, HR, advisory; services provided independently, arranged separately).
- Positioning: premium partnership, people/management-first; explicitly avoid SaaS/tech-landing-page look.

## Brand personality & voice

- Premium, confident, partner-like tone aimed at high-end owners and investors.
- Hero headline chosen: "Your business deserves a better way to operate." Primary CTA: "Partner with Minchi"; secondary: "Explore Our Ecosystem."
- Do not invent company achievements or credentials.

## Visual design & UX direction

- Strict preservation rule: existing design system (fonts, colors, gradients, spacing, buttons, cards, animations, layouts) must be reused for all new pages; no new design language.
- Imagery direction: premium business environments, people, management — not tech-product screenshots.
- Navigation: Home, Serve, Solutions (dropdown: Apps, Business, AI, Pro — works on desktop hover and mobile expand), How, About, Contact + Let's Talk button.
- Footer links to all main and solution pages, keeping original style.

## Decisions, constraints & rationale

- Original homepage content moved intact to `/serve`; new premium homepage built at `/` reusing existing components.
- Routes: `/serve`, `/apps`, `/business`, `/ai`, `/pro`, `/how-it-works`, `/about`, `/contact`.
- Old `/how` URL redirects to `/how-it-works` to preserve old links.
- How, About, Contact pages retain all existing content/forms; contact email submission unchanged, interest chips extended to six categories (Business Management, Apps, AI, Professional Services, Investment/New Business Setup, Multi-location).
- Four solution pages interconnected via shared "Four connected parts. One ecosystem." links block.
- Solutions Overview page (`/solutions`) removed per user request: page and route deleted; dropdown/footer references removed; homepage "Explore Our Ecosystem" buttons (hero + final CTA) now point to `/serve`. User was offered alternative targets (e.g. Minchi Business) — final destination not confirmed.
- Stack: Vite + React. Preserve all integrations, forms, existing assets and wording; SEO metadata per page added.

## Open questions & assumptions

- Live-browser verification not yet done: visual pass recommended, especially the Solutions dropdown on mobile.
- Assumed existing contact form submission flow is fully functional post-upgrade; needs real submission test.
- Sitemap/internal-link sweep and console-error check not explicitly confirmed after Solutions Overview removal.
- Destination of homepage "Explore Our Ecosystem" buttons (currently `/serve`) not explicitly confirmed by user.