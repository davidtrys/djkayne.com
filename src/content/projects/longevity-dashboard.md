---
title: Personal longevity dashboard
short: Longevity dashboard
order: 5
pitch: Self-hosted personal health operating system unifying wearables, bloodwork PDFs, nutrition, and protocols, with an isolated read-only public demo.
context: Personal project hosted on AWS Lightsail. Private health data stays behind Tailscale; public traffic hits a separate read-only Docker container seeded with 24 months of synthetic data.
status: running
statusLabel: Live since November 2026
demo:
  label: Open live demo
  href: https://longevity.djkayne.com
  note: Synthetic 24-month dataset · read-only, no sign-in required.
problem: Health metrics were split across wearables, bloodwork PDFs, training logs, and supplement notes, with no way to judge whether a protocol change actually moved biomarkers or recovery against a personal baseline.
built:
  - "An Astro Node SSR, React, and TypeScript application backed by a single-file SQLite database (WAL mode, Drizzle ORM) that ingests Oura API v2, Fitbit / Google Health API v4, Garmin historical archives, MacroFactor CSVs, Health Auto Export webhooks, and Function Health bloodwork PDFs through a two-stage human-review importer."
  - "Two decision loops: a morning check-in scoring sleep, HRV, resting heart rate, and readiness against direction-aware 30- or 60-day personal Z-scores, and a long-horizon view stacking five synchronized Apache ECharts timelines with clickable protocol-change markers and confounding-overlap warnings."
  - "Defense-in-depth DEMO_MODE from one codebase: Caddy routes Tailscale traffic to the private systemd service and public HTTPS traffic to an isolated Docker container where middleware blocks admin routes and write APIs, SQLite opens read-only, and write controls are omitted from the UI."
stack:
  - Astro (Node SSR)
  - React and TypeScript
  - Tailwind CSS
  - Apache ECharts
  - SQLite and Drizzle ORM
  - Docker and Caddy
  - AWS Lightsail and Tailscale
  - Terraform and GitHub Actions
scale: Single-user private instance (daily systemd sync timers and online SQLite backups) plus a public read-only demo seeded with 730 days of synthetic telemetry, 6 lab panels, and 4,700+ workout sets.
---
