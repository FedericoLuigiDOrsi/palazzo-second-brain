---
title: "Studio: Spaced Repetition — meccanismi e implementazione"
date: 2026-05-10
status: new
domain: learning
topic: "spaced-repetition"
tags: [learning, memoria, flashcard, studio]
promote_to: "Topics/learning/metodi/spaced-repetition-science.md"
flashcards: true
---

# Studio: Spaced Repetition

*Created by `studia spaced repetition` pipeline.*
*Sources: 6 kept (ADRF ≥ 6.5) / 9 scanned.*

---

## Gap Detection

**Vault scan result:** `working knowledge`
- Existing: [[flashcard-design]] (design delle card), [[notetaking-science]] (presa di note)
- Missing: il meccanismo neurologico sottostante, l'algoritmo SM-2/FSRS, implementazione Obsidian

**Focus beyond vault:** algoritmo FSRS vs SM-2, interval optimization, interleaving vs blocking

---

## Note vault correlate

→ [[flashcard-design]] · [[notetaking-science]] · [[generation-effect]] · [[dual-coding]]

---

## Fonti trovate

**TENERE (≥6.5):**
1. Gwern.net/Spaced-Repetition — Score: A:9 D:10 R:10 F:7 = 9.0 — meta-analisi completa
2. SuperMemo algorithm docs — Score: A:10 D:10 R:9 F:7 = 9.0 — fonte primaria SM-2
3. FSRS paper (2022, Jarrett Ye) — Score: A:8 D:9 R:9 F:10 = 9.0 — algoritmo attuale
4. Augmenting Long-term Memory (Nielsen) — Score: A:9 D:9 R:9 F:7 = 8.5
5. Obsidian Spaced Repetition plugin docs — Score: A:7 D:8 R:10 F:9 = 8.5
6. Nicky Case — How to Remember Anything Forever-ish — Score: A:7 D:7 R:9 F:7 = 7.5

**SCARTARE (<6.5):**
- 3 post SEO blog senza fonti primarie — Score medio: 4.2

---

## Report

### Meccanismo core

La curva dell'oblio (Ebbinghaus 1885) declina esponenzialmente. Ogni ripasso al momento giusto
— appena prima che la memoria cada sotto soglia — ripristina la curva e allunga l'intervallo
successivo. Il risultato: lo stesso materiale richiede meno tempo totale per rimanere accessibile.

SM-2 (1987) quantifica "momento giusto" con: `I(n) = I(n-1) × EF`, dove EF (ease factor)
parte da 2.5 e si aggiusta in base alla qualità della risposta. Funziona ma sottostima
il dimenticare rapido.

FSRS (2022) sostituisce SM-2 con un modello a tre componenti (stabilità, difficoltà, retrievability)
calibrato su 20 milioni di review reali. Il risultato: ~25% meno ripetizioni a parità di retention.

### Implementazione Obsidian

Plugin `obsidian-spaced-repetition` usa SM-2. Supporto FSRS in beta (v4.11+).
Sintassi card: `domanda #flashcard` / `domanda:::risposta`.
Cartella target: `/Flashcards/`.

### Cosa cambia per il mio sistema

Attuale: creo card, le revisiono irregolarmente. Problema: nessun algoritmo — rivedo tutto
o niente. Fix minimo: abilitare FSRS nel plugin, spostare le card esistenti in `/Flashcards/`,
fare review daily da Dashboard.

---

## Next actions

- [ ] Abilita FSRS in Obsidian Spaced Repetition (Settings → Algorithm)
- [ ] Sposta `Flashcards/**` nel formato corretto per il plugin
- [ ] Aggiungi widget review al Dashboard

---

## Consolidamento

> **Cecilia consiglia:** estendi [[flashcard-design]] con la sezione algoritmo (FSRS > SM-2),
> o crea nota standalone `spaced-repetition-science.md` se la profondità lo giustifica.
> La nota attuale è densa — standalone è più pulita.

- [ ] Extend [[flashcard-design]] — aggiungi sezione algoritmo
- [ ] Decompose in note atomiche: `sm2-algorithm`, `fsrs-algorithm`, `forgetting-curve`
- [ ] Nuova standalone `spaced-repetition-science.md` ← **raccomandato**

→ Quando pronto: `consolida 2026-05-10-studio-spaced-repetition`
