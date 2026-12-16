---
name: djkayne.com
description: A portfolio drawn as a set of reference architecture sheets.
colors:
  drafting-ground: "#f2f4f7"
  ground-dot: "#d3d9e1"
  sheet-white: "#ffffff"
  sheet-2: "#c9d0da"
  group-tint: "#f5f7fa"
  ink: "#1c2430"
  ink-2: "#47515f"
  ink-3: "#626d7c"
  rule: "#c7cdd6"
  rule-soft: "#e2e6ec"
  frame: "#9aa3af"
  action-blue: "#2b6cd4"
  action-blue-deep: "#1f56b0"
  action-wash: "#e8f0fc"
  flow-orange: "#b35a00"
  flow-orange-bright: "#d97a00"
  flow-wash: "#fdf0e2"
  chart-slate: "#3d5a78"
  chart-good: "#1d7a3c"
  chart-warn: "#fab219"
  mark-wash: "#fff7d6"
  mark-rule: "#c9a227"
  mark-ink: "#5c4500"
  dark-drafting-ground: "#0e131a"
  dark-ground-dot: "#242e3c"
  dark-sheet: "#151c26"
  dark-sheet-2: "#3d4a5c"
  dark-group-tint: "#1c2532"
  dark-ink: "#e6ecf4"
  dark-ink-2: "#b2bece"
  dark-ink-3: "#8f9eb2"
  dark-rule: "#313d4f"
  dark-rule-soft: "#242f40"
  dark-frame: "#4c5b70"
  dark-action-blue: "#6ca3f7"
  dark-action-blue-deep: "#8cb8fa"
  dark-action-wash: "#1b2d47"
  dark-flow-orange: "#eb8a24"
  dark-flow-orange-bright: "#ff9f38"
  dark-flow-wash: "#332213"
  dark-chart-slate: "#7795b3"
  dark-chart-good: "#47c172"
  dark-chart-warn: "#f5b82e"
  dark-mark-wash: "#2b2412"
  dark-mark-rule: "#9a7c22"
  dark-mark-ink: "#f3cf65"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.9rem + 3vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.55rem + 1.5vw, 2.75rem)"
    fontWeight: 760
    lineHeight: 1.1
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 112"
  lede:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1.25rem + 0.7vw, 1.8rem)"
    fontWeight: 560
    lineHeight: 1.2
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 100"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.4vw, 1.375rem)"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 104"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
  small:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "'tnum' 1"
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 640
    lineHeight: 1.3
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 78"
  node-label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(0.875rem, 1.8cqi, 1.1875rem)"
    fontWeight: 700
    lineHeight: 1.15
    fontVariation: "'wdth' 96"
  node-sub:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(0.72rem, 1.4cqi, 0.9375rem)"
    fontWeight: 500
    lineHeight: 1.2
    fontVariation: "'wdth' 88"
rounded:
  tight: "3px"
  focus: "2px"
  disc: "50%"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  gutter: "clamp(1rem, 0.5rem + 2.4vw, 2.5rem)"
  max: "88rem"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.sheet-white}"
    typography: "{typography.body}"
    rounded: "{rounded.tight}"
    padding: "0.6rem 1.15rem"
    height: "2.875rem"
  button-primary-hover:
    backgroundColor: "{colors.action-blue-deep}"
    textColor: "{colors.sheet-white}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.action-blue}"
    rounded: "{rounded.tight}"
    padding: "0.6rem 1.15rem"
    height: "2.875rem"
  button-line-hover:
    backgroundColor: "{colors.action-wash}"
    textColor: "{colors.action-blue-deep}"
  button-small:
    typography: "{typography.small}"
    padding: "0.35rem 0.8rem"
    height: "2.25rem"
  button-disabled:
    backgroundColor: "{colors.group-tint}"
    textColor: "{colors.ink-3}"
  diagram-node:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    typography: "{typography.node-label}"
    rounded: "{rounded.tight}"
    padding: "0.4rem 0.7rem"
  diagram-node-hover:
    backgroundColor: "{colors.action-wash}"
  diagram-node-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet-white}"
  flow-disc:
    backgroundColor: "{colors.flow-orange}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.disc}"
    size: "1.5rem"
  flow-disc-live:
    backgroundColor: "{colors.flow-orange-bright}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    padding: "0.75rem 1.5rem"
  nav-link-hover:
    backgroundColor: "{colors.group-tint}"
  nav-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet-white}"
  note-panel:
    backgroundColor: "{colors.group-tint}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.tight}"
    padding: "0.75rem 1rem 1rem"
  titleblock-cell:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    padding: "0.75rem 1rem"
