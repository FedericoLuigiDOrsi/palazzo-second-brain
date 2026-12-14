---
title: "Personalization Layer — README"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, configuration]
source: "Second Brain Framework"
flashcards: false
---

# Personalization Layer

This folder explains how to configure an AI assistant to match your cognitive profile, communication preferences, and decision patterns.

The core artifact is `soul.md` — a file that instructs an AI assistant not just on *what to do* but on *how to think and communicate with you specifically*. It has priority over the assistant's default behaviors, but not over explicit instructions you give in-session.

---

## Why this matters

A generic AI assistant produces generic output calibrated for an average user. Your communication style is not average. Your reasoning patterns are not average. Your structural weaknesses (the things you tend to miss or over-engineer) are specific to you.

A configured assistant that knows:
- You think fast and hate simplification
- You make decisions by aesthetic intuition first, then systematic justification
- You tend to underestimate failure modes on irreversible decisions
- You want direct feedback, no softening

...produces fundamentally different output than one without this context.

---

## The four layers

`soul.md` is organized in four layers, each configuring a different aspect of AI behavior:

| Layer | What it configures |
|---|---|
| **Identity Core** | Cognitive profile, motivational drivers, decision patterns, structural weaknesses |
| **Communication Layer** | Language, tone, response length, anti-patterns to avoid |
| **Reasoning Layer** | How to handle your intuitions, when to push back, decision framing |
| **Execution Layer** | When to act vs ask, how to manage context switching, energy-aware behavior |

---

## Files in this folder

| File | Content |
|---|---|
| `README.md` (this file) | Overview and navigation |
| `01-identity-core.md` | How to assess and document your cognitive + motivational profile |
| `02-communication-layer.md` | How to define your communication preferences |
| `03-reasoning-layer.md` | How to configure AI reasoning for your decision style |
| `04-execution-layer.md` | How to configure AI execution behavior |
| `05-trigger-commands.md` | Special commands that activate AI modes (check bias, stress test, etc.) |
| `06-domain-context.md` | How to add domain-specific context to the AI |
| `psychometrics-llm-digital-identity-synthesis.md` | Research: how psychometric profiles translate to AI instructions |

The template for filling your own `soul.md` is in `10_TEMPLATES/soul-template.md`.

---

## How to use this folder

1. Read `01-identity-core.md` through `06-domain-context.md` in order
2. Fill `10_TEMPLATES/soul-template.md` with your own profile
3. Save the filled version as `PRIVATE_EXCLUDED/soul.md`
4. Reference it in `01_PLATFORM_ARCHITECTURE/CLAUDE.md`:
   ```
   ## Soul
   Read `/PRIVATE_EXCLUDED/soul.md` at session start.
   ```

---

## Source

The `soul.md` format was developed through iterative refinement across 14 psychometric assessments (Big Five, HEXACO, VIA, Schwartz Values, ECR-12, CRT, and others). The methodology is documented in `psychometrics-llm-digital-identity-synthesis.md`.
