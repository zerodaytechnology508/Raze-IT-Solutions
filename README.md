# Raze IT Solutions — Agency Website

Premium, futuristic agency website built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, GSAP, Framer Motion and Lenis smooth scroll.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all 25 routes prerender statically)
npm start
```

Node 18.18+ required (built and verified on Node 22).

## What's inside

| Route | Description |
|---|---|
| `/` | Hero with interactive 3D network globe, stats counters, services grid, featured work with before/after metrics, process preview, tech marquees, why-us, testimonials, pricing preview, FAQ, journal preview, final CTA |
| `/services` | All 15 services with anchors, benefits, deliverables, stack, timelines + "which service fits you" comparison table |
| `/pricing` | 5 tiers (Starter → Custom) + full feature comparison matrix + pricing FAQs |
| `/portfolio` | Client-side category filtering, case-study cards with challenge/result and before/after numbers |
| `/about` | Story, mission/vision, values, 2019–2026 timeline |
| `/process` | Animated 7-stage vertical timeline with durations |
| `/blog` + `/blog/[slug]` | Search + category filter, statically generated articles, reading-progress bar, related posts |
| `/faq` | Searchable accordion with category tabs |
| `/contact` | Web3Forms-wired form, animated dotted world map, WhatsApp CTA, "what happens next" |
| Legal | Privacy, Terms, Refund, Cookie, Disclaimer (shared `LegalPage` component) |
| SEO | `sitemap.ts`, `robots.ts`, per-page metadata, OpenGraph + Twitter cards, `og.png`, JSON-LD `ProfessionalService` schema |

## Architecture

- **`lib/data.ts`** — single source of truth for all content (services, pricing, projects, posts, FAQs, testimonials, process, timeline). Edit content here; pages render from it.
- **`lib/utils.ts`** — `cn()` helper + `SITE` constants (name, URL, email, phone, WhatsApp, address). **Update `SITE` with real contact details.**
- **`components/three/`** — the R3F hero scene (network globe, holographic rings, particle field, floating satellites, mouse-reactive camera/light), lazy-loaded client-side only so it never blocks first paint.
- **`components/motion/`** — Reveal / Stagger, Magnetic buttons, TiltCard, Counter, Marquee.
- **`components/providers/`** — Lenis smooth scroll (integrated with GSAP ScrollTrigger), scroll progress bar, cursor-following ambient glow. All respect `prefers-reduced-motion`.
- **Tailwind v4** — design tokens live in `@theme` inside `app/globals.css` (ink / pine / jade / mint / glow / foam / sage), plus glass, gradient-text, grid-bg, noise and eyebrow utilities.

## Before going live

1. **Contact form**: replace `WEB3FORMS_ACCESS_KEY` in `components/sections/contact-form.tsx` with a free key from web3forms.com.
2. **`SITE` constants** in `lib/utils.ts`: real phone, WhatsApp number, email, address, and final domain.
3. **Social links** in `components/footer.tsx` and JSON-LD `sameAs` in `app/layout.tsx`.
4. Deploy to Vercel (zero config) or any Node host. Google Fonts are fetched at build time by `next/font`, so build with internet access.

## Performance notes

- Three.js bundle is code-split via `next/dynamic` (`ssr: false`) — the home route ships 197 kB First Load JS before the scene streams in.
- All routes are static (SSG); blog posts use `generateStaticParams`.
- Fonts self-host through `next/font` with `display: swap`.
- Animations are GPU-friendly (transform/opacity) and fully disabled under `prefers-reduced-motion`.
