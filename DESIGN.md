---
name: Concejo Municipal del Distrito de Tucurrique
description: A sober records console for council sessions, tenders and public documents.
colors:
  canvas: "#f3f4f6"
  panel: "#ffffff"
  panel-muted: "#f8f9fa"
  line: "#dfe2e7"
  line-strong: "#c6cbd3"
  line-hover: "#a9b0ba"
  ink: "#1b1f24"
  ink-muted: "#4b5360"
  ink-subtle: "#646b77"
  action: "#0051c3"
  action-hover: "#003b8f"
  action-soft: "#e9f1fc"
  ok: "#1a7f3c"
  ok-mark: "#2f9e55"
  ok-soft: "#e8f5ed"
  pending: "#9a4a05"
  pending-mark: "#c27803"
  pending-soft: "#fdf3e1"
  off-mark: "#8a929d"
  off-soft: "#eef0f3"
  ordinary: "#0b5f70"
  ordinary-mark: "#0b5f70"
  ordinary-soft: "#e4f3f6"
  ordinary-line: "#b3dce5"
  extraordinary: "#6b2fb3"
  extraordinary-mark: "#a377e6"
  extraordinary-soft: "#f2ecfc"
  extraordinary-line: "#d6c5f3"
typography:
  headline:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  panel-title:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
    fontFeature: "tnum"
  mono:
    fontFamily: "Cascadia Mono, Consolas, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875em"
    fontWeight: 400
rounded:
  tick: "2px"
  sm: "4px"
  md: "6px"
  panel: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.panel}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.panel}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-secondary-hover:
    backgroundColor: "{colors.panel-muted}"
    textColor: "{colors.ink}"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "12px 16px"
  panel-footer:
    backgroundColor: "{colors.panel-muted}"
    padding: "12px 16px"
  nav-item:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "32px"
  nav-item-active:
    backgroundColor: "{colors.action-soft}"
    textColor: "{colors.action}"
  select:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 28px 0 10px"
    height: "32px"
  search-field:
    backgroundColor: "{colors.panel-muted}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "36px"
    width: "256px"
  status-badge-published:
    backgroundColor: "{colors.ok-soft}"
    textColor: "{colors.ok}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 6px"
    height: "20px"
  status-badge-pending:
    backgroundColor: "{colors.pending-soft}"
    textColor: "{colors.pending}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 6px"
    height: "20px"
  status-badge-unavailable:
    backgroundColor: "{colors.off-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 6px"
    height: "20px"
  type-badge:
    backgroundColor: "{colors.off-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 6px"
    height: "20px"
  type-badge-marked:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
  link-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.panel}"
    padding: "14px 16px"
  link-panel-hover:
    backgroundColor: "{colors.panel-muted}"
    textColor: "{colors.action}"
  link-row:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: "14px 16px"
  link-row-hover:
    backgroundColor: "{colors.panel-muted}"
    textColor: "{colors.action}"
  strip-tick-available:
    backgroundColor: "{colors.ok-mark}"
    rounded: "{rounded.tick}"
    height: "32px"
  icon-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "36px"
  tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
---

# Design System: Concejo Municipal del Distrito de Tucurrique

## Overview

**Creative North Star: "The Records Console"**

The site is an operations console for public records, built in the sober language of the Cloudflare dashboard, which the owner pinned. Every screen opens on what exists, what is published and what is still pending, and gets the reader to the source file. It is a work surface, not a portal: a cool gray canvas, white bordered panels, dark slate text, one action blue, and three state colours that only ever mean something.

Density is dashboard-grade. Body text is 15px, tables and controls are 14px, and labels are 12px. Hierarchy comes from weight (600 against 400) and from the ink ramp (ink, ink-muted, ink-subtle), not from size jumps or colour. The shell is fixed: a 56px white top bar with the escudo and search, a 240px white sidebar with grouped navigation from 1024px up, and a canvas work area whose content column is capped at 1040px.

The signature is the **status strip**. It sits under a records panel's header as a day-by-day calendar of the year: each session is a cell in its type colour, hollow while its minutes are pending, with a legend of counts at the bottom right. Status is always explicit: a colour never stands alone without a second cue, a label, a count or an accessible name.

