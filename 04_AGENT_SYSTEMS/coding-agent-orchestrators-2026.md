---
title: "Coding Agent Orchestrators — Landscape 2026"
date: 2026-05-09
status: consolidated
domain: ai
subtopic: agenti
topic: "coding agent orchestration"
tags: [ai/agenti, claude-code, multi-agent, orchestration, worktree]
source: "NotebookLM (29 fonti) + Perplexity synthesis + WebFetch verification"
source_url: "https://notebooklm.google.com/notebook/52c9ea30-29ef-457a-afd9-5398a9c15222"
aliases: ["orchestratori coding agent", "claude code orchestrator", "multi-agent UI 2026"]
related: ["[[claude-multi-agent-patterns]]", "[[claude-orchestratore-stack]]", "[[claude-spec-driven-workflow]]", "[[kanban-as-agent-orchestrator]]", "[[pixel-office-coding-agents]]"]
flashcards: true
---

# Coding Agent Orchestrators — Landscape 2026

## Concetto

Nel 2026 il pattern dominante per gestire più coding agent in parallelo si è stratificato in **5 categorie** distinte: kanban UI, macOS-native, container-isolated, CLI-tmux, Claude Code native (Agent Teams). La transizione strutturale è dal modello *conductor* (umano guida un agente) al modello *orchestrator* (umano gestisce flotta autonoma). Il fondamento tecnico condiviso è il **git worktree**.

## La tesi che cambia tutto

Il paper **"Rethinking the Value of Multi-Agent Workflow: A Strong Single Agent Baseline"** (OpenReview, 2025) dimostra che un singolo agente forte con KV cache reuse pareggia o supera workflow multi-agente omogenei a un costo fino a **10x inferiore**. Per workflow omogenei (stesso modello base, stessi prompt) la decomposizione del task conta più del numero di agenti. **Implicazione operativa**: per il 95% dei task, single-agent + skill ben progettate vince.

## Il landscape (10 tool)

| Tool | Categoria | Stato | Backing | Differenziatore |
|---|---|---|---|---|
| **Claude Code** | native | active 05/2026 | Anthropic | `/batch` skill + Agent Teams sperimentale (v2.1.32+) |
| **Conductor** (conductor.build) | macOS-native | active 03/2026 | Melty Labs (1-3 dev) | dashboard PR centralizzata, GUI review |
| **Nimbalyst** (ex Crystal) | kanban macOS | active 05/2026 | Karl Wirth | rebrand 02/2026 da `stravu/crystal` (3k ⭐) |
| **Container Use** | container-isolated | active | Dagger (3.8k ⭐) | sandbox containerizzate via Dagger + worktree |
| **OpenHands** | autonomous | active 05/2026 | community | risoluzione autonoma SWE-bench, SDK componibile |
| **Codex** (OpenAI) | desktop | active 05/2026 | OpenAI | git worktree built-in, integrazione Linear/Slack |
| **Aider** | CLI | active | OSS | repo-awareness profonda |
| **Vibe Kanban** | kanban UI | **🔴 sunset 04/2026** | BloopAI (chiusa, 26.1k ⭐) | community-maintained post-shutdown |
| **Backlog.md** | kanban markdown | active 05/2026 | MrLesk | task in `.md` nel repo, board terminale |
| **Shipyard** | container/CI | active 04/2026 | Shipyard Team | ephemeral env per test E2E su PR |

**Skip per profilo solo founder**: Gas Town (Steve Yegge — fleet 30+ agenti), Multiclaude (Dan Lorenc — Brownian Ratchet pattern), Cursor Background Agents (cloud-only, sequenziale).

## Pattern emergenti 2026

1. **Git Worktrees = standard di isolamento** (ogni tool serio li integra)
2. **Issue tracker come layer di orchestrazione**: Codex e Backlog.md trasformano ticket in unità di lavoro autonome
3. **Hard gates di verifica** (Playwright visual, Radon static analysis) contro lo "slop coding"
4. **Sunset dei wrapper**: chi avvolge la CLI di Claude Code muore quando Anthropic ship feature native — *vedi Vibe Kanban*

## Soglia di adozione (la parte più importante)

| Soglia | Sotto | Sopra |
|---|---|---|
| **Task in parallelo** | <3 → orchestratore = overhead | ≥3 → ha senso |
| **Codebase** | <5k LOC → merge conflicts mangiano il guadagno | ≥5k → isolation paga |
| **Team** | 1-2 → review è il bottleneck (5 PR + 1 reviewer = coda) | 3+ → si parallelizza review |

**Sweet spot documentato (Nimbalyst): 3-4 sessioni parallele.** Da 5-6 serve visual management. Da 7+ overload cognitivo.

## Failure mode più frequenti (paper "Why and When LLM-Based Agents Fail")

- Step Repetition: **15.7%**
- Reasoning-Action Mismatch: **13.2%**
- Mancata consapevolezza terminazione: **12.4%**

Più SlopCodeBench (arxiv 2603.24755): erosione strutturale cresce nell'**80%** delle traiettorie, verbosità nell'**89.8%**, codice agentico **2.2x più verboso** vs umano.

## Costo reale (Claude Sonnet)

- Multi-agent vs single-agent: **+1.65x output tokens** per task (1.03M vs 0.62M)
- Worker absorbe 70.6% del costo, coordination overhead ~9.8%
- Range pratico: $50-200/giorno per sessioni multi-agent intensive
- Steve Yegge (Gas Town): **3 account Claude Max paralleli ($60+/mese)** per mantenere il ritmo

## Conclusione operativa per your-use-case

**Adottare oggi:**
- Git Worktrees nativi (`claude --worktree`) — soglia >1 task in parallelo, costo $0
- Backlog.md per task tracking spec-driven AI — soglia >10k LOC, costo $0

**Adottare a 50k LOC + contractor:**
- Nimbalyst per visual session management — soglia >20k LOC o >4 sessioni
- Shipyard per ephemeral env E2E — soglia: SaaS B2B con utenti reali

**Skip oggi e probabilmente sempre:**
- Gas Town / Multiclaude (overkill per <100k LOC, team <3)
- OpenHands (Docker overhead per solo founder)
- Agent Teams Claude (sperimentale, costoso)

→ La tesi del paper "Strong Single Agent Baseline" rinforza: per your-use-case oggi, **Claude Code nudo + worktree + `.CLAUDE.md` curato + Backlog.md** batte qualsiasi orchestratore complesso.

## Connected to

[[claude-multi-agent-patterns]] | [[claude-orchestratore-stack]] | [[claude-spec-driven-workflow]] | [[kanban-as-agent-orchestrator]] | [[pixel-office-coding-agents]] | [[visual-agent-workspaces-2026]]

## Fonti complete

Vedi `[[Reference/research/coding-orchestrators-sources]]` per i 30 link scorati ADRF e il notebook NotebookLM associato.

## Flashcard
- [[coding-orchestrators-cards]]
