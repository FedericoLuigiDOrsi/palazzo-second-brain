---
title: "n8n — Workflow Automation"
date: 2026-04-28
status: consolidated
domain: ai
subtopic: n8n
topic: "automazione"
tags: [ai/n8n, automazione, n8n]
source: "Documentazione n8n + esperienza your-use-case"
source_url: "https://docs.n8n.io"
aliases: ["n8n", "n8n workflow", "workflow automation"]
related: ["[[algorithmic-orchestration]]", "[[workflow-based-thinking]]", "[[AI — Map of Content]]", "[[your-use-case System — Map of Content]]"]
flashcards: false
---

## Concetto

n8n è un tool di workflow automation open-source (self-hostable o cloud) con interfaccia visuale a nodi. Ogni nodo è un'operazione: trigger HTTP, lettura da Google Drive, chiamata API, logica condizionale, scrittura su Airtable. I nodi si connettono in flussi — l'output di uno diventa l'input del successivo. Supporta 400+ integrazioni native e permette nodi custom in JavaScript/Python.

## Perché è importante

A differenza di Zapier/Make, n8n è self-hostable (zero costi variabili su volume) e permette logica complessa con codice inline. Per sistemi come your-use-case che processano centinaia di item al giorno, il self-hosting su VPS abbatte i costi di automazione a cifre fisse.

## Come si applica

Per your-use-case: n8n gira su VPS `203.0.113.10`. Gestisce la pipeline W3 (AI Processor) — il workflow principale che trasforma item RAW in listing pronti. Pattern chiave usati:
- **Webhook trigger** → riceve eventi da Airtable via automazione
- **HTTP Request node** → chiama Gemini, Nano Banana, APIyi proxy
- **Switch node** → routing condizionale per errori/successi
- **Airtable node** → legge/scrive campi status
- **Error workflow** → ogni workflow ha un error handler separato

## Connected to

[[algorithmic-orchestration]] | [[workflow-based-thinking]] | [[your-use-case System — Map of Content]] | [[your-mental-models]]
