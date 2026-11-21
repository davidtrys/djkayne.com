---
title: ATLAS, conversational agent
short: ATLAS
order: 4
pitch: An always-on conversational agent whose memory and context are managed by its own scripts and databases to keep costs down.
status: running
statusLabel: Ongoing since October 2026
problem: We wanted an AI conversation bot, and the project grew out of cost concerns.
built:
  - "An “AI configured role play bot with lots of supporting python scripts and databases to manage memory and conversation context for cost savings and always-on architecture”."
  - Each Discord message goes to a classifier, which sends it either to an ATLAS LLM call (Luna 6) or to a Python script. Both pull from the SQLite database.
  - A Hermes agent on Nous Cloud works on the ATLAS project with me.
stack:
  - Luna 6
  - Python
  - Message classifier
  - SQLite for memory and context
  - Discord
scale: "Runs in its own Discord server, separate from AI Dojo. “Atlas has 12 people who role play with him in that server”."
learned: "How to build a project for fun with friends: making something usable and seeing how it breaks, doing cost analysis on different features, and building in delegation to manage cost on repetitive tasks."
---
