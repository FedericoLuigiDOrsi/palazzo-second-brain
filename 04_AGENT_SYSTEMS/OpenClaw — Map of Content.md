---
title: "OpenClaw — Map of Content"
date: 2026-05-05
status: in-progress
domain: ai
subtopic: agenti
topic: "OpenClaw"
tags: [ai/agenti, moc, ai, agent, openclaw]
aliases: ["openclaw moc"]
---

# MOC: OpenClaw
*Ultimo aggiornamento: 2026-05-05*

Indice navigabile dell'ecosistema OpenClaw — sistema operativo personale per agenti AI persistenti.

## Fondamentali
- [[openclaw]] — concetto, perché esiste, casi d'uso reali, hardware, lezioni produzione
- [[openclaw-architettura]] — hub-and-spoke, 6 componenti, sessioni come security boundaries, sandbox Docker
- [[openclaw-memoria-persistente]] — Mem0 + Qdrant/sqlite-vec, SmartMemoryManager, ciclo cognitivo
- [[openclaw-skill-system]] — progressive disclosure, AgentSkills compat, ClawHub registry

## Strategia & posizionamento
- [[openclaw-vs-mcp-vs-n8n]] — matrice decisionale (scrivania / vita / pipeline)

## Integrazioni applicate
- [[openclaw-obsidian-integration]] — co-working col Second Brain, rischi, pattern d'uso

## Connessioni con altri topic
- [[mcp-model-context-protocol]] — protocollo sottostante, code execution pattern (98.7% saving)
- [[claude-code]] — paradigma alternativo (scrivania-centric)
- [[n8n]] — paradigma deterministico (pipeline-centric)
- [[multi-agent-systems]] — pattern di coordinamento multi-agente
- [[byoa]] — possibile leva: pubblicare skill your-use-case su ClawHub
- [[Obsidian — Map of Content]] — il Second Brain come workspace dell'agente

## Sistemi adiacenti (paradigmi alternativi)
- [[openspace]] — skill engine self-evolving (HKUDS): loop FIX/DERIVED/CAPTURED, DAG lineage. Paradigma "skill che si riscrive da sola" vs OpenClaw "skill curate community-driven". Vedi `/Reference/research/openspace/` per matrice decisionale completa

## Da approfondire
- `[ ]` Setup pratico OpenClaw su Mac → installazione, channel adapter Telegram, prima skill custom
- `[ ]` Skill `example-your-marketplace-monitor` — POC scraping + alert via Telegram
- `[ ]` Migrazione `second-brain-file-manager` (Claude skill) → SKILL.md OpenClaw equivalente
- `[ ]` Confronto economics: budget mensile API Claude vs costo Ollama locale per use case example
- `[ ]` Patterns di "Heartbeat" cron — design del ciclo notturno your-use-case

## Risorse esterne
- Dataset filtrato: [[openclaw-sources]] (31 fonti scoring ADRF)
- Sito ufficiale: https://openclaw.ai
- Docs: https://docs.openclaw.ai
- ClawHub: https://github.com/openclaw/clawhub
