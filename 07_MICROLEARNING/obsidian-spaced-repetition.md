---
title: "Spaced Repetition in Obsidian"
date: 2026-04-28
status: in-progress
domain: learning
subtopic: obsidian
topic: "obsidian PKM"
tags: [learning/obsidian, pkm, nuovo]
source: "Documentazione SR plugin + NotebookLM (35 fonti)"
source_url: "https://github.com/st3v3nmw/obsidian-spaced-repetition"
aliases: ["spaced repetition obsidian", "SR obsidian", "anki obsidian", "FSRS obsidian"]
related: ["[[obsidian-architettura-vault]]", "[[Obsidian — Map of Content]]", "[[spaced-repetition-science]]", "[[flashcard-design]]"]
flashcards: false
---

## Concetto

Lo Spaced Repetition (SR) è un metodo di ripasso che mostra le flashcard al momento ottimale prima della dimenticanza — spaciando i ripassi in modo da massimizzare la ritenzione a lungo termine con il minimo tempo investito. In Obsidian, esistono due approcci: plugin nativo SR (flashcard nelle note Markdown) o integrazione con Anki (sync bidirezionale).

## Plugin: Obsidian Spaced Repetition (SR nativo)

**Formato flashcard nel vault** (già usato in `/Flashcards/`):
```markdown
Q: Domanda?
A: {{Risposta}}
```

Il plugin legge queste card, le schedula secondo l'algoritmo SM-2, e mostra un pannello di review giornaliero. La valutazione è 3-pulsanti: Facile / Normale / Difficile.

**Setup:**
1. Community Plugins → "Spaced Repetition"
2. Settings → Flash Cards → abilitare cartella `/Flashcards` come source
3. Ogni mattina: `Ctrl+Shift+S` → review delle card in scadenza

## Integrazione Anki

**Anki-to-Obsidian** (via plugin `AnkiSync`): crea deck Anki da note Obsidian con formato `{{cloze}}`. Permette di usare Anki mobile per i ripassi e Obsidian per la creazione delle card.

**Pro Anki**: app mobile nativa, algoritmo SM-2 maturo, statistiche avanzate
**Pro SR nativo**: tutto in Obsidian, zero friction, nessun sync da gestire

## Flashcard già nel vault

Le note con `flashcards: true` in frontmatter hanno già card create — archiviate in `/Flashcards/`. La nota [[algoritmo-your-marketplace]] e le [[your-marketplace-metriche-kpi]] hanno già card dedicate.

## FSRS — Algoritmo avanzato (upgrade da SM-2)

**FSRS (Free Spaced Repetition Scheduler)** sostituisce SM-2 con un modello matematico che impara la tua curva di oblio personale. Differenza chiave: SM-2 usa intervalli fissi basati su medie generali; FSRS modella tre parametri individuali — **Difficulty**, **Stability**, **Retrievability** — e ottimizza 21 pesi sui tuoi ReviewLog reali.

**Attivazione in obsidian-spaced-repetition** (v1.14.1+):
Settings → Spaced Repetition → Enable FSRS → ON

**Configurazione ottimale:**

| Parametro | Valore | Perché |
|-----------|--------|--------|
| Desired Retention | 0.90 | ROI ottimale — 0.95+ raddoppia il workload per guadagno marginale |
| Maximum Interval | 365 giorni | Anche i ricordi stabili richiedono "check-up" annuale |
| Learning Steps | 1m, 10m | Stabilizza la traccia nella fase post-codifica instabile |
| Fuzzing | ON | Previene accumuli di card nello stesso giorno |
| Weights Optimization | ogni 100-500 review | Ricalibrare i 21 pesi sul tuo profilo cognitivo specifico |

**Switch da SM-2 a FSRS**: conviene se hai già >1000 ReviewLog. L'optimizer usa quei dati per calibrare i pesi — con pochi dati parte da valori generici (comunque meglio di SM-2).

## Protocollo quotidiano MVP

- **Max 15-20 min/giorno** — oltre questa soglia la qualità del feedback degrada
- **Feedback onesto** (critico — l'algoritmo impara dal tuo rating):
  - **Again**: oblio totale
  - **Hard**: recupero faticoso
  - **Good**: corretto con lo sforzo atteso
  - **Easy**: zero sforzo → intervallo esteso aggressivamente
- **Non gonfiare il deck**: card di alta qualità > quantità (vedi [[flashcard-design]])

## Connected to

[[obsidian-architettura-vault]] | [[Obsidian — Map of Content]] | [[spaced-repetition-science]] | [[flashcard-design]]