---

# Design System: djkayne.com

## Overview

**Creative North Star: "The Reference Architecture Sheet"**

Every page is a drawing a Solutions Architect would hand a customer. Sheets lie on a cool drafting ground with a faint dot grid — crisp white paper in light mode, or lifted cool-charcoal sheets on a deeper charcoal mat in dark mode. Each sheet holds boxed ink components, orthogonal connectors with arrowheads, numbered flow, a legend, and a ruled title block along its bottom edge. The register is technical and calm, close to a published reference architecture. The work reads as engineering, not as marketing.

Hierarchy comes from line weight and ruling, not from colour. Ink carries structure. Two accents have fixed jobs: orange marks the flow and is the only colour that ever animates, and blue marks what you can act on. Status is drawn with line patterns, so a project's state reads correctly in greyscale, in forced-colours mode, and for colour-blind visitors.

The system is dense but set in columns, like a timetable. Text sits in ruled label/value rows (title blocks, spec rows, registers), and every figure carries its unit and qualifier. One typeface family does all the work. Archivo's width axis moves from expanded for display to condensed for drawing labels.

**Key Characteristics:**
- Lifted sheets with a hairline frame on a dotted drafting ground (white in light mode, cool charcoal in dark mode).
- Ink components with 2px strokes and tight 3px corners.
- Status by line pattern: solid is running, dashed is in progress, dotted and ghosted is planned.
- Orange numbered discs for flow steps. Orange is the only thing that moves.
- Blue is used for actions and nothing else.
- A title-block strip closes every sheet.
- One variable family (Archivo). Width carries the role, and figures are tabular throughout.

## Colors

A cool, nearly monochrome drafting palette with two accents that each have one job, paired with a cool-charcoal dark-mode register in the same slate hue family. Light mode is the default; dark mode activates automatically from `prefers-color-scheme: dark` or via the title-block theme toggle (`data-theme="dark"` / `"light"` persisted in `localStorage`).

### Primary
- **Action Blue** (`action-blue` / `dark-action-blue`): filled buttons, line buttons, text links, and the focus ring. It never fills a diagram component, labels a status, or decorates. Hover shifts it to **Action Blue Deep** (`action-blue-deep` / `dark-action-blue-deep`, deeper in light mode and brighter in dark mode for higher contrast). **Action Wash** (`action-wash` / `dark-action-wash`) is the hover fill for line buttons and diagram nodes, because a node is something you press.

### Secondary
- **Flow Orange** (`flow-orange` / `dark-flow-orange`): numbered flow discs on the drawing, in the mobile component list, and in step lists, plus the legend's "Flow step" swatch. Sheet-coloured numerals sit on it (white in light mode, dark charcoal in dark mode) for AA+ contrast.
- **Flow Orange Bright** (`flow-orange-bright` / `dark-flow-orange-bright`): the live state. The travelling wire, the live node's border, and the arrowheads of a live wire. It never sits under text: the live disc stays Flow Orange and is marked by its scale and a Flow Wash ring. **Flow Wash** (`flow-wash` / `dark-flow-wash`) is the halo around a live node or its numbered disc, and the background of the current step.

