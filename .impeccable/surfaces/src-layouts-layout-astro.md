---
version: 1
slug: "src-layouts-layout-astro"
primary_target: "src/layouts/Layout.astro"
related_targets: ["src/pages/index.mdx","src/pages/transparencia/actas.mdx"]
---

# Surface: whole site shell (Layout, nav, footer, records tables, detail pages, content pages)

Mode: operate (finding and verifying records), with read pages inheriting the same shell.
Audience: press and oversight readers locating a specific acta, tender or opening and checking its status and source file.
Constraints: escudo kept; copy and menu structure unchanged; WCAG AA; Spanish.

## Direction contract

THESIS: The site is a records console, not a brochure: every page opens on what exists, what is published and what is pending. It refuses the municipal-portal default of a hero banner with emoji tiles.

OWN-WORLD: Cloudflare-dashboard sobriety (pinned by owner). Cool gray ground (#f6f7f9-ish), white panels with 1px gray borders and 6–8px radius, no shadows except menus; dark slate text; one action blue for links and primary buttons; state colours only for meaning: green published, amber pending (reserved, held — raise from boarding pass/gate board), gray unavailable. System UI stack, tabular numerals, mono for file names. Strict 4px grid alignment (raise from Crouwel grid specimen).

STORY: The reader sees the latest sessions and their publication status, filters by year and type, opens a session, and downloads the agenda or minutes in one click; for anything else they search or use the grouped navigation.

FIRST VIEWPORT: Top bar (escudo + brand + full name left, search field with "/" shortcut right); grouped menus in a white left sidebar with the current page highlighted (mobile: dialog drawer). Home: compact page title, then a "Actas municipales" panel whose header carries the year's status strip — one tick per session coloured by minutes status, with counts (sessions / published / pending) — above the latest-sessions table with Orden/Acta/Video columns; primary action "Ver todas las actas" in the panel footer. "Otras Secciones" below as one divided panel of quick-link rows.

FORM: Pinned look (Cloudflare dashboard) + status-strip signature, my top-ranked grounded candidate chosen by the user as IMPECCABLE'S PICK; position 2 on the ordered list; seed:76ce32d5f82afacc.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
