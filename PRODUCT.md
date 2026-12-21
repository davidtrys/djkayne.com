# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro and TypeScript, as a static site. Case studies live in plain Markdown files. There's no CMS and no database. It's hosted on Amazon S3 behind CloudFront on the free flat-rate plan, with a TLS certificate from AWS Certificate Manager (us-east-1), and a GitHub Actions workflow deploys every change. DNS is on Route 53, and the AWS resources are defined in Terraform. Contact starts as a mailto link; a form (a small Lambda or a free form service) may come later. Source: `Portfolio Website Plan.md`.

## Users

- **Primary:** recruiters and hiring managers who click through from David Kayne's resume, LinkedIn profile or a job application. They're filling cloud and infrastructure roles (Solutions Architect, Cloud, DevOps, SRE, Platform), networking and security roles (Network Engineer, Security Engineer, SOC Analyst) and AI and automation roles (AI Automation, Solutions, Implementation, Forward Deployed Engineer), ideally remote and willing to relocate for the right role (confirmed 2026-11-18). Technical support roles were dropped on 2026-11-18. They skim, and they need to see in under a minute what he builds, what he runs and how to reach him.
- **Secondary:** a possible consulting client looking for an AI agent setup or small business IT and security work in Pittsburgh. For now one short line and a contact path covers them; a services page may come later.

## Product Purpose

djkayne.com is David Kayne's portfolio, and its job is to get him interviews for the roles above. It succeeds when a recruiter leaves knowing he builds AI automation and agent infrastructure, runs real services on AWS, and can be reached in one click.

The site is also a project of its own: a "How this site is deployed" case study (S3, CloudFront, certificate, DNS, CI/CD) shows the cloud skills he's applying for.

## Positioning

Headline: **"I build and support networks, cloud infrastructure, and AI systems."**

David starts as a Technical Support Specialist at Agility Robotics on December 21, 2026. Keep personal projects and past Meta work separate from this role.

What makes it his: automation used in paid production work (calibration at Meta Reality Labs), plus multi-agent systems he runs himself for a real community of users. Each project is shown as an interactive panel that explains how it works, not as a link to a repo.

## Operating Context

- Readers arrive from a resume, LinkedIn or an application and decide quickly; many will be on a phone.
- David maintains the site himself, often from a phone. The site has to stay small enough to finish in a weekend and to edit easily.
- Four pages:
  - **Home:** name, headline, a 2 to 3 sentence intro, three featured project cards, and Resume and Contact buttons.
  - **Projects:** the interactive showcase.
  - **About / Resume:** short bio, skills grouped by area, target roles, and a sample resume to view or download.
  - **Contact:** email, LinkedIn and GitHub.
- Every case study uses the same template so readers can scan it: **Problem**, **What I built**, **Stack**, **Scale** (stated figures only), **Status**, **What I learned / What I'd do next**.

## Capabilities and Constraints

**Projects, in featured order:**

1. Calibration automation and live dashboard (Meta Reality Labs, contract through Insight Global ending December 18, 2026). Cleared to describe in general terms.
2. Multi-agent orchestration layer (in progress).
3. Hermes agents and the AI Dojo workspace.
4. ATLAS, conversational agent.
5. How this site is deployed (live since November 2026; keep it matched to `infra/` and `.github/workflows/`).

**Showcase panels:** each project opens as a panel in place. Planned panels:

- a mock calibration dashboard with a drift view, built from made-up sample data and labeled as a mock
- an animated task flow for the orchestration layer
- a clickable architecture diagram for Hermes and AI Dojo
- a hand-written scripted chat for ATLAS, with its memory flow
- a diagram running from "git push" to the live page

**Hard constraints:**

- No links out to private project repos, live private services, server names, IPs or invite links. Outside links are limited to David's LinkedIn and GitHub profiles, the isolated read-only Longevity Dashboard demo (synthetic data), and this portfolio's own public GitHub repository.
- Nothing on the site calls David's agents or servers.
- Meta work: no screenshots, internal names, tools, data or process details.
- Scale figures must keep their wording. For example, "~200 calibrations daily" is a capacity, not a total.
- In-progress and planned work stays labeled that way. The orchestration layer is "designed to". The site deployment is live, so it isn't labeled "planned".

**Hermes agents (confirmed 2026-11-18, supersedes the case-studies file):** the AWS Lightsail agent works in AI Dojo and uses Honcho for memory (migrated from Hindsight). The Nous Cloud agent uses Hermes' standard memory and skill management system and works on ATLAS.

**Terminology:** use David's names exactly: Hermes, Hermes Agent, AI Dojo, ATLAS/Atlas, Claude Duet, OpenAI Dots, Muse AI, Nous Cloud, Hindsight, Honcho, Sol 6.2, Luna 6.

**Open inputs (undecided; don't invent them):**

- A headshot, or go without a photo.
- Which sample resume to show, and what to leave out (for example, his phone number).
- The LinkedIn link and contact email to show.
- Whether Contact gets the one-line consulting note.
- Whether the Notion Longevity Evidence System, the Blueprint But Cheaper series or the communities he runs get a line under About. They're left off the main story for now.
- Where djkayne.com is registered, which decides how DNS is set up.

## Brand Commitments

- Domain: djkayne.com, which David already owns.
- Voice: first person, in David's own words. Quoted parts of the case studies are his and stay verbatim.

## Evidence on Hand

- `djkayne.com case studies.md`: all five case studies, every gap filled with David's answers. This is the source of truth for project copy.
- `Portfolio Website Plan.md`: goals, pages, stack, hosting and the open inputs.
- Sample resume: `public/david-kayne-resume.pdf` (3 pages; no phone, email or street address). It is the reference for every claim on the site.
- Background for About: networking and IT background; BS in IT, WGU (Feb 2026); Master's in IT, WGU, in progress (May 2026 to April 2027); AAS Network and System Administration, College of the Canyons (Aug 2022 to June 2024).
- Certifications (confirmed 2026-11-18):
  - Cloud and ops: CompTIA Cloud+, Azure Fundamentals, ITIL 4 Foundation, CompTIA Network+.
  - Security: GIAC GCIA, CompTIA Security+, CompTIA CySA+, CompTIA PenTest+.
- Stated figures:
  - calibration: built to handle up to ~200 calibrations daily, saving ~10 minutes each; in use since July 2026
  - AI Dojo: 6 people including David; running since September 2026
  - ATLAS: 12 people; ongoing since October 2026
- **Not on hand, so don't fabricate:** testimonials, employer endorsements, screenshots, real dashboard data, metrics beyond those stated, a headshot, the resume file, or contact details.

## Product Principles

1. **Every claim matches the resume.** If David hasn't said it, the site doesn't say it.
2. **Make it scannable in under a minute.** A skimming recruiter gets what he builds, what he runs and how to reach him without digging.
3. **Show how it works instead of linking out.** The interactive panels explain the architecture; nothing exposes or depends on his live systems.
4. **The site is part of the evidence.** How it's built, hosted and deployed is itself proof of the cloud and infrastructure skills he's applying for.
5. **Keep it small enough to maintain from a phone.** Four pages, Markdown content and no moving parts he'd have to babysit.

## Accessibility & Inclusion

WCAG 2.2 AA. The interactive showcase must work by keyboard. Animated flows need a reduced-motion version, and diagrams, mock dashboards and the scripted chat need text equivalents that carry the same facts.