**Key Characteristics:**
- Cool gray canvas, white panels, 1px hairline borders, 8px panel corners.
- Flat. The only shadow is on floating layers (tooltip).
- One action blue for links, primary buttons and the current nav item.
- State colours reserved for record status: green published, amber pending, gray unavailable.
- System UI type, weight-driven hierarchy, tabular numerals everywhere dates and counts appear, mono for file names, keys and code.
- Status marks carry shape as well as hue: solid for published, diagonal hatch for pending, hollow outline for unavailable.
- Hugeicons line icons at 16 to 18px, always next to a text label or with an accessible name.

## Colors

A near-monochrome cool-gray ground with one saturated blue and a three-state traffic system held back for status.

### Primary
- **Console Blue** (action): links, primary buttons, focus rings, the active sidebar item's text and the hover colour of row titles. Deepens to **Pressed Blue** (action-hover) on hover. **Blue Wash** (action-soft) fills the active nav item and info callouts.

### Tertiary: state
- **Published Green**: ok is the text tone on ok-soft badges and check icons. ok-mark is the fill for published status dots.
- **Pending Amber**: pending is the text tone (dark enough for AA on pending-soft). pending-mark is the pending badge dot. pending-soft backs badges and warning callouts.
- **Unavailable Gray**: off-mark is the unavailable status icon, badge dot and the outline of a hollow "sin acta" tick. off-soft backs unavailable badges, neutral type badges and inline code.

### Session type
- **Ordinary Teal** (ordinary, ordinary-mark, ordinary-soft, ordinary-line): text tone, strip tick colour (7.3:1 on white, the dark base), badge ground and badge border for ordinary sessions.
- **Extraordinary Violet** (extraordinary, extraordinary-mark, extraordinary-soft, extraordinary-line): the same four roles for extraordinary sessions. Its mark is deliberately lighter (3.3:1 on white) so the pair differs by 2.2:1 in lightness as well as hue and stays distinct in grayscale and for red-green colour blindness.
These two hues sit apart from the state colours and the action blue on purpose: a session's type is a category and never reads as its status.

### Neutral
- **Console Gray** (canvas): page ground, icon tiles and the hover fill for nav items.
- **Panel White** (panel): every work surface, the top bar and the sidebar.
- **Panel Mist** (panel-muted): table headers, panel footers, row hover and the resting search field.
- **Hairline** (line): panel borders, row dividers and the top bar and sidebar edges.
- **Firm Hairline** (line-strong): secondary button and select borders, the hover border on panels and the search field, and breadcrumb separators.
- **Pressed Hairline** (line-hover): the hover border on secondary buttons and selects.
- **Slate Ink** (ink): headings, row titles and primary text. Also the background for code blocks and the tooltip.
- **Slate Muted** (ink-muted): secondary text, descriptions, table header labels and idle nav items.
- **Slate Subtle** (ink-subtle): metadata, breadcrumbs, nav section labels, placeholders and the footer. It is the lightest text tone and passes AA on canvas (4.9:1).

### Named Rules
**The Status Is Meaning Rule.** Green, amber and gray state colours appear only to report a record's status. They never decorate, never mark a category and never highlight a section. Session type (ordinary, extraordinary) has its own teal and violet pair, and other record types (concurso, licitación, plan) use neutral badges.

**The Mark Versus Text Rule.** A `-mark` colour is a graphic colour, never a text colour. Every mark holds at least 3:1 against white (ok-mark 3.4, pending-mark 3.5, off-mark 3.1), so it carries ticks, swatches, dots and outlines on its own. Pending and unavailable marks also carry a second cue besides hue (the diagonal hatch and the hollow outline), and every mark sits beside a label, a count or an accessible name. Text and standalone status icons use the darker `ok` and `pending` tones, or `ink-muted`.

**The One Blue Rule.** Console Blue is the only chromatic non-state colour. It marks what can be acted on, and the current location.

## Typography

