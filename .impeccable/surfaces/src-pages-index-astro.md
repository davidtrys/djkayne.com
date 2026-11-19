---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/projects.astro","src/pages/about.astro","src/pages/contact.astro"]
---

## Scope and mode

djkayne.com, all four pages: Home (`src/pages/index.astro`), Projects, About / Resume, Contact. Visitor mode: **Persuade**. A recruiter decides to interview, then emails David or opens the resume. Projects carries the interactive showcase; About and Contact are quieter sheets in the same set.

## Audience, job, action

Recruiters and hiring managers for Solutions Architect, Cloud/Infrastructure, DevOps/SRE and technical support or solutions roles. Within a minute they need what he builds, what he runs, and how to reach him. Primary action: email David (address visible, mailto). Secondary: view or download the resume. Proof comes only from the case studies file, verbatim figures with their qualifiers. Constraints: no gimmicks, no overclaiming, no generic dev-template look (user's answers, 2026-11-18). Missing contact and resume values show as visible placeholders in a single config file.

## Direction contract

THESIS: The portfolio is a set of architecture drawings. Each project is a sheet a Solutions Architect would hand a customer: boxed components, orthogonal connectors, numbered flow, a legend and a title block. It refuses the dark hero, the skill badges and the grid of equal cards.

OWN-WORLD: A cool drafting ground (#f2f4f7) with a faint dot grid. White sheets with a hairline frame and a title-block strip along the bottom. Components are ink (#1c2430) boxes with 2px strokes and tight corners. Groups sit in dashed grey boundaries. Connectors are orthogonal with arrowheads. Orange (#d97a00) numbered discs mark flow steps, and orange is the only thing that ever moves. Blue (#2b6cd4) is for actions only. Status is drawn by line pattern: solid means running, dashed means in progress, a ghosted outline means planned. Type is Archivo variable: expanded bold for display, condensed caps for labels, tabular figures throughout.

STORY: The visitor reads the name and headline, watches the calibration pipeline step through 1 to 4, and comes away believing David builds and runs real systems. Then they email him, open the resume, or move into the Projects sheets.

FIRST VIEWPORT: Under a title-block nav sits one landscape sheet on the drafting ground. The left notes column (~36%) carries the name at display size, the headline, a two-sentence intro, a filled blue "Email David" button with the address visible, and Resume. The right drawing (~64%) is the calibration architecture: five components and a drift-tracing branch, with numbered steps that play once and a note for each box on tap. A title-block strip runs along the bottom with the project, status (in use since July 2026) and scale (up to ~200 a day, capacity).

FORM: Reference architecture sheet, rank 1 of the grounded list (taken as the pick), seed:5671c644fb36e254.

Kept from the round:
- Status is drawn by pattern, not colour.
- One moving colour.
- One accent source per sheet.
- Dense timetable columns for case-study text.
- Every figure carries its unit and qualifier.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment

On Home, the calibration drawing steps through its numbered flow once and then waits. Tap any box and its note appears in the sheet's notes column.

## Unresolved

- Whether the orchestration Hermes and the AI Dojo Hermes are the same agent. Until David says so, the diagrams draw no shared interchange.
- The ATLAS scripted chat is placeholder dialogue for David to replace.
- The site-deployment sheet is a draft and stays hidden in production until the site is live.
