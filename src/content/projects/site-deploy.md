---
title: How this site is deployed
short: This site's deployment
order: 5
draft: true
pitch: djkayne.com is itself a small cloud project, hosted on AWS and deployed automatically.
status: planned
statusLabel: Planned
problem: I wanted a portfolio that also shows the cloud and infrastructure skills I'm applying for.
built:
  - A static site served from Amazon S3 behind CloudFront, with a free TLS certificate from AWS Certificate Manager and DNS for djkayne.com, deployed by a GitHub Actions workflow on every change.
stack:
  - Astro
  - TypeScript
  - Amazon S3
  - CloudFront
  - AWS Certificate Manager
  - GitHub Actions
  - Route 53 if DNS moves there
  - Possibly Terraform or AWS CDK
scale: A $0 a month hosting plan, using a domain I already own.
learned: To fill in after launch.
---
