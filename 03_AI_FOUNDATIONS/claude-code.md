---
title: "Claude Code"
date: 2026-04-28
status: consolidated
domain: ai
subtopic: claude
topic: "ai-tool"
tags: [ai/claude, claude]
source: "Esperienza diretta + documentazione Anthropic"
source_url: "https://claude.ai/code"
aliases: ["Claude Code", "claude code CLI"]
related: ["[[claude-design]]", "[[mcp-model-context-protocol]]", "[[AI — Map of Content]]"]
flashcards: false
---

## Concetto

Claude Code è la CLI (Command Line Interface) di Anthropic — un agente AI che opera direttamente nel terminale con accesso al filesystem, ai comandi bash, e all'ambiente di sviluppo locale. Non è un IDE plugin: è un agente autonomo che legge file, scrive codice, esegue comandi, e collabora su task engineering complessi in modo conversazionale.

## Capacità principali

- **Lettura e scrittura file**: accede all'intero codebase, legge e modifica file direttamente
- **Esecuzione comandi**: può girare bash, npm, python, git — qualsiasi comando nel terminale
- **Contesto lungo**: gestisce codebase complesse grazie al context window esteso (fino a 1M token)
- **MCP integration**: si connette a server MCP per accedere a tool esterni (Airtable, Notion, n8n)
- **Subagenti**: può lanciare agenti paralleli per task indipendenti (Agent tool)
- **Skill system**: carica skill specializzate per domini specifici

## Nel workflow your-use-case

Claude Code è lo strumento principale per:
- Sviluppo della webapp QC su Vercel
- Configurazione e debug dei workflow n8n
- Operazioni sul vault Obsidian (questo sistema)
- Prototipazione rapida di feature
- Gestione file e automazioni locali

## Handoff da Claude Design

Claude Design genera Artifact (HTML/CSS/React). Claude Code riceve questi Artifact come punto di partenza, li integra nel codebase reale, e gestisce il deployment su Vercel. Il handoff avviene tramite export dell'Artifact o via MCP se il setup lo permette.

## Connected to

[[claude-design]] | [[mcp-model-context-protocol]] | [[multi-agent-systems]] | [[AI — Map of Content]]
