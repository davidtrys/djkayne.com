# djkayne.com: notes for coding agents

David Kayne's portfolio. It is a static Astro + TypeScript site, deployed to AWS (S3 + CloudFront) by GitHub Actions on every push to `main`. These notes apply to any agent: Claude Code, Codex, Hermes or others.

## How changes ship

- Work on a branch and open a pull request. The **Check** workflow (`astro check` + build) must pass before merging.
- Merging to `main` deploys to https://djkayne.com within a few minutes. Never push to `main` unless David asks.
- You never need AWS credentials. Deploys run only in GitHub Actions, through an OIDC role. Don't add AWS keys, secrets or `.env` files to the repo.
- Before opening a PR, run `npm run check && npm run build` locally. To see it, run `npm run dev` (it shows a banner listing any placeholder values).

## Where things live

| To change | Edit |
| --- | --- |
| Email, LinkedIn, GitHub, roles wanted, relocation line, certifications, resume on/off, consulting note | `src/config/site.ts` |
| A project's case study (problem, what I built, stack, scale, status, what I learned) | `src/content/projects/<slug>.md` |
| A project's architecture drawing: boxes, connectors, numbered flow steps | `src/data/diagrams.ts` (grid units; connectors route automatically) |
| Work history on About | `src/data/experience.ts` |
| The resume PDF | `public/david-kayne-resume.pdf` (its source is David's "David Kayne sample resume" doc in Claude Docs) |
| ATLAS scripted chat | `src/components/ScriptedChat.astro` |
| Page copy | `src/pages/*.astro` |
| Colours, type, spacing tokens | `src/styles/global.css`; the system is documented in `DESIGN.md` |
| AWS infrastructure | `infra/` (Terraform; see `infra/README.md`) |

## Rules that keep the site honest

- **Every claim must match David's resume** (`public/david-kayne-resume.pdf`) or what David has said. Never invent numbers, results, testimonials, employers or dates. Keep figures with their qualifiers ("up to ~200 a day" is capacity, not a total).
- **Meta work** (David worked there through Insight Global until December 18, 2026): no screenshots, internal names, tools, data or process details beyond what the resume already says.
- **No links out** to private project repos, live private services, server names, IPs or invite links (exceptions: the isolated synthetic Longevity Dashboard demo and this portfolio's own public GitHub repo). The site never calls David's agents or servers.
- **Status stays honest.** In-progress work is "in progress"; planned work is "planned". Any project marked `draft: true` shows in dev only. `site-deploy.md` describes the live setup in `infra/` and `.github/workflows/`, so update it when those change.
- `PRODUCT.md` is the product brief, and `DESIGN.md` is the visual system (architecture-sheet world: orange only for flow, blue only for actions, status shown by line pattern). Follow both. Don't restyle the site while making a content edit.

## Commands

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check (CI runs this)
npm run build    # static site in dist/
npm run preview  # serve dist/
```