**Display Font:** none. The headline role uses the body family.
**Body Font:** Segoe UI (with system-ui, -apple-system, Helvetica Neue, Arial)
**Label/Mono Font:** Cascadia Mono (with Consolas, ui-monospace, SFMono-Regular, Menlo)

**Character:** The platform's own UI face, as in the dashboard the owner pinned. It reads as a tool rather than a publication. Mono is used where an exact string matters: file names, keyboard keys and code. File names in mono break anywhere (`overflow-wrap: anywhere`) so long generated names never push a row wider than its panel.

### Hierarchy
- **Headline** (600, 1.75rem, 1.2, -0.01em): the page title in the page header and in markdown h1. Balanced wrap. One per page.
- **Title** (600, 1.25rem, 1.3): markdown h2 section heads inside long-form pages.
- **Panel title** (600, 0.9375rem): panel headers such as "Documentos", "Grabación" and records table headings. Also the brand name in the top bar.
- **Body** (400, 0.9375rem, 1.6; 1.7 in markdown): running text. Prose is capped at 72ch.
- **Body small** (400 or 500/600, 0.875rem): table cells, buttons, nav items, file rows and callout text. Row titles use 500 in tables and 600 in stacked mobile rows and file rows.
- **Label** (600, 0.75rem, sentence case): table column headers, sidebar and footer section labels, badges (at 500) and strip legends. Never uppercase, never tracked.

### Named Rules
**The Tabular Rule.** Every date, count, file size and year is set in tabular numerals so columns and legends align.

**The Weight Not Size Rule.** Hierarchy within a panel comes from 600 against 400 and from the ink ramp. Do not add new size steps between 0.75rem and 1.25rem.

## Layout

The shell has three parts. A sticky top bar (56px) spans the width. Below it, a fixed 240px sidebar sits on the left from 1024px up, with sticky, independently scrolling navigation. The work area holds the content and then the footer. Under 1024px the sidebar becomes a left drawer (a modal dialog, max 18rem) opened from a menu button in the top bar, and the footer grows a four-column sitemap. The site's full name appears next to the short brand only from 1280px.

Content sits in a centered column with a 1040px maximum. Gutters are 16px on mobile and 32px from 640px up. Vertical padding is 24px, rising to 32px. Long-form prose and descriptions cap at 72ch. Detail pages cap their children at 768px within that column.

Spacing follows a 4px base with 2px half-steps for control internals. Panel rows use 16px horizontal and 12px vertical padding (14px for resource rows). Stacked panels are spaced 16 to 24px apart. Gaps inside rows are 8 to 12px. The page header sits 32px above the first panel. Records tables collapse below 640px to one stacked cell per record, with type, date and labelled status icons on a meta line.

## Elevation & Depth

The system is flat. Depth comes from tonal layering (canvas under white panels, and panel-muted for headers, footers and hover) and from 1px hairline borders. Panels, buttons, the top bar and the sidebar carry no shadow. The one shadow is reserved for layers that float above the page: the status-strip tooltip uses it today, and menus should too. The drawer uses a 40% ink scrim instead of a shadow.

### Shadow Vocabulary
- **Menu** (`box-shadow: 0 8px 24px -8px rgb(27 31 36 / 0.18), 0 2px 6px -2px rgb(27 31 36 / 0.08)`): tooltips and any floating menu or popover. Never on a resting surface.

### Named Rules
**The Hairline Not Shadow Rule.** A surface is separated by a 1px line and a tonal step, never by a drop shadow. If a panel needs more presence, use line-strong, not elevation.

## Shapes

Corners are small, and they scale with the size of the element. Panels, callouts, blockquotes, images, iframes and code blocks use 8px. Buttons, selects, the search field, nav items, icon tiles and the tooltip use 6px. Badges, inline code, keyboard keys and the focus ring use 4px. Strip ticks and legend swatches use 2px. Status dots are the only circles. Borders are 1px, except the 1.5px inset outline that draws hollow unavailable ticks and swatches. Panels clip their contents (overflow hidden) so headers, table rows and footers sit flush against the frame.

## Components

