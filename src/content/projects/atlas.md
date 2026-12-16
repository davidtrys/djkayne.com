---
title: ATLAS, conversational agent
short: ATLAS
order: 4
pitch: An always-on Discord AI agent that combines deterministic Python workflows, context-aware language model responses and selective long-term memory to manage inference costs and maintain conversational continuity.
status: running
statusLabel: Ongoing since October 2026
problem: We wanted an AI conversation bot, and the project grew out of cost concerns.
built:
  - "An “AI configured role play bot with lots of supporting python scripts and databases to manage memory and conversation context for cost savings and always-on architecture”."
  - Python checks the channel and permissions, then tries handlers in order. A lunch menu or a dispatch request can be handled locally without a model call.
  - For open-ended chat, ATLAS combines recent messages, live roles and relevant SQLite memories. After replying, it batches eligible exchanges to extract and validate facts for later conversations.
  - A Hermes agent on Nous Cloud works on the ATLAS project with me.
stack:
  - Python
  - discord.py
  - SQLite
  - OpenAI-compatible chat API
scale: "Runs in its own Discord server, separate from AI Dojo. “Atlas has 12 people who role play with him in that server”."
learned: "How to build a project for fun with friends: making something usable and seeing how it breaks, doing cost analysis on different features, and building in delegation to manage cost on repetitive tasks."
---
