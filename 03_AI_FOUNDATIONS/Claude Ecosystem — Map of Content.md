---
title: "Claude Ecosystem — Map of Content"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, moc, claude, ai, agents]
aliases: ["MOC Claude", "Claude Code MOC", "Claude orchestrazione MOC"]
related: ["[[AI — Map of Content]]", "[[Claude Design — Map of Content]]", "[[OpenClaw — Map of Content]]"]
---

# MOC: Claude Ecosystem
*Indice operativo dell'ecosistema Claude per build & orchestrazione — distinto da [[Claude Design — Map of Content]] (frontend/UI) e da [[AI — Map of Content]] (panoramica AI generale).*
*Ultimo aggiornamento: 2026-05-09*

## Fondamentali
- [[claude-code]] — la CLI agentica: cos'è, cosa fa, perché è il punto di ingresso operativo
- [[claude-glossario-2026]] — vocabolario di riferimento dell'ecosistema (skill, agent, hook, MCP, sub-agent…)

## Architettura & Stack
- [[claude-orchestratore-stack]] — mappa mentale dello stack Claude 2026: come si compongono i pezzi
- [[claude-multi-agent-patterns]] — 5 pattern di orchestrazione multi-agent (orchestrator-worker, evaluator-optimizer…)
- [[claude-delega-framework-5-layer]] — framework in 5 layer per decidere cosa delegare a Claude e cosa no

## Workflow & Disciplina operativa
- [[claude-spec-driven-workflow]] — workflow rigido in 7 step (Input → Plan → Implementation → TDD → Verification → Review → Merge) con 3 gate. Non negoziabile per task L3+
- [[claude-red-flags-anti-pattern]] — 6 trappole ricorrenti dei team che adottano Claude Code + contromisure operative
- [[compound-engineering]] — loop strategy → ideate → brainstorm → plan → work → review → compound. Filosofia: ogni unità rende la prossima più facile (80% planning + review, 20% execution)

## Estensione & Tooling
- [[claude-skill-libraries-2026]] — confronto delle skill libraries esistenti, criteri di scelta
- [[mcp-model-context-protocol]] — protocollo per estendere Claude con tool esterni (vista trasversale)
- [[awesome-claude-code]] — 226 risorse filtrate del repo `hesreallyhim/awesome-claude-code` per builder your-use-case/n8n/vault: hook (TDD Guard, Dippy), output styles, status lines, agnix linter, ccusage

## Orchestratori & UI multi-agent (research 2026-05-09)
- [[coding-agent-orchestrators-2026]] — landscape 2026 dei 10 tool orchestrazione: Conductor, Container Use, Nimbalyst (ex Crystal), OpenHands, Codex, Vibe Kanban (sunset), Backlog.md, Shipyard, Aider, Claude Code native
- [[visual-agent-workspaces-2026]] — pixel-office pattern per coding agent: claude-office (322⭐), AgentOffice, Outworked, Habbo Emulator MCP
- [[kanban-as-agent-orchestrator]] — pattern emergente: card-as-trigger vs chat-as-trigger
- [[pixel-office-coding-agents]] — bridge tra generative agents (Smallville/AI Town) e coding workflow reale

## Da approfondire
- `[ ]` Hook system & lifecycle events — automatizzare comportamenti deterministici dentro Claude Code
- `[ ]` Sub-agent dispatching pattern — quando spawnare un sub-agent vs continuare in main thread
- `[ ]` Cost & latency budgeting per pipeline multi-agent in produzione
- `[ ]` Memory systems — file-based memory, persistenza cross-sessione, decay strategy

## Connessioni con altri topic
- [[OpenClaw — Map of Content]] — implementazione concreta di un sistema skill-based su Claude
- [[AI — Map of Content]] — panoramica AI generale (multi-agent systems, n8n, MCP)
- [[your-use-case System — Map of Content]] — applicazione dell'orchestratore Claude a your-use-case
- [[your-product — Map of Content]] — ecosistema di automazione che usa Claude come orchestratore