### Neutral
- **Drafting Ground** (`drafting-ground` / `dark-drafting-ground`) with **Ground Dot** (`ground-dot` / `dark-ground-dot`): the page background. It carries a 1px dot every 16px.
- **Sheet** (`sheet-white` / `dark-sheet`): every sheet, the nav bar, the diagram nodes, and the mock panels. It is lifted lighter than the drafting ground in both modes, and also serves as the knockout text colour on ink, blue, and orange fills (buttons, flow discs, the selected state).
- **Sheet 2** (`sheet-2` / `dark-sheet-2`): secondary text knocked out of an ink fill: a selected node's sub-label and the current project's status in the Projects index.
- **Group Tint** (`group-tint` / `dark-group-tint`): fills group boundaries, the note panel, sidebars, the current title-block cell, and hover rows.
- **Ink** (`ink` / `dark-ink`): text, component strokes, connectors, heavy 2px rules above specs and tables, and the selected or current state (inverted fill).
- **Ink 2** (`ink-2` / `dark-ink-2`): secondary text, intros, sub-labels, and table cells.
- **Ink 3** (`ink-3` / `dark-ink-3`): drawing labels, axis ticks, and planned (ghosted) strokes.
- **Rule** (`rule` / `dark-rule`) and **Rule Soft** (`rule-soft` / `dark-rule-soft`): title-block cell dividers, spec rows, and list separators. Soft is used inside lists.
- **Frame** (`frame` / `dark-frame`): the hairline around sheets and the nav, the footer rule, and the dash-dot group boundary.

### Scoped: mock dashboard only
- **Chart Slate** (`chart-slate` / `dark-chart-slate`): bars, line, and area fill (`0.1` opacity in light mode, `0.18` in dark mode) in the mock charts.
- **Chart Good** (`chart-good` / `dark-chart-good`) and **Chart Warn** (`chart-warn` / `dark-chart-warn`): the pass and drift dots. The warn dot always has an ink stroke. These colours never leave the chart.

