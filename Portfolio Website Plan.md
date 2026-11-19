# Portfolio Website Plan

Nov 18, 2026 · @David Kayne

## Goal and audience

The site's job is to get David interviews for Solutions Architect, Cloud/Infrastructure, DevOps/SRE and technical support or solutions roles, ideally remote. A recruiter or hiring manager should see in under a minute what he builds, what he runs, and how to reach him.

- **Primary reader:** recruiters and hiring managers clicking through from a resume, LinkedIn or an application.
- **Secondary reader:** a possible consulting client (AI agent setups, small business IT and security in Pittsburgh). One short line and a contact path covers this for now; a services page can come later.
- **Rule:** every claim matches the resume. No numbers or results beyond what David has stated, and no employer screenshots, data or internal names.

## Pages

Four pages keep the site small enough to finish in a weekend and maintain from a phone.

| Page | What goes on it |
| --- | --- |
| Home | Name, one-line headline (for example: Systems Integrator building AI automation and agent infrastructure), 2 to 3 sentence intro, three featured project cards, buttons for Resume and Contact |
| Projects | An interactive showcase of the four projects (below), with no links out to repos or live services |
| About / Resume | Short bio (networking and IT background, BS IT from WGU in Feb 2026, CompTIA Cloud+), skills grouped by area, roles he's targeting, a sample of his resume to view or download |
| Contact | Email link or simple form, LinkedIn, GitHub; one line that he takes on small AI agent and IT setup projects in Pittsburgh |

Each case study follows the same template so readers can scan: **Problem**, **What I built**, **Stack**, **Scale** (only stated figures), **Status**, **What I'd do next**.

**Interactive showcase (David's pick):** each project opens as a panel instead of linking out. Ideas, in order of effort:

- A clickable architecture diagram per project: tap a component (Discord, Hermes, memory store, AWS Lightsail) to see what it does.
- An animated flow for the orchestration layer showing a task being handed to "the most capable agent".
- A recreated dashboard view for the calibration work built from made-up sample data, clearly labeled as a mock, never real employer data.
- A short scripted chat demo for ATLAS, written by hand, not a live connection to the bot.

Nothing on the site calls his agents or servers, so it can't break them or expose them.

## Featured projects

Lead with the calibration automation, since it's paid work at scale and maps straight onto solutions and infrastructure roles. Pitches below use David's own wording; quoted parts are his.

1. **Calibration automation and dashboard (Meta Reality Labs, contract).** "Built automated systems using AI to run calibration software offline, culminate the data into a live dashboard and update/format that data for customer viewing." Stack: "basic typescript web UI backed by a SQL database". Scale: built to "handle up to \~200 calibrations daily", saving "\~10mins per calibration" (200 is capacity, not a total). Also "used agentic systems to isolate changes which caused drift over time". Description only: no screenshots, internal names or data, and check the contract's confidentiality terms first.
2. **Multi-agent orchestration layer (in progress).** Lets "Claude Duet, OpenAI Dots, Muse AI, and Hermes interact with eachother", with Hermes as orchestrator delegating "to the most capable agent". Marked "in progress" and "designed to". No link to the repo; the showcase explains it instead.
3. **Hermes agents and AI Dojo workspace.** Two Hermes agents, one "Through Nous Cloud" and one "On AWS Lightsail" running "an AI workspace for me and my friends" in the Discord server AI Dojo. It "utilizes Hindsight and gbrain for memory scaling" and serves "6 people including myself". Good proof of running a real service on AWS.
4. **ATLAS, conversational agent.** "AI configured role play bot with lots of supporting python scripts and databases to manage memory and conversation context for cost savings and always-on architecture." Used by "12 people" in his Discord. Frame it on the engineering (memory, context, cost, uptime), since recruiters skim.

**Left off for now:** the Notion Longevity Evidence System, the Blueprint But Cheaper series and the communities he runs. They show initiative but pull away from the job story; at most one line under About, if he wants them.

## Stack and hosting

Decided: build it with Astro and TypeScript, and host it on AWS (S3 behind CloudFront on the free flat-rate plan), deployed by a GitHub Actions workflow. Hosting costs $0 a month, and he already owns the domain, so there's no spend.

Why AWS over the simpler hosts: for Cloud and SRE roles the site itself becomes a project. A case study called "How this site is deployed" (S3, CloudFront, Route 53, TLS, CI/CD, ideally defined in Terraform or AWS CDK) shows exactly the skills he's applying for. The other hosts are kept below for reference only.

| Option | Monthly cost | Free allowance | Showcases cloud skills |
| --- | --- | --- | --- |
| [AWS S3 + CloudFront, Free flat-rate plan](https://aws.amazon.com/en/cloudfront/pricing) | $0 (Pro is $15) | 1M requests, 100 GB transfer, 5 GB S3 credit, a Route 53 hosted zone ([AWS docs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/flat-rate-pricing-plan.html)) | Yes, strongly |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits) | $0 | 500 builds a month, 20,000 files, 100 custom domains | Somewhat |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | $0 | 1 GB site, 100 GB a month soft bandwidth limit; free accounts need a public repo | A little |
| [Netlify Free](https://netli.fyi/blog/netlify-free-plan-limits-2026) | $0 (Personal is $9) | 300 credits a month, about 20 production deploys; sites pause when credits run out | A little |

Domain: djkayne.com, which David already owns, so nothing needs buying. Pointing it at CloudFront takes three steps:

1. Request a free TLS certificate in AWS Certificate Manager in us-east-1 (CloudFront only uses certificates from that region) and validate it with a DNS record.
2. Add the domain as an alternate name on the CloudFront distribution.
3. Point DNS at CloudFront, one of two ways. Either move djkayne.com's nameservers to a Route 53 hosted zone, which the free flat-rate plan includes, and add an ALIAS record; or keep DNS at his registrar and add a CNAME for www plus an ALIAS or flattened record for the bare domain, if the registrar supports one.

Which of these applies depends on where djkayne.com is registered, which is still to confirm.

Other choices: plain Markdown files for case studies (easy to edit), no CMS, no database. Contact can be a mailto link at first; a form can come later with a small Lambda or a free form service.

## Decisions and inputs from David

Hosting (AWS) and what's public (a sample resume and an interactive showcase with no project links) are settled. So is the domain, djkayne.com. No decisions are left, only inputs he can send any time.

- [x] **Hosting:** AWS S3 + CloudFront
- [x] **What's public:** a sample resume and an interactive project showcase, no direct links to projects
- [x] **Domain:** djkayne.com (where it's registered is still to confirm)
- [ ] Whether the Meta calibration work can appear as a description, after he checks his contract
- [ ] A headshot, or go without a photo
- [ ] The sample resume to show (which details to leave out, such as phone number)
- [ ] LinkedIn link and the contact email he wants shown
- [ ] Whether to include a one-line consulting note on Contact
- [ ] Whether the longevity system, Blueprint series or communities get a line under About

## Build order

1. Scaffold the Astro site in a new repo with the four pages and the case study template.
2. Build the interactive showcase panels from the pitches above; David reviews each for accuracy.
3. Set up S3, CloudFront, the certificate and DNS for djkayne.com, with deploys from GitHub Actions.
4. Add a "How this site is deployed" panel to the showcase.
5. Add the site link to his resume and LinkedIn.