### Buttons
Compact and dashboard-flat.
- **Shape:** gently rounded (6px), 36px tall, 14px horizontal padding, 14px semibold text, 6px icon gap.
- **Primary:** white on Console Blue, deepening to Pressed Blue on hover.
- **Secondary:** white with a Firm Hairline border and ink text. On hover the fill moves to panel-muted and the border to Pressed Hairline. This is the workhorse: "Abrir" on file rows, panel-footer links and year paging.
- **Hover / Focus:** 120ms colour transitions only. Focus is a 2px Console Blue outline, offset 2px.
- **Trailing icons:** an arrow-right for in-site paths, and an arrow-up-right for opening a file or an external page.

### Chips (badges)
- **Status badge:** 20px tall with a 4px corner and 12px medium text. It has a soft-tinted fill, a darker same-hue text and a 6px dot in the mark colour. Labels are Publicado, Pendiente and No disponible.
- **Type badge:** the same frame with a 1px border. Ordinary sessions use ordinary-soft with an ordinary-line border and ordinary text; extraordinary sessions use the violet equivalents. Every other record type is neutral (off-soft, ink-muted).

### Cards / Containers (panels)
- **Corner Style:** 8px.
- **Background:** Panel White on Console Gray.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px Hairline, and Firm Hairline on hover for link panels.
- **Internal Padding:** header, rows and footer each use 16px by 12px. Headers and rows are separated by Hairline dividers. Footers sit on Panel Mist and carry the panel's action, right-aligned.
- **Link panel:** a whole-panel link with an optional 32px icon tile, a 14px semibold title, a muted description and a trailing arrow (arrow-right in-site, external-link off-site), padded 16px by 14px. On hover the fill moves to Panel Mist, the border to Firm Hairline, the title and icon turn Console Blue and the arrow nudges 2px right.
- **Link row:** the same link drawn as a row inside one parent panel that holds a list of quick links, separated by Hairline dividers. It has no frame or corner of its own; the parent panel clips it. Use it for any list of two or more section links (the home "Otras Secciones") instead of stacking separate link panels.

### Inputs / Fields
- **Select:** a native select with the platform arrow removed and its own 16px chevron (ink-muted line, 8px from the right edge). It is 32px tall with a 6px corner, a Firm Hairline border, white fill, 10px left and 28px right padding and 14px text. Pressed Hairline on hover. It is always paired with a visible inline label (Año, Tipo).
- **Search field (top bar):** a link styled as a field. It is 36px tall with a Hairline border, a Panel Mist fill, a search icon, the placeholder "Buscar en el sitio…" and a mono `/` key cap. On hover it becomes a white fill with a Firm Hairline border. The `/` key opens search from anywhere.
- **Pagefind:** themed from the same tokens. It uses a 6px corner, a 40px input, a Console Blue focus border, no shadow and a pale amber match highlight.

### Navigation
- **Sidebar:** section labels at 12px semibold in ink-subtle, sentence case. Items are 32px rows with a 16px icon, 14px text in ink-muted, a 6px corner, and a canvas fill with ink text on hover. The **current item** gets a Blue Wash fill with semibold Console Blue text and `aria-current`. External items show a trailing external-link icon.
- **Top bar:** a white bar with a hairline bottom edge, the 28px escudo, the short brand in semibold, then (at 1280px and up) a 16px divider and the full name in ink-subtle. Search is on the right.
- **Breadcrumbs:** 12px ink-subtle with chevron separators in line-strong. The current page is in ink-muted.
- **Mobile:** the drawer slides in over 180ms on `cubic-bezier(0.16, 1, 0.3, 1)`, from 12px left. Clicking the backdrop closes it.

### Records Table
A panel with a header (heading or live record count, plus year and type filters; no links in the header), an optional status strip, a table, and a footer (the primary path or year paging). Column headers are 12px semibold in ink-muted on Panel Mist. Rows are 14px with 16px by 12px padding and Hairline dividers, and a Panel Mist fill on hover when the whole row links. Resource status columns (Orden, Acta, Video) show 18px status icons: a check circle in ok, a clock in pending, a minus in the unavailable tone. Each icon has an accessible label.

