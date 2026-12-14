---
title: "Multi-Agent Systems"
date: 2026-04-28
status: in-progress
domain: ai
subtopic: agenti
topic: "ai-architettura"
tags: [ai/agenti, automazione, nuovo]
source: "Sintesi personale"
source_url: ""
aliases: ["multi-agent", "architettura multi-agente", "agenti coordinati"]
related: ["[[algorithmic-orchestration]]", "[[n8n]]", "[[byoa]]", "[[AI — Map of Content]]"]
flashcards: false
---

## Concetto

Architettura dove più agenti AI specializzati collaborano su un task complesso, ognuno responsabile di un sottocompito specifico. Un **orchestratore** divide il problema e assegna subtask agli agenti worker; ogni worker produce output che l'orchestratore aggrega. Pattern fondamentali: **orchestrator-worker** (un agente coordina molti), **pipeline** (output di A è input di B), **peer-to-peer** (agenti si interrogano a vicenda).

## Perché è importante

Un singolo agente generalista è meno accurato di più agenti specializzati. La specializzazione permette prompt più precisi, context più focalizzato, e errori più contenuti. L'architettura multi-agente è anche più robusta: se un worker fallisce, l'orchestratore può riassegnare o gestire il fallback.

## Come si applica

Per your-use-case: l'ecosistema di agenti AI (Francesco Leone, Marco Ferrante, Luca Bernardi, ecc.) è già un multi-agent system a livello strategico. A livello tecnico, il prossimo step è costruire un orchestratore n8n che deleghi task specifici ad agenti Claude diversi — es. un agente per la categorizzazione, uno per il pricing, uno per la descrizione.

---

## ⬆️ Update 2026-05-07 — Pattern canonici + dati Anthropic

I 3 pattern descritti sopra (orchestrator-worker, pipeline, peer-to-peer) corrispondono ai pattern multi-agent canonici 2026. Esiste però una mappa più ricca con 5 pattern documentati, costi computazionali e use case specifici per Claude:

- **Sequential Subagent** ≈ pipeline (basso costo, alta coerenza)
- **Parallel Subagent Dispatch** (alto costo, -90% tempo, via Git Worktrees + Managed Agents API)
- **Lead-Worker** ≈ orchestrator-worker Anthropic (Opus + Sonnet, +90.2% performance vs single, costo 15x token)
- **Swarm/Team** ≈ peer-to-peer (rischio "Agent Slop")
- **Agent-as-a-Tool** (skill specializzate esposte ad altri agenti)

Vedi `[[claude-multi-agent-patterns]]` per la mappa completa con matrice decisionale, anti-pattern, e use case quantificati (vLLM/Rakuten: 12.5M LOC refactored in 7h con 99.9% accuratezza).

## Connected to

[[algorithmic-orchestration]] | [[n8n]] | [[byoa]] | [[ai-trainer]] | [[claude-multi-agent-patterns]] | [[claude-orchestratore-stack]] | [[claude-glossario-2026]] | [[claude-power-stack-notebooklm-reports]] | [[project-sid-altera]]
