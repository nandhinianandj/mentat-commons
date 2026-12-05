# Session Context

## Current Task
AEO & GEO dynamic redesign to maximize indexability, semantic hierarchy, and citation alignment for LLMs.

## Key Decisions
* **Dynamic Landing Pages**: Designed `/services` and dynamic specifications page `/services/[slug]` for the 10 core offerings.
* **30-Item FAQ Accordion**: Developed `/faq` using native HTML tags alongside dynamic `FAQPage` JSON-LD schema.
* **LLM Crawl Optimization**: Deployed `/llms.txt`, updated `robots.txt` and `sitemap.xml` with absolute routes, and set up a build-time prebuild hook.
* **Morphogenesis (Fly.io) Portfolio Case Study**: Integrated `proj-morphogenesis` (10¹⁸x Deep-Zoom Fractal & Aperiodic Engine on Fly.io) into `career_knowledge_base.json`, `evidence_graph.json`, `/portfolio`, and homepage question mappings with full screenshot galleries and live link `https://morphogenesis-fractal-engine.fly.dev/`.
* **Design System & UI Refinement**: Standardized the entire app on one accent color (Indigo `#4f46e5`/`#818cf8`) + neutral Slate monochrome, 1.25 modular type scale (`>= 12px` minimum), 8-point grid spacing, WCAG AA/AAA contrast (`>= slate-400`), optical alignment (`tabular-nums`, fixed icon baselines), reusable `SiteHeader`, `EmptyState`, and `Skeleton` components, accessible keyboard/focus micro-interactions, and centralized `locales/en.json` UI strings.
* **Axelrod's Razor & Production E2E Suite**: Added live Cloudflare Pages URL `https://axelrod-razor.pages.dev/` and landing screenshot to `proj-axelrod`, surfaced live app links on portfolio grid cards, and created `scripts/test-production.mjs` (`npm run test:prod`).

## Next Steps
* Monitor SearchGPT and Perplexity indexing loops.
* Review LLM-facing metadata mapping.
