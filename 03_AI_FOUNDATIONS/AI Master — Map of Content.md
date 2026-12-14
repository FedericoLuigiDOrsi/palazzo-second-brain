---
title: "AI Master — Map of Content"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: master
topic: "moc-master-ai"
tags: [ai/master, moc, aggregato]
source: "Aggregato da AI + AI Business Strategy + Claude Design + Claude Ecosystem"
aliases: ["AI hub", "AI MOC Master"]
related: ["[[AI — Map of Content]]", "[[AI Business Strategy — Map of Content]]", "[[Claude Design — Map of Content]]", "[[Claude Ecosystem — Map of Content]]"]
flashcards: false
---

# AI Master — Map of Content
*Ultimo aggiornamento: 2026-05-09*

> Aggregatore dei layer AI del vault: panoramica generale, strategia di business, ecosistema Claude per build e design. Entry point unico per tutto ciò che riguarda intelligenza artificiale.

---

## Stato sistema

- **Live**: Claude Code come build environment principale (skill your-use-case, second-brain-file-manager, palazzo-skill pipeline n8n W1-W7 in produzione your-use-case, NotebookLM MCP attivo per ricerca → flashcard. Stack consolidato.
- **In studio**: ecosistema multi-agent (Hook system, sub-agent dispatching, MCP advanced), AI Business Strategy operativizzata su your-use-case, Claude Design come handoff verso Claude Code.
- **Next priority**: portare i pattern OpenSpace estratti (lineage, capture, quality metrics) nel ciclo skill, e chiudere i 4 gap di Claude Ecosystem (hook, dispatching, cost budgeting, memory).

## Sub-Map

- [[AI — Map of Content]] — Indice navigabile generale: AI, automazione, agenti e workflow nel vault
- [[AI Business Strategy — Map of Content]] — Framework strategici per costruire e posizionare un'azienda nell'era AI (sintesi Hormozi 27/04/2026)
- [[Claude Design — Map of Content]] — Layer frontend/UI di Claude (claude.ai/design), distinto da Claude Code
- [[Claude Ecosystem — Map of Content]] — Ecosistema Claude per build & orchestrazione (CLI, agents, MCP, hook, memory)

## Gap aperti (aggregati)

**Da [[AI Business Strategy — Map of Content]]:**
- `[ ]` [[multi-agent-systems]] — coordinamento di più agenti come implementazione di BYOA a livello di sistema
- `[ ]` Review trimestrale sistema your-use-case — applicazione pratica del monitoring curva-adozione-ai
- `[ ]` Fonti secondarie: cosa non viene da Hormozi? Casi reali di aziende che hanno eseguito Internal Disruption Play con successo

**Da [[Claude Design — Map of Content]]:**
- `[ ]` Approfondire integrazione Claude Design ↔ Claude Code (handoff via MCP)
- `[ ]` Confronto operativo vs Google Stitch, Figma Make su workflow reali

**Da [[Claude Ecosystem — Map of Content]]:**
- `[ ]` Hook system & lifecycle events — automatizzare comportamenti deterministici in Claude Code
- `[ ]` Sub-agent dispatching pattern — quando spawnare sub-agent vs continuare in main thread
- `[ ]` Cost & latency budgeting per pipeline multi-agent in produzione
- `[ ]` Memory systems — file-based memory, persistenza cross-sessione, decay strategy

## Note recenti

```dataview
LIST FROM #ai
SORT date DESC
LIMIT 10
```

## Da consolidare

```dataview
LIST FROM #ai
WHERE status = "new"
SORT date ASC
```

## Connessioni con altri domini

- [[your-use-case Master — Map of Content]] — applicazione operativa AI in your-use-case (n8n, Claude Code, agent roster)
- [[OpenClaw — Map of Content]] — progetto laterale ecosistema Claude
- [[SaaS Foundations — Map of Content]] — framework SaaS adiacenti (overlap su agent-as-product)
- [[Obsidian — Map of Content]] — Second Brain & PKM, integrazioni AI
