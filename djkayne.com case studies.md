# djkayne.com case studies

Nov 18, 2026 · @David Kayne

Five case studies for the Projects page, in the order the site plan features them. Each follows the plan's template so a recruiter can scan it in under a minute.

- **Honesty rule:** every fact and number is David's own wording. Quoted parts are his. Nothing is added that he hasn't said.
- **Problem lines:** in David's words, except the planned site's.
- **No links:** no repo, live service or internal names. Each project opens as a panel in the interactive showcase instead.
- **Gaps:** all filled with David's answers.

## 1. Calibration automation and live dashboard

**Pitch:** AI-built automation that runs calibration software offline and turns the results into a live, customer-ready dashboard.

Contract work as a Systems Integrator on a calibration team at Meta Reality Labs. Kept general on purpose: no screenshots, internal names, tools, data or process details.

- **Problem:** calibration ran on station, blocking research studies in flight against long-running processes.
- **What I built:** "automated systems using AI to run calibration software offline, culminate the data into a live dashboard and update/format that data for customer viewing". I also used agentic systems to trace which changes caused drift over time, and to judge whether each change helped or should pause a new deployment.
- **Stack:** a TypeScript web UI backed by a SQL database, written with AI coding tools.
- **Scale:** built to "handle up to \~200 calibrations daily" and "saves \~10mins per calibration". 200 is capacity, not a daily total.
- **Status:** in use since July 2026.
- **What I learned:** how to represent data to customers in a way that makes them care about what we do, and how to define complex data pipelines with automation built into each step, so processing runs quickly and continuously without stops.
- **Showcase panel:** a mock dashboard built from made-up sample data and labeled as a mock, with a short animated flow: calibration runs offline, results collected, dashboard updated. A drift view could show a sample metric shifting after a change, then flagged as helpful or a pause.

## 2. Multi-agent orchestration layer (in progress)

**Pitch:** a layer, in progress, designed to let several AI agents from different companies hand work to each other.

- **Problem:** re-explaining everything to every agent, with no real delegation based on which agent suits the task best.
- **What I'm building:** a layer designed to let "Claude Duet, OpenAI Dots, Muse AI, and Hermes interact with eachother", with Hermes as the orchestrator that delegates "to the most capable agent". A private GitHub repository acts as a shared task board the agents read and post to.
- **Stack:** Hermes Agent as orchestrator, Claude Duet, OpenAI Dots, Muse AI, a private GitHub repository as the task board.
- **Scale:** none to state yet; it's in progress.
- **Status:** in progress. Today it can create and receive readable requests from multiple agents. There's no automated process yet for agents to pick up or respond to those requests.
- **What I learned:** how to connect multiple complex out-of-the-box solutions using public APIs and GitHub, and how to use the tools available in otherwise locked-down environments to delegate out to multiple dispersed systems.
- **Showcase panel:** an animated flow of one sample task: it lands on the board, Hermes picks the best-suited agent, that agent posts its result, and the task closes. Clicking each agent shows a one-line role. No link to the repository.

## 3. Hermes agents and the AI Dojo workspace

**Pitch:** a self-hosted AI agent on AWS Lightsail that runs a shared AI workspace for a small Discord community.

- **Problem:** I wanted to share production-ready harnesses and app integrations with my friends, to show them how these systems work and how they can help.
- **What I built:** two Hermes agents, one "Through Nous Cloud" and one "On AWS Lightsail". The Lightsail one runs "an AI workspace for me and my friends" in the Discord server AI Dojo, and "works directly on the Atlas project with me". For memory, one agent uses Hindsight and the AI Dojo agent uses Honcho.
- **Stack:** Nous Research's Hermes Agent, mainly running Sol 6.2, on AWS Lightsail and Nous Cloud, with Discord, Hindsight and Honcho.
- **Scale:** "6 people including myself".
- **Status:** running since September 2026.
- **What I learned:** how to use agentic workspaces to collaborate and teach others, and how to use application statuses and key management to interact with one system in multiple ways and be more productive.
- **Showcase panel:** a clickable architecture diagram: Discord, the Hermes agent on Lightsail, its memory layer and the link to ATLAS. Tapping each part shows what it does. No server names, IPs or invite links.

## 4. ATLAS, conversational agent

**Pitch:** an always-on conversational agent whose memory and context are managed by its own scripts and databases to keep costs down.

- **Problem:** we wanted an AI conversation bot, and the project grew out of cost concerns.
- **What I built:** an "AI configured role play bot with lots of supporting python scripts and databases to manage memory and conversation context for cost savings and always-on architecture". The Hermes agent in AI Dojo "works directly on the Atlas project with me".
- **Stack:** Luna 6, Python, a SQLite database for memory and context, Discord.
- **Scale:** "Atlas has 12 people who role play with him in that server".
- **Status:** ongoing since October 2026.
- **What I learned:** how to build a project for fun with friends: making something usable and seeing how it breaks, doing cost analysis on different features, and building in delegation to manage cost on repetitive tasks.
- **Showcase panel:** a short scripted chat written by hand, beside a diagram of what happens behind each reply: recent messages and stored memory pulled in, the reply sent, memory updated. Not a live connection to the bot.

## 5. How this site is deployed (planned)

**Pitch:** djkayne.com is itself a small cloud project, hosted on AWS and deployed automatically.

Planned, not built yet. Publish this panel only once the site is live, and update it to match what was actually built.

- **Problem:** I wanted a portfolio that also shows the cloud and infrastructure skills I'm applying for.
- **What I'm building:** a static site served from Amazon S3 behind CloudFront, with a free TLS certificate from AWS Certificate Manager and DNS for djkayne.com, deployed by a GitHub Actions workflow on every change.
- **Stack:** Astro, TypeScript, Amazon S3, CloudFront, AWS Certificate Manager, GitHub Actions; Route 53 if DNS moves there. Possibly Terraform or AWS CDK.
- **Scale:** a $0 a month hosting plan, using a domain I already own.
- **Status:** planned.
- **What I learned:** to fill in after launch.
- **Showcase panel:** a diagram from "git push" to the live page: GitHub Actions builds the site, uploads it to S3, clears the CloudFront cache, and the visitor gets the page over HTTPS.

## Open questions for David

None left. Every gap is filled with David's own answers. The site case study gets its lessons after launch.
