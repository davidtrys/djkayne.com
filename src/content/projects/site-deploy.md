---
title: How this site is deployed
short: This site's deployment
order: 6
pitch: djkayne.com is itself a small cloud project, defined in Terraform and deployed by GitHub Actions without a single stored AWS key.
status: running
statusLabel: Live since November 2026
repo:
  label: View source on GitHub
  href: https://github.com/davidtrys/djkayne.com
  note: Astro site, Terraform infrastructure, and OIDC deployment workflows.
problem: I wanted a portfolio that also shows the cloud and infrastructure skills I'm applying for.
built:
  - The static Astro site lives in a private S3 bucket. Only CloudFront can read it, through origin access control. CloudFront serves it over HTTPS and HTTP/3 with AWS-managed security headers plus a viewer-response CloudFront Function enforcing Permissions-Policy and a strict Content Security Policy (external same-origin scripts only).
  - A CloudFront Function redirects www to the bare domain and maps clean URLs such as /projects/ to their index pages. The site's own 404 page handles anything missing.
  - A free ACM certificate is validated through Route 53, which also holds the A and AAAA alias records for both names.
  - Terraform manages the site's S3 bucket, CloudFront distribution, ACM certificate, DNS records, and GitHub OIDC deployment role, integrating with an existing Route 53 hosted zone and AWS WAF web ACL.
  - GitHub Actions audits dependencies, type-checks, and builds every pull request. On main, an unprivileged build job produces the static artifact and a separate production job uploads it to S3 and clears the CloudFront cache.
  - No AWS keys are stored anywhere. Actions are pinned to commit SHAs, and only the deploy job requests GitHub's short-lived OIDC token. The IAM role trusts only the production environment on main, matched on GitHub's immutable repository and owner IDs, and can only write one bucket and clear one distribution's cache.
stack:
  - Astro
  - TypeScript
  - Amazon S3
  - CloudFront and CloudFront Functions
  - AWS Certificate Manager
  - Route 53
  - IAM with GitHub OIDC
  - GitHub Actions
  - Terraform
scale: Built for CloudFront's $0 flat-rate plan, on a domain I already own. A deploy takes about 40 seconds from push to live.
---