### Status Strip (signature)
It sits inside the records panel, under the header, with a Hairline divider below. It has no title of its own (the panel header already counts the records). It opens directly on a **day-by-day calendar of the year, GitHub-contributions style**: seven rows for the weekdays (**Sunday first**; "lun", "mié", "vie" labelled in 12px ink-subtle), one column per Sunday-to-Saturday week (53 or 54), month labels above the column where each month starts. Cells are square with 2px corners and 3px gaps (2px below 640px). From 640px the year stretches to the panel width; below it cells are a fixed 12px and the calendar scrolls sideways, opening scrolled to the latest session. Ordinary sessions fall almost always on Tuesday, so that row reads as a continuous teal line and extraordinary sessions stand out as violet cells on the other rows. **Colour is the session type:** a session is a solid fill in its type mark colour (ordinary-mark teal, extraordinary-mark violet); **a session whose minutes are still pending is the same colour as a 1.5px inset outline with no fill**, and it counts toward its type in the legend. A session with no minutes would be a gray 1.5px off-mark outline ("Sin acta" joins the legend only when its count is above zero); the rare day with two sessions of different types is 135° stripes cycling 3px bands of each colour. Days without a session are off-soft; days still to come are a 1px dashed line-strong outline with no fill (re-checked in the browser, because pages are static); days before the archive's first session are a 1px dotted line outline, and a 12px note under the calendar, on the left, states when the archive begins. Under the calendar, right-aligned, sits the one legend: 10px swatches, labels and tabular session counts, **Ordinarias, Extraordinarias**. Cells are non-interactive marks. **Only days with a session have a tooltip:** the ink tooltip is titled with the weekday and date ("martes 17 feb 2026") and lists each session title (which already names its type), adding "· acta pendiente" only when the minutes are not published yet. The calendar is hidden from assistive technology because the legend counts carry the same information; the records table below, which keeps its green/amber/gray status icons, is the way into each session.

### File and Resource Rows
A 36px icon tile (canvas fill, Hairline border, 6px corner) holds a file-type icon. Next to it is the name: a file callout shows the file name itself as the link, in medium-weight mono; a resource row shows a semibold resource name and puts the mono file name in its 12px meta line. Either way the file name wraps anywhere. The meta line carries the extension and size in tabular numerals. A secondary "Abrir" button sits on the right. Resource rows add a status badge after the name. When a resource is not available, its tile drops to Panel Mist with an ink-subtle icon and a plain-language status line replaces the file meta.

### Callouts
These are notes inside content, with an 8px corner, a 1px tinted border, a soft fill and an 18px leading icon. Warning uses pending-soft with a pending icon, info uses action-soft with an action icon, and success uses ok-soft with an ok icon. The semibold title sits above 14px body text, and the width is capped at 72ch.

## Do's and Don'ts

### Do:
- **Do** put every work area on a white panel with a 1px Hairline border and an 8px corner over the Console Gray canvas.
- **Do** report record status with text, a count or an accessible name next to any state colour, as status badges, labelled status icons and the strip legend already do.
- **Do** give pending and unavailable marks their shape cue (diagonal hatch, hollow outline) wherever they appear as ticks or swatches, so status never rests on hue alone.
- **Do** group two or more section links as link rows inside one divided panel.
- **Do** set dates, counts, file sizes and years in tabular numerals.
- **Do** use the secondary button for row and footer actions, and save the primary blue button for the single main action of a view.
- **Do** keep labels in sentence case at 12px semibold.
- **Do** keep the 2px Console Blue focus outline on every interactive element.

### Don't:
- **Don't** use green, amber or gray state colours for decoration, categories or emphasis. Session type stays neutral.
- **Don't** add drop shadows to panels, buttons, the top bar or the sidebar. The menu shadow is only for floating layers.
- **Don't** set text or a standalone status icon in a `-mark` colour. Mark colours are fills that sit beside a label.
- **Don't** introduce a second accent hue, gradients, or a hero banner with emoji tiles. The owner rejected the municipal-portal look this system replaced.
- **Don't** render emoji as icons. Content that still passes `emoji` gets a Hugeicons line icon or nothing.
- **Don't** use uppercase tracked labels or eyebrow text above headings.