### Scoped: marker yellow (not brand)
- **Mark Wash** (`mark-wash` / `dark-mark-wash`), **Mark Rule** (`mark-rule` / `dark-mark-rule`), **Mark Ink** (`mark-ink` / `dark-mark-ink`): a yellow sticky-note role for content that is not final. It covers placeholder chips, the dev-only banner, draft notes (the Projects draft strip and the Home register's draft tag), and the mock-dashboard stamp. Mark Ink also colours the warn flag icon in the mock chart, which shifts to bright amber in dark mode to stay legible on dark sheets. The role leaves when the placeholders do. It is never an accent, a status, or decoration.

### Named Rules
**The One Moving Colour Rule.** Orange is the only thing that moves. Wire travel, the live node and the live disc all use orange. Nothing in ink or blue animates beyond a 160 to 240ms state transition.

**The Action Only Rule.** Blue appears only where a click or tap does something: buttons, links, and the focus ring. If it is blue, it is interactive.

**The Status Is Drawn Rule.** Status is never colour alone. Running is a solid 2 to 2.5px ink line. In progress is the same line dashed. Planned is dotted in Ink 3, and its box text drops to Ink 2. The same three patterns appear on diagram nodes, wires, the Status chip, and the Legend.

## Typography

**Display Font:** Archivo Variable (with Archivo, system-ui fallback)
**Body Font:** Archivo Variable
**Label Font:** Archivo Variable, condensed

**Character:** One grotesque family stretched across its width axis. Expanded and heavy for titles, like a drawing's title lettering. Condensed caps for the small labels printed on the drawing. Plain width for reading text. Tabular figures are on for the whole page, so numbers line up in title blocks and tables.

### Hierarchy
- **Display** (800, width 118%, `display` scale, line-height 1, -0.03em): the page h1 on Projects, About, Contact, and 404. The Home lead h1 uses a tighter clamp of 2.6rem to 3.75rem at line-height 0.98, so it fits the notes column beside the drawing.
- **Headline** (760, width 112%, `headline` scale, line-height 1.1, -0.015em): sheet titles, the register heading, the closing heading, and the contact address. All h1 to h4 default to 760 at width 112% with balanced wrapping.
- **Lede** (560, width 100%, `lede` scale, line-height 1.2): the headline under the name and the About lede.
- **Title** (700 to 720, width 104%, `title` scale): register row titles, note titles, chart and section h3s, and role lists (620 at 104%).
- **Body** (400, `body` scale, line-height 1.55): reading text, capped at 46 to 72ch depending on the column.
- **Small** (`small` scale): table cells, title-block values (560), nav links (600), legend, step captions.
- **Label** (640, width 78%, 0.75rem, +0.07em, uppercase, Ink 3): every legend, cell, field, and group label. It is the voice of text printed on the drawing.
- **Node label / Node sub** (700 at 96% / 500 at 88%): text inside diagram components. Both scale with container-query clamps (`cqi`), so they keep their size relative to the drawing at any width. Group labels stay a fixed 0.75rem Label.
- **Numerals in discs** (760, 0.75rem, white): flow discs, step rings, legend disc. Group labels, legend digits, chart ticks, and placeholder chips share the same 0.75rem size.

### Named Rules
**The Width Carries Role Rule.** Change the role by changing width, not by adding a second family. Expanded (112 to 118%) is for titles. 100% is for reading. Condensed (78 to 96%) is for drawing labels.

**The Labels Name Fields Rule.** Condensed caps label a field, cell, column, or group that has a value beside or below it. They are never a decorative kicker above a heading.

## Layout

Pages are sheets on the ground. The content container is 88rem max (`max`) with a fluid gutter (`gutter`, 1rem to 2.5rem). Sheets pad at 2rem (`6`) and drop to 1.5rem/1rem below 48rem. Consecutive sheets are separated by 3rem (`7`). The spacing scale runs 0.25 to 4.5rem in steps `1` to `8`. The working rhythm is 0.75, 1, 1.5, and 2rem.

- **Home lead sheet:** a two-column grid, notes (36fr, minimum 20rem) and drawing (64fr). The note panel sits under the notes column. The title block sits under the drawing column, bottom-right like a drawing's corner block: four columns, framed in ink, with the first cell tinted. Below 64rem it stacks as notes, drawing, note panel, title block. Below 36rem the title block becomes two columns.
- **Projects:** a 15.5rem sticky drawing-set index beside the sheets. At 56rem of available width it moves above the sheets. At 45rem the sheet padding tightens. Each sheet runs head, then the drawing at full sheet width, then a two-column row of note panel and step list (1fr / 1.25fr, stacked under 52rem), then the spec, then a bottom title block. On the ATLAS sheet the scripted messages sit inside the full-width drawing, with the example selector and playback control above and the note panel below.
- **Title block strip:** every sheet ends with one. The cells read Sheet, Drawing, any sheet-specific cells, Drawn by, Revised. They are ruled label/value cells (auto-fit, minimum 10.5rem, no outer margin). The strip runs edge to edge using negative margins that match the sheet padding. Sheets are numbered within their page's set: Home 1 to 4 of 4, Projects n of 4, About and Contact 1 of 1. Contact rotates the strip into a 20rem side column whose cells share the full height equally. It returns to a strip below 60rem.
- **Spec and skills rows:** a label column of 10 to 13rem beside the value, under a 2px ink top rule. Project labels stack above values when the spec has 35rem or less. Skills stack below 48rem.
- **Responsive drawing:** the diagram is its own inline-size container. Below 42rem container width, node padding tightens and icons drop to 15px. Between 35rem and 47rem, sub-labels hide by default, because box height shrinks with width faster than the text does. A fit check in `src/scripts/diagram.ts` shows them again whenever every box can hold them, and the note panel always carries them. **Below 35rem the shared diagram becomes a numbered component list.** Wires, group fills, and placed discs disappear. Each component becomes a full-width row. Group names become section labels separated by a 1px Rule hairline. A short 2px ink connector joins rows that are linked, and the step number (a 1.375rem orange disc) rides that connector, as it does on the wire in the full drawing. A row that branches, or that crosses into a new section, carries its disc at the top-right corner and a "From <source>" line. A step that points back up the list adds a "Posts back to <target>" line with a small inline disc.
- **Nav:** a title-block bar. The name cell sits on the left, ruled link cells in the middle, and a quiet light/dark theme toggle cell at the far right. Link padding tightens at 49rem of available width. At 41rem the links move below the name and theme toggle. At 16rem each cell gets its own row.

## Elevation & Depth

The system is mostly flat. Depth comes from a sheet resting on the ground, not from layering inside the sheet. Inside a sheet, structure is drawn with rules and fills, never with shadow.

### Shadow Vocabulary
- **Sheet rest** (`--shadow-sheet`: `0 1px 2px rgb(28 36 48 / 0.05), 0 10px 30px -12px rgb(28 36 48 / 0.16)` in light mode; `0 1px 2px rgb(0 0 0 / 0.35), 0 12px 32px -12px rgb(0 0 0 / 0.65)` in dark mode): only on sheets, which lift slightly off the drafting ground.
- **Live glow** (`--shadow-live`: `0 0 0 3px var(--flow-wash), 0 6px 18px -6px rgb(179 90 0 / 0.45)` in light mode; `0 0 0 3px var(--flow-wash), 0 8px 22px -6px rgb(255 159 56 / 0.32)` in dark mode): the live diagram node during flow playback. The current ATLAS disc gets a 3px wash ring.
- **Disc knockout** (`box-shadow: 0 0 0 3px var(--sheet)`): a sheet-coloured ring that separates a flow disc from the wire under it.
- **Tooltip** (`--shadow-tip`: `0 4px 12px -4px rgb(28 36 48 / 0.4)` in light mode; `0 6px 16px -4px rgb(0 0 0 / 0.65)` in dark mode): the chart tooltip only.

### Named Rules
**The Paper On A Table Rule.** Only the sheet casts a resting shadow. Anything else that lifts is lit by the flow and is temporary.

## Shapes

Corners are tight and technical. Buttons, nodes, note panels, mock panels and group fills use a 3px radius (`tight`). Sheets and the nav bar are square. Flow discs are the only circles. Stroke weights carry meaning: 1px hairlines for frames and rules, 1.25px for group boundaries, 1.5px for step rings, 2px for components, connectors, and buttons, and 2.5px for status lines. Connectors are orthogonal and end in filled triangular arrowheads. Icons are inline Lucide at a 1.75 stroke, 16 to 20px, in `currentColor`.

**The Reserved Dash Rule.** Dashes belong to status. Group boundaries therefore use a long dash-dot SVG stroke (`16 4 2 4`) in Frame over a Group Tint fill, a pattern no status uses.

## Components

### Buttons
Solid and plain. Blue because they act.
- **Shape:** tight corners (3px), 2px border, minimum height 2.875rem.
- **Primary:** Action Blue fill, white text, weight 650 at 100% width, 0.6rem by 1.15rem padding, optional leading icon at 1.15em.
- **Line:** transparent with a blue border and blue text. Hover adds Action Wash and Action Blue Deep.
- **Small:** 2.25rem high and Small type, used for "Play the flow".
- **Hover / Focus:** a 160ms colour transition on the expo-out curve. Focus is a 2px Action Blue outline offset 3px.
- **Disabled:** `aria-disabled`, Rule border, Group Tint fill, Ink 3 text.

### Navigation
- A sheet-coloured bar framed in Frame. The name is set at 780 weight and 118% width, with the domain as a Label beneath it. Link cells and the rightmost light/dark toggle cell are separated by 1px Rule lines and set at 600 in Small type. Hover adds Group Tint. The current page is inverted to Ink with Sheet text. The theme toggle shows a 16px Lucide moon/sun icon and names the target mode ("Dark" / "Light"), hidden cleanly when JavaScript is off while CSS still respects `prefers-color-scheme`.

### Diagram (signature)
The drawing. Components sit on a percentage grid over an SVG wire layer.
- **Node:** white box, 2px ink stroke, 3px radius. Optional icon, label, and sub-label. Nodes are buttons: hover gives Action Wash, and pressed inverts to Ink. In progress uses a dashed stroke. Planned uses a dotted Ink 3 stroke with Ink 2 text.
- **Wires:** 2px ink, round caps, orthogonal, with filled arrowheads. In progress is dashed `8 6`. Planned is dotted `1.5 6` in Ink 3.
- **Groups:** a Group Tint fill with a dash-dot Frame boundary and a Label in the top-left corner.
- **Flow discs:** 1.5rem orange circles with white 760-weight numerals, placed on the wires.
- **Notes:** selecting a node writes its title and note into the note panel, which is a polite live region.

### Note Panel and Step List
- **Note panel:** Group Tint with a Rule border and 3px radius, at least 8.25rem tall. It holds a Title-weight heading and Ink 2 body text up to 60ch. The Play button sits top-right.
- **Step list:** rows with Rule Soft separators. Each row has an outlined orange numeral ring and a caption. The current step fills the ring orange and tints the row with Flow Wash.

### Title Block
- Label/value cells in a grid, divided by 1px Rule lines, with Label keys above Small values at 560. It closes every sheet. The cells run Sheet, Drawing, any sheet-specific cells, Drawn by, Revised, and the shared cells repeat across the set.

### Status and Legend
- **Status:** a 1.75rem line swatch drawn in the status pattern, followed by Small text at 600.
- **Legend:** the three line patterns plus an orange disc for "Flow step", above a Rule Soft top border. The disc entry hides below 36rem, where the drawing becomes a list.

### Spec Rows
- A 2px ink top rule, then rows of Label and value divided by Rule lines. Stacks are dot-separated inline lists. Values are capped at 72ch.

### Mock dashboard and scripted ATLAS examples
- The dashboard uses a white panel with a Rule border, 3px radius, 1.5rem padding and a mock stamp. Chart colours stay scoped to the chart. Each chart has a data-table equivalent under a disclosure.
- `ScriptedChat.astro` uses a three-column CSS grid that keeps the ATLAS branches and memory loop visible on phones. When the drawing has 16.5rem or less, enlarged text can fit in a single column of components with the same numbered route. The selector, playback button and transcript control each have a minimum target height of 44px. Numbered discs sit on the selected route’s nodes. The current step gets the live glow during user-initiated playback. A disclosure lists the messages and steps for all five examples, including without JavaScript. Edit the routes and notes in `src/data/atlasFlow.ts`.

### Motion
- **Flow travel:** a live wire turns Flow Orange Bright at 3px with a `9 7` dash that moves 32 units every 900ms, linear and infinite, for as long as its step is live.
- **Stepping:** shared diagram steps hold for 1700ms. ATLAS holds each caption for 2200ms. The Home drawing plays once, 600ms after 55% of it scrolls into view, and then waits. After that, "Replay the flow" restarts it.
- **State transitions:** 160 to 320ms on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Reduced motion:** autoplay is skipped, looping animations and smooth scrolling are disabled, and live disc scaling is suppressed. Subtle non-vestibular colour, border, opacity, and wash transitions remain intact, and stepping by button still highlights the live state (Flow Orange Bright 3px dashed wire, Flow Wash ring) without traveling.

## Do's and Don'ts

### Do:
- **Do** draw status with line pattern: solid for running, dashed for in progress, dotted Ink 3 for planned. Use the same patterns on nodes, wires, the Status chip, and the Legend.
- **Do** keep blue for things that act: buttons, links, focus.
- **Do** keep motion orange and tied to the flow. Play once, then wait.
- **Do** close every sheet with a title-block strip of label/value cells.
- **Do** use the dash-dot `16 4 2 4` Frame stroke for group boundaries.
- **Do** change type role by changing Archivo's width and weight, with tabular figures on.
- **Do** give every figure its unit and qualifier ("Up to ~200 calibrations a day").
- **Do** give every drawing, chart, and chat a text equivalent that carries the same facts.

### Don't:
- **Don't** convey status with colour alone, or introduce green, amber, or red status chips outside the mock chart.
- **Don't** use dashed strokes for anything except in-progress status.
- **Don't** animate anything in ink or blue, or loop the flow without the visitor asking.
- **Don't** put a resting shadow on anything except a sheet.
- **Don't** add a second typeface family.
- **Don't** set condensed caps as a decorative kicker above a heading. Labels name a field that has a value.
- **Don't** let chart colours (Chart Slate, Chart Good, Chart Warn) leave the mock dashboard.
- **Don't** use marker yellow for anything but placeholders, drafts, and mock stamps. Don't set orange as plain text outside the flow markers (discs and step rings).
