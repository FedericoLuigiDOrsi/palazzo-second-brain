---
title: "Dual Coding — Doppia Codifica Verbale e Visiva"
date: 2026-05-08
status: in-progress
domain: learning
subtopic: cognizione
topic: "learning science"
tags: [learning/cognizione, nuovo, pkm]
source: "Guida Scienze Cognitive (Davies, Milne & Glennie 1973)"
source_url: ""
aliases: ["double encoding", "dual coding theory", "codifica doppia"]
related: ["[[generation-effect]]", "[[notetaking-science]]", "[[spaced-repetition-science]]", "[[obsidian-architettura-vault]]"]
flashcards: true
---

## Concetto

La Dual Coding Theory (Paivio, formalizzata da Davies/Milne/Glennie 1973) afferma che il cervello processa informazioni attraverso due canali indipendenti: **verbale** (testo, linguaggio) e **visivo** (immagini, diagrammi, schemi). Quando entrambi i canali vengono attivati simultaneamente per lo stesso concetto, la ritenzione aumenta senza sovraccaricare un singolo canale.

La logica è tecnica: due codifiche dello stesso concetto creano due percorsi di recupero distinti. Se uno fallisce, l'altro rimane.

## Perché è importante

La maggior parte delle note sono pure liste di testo — un solo canale. Aggiungere una mappa concettuale o un diagramma di flusso allo stesso contenuto non è abbellimento estetico: è una seconda codifica che raddoppia i percorsi di recupero a parità di tempo investito.

## Verbal Code vs Visual Code

| Canale | Tipo di contenuto | Quando usarlo |
|---|---|---|
| **Verbal Code** | Definizioni, logica sequenziale, spiegazioni causali | Per concetti che richiedono catene logiche |
| **Visual Code** | Mappe concettuali, diagrammi di flusso, schemi relazionali | Per strutture, relazioni, gerarchie, flussi |

**Non usare entrambi per tutto** — il Dual Coding aumenta il carico cognitivo se applicato a concetti semplici. Vale per contenuti densi e complessi, dove la rete di relazioni non è catturabile da testo lineare.

## Come si applica

**Nel vault Obsidian**: per note su sistemi complessi (architettura your-use-case, workflow n8n, pipeline AI) aggiungi sempre uno schema o diagramma Mermaid sotto il testo. Non sostituisce la spiegazione verbale — la affianca.

```mermaid
graph LR
  A[Input] --> B[Elaborazione semantica]
  B --> C[Verbal Code]
  B --> D[Visual Code]
  C --> E[Traccia mnestica più stabile]
  D --> E
```

**In fase di studio**: dopo aver scritto la nota verbale, fermati 2 minuti a disegnare (anche su carta) la struttura del concetto. Non per bellezza — per attivare il secondo canale.

## Flashcard

Q: Perché il Dual Coding aumenta la ritenzione senza aumentare il carico cognitivo?
A: {{Due canali indipendenti (verbale + visivo) elaborano in parallelo → doppi percorsi di recupero → nessuna saturazione del singolo canale}}

Q: Quando il Dual Coding vale e quando non vale la pena applicarlo?
A: {{Vale per concetti complessi con molte relazioni. Non vale per concetti semplici — aggiunge carico cognitivo inutile}}

## Connected to

[[generation-effect]] | [[notetaking-science]] | [[spaced-repetition-science]] | [[obsidian-architettura-vault]] | [[your-cognitive]] | [[marketplace-ai-prompting]]
