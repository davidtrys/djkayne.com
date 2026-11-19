---
title: Calibration automation and live dashboard
short: Calibration automation
order: 1
featured: true
pitch: AI-built automation that runs calibration software offline and turns the results into a live, customer-ready dashboard.
context: Contract work through Insight Global as a Systems Integrator on a calibration team at Meta Reality Labs. Kept general on purpose. No screenshots, internal names, tools, data or process details.
status: running
statusLabel: In use since July 2026
problem: Calibration ran on station, blocking research studies in flight against long-running processes.
built:
  - "Built “automated systems using AI to run calibration software offline, culminate the data into a live dashboard and update/format that data for customer viewing”."
  - Processed results upload to a SQL database that preserves the original data. An import job runs the drift tracking, and the customer view combines the drift results with the database, using the charts and graphs that are most useful to the customer.
  - I also used agentic systems to trace which changes caused drift over time, and to judge whether each change helped or should pause a new deployment.
stack:
  - TypeScript web UI
  - SQL database
  - AI coding tools
scale: "Built to “handle up to ~200 calibrations daily” and “saves ~10mins per calibration”. 200 is capacity, not a daily total."
learned: How to represent data to customers in a way that makes them care about what we do, and how to define complex data pipelines with automation built into each step, so processing runs quickly and continuously without stops.
---
