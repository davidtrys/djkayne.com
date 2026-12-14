# djkayne.com

Source code and AWS infrastructure for [djkayne.com](https://djkayne.com) — David Kayne's portfolio, built with Astro and TypeScript as interactive engineering architecture sheets.

## Architecture & security highlights

- **Static hosting on AWS:** Built Astro output is stored in a private, AES-256 encrypted Amazon S3 bucket (`BucketOwnerEnforced`, all public access blocked) and served exclusively through Amazon CloudFront using SigV4 Origin Access Control, HTTP/3, TLS 1.3 (`TLSv1.3_2025`), AWS WAF, AWS-managed security headers, and a viewer-response CloudFront Function (`infra/headers.js`) enforcing `Permissions-Policy` and a strict `Content-Security-Policy` with external-only scripts.
- **Edge URL handling:** A CloudFront Function (`infra/rewrite.js`) redirects `www.djkayne.com` to the apex domain and rewrites clean directory routes to `index.html`.
- **Infrastructure as Code:** Terraform under `infra/` manages the site's S3 bucket, CloudFront distribution, ACM certificate, DNS records, and GitHub OIDC deployment role, integrating with an existing Route 53 hosted zone and AWS WAF web ACL.
- **Keyless, isolated CI/CD:**
  - Pull requests run `.github/workflows/check.yml` (`npm audit --audit-level=high`, `astro check`, `astro build`).
  - Merges to `main` run `.github/workflows/deploy.yml` in two isolated jobs: an unprivileged `build` job (`contents: read`) uploads the static artifact, and a separate `production` `deploy` job (`id-token: write` only) verifies the artifact before authenticating to AWS via short-lived GitHub OIDC tokens.
  - The IAM trust policy requires exact matches on immutable GitHub owner/repository IDs, the `production` environment, and `refs/heads/main`.
  - All GitHub Actions are pinned to full commit SHAs and maintained by `.github/dependabot.yml` (alongside `npm` and Terraform provider updates).

## Repository layout

| Path | Purpose |
| --- | --- |
| `src/pages/` | Astro pages (Home, Projects, About & resume, Contact, 404) |
| `src/content/projects/` | Case study content sheets |
| `src/data/diagrams.ts` | Interactive architecture diagram definitions |
| `src/components/` | UI components, diagram renderer, mock dashboard, scripted chat |
| `infra/` | Terraform configuration for AWS (see `infra/README.md`) |
| `.github/workflows/` | PR check and OIDC deployment workflows |
| `DESIGN.md` | Visual design system documentation |
| `AGENTS.md` | Maintenance notes and rules for coding agents |

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check (TypeScript + Astro diagnostics)
npm run build    # static site in dist/
npm run preview  # serve dist/
```

## How changes ship

All changes go through a branch and pull request. The **Check** workflow must pass before merging to `main`, which triggers the **Deploy** workflow to publish to [djkayne.com](https://djkayne.com).
