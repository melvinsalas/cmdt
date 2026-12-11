<div align="center">

<img src="src/assets/logo.png" alt="Concejo Municipal del Distrito de Tucurrique" width="120" />

# CMDT Web

**Official website of the Concejo Municipal del Distrito de Tucurrique**

[tucurrique.go.cr](https://tucurrique.go.cr) · _Trabajamos para servirle_

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![MDX](https://img.shields.io/badge/MDX-content-1B1F24?logo=mdx&logoColor=white)
![Pagefind](https://img.shields.io/badge/Search-Pagefind-0F766E)
![Node](https://img.shields.io/badge/Node-%E2%89%A5%2022.12-5FA04E?logo=nodedotjs&logoColor=white)

</div>

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Commands](#commands)
- [Project structure](#project-structure)
- [Content](#content)
  - [Council sessions](#council-sessions)
  - [Archive: tenders, job openings and plans](#archive-tenders-job-openings-and-plans)
  - [Pages](#pages)
- [Public files](#public-files)
- [Search](#search)
- [Site settings and third-party services](#site-settings-and-third-party-services)
- [Common tasks](#common-tasks)

---

## Tech stack

| Area | Tool | Used for |
| --- | --- | --- |
| Framework | [Astro 7](https://astro.build) | Static site generation, routing and content collections |
| Content | [MDX](https://mdxjs.com) + Markdown | Pages written as text with Astro components inside |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) | All styles, through the `@tailwindcss/vite` plugin |
| Icons | [Hugeicons](https://hugeicons.com) (free set) | Interface and file-type icons |
| Search | [Pagefind](https://pagefind.app) | Static search, including the text inside linked PDFs |
| PDF text | [unpdf](https://github.com/unjs/unpdf) | Extracts PDF text for the search index |
| SEO | `@astrojs/sitemap` | Generates `sitemap-index.xml` |
| Markdown | `remark-toc` + a custom rehype plugin | "En esta página" table of contents and scrollable tables |
| Types | TypeScript + `@astrojs/check` | Type checks and frontmatter validation |

## Getting started

**Requirements:** Node.js 22.12 or newer, and npm.

```bash
# 1. Install the dependencies
npm install

# 2. Start the development server in the background
npm run astro -- dev --background

# 3. Stop it when you are done
npm run stop
```

The background server is managed with `astro dev status`, `astro dev logs` and `astro dev stop`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run astro -- dev --background` | Start the development server in the background |
| `npm run stop` | Stop the development server |
| `npm run check` | Check Astro files, types and content frontmatter |
| `npm run build` | Build the site into `dist/` and then the Pagefind search index |
| `npm run search:index` | Rebuild only the search index from the current `dist/` |
| `npm run preview` | Preview the production build |
| `npm run validate` | Run `check` and then a full `build` |

> [!TIP]
> Run `npm run validate` before publishing. It catches broken frontmatter, such as a wrong
> session `type` or a missing `date`.

## Project structure

```text
cmdt/
├── public/
│   ├── files/                  # Downloadable documents
│   │   ├── 2020/ … 2026/       # Grouped by year
│   │   └── gestion/            # Forms and management plans
│   ├── _redirects              # Server redirects
│   └── robots.txt
├── scripts/
│   └── build-search-index.mjs  # Pagefind + PDF text index builder
├── src/
│   ├── assets/                 # Logos
│   ├── components/             # Reusable Astro components
│   ├── content/
│   │   ├── archive/<year>/     # Tenders, job openings and plans
│   │   └── sessions/<year>/    # Council sessions
│   ├── data/
│   │   ├── menus.ts            # Navigation menus
│   │   └── site.ts             # Site name, links and service IDs
│   ├── layouts/                # Layout.astro and MarkdownLayout.astro
│   ├── pages/                  # Routes (.astro and .mdx)
│   ├── styles/global.css       # Tailwind entry point
│   ├── utils/                  # Dates, file sizes, type colors, helpers
│   └── content.config.ts       # Content collection schemas
├── astro.config.mjs
├── pagefind.json
└── PAGEFIND.md                 # Search details
```

Import aliases: `@/` → `src/`, `@components/` → `src/components/`, `@layouts/` → `src/layouts/`.

## Content

Content lives in two [content collections](https://docs.astro.build/en/guides/content-collections/),
defined in [src/content.config.ts](src/content.config.ts). Both are published under `/archivo/`,
and the year folder is kept in the URL so entries from different years do not clash:

```text
src/content/sessions/2026/sesion-ordinaria-134-2026.md  →  /archivo/2026/sesion-ordinaria-134-2026
```

### Council sessions

Folder: `src/content/sessions/<year>/` · Format: `.md` · File name: `sesion-<type>-<number>-<year>.md`

```yaml
---
title: Sesión Ordinaria 134-2026
date: 2026-12-01
type: ordinary   # ordinary | extraordinary
agenda: "/files/2026/Sesion Ordinaria 134-2026 - Orden del Día.pdf"
minutes: "/files/2026/Sesion Ordinaria 134-2026.pdf"
video: pending   # YouTube video id once it is published
---
```

| Field | Required | Value |
| --- | --- | --- |
| `title` | Yes | Session name as shown on the site |
| `date` | Yes | `YYYY-MM-DD` |
| `type` | Yes | `ordinary` or `extraordinary` |
| `agenda` | No | Agenda (Orden del Día) path under `/files/` |
| `minutes` | No | Minutes (Acta) path under `/files/` |
| `video` | No | YouTube video id, for example `V0qX38MGy1o` |

Each resource (`agenda`, `minutes`, `video`) has three states:

| Value | Shown as |
| --- | --- |
| A path or video id | ✅ Available |
| `pending` | 🕒 Pending |
| Field left out | ➖ Not applicable |

### Archive: tenders, job openings and plans

Folder: `src/content/archive/<year>/` · Format: `.md` or `.mdx`

```yaml
---
title: "Auditor(a) Municipal"
date: 2026-04-08
type: "concurso"   # concurso | licitacion | plan
description: Optional summary shown on the detail page.
files:
  - /files/2026/Cartel Concurso Externo CMDT-RRHH-EC-01-2026.pdf
---
```

| `type` | Meaning | Listed on |
| --- | --- | --- |
| `concurso` | Job openings | `/transparencia/concursos` |
| `licitacion` | Public tenders | `/transparencia/licitaciones` |
| `plan` | Plans and programs | `/transparencia/planes` |

The body of the file is optional and is shown below the attached files.

### Pages

Routes live in `src/pages/`. Most pages are `.mdx` files that use `MarkdownLayout` and can
include components:

```mdx
---
layout: '@layouts/MarkdownLayout.astro'
emoji: 📚
title: Actas Municipales
description: Consulta de actas ordinarias y extraordinarias del Concejo Municipal.
---

import Collection from '@components/Collection.astro';

<Collection baseUri="/archivo" types={['ordinary', 'extraordinary']} showStatus />
```

| Section | Routes |
| --- | --- |
| Home | `/` |
| About | `/nosotros`, `/nosotros/historia`, `/nosotros/cantonato` |
| Management | `/gestion`, `/gestion/ambiental`, `/gestion/desarrollo-humano`, `/gestion/formularios` |
| Transparency | `/transparencia/actas`, `/transparencia/concursos`, `/transparencia/licitaciones`, `/transparencia/planes` |
| Contact | `/contacto`, `/contacto/directorio`, `/contacto/formulario` |
| Other | `/archivo`, `/buscador`, `/donde-queda-tucurrique`, `/covid-19`, `/privacidad` |

<details>
<summary><strong>Components available in MDX</strong></summary>

| Component | Used for |
| --- | --- |
| `Collection` / `DataTable` | Tables of sessions or archive entries, filtered by type |
| `List` | Archive entries as a list of file cards |
| `FileCallout` | Download card with file icon and size |
| `TextCallout` | Info, warning or success box |
| `Button` | Link button with optional emoji and description |
| `Columns` | Responsive column grid |
| `Contact` | Contact card with email and phone |
| `FaqList` | Frequently asked questions |
| `LocationMap` / `DirectionsLinks` | Embedded map and Google Maps / Waze links |
| `YouTubeEmbed` | Privacy-friendly YouTube player (`youtube-nocookie.com`) |
| `TallyEmbed` | Embedded Tally form |
| `TypeBadge` / `StatusIcon` | Colored type label and resource status icon |

</details>

## Public files

Documents are stored in `public/files/` and linked with paths that start with `/files/`.

| Type | Count | Notes |
| --- | ---: | --- |
| `.pdf` | ~280 | Agendas, minutes, job openings, tenders and plans. **Preferred format.** |
| `.docx` | 4 | Older tender documents and one government plan |
| `.xlsx` | 1 | Work matrix |
| `.zip` | 1 | Tender drawings |

`FileCallout` shows a matching icon for PDF, Word (`.doc`, `.docx`), Excel (`.xls`, `.xlsx`)
and ZIP files, and a generic icon for anything else.

**File naming for sessions** (in `public/files/<year>/`):

| Document | File name |
| --- | --- |
| Agenda | `Sesion Ordinaria 134-2026 - Orden del Día.pdf` |
| Minutes | `Sesion Ordinaria 134-2026.pdf` |
| Extraordinary minutes | `Sesion Extraordinaria 036-2026.pdf` |

> [!IMPORTANT]
> Upload PDFs instead of Word files whenever possible. Only PDF text is added to the search
> index, and a file appears in search only if at least one page links to it.

## Search

The search page at `/buscador` uses Pagefind. After `astro build`, the script
[scripts/build-search-index.mjs](scripts/build-search-index.mjs) reads every generated page and,
for each PDF it links under `/files/`, adds the PDF text to that page's search record. Search
results open the page that links to the document.

- The source Markdown and the published HTML stay small, because the PDF text exists only in the
  index.
- Extracted text is cached by file hash in `.cache/pdf-text` (ignored by Git).
- Add the `no-search` class to an element to leave it out of the index.

See [PAGEFIND.md](PAGEFIND.md) for the full details.

## Site settings and third-party services

General settings are in [src/data/site.ts](src/data/site.ts), and the menus are in
[src/data/menus.ts](src/data/menus.ts).

| Service | Purpose | Setting |
| --- | --- | --- |
| UserWay | Accessibility widget | `USERWAY_ACCOUNT` |
| Umami | Privacy-friendly analytics | `UMAMI_WEBSITE_ID` |
| Google Analytics | Analytics | `GOOGLE_ANALYTICS_ID` |
| Tally | Contact form | `TallyEmbed` component |
| YouTube | Session videos | `video` field in each session |

Leave a service identifier empty to turn that integration off.

## Common tasks

### Publish a new session

1. Copy the agenda to `public/files/<year>/Sesion Ordinaria NNN-YYYY - Orden del Día.pdf`.
2. Create `src/content/sessions/<year>/sesion-ordinaria-NNN-YYYY.md` with `minutes: pending`
   and `video: pending`.
3. When the video is up, replace `video: pending` with the YouTube video id.
4. When the minutes are approved, add `Sesion Ordinaria NNN-YYYY.pdf` and set `minutes` to its
   path.
5. Run `npm run validate`.

### Publish a job opening, tender or plan

1. Copy the documents to `public/files/<year>/`.
2. Create a `.md` file in `src/content/archive/<year>/` with the right `type` and list the
   documents in `files`.
3. Run `npm run validate`.
