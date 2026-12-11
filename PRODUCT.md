# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: press and oversight readers (journalists, auditors, Contraloría and other fiscalization bodies) who come to find a specific council record — an acta, an agenda, a tender or a job opening — verify its date and status, and download or cite the source document.

## Product Purpose

Official website of the Concejo Municipal del Distrito de Tucurrique (tucurrique.go.cr), a local government in Costa Rica. It publishes council sessions (agenda, minutes, video), tenders, job openings, plans, forms and institutional information as an open-data transparency record. Success: a reader locates the exact record they need, understands its status (published, pending, unavailable) at a glance, and reaches the source file without friction.

## Operating Context

- Static Astro site; content lives in Markdown/MDX content collections (`src/content/sessions`, `src/content/archive`) and pages under `src/pages`.
- Source documents are PDFs/DOCX/XLSX/ZIP under `public/files/<year>/`.
- Full-text search across pages and PDF contents via Pagefind (`/buscador`).
- Sessions are ordinary or extraordinary; each resource (agenda, minutes, video) can be available, pending or unavailable.
- External links: SICOP electronic file, institutional mail, Facebook, YouTube, WhatsApp, Umami public stats.

## Capabilities and Constraints

- Stack: Astro 7, Tailwind CSS 4, MDX, Hugeicons free set, Pagefind.
- Spanish-only content (`es`, Costa Rica).
- Third-party scripts: UserWay accessibility widget, Umami, Google Analytics.
- Menu structure is fixed: Transparencia, Gestión, Nosotros, Más, with their current items.
- Page copy and content are fixed; redesign changes presentation only.

## Brand Commitments

- The official escudo/logo in `src/assets/` (`logo.png`, `logo_alt.png`, `logo_alt_96x96.png`) is kept as the institution's identity.
- Name: "Concejo Municipal del Distrito de Tucurrique"; short brand "tucurrique.go.cr"; tagline "Trabajamos para servirle".
- Binding visual reference from the owner: sober, following the design language of the Cloudflare dashboard.

## Evidence on Hand

- Real session records 2024–2026 and archive records 2020–2026 with their files.
- No testimonials, metrics or news content exist; none should be invented.

## Product Principles

1. The record is the product: every screen gets a reader to a verifiable document faster.
2. Status is explicit: published, pending and unavailable are always visible and unambiguous.
3. Institutional sobriety: credibility over persuasion; no promotional devices.
4. Stable, citable URLs and predictable structure.

## Accessibility & Inclusion

WCAG 2.x AA is required: text contrast, visible focus, full keyboard navigation, and semantic structure. UserWay remains installed but is not a substitute.
