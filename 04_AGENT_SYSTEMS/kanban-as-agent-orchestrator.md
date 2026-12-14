---
title: "Kanban-as-Agent-Orchestrator — pattern emergente 2026"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: agenti
topic: "agent orchestration UX"
tags: [ai/agenti, kanban, orchestration, claude-code, worktree]
source: "Vibe Kanban postmortem + Conductor + Nimbalyst + O'Reilly"
source_url: ""
aliases: ["kanban orchestrator", "kanban as trigger"]
related: ["[[coding-agent-orchestrators-2026]]", "[[claude-multi-agent-patterns]]", "[[claude-orchestratore-stack]]"]
flashcards: false
---

# Kanban-as-Agent-Orchestrator

## Concetto

Il pattern *kanban-as-orchestrator* trasforma una card su una board in un **trigger di esecuzione**: muovere la card da "todo" a "in progress" spawna un agente in un git worktree isolato. La planning artifact e la trigger artifact coincidono. È l'opposto di *chat-as-orchestrator* (es. Claude Code Agent Teams) dove il dispatch primitivo è un turno conversazionale.

## Perché è importante

Risolve un problema reale di context-switch: senza pattern unificato, un dev che usa Claude Code per più task contemporaneamente alterna tra Linear/Notion (planning) → terminale (esecuzione) → GitHub (review). Tre app, tre contesti, perdita di stato.

## Quando funziona

- **3-8 task in parallelo** decomponibili in unità atomiche (1 card = 1 PR)
- **Solo founder o team piccolo (≤3)** che vuole un cockpit unico
- **Codebase mature** dove i moduli hanno boundary chiari (no merge semantici complessi)

## Quando NON funziona

- **<3 task in parallelo** — overhead > beneficio (Anti-pattern "multi-agent prematuro" da `[[claude-multi-agent-patterns]]`)
- **Dependency graph complesse** — il kanban appiattisce sequenze e branching
- **Single agent + sub-agents** — meglio chat-as-orchestrator (espressivo per re-routing dinamico)

## Implementazioni 2026

| Tool | Stato | Differenziatore |
|---|---|---|
| Vibe Kanban | 🔴 sunset 04/2026 | Definì la categoria, ora community-maintained |
| Conductor (Melty Labs) | 🟢 macOS-native | dashboard PR centralizzata |
| Nimbalyst (ex Crystal) | 🟢 attivo | sidebar tracciabilità file |
| Backlog.md | 🟢 attivo | kanban in `.md` nel repo, no GUI obbligatoria |

## Limite strutturale identificato

Tool che *solo* wrappano la CLI di Claude Code muoiono quando Anthropic ship feature native — caso Vibe Kanban. **Sopravvivono** quelli che aggiungono UX durabile (review visivo, multi-machine, integrazione issue tracker), non quelli che gestiscono solo worktree.

## Come si applica

**Per your-use-case oggi**: skip — sotto-soglia (1 builder, <3 task paralleli). Backlog.md è la versione "leggera" del pattern già adottabile (markdown + git, zero infra).

**Per futuro SaaS B2B**: rivalutare a 50k LOC + 1 contractor — il pattern paga quando review è parallelizzabile.

## Connected to

[[coding-agent-orchestrators-2026]] | [[claude-multi-agent-patterns]] | [[claude-orchestratore-stack]] | [[pixel-office-coding-agents]]

## Flashcard

Q: Cosa distingue *kanban-as-orchestrator* da *chat-as-orchestrator*?
A: {{Nel kanban, planning artifact e trigger artifact coincidono — muovere una card spawna l'agente. Nel chat, il dispatch primitivo è un turno conversazionale del lead. Il primo è migliore per task atomici parallelizzabili 3-8x; il secondo per dependency graph complesse e re-routing dinamico.}}
