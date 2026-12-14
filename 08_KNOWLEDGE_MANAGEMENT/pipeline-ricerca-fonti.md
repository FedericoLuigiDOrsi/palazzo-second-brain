---
title: "Pipeline di Ricerca e Filtraggio Fonti"
date: 2026-04-27
status: consolidated
domain: learning
subtopic: metodi
topic: "ricerca fonti e knowledge curation"
tags: [learning/metodi, ai, notebooklm, research]
source: "Sintesi personale"
source_url: ""
related: ["[[AI — Map of Content]]", "[[hormozi-ai-strategy]]", "[[vane-self-hosted-search]]"]
flashcards: false
---

## Concetto

Una pipeline strutturata per trovare fonti di qualità su qualsiasi topic, filtrarle dal rumore e costruire un dataset pulito da usare in NotebookLM. Il principio centrale: non stai "cercando informazioni", stai costruendo un **dataset di conoscenza curato**. Qualità > quantità — più fonti creano rumore, non valore.

## Perché è importante

La ricerca generica produce output caotico: duplicati, contenuti superficiali, mix di piattaforme con segnali diversi. Questa pipeline risolve il problema sistematicamente, rendendo ogni ciclo di apprendimento più denso e meno dispersivo.

## Come si applica

**Applicazione diretta a your-use-case**: quando voglio approfondire un argomento (es: algoritmo your-marketplace, pricing resale, automazione n8n), uso questa pipeline invece di cercare a caso.

### La pipeline in 6 step

1. **Multi-prompt Retrieval** — 3-4 ricerche separate per tipo di segnale:
   - `GitHub` → implementazioni concrete, codice reale
   - `Reddit` → problemi reali, edge case, opinioni esperte
   - `YouTube` → comprensione e contesto
   - `Paper/Whitepaper` → profondità (opzionale)

2. **Raccolta link** — output richiesto: solo link, una riga per link, niente spiegazioni

3. **Deduplica** — unisci le liste, rimuovi duplicati e fonti irrilevanti

4. **Scoring** con formula:
   ```
   Score = 0.35·Authority + 0.30·Depth + 0.25·Relevance + 0.10·Freshness
   ```
   - GitHub → stars, attività recente
   - Reddit → qualità discussione (non solo upvote)
   - YouTube → contenuto tecnico (non views)
   - Blog → profondità reale

5. **Filtro finale** — tieni solo: tecnico, lungo, specifico

6. **Import in NotebookLM**

### Errori da evitare

- ❌ Più fonti = meglio → falso, crea rumore
- ❌ Fidarsi di metriche superficiali (views ≠ qualità)
- ❌ Mischiare tutto senza struttura

### Versione ultra-rapida (se serve velocità)

Lancia 3 prompt (GitHub / Reddit / YouTube) → copia link → elimina duplicati → tieni solo contenuti tecnici, lunghi, specifici. Già 10x meglio della ricerca standard.

## Connected to

[[AI — Map of Content]] | [[hormozi-ai-strategy]] | [[claude-deep-research-workflows]] | [[claude-credibility-scoring]] | [[vane-self-hosted-search]] | [[your-mental-models]]
