---
title: Multi-agent orchestration layer
short: Multi-agent orchestration
order: 2
featured: true
pitch: A layer, in progress, designed to let several AI agents from different companies hand work to each other.
status: progress
statusLabel: In progress
problem: Re-explaining everything to every agent, with no real delegation based on which agent suits the task best.
built:
  - "A layer designed to let “Claude Duet, OpenAI Dots, Muse AI, and Hermes interact with each other”, with Hermes as the orchestrator that delegates “to the most capable agent”."
  - A private GitHub repository acts as a shared task board the agents read and post to.
  - Today it can create and receive readable requests from multiple agents. There is no automated process yet for agents to pick up or respond to those requests.
stack:
  - Hermes Agent (orchestrator)
  - Claude Duet
  - OpenAI Dots
  - Muse AI
  - Private GitHub repository as the task board
scale: None to state yet; it's in progress.
learned: How to connect multiple complex out-of-the-box solutions using public APIs and GitHub, and how to use the tools available in otherwise locked-down environments to delegate out to multiple dispersed systems.
---
