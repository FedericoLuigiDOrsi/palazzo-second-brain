---
title: "Obsidian Dataview — Query Dinamiche nel Vault"
date: 2026-04-28
status: consolidated
domain: learning
subtopic: obsidian
topic: "obsidian PKM"
tags: [learning/obsidian, pkm]
source: "Documentazione Dataview plugin"
source_url: "https://blacksmithgu.github.io/obsidian-dataview/"
aliases: ["dataview", "obsidian dataview", "dataview plugin"]
related: ["[[obsidian-architettura-vault]]", "[[obsidian-moc-strategy]]", "[[Obsidian — Map of Content]]"]
flashcards: false
---

## Concetto

Dataview è un plugin Obsidian che trasforma il vault in un database interrogabile via query SQL-like. Legge il frontmatter YAML di ogni nota come dati strutturati e permette di creare indici dinamici, tabelle filtrate, e liste aggregate direttamente nelle note. A differenza delle MOC statiche (aggiornate a mano), le Dataview query si aggiornano automaticamente quando le note cambiano.

## Sintassi base

````markdown
```dataview
LIST
FROM #tag-argomento
SORT date DESC
```
````

````markdown
```dataview
TABLE title, status, date
FROM "Topics"
WHERE domain = "ai"
SORT date DESC
```
````

````markdown
```dataview
TASK
FROM "Topics"
WHERE !completed
```
````

## Use case nel vault di [USER]

| Use case | Query type | Dove usarla |
|----------|-----------|-------------|
| Indice dinamico per dominio | LIST FROM #ai | Nelle MOC |
| Note con status "new" da processare | TABLE WHERE status = "new" | MOC o /Inbox |
| Flashcard da creare | LIST WHERE flashcards = false | Dashboard review |
| Ultime note aggiunte | TABLE SORT date DESC LIMIT 10 | Homepage vault |

## Limitazioni

- Dataview legge solo frontmatter YAML — i contenuti del corpo nota non sono interrogabili (salvo con DataviewJS)
- Query lente su vault con 1000+ note (cache aiuta ma non risolve)
- Non funziona in export PDF o in visualizzatori Markdown esterni

## Setup

Installare tramite Community Plugins → cerca "Dataview" → abilita. Nessuna configurazione richiesta. Aggiungere `dataviewjs: true` nelle impostazioni solo se si usa la variante JavaScript.

## Connected to

[[obsidian-architettura-vault]] | [[obsidian-moc-strategy]] | [[Obsidian — Map of Content]]
