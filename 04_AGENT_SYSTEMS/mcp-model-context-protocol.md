---
title: "MCP — Model Context Protocol"
date: 2026-04-28
status: in-progress
domain: ai
subtopic: mcp
topic: "ai-architettura"
tags: [ai/mcp, mcp, nuovo]
source: "Documentazione Anthropic"
source_url: "https://modelcontextprotocol.io"
aliases: ["MCP", "Model Context Protocol"]
related: ["[[claude-design]]", "[[n8n]]", "[[multi-agent-systems]]", "[[AI — Map of Content]]"]
flashcards: false
---

## Concetto

MCP (Model Context Protocol) è uno standard aperto di Anthropic per connettere modelli AI a sorgenti di dati e strumenti esterni. Funziona come un "USB port" per gli LLM: invece di integrare ogni tool manualmente in ogni modello, un server MCP espone una lista di **risorse** (dati leggibili) e **strumenti** (azioni eseguibili) che qualsiasi client MCP-compatibile può usare. Il modello AI può leggere file, interrogare database, chiamare API — senza bisogno di hardcodare ogni integrazione.

## Componenti

- **MCP Host**: l'applicazione che usa il modello (Claude Code, Claude Desktop, n8n con plugin MCP)
- **MCP Client**: il layer di comunicazione integrato nell'host
- **MCP Server**: il processo che espone risorse e tool (può essere locale o remoto)

**Esempio**: un MCP Server collegato a Airtable espone tool come `list_records`, `create_record`, `update_record`. Claude, tramite il client, può chiamare questi tool nel corso di una conversazione.

## Perché è importante per your-use-case

MCP è la tecnologia che permette a Claude Code di operare direttamente su Airtable, n8n, Notion, e altri sistemi your-use-case. In Claude Design → Claude Code, l'handoff avviene tramite MCP: il design generato (Artifact) viene passato come contesto strutturato a Claude Code che lo implementa. Senza MCP, il flusso sarebbe copia-incolla manuale.

## MCP vs API diretta

| | MCP | API diretta |
|--|-----|-------------|
| Setup | Un server, N client | Un'integrazione per client |
| Standardizzazione | Protocollo uniforme | Ogni API diversa |
| Scoperta dinamica | Il modello scopre i tool a runtime | Tool hardcodati |
| Use case ideale | Sistemi AI multi-tool | Integrazione singola e stabile |

## Code Execution with MCP — il salto di efficienza

L'approccio classico di MCP carica **tutte le definizioni dei tool** in anticipo nel context window. Su un setup con molti server (es. Airtable + GitHub + Notion + Drive), il prompt iniziale può intasarsi di **150.000+ token** solo per descrivere i tool disponibili — prima ancora di rispondere alla domanda dell'utente.

**La soluzione (pattern Anthropic):** presentare i server MCP come **API di codice su un filesystem**. L'agente scrive script per esplorare la directory `./servers/`, carica selettivamente solo il modulo che gli serve (es. `getDocument.ts`), filtra i risultati localmente prima di passarli al modello.

**Risultato:**
- Costo per estrarre 1 documento: **150k token → 2k token** (~98.7% saving)
- Latenza ridotta proporzionalmente
- I risultati intermedi non attraversano più il modello

Questo pattern è cruciale per agenti persistenti come [[openclaw]] dove il loop ReAct si ripete continuamente — senza code execution, ogni turno paga il costo di caricare l'intero catalogo tool.

## Connected to

[[claude-design]] | [[n8n]] | [[multi-agent-systems]] | [[openclaw]] | [[openclaw-architettura]] | [[AI — Map of Content]]
