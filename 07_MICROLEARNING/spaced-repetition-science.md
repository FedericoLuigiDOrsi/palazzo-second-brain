---
title: "Spaced Repetition — Fondamenti Scientifici"
date: 2026-05-08
status: in-progress
domain: learning
subtopic: cognizione
topic: "learning science"
tags: [learning/cognizione, nuovo]
source: "NotebookLM (35 fonti: Bjork, Dunlosky, Stickgold, Matuschak)"
source_url: ""
aliases: ["SR scienza", "retrieval practice", "desirable difficulties"]
related: ["[[obsidian-spaced-repetition]]", "[[flashcard-design]]", "[[20-ore-competenza]]"]
flashcards: false
---

## Concetto

La spaced repetition funziona perché sfrutta tre meccanismi biologici reali: la curva dell'oblio, il retrieval come modificatore attivo della memoria, e il consolidamento notturno. Non è solo "ripetere a intervalli" — è ingegnerizzare le condizioni in cui il cervello costruisce memoria duratura.

## Perché è importante

La maggior parte delle tecniche di studio (rilettura, evidenziazione) genera **fluency illusion**: ti sembra di sapere perché riconosci il materiale, non perché lo padroneggi. Il risultato è studio che non resta. SR elimina questo problema sistematicamente.

## I tre pilastri

### 1. Desirable Difficulties (Bjork, 1994)
Le condizioni che rallentano l'apprendimento apparente **migliorano** la ritenzione reale. Questo è controintuitivo ma empirico: più è faticoso recuperare un ricordo, più quella fatica lo rinforza. La pratica massiva sembra più efficace perché "sembra più facile" — è l'illusione da combattere.

**Retrieval Strength ≠ Storage Strength**
- **Retrieval Strength**: quanto è facile richiamare qualcosa *adesso* (dipende da contesto, recenza, familiarità)
- **Storage Strength**: quanto è durevole la traccia mnemonica a lungo termine
- Confondere le due è il principale errore di metamemoria: fluency oggi ≠ ricordo domani

### 2. Il recupero come modificatore (non come test)
Ogni atto di richiamo attivo **altera** la traccia mnemonica — non la verifica solo. Richiamare qualcosa lo rende più stabile e più accessibile in futuro. Il testing non è valutazione: è apprendimento.

Dunlosky et al. (2013) classifica **Practice Testing** e **Distributed Practice** come tecniche ad **alta utilità**. Rilettura ed evidenziazione: bassa utilità. Non è un'opinione, è una meta-analisi su decenni di ricerca.

### 3. Consolidamento biologico (Stickgold & Walker, 2007)
La SR pianta lo stimolo — il cervello consolida nel sonno.

**Sequenza obbligatoria:**
1. **Stabilizzazione** (6h di veglia post-studio): il ricordo diventa resistente alle interferenze
2. **Enhancement** (solo durante sonno REM/SWS): la performance migliora senza ulteriore pratica
3. **Integrazione**: il ricordo episodico diventa semantico, indipendente dall'ippocampo

**Avviso critico — riconsolidazione**: ogni review rimette la memoria in stato **labile**. Se dopo una sessione di review c'è privazione di sonno, la traccia si degrada invece di rinforzarsi. Il sonno non è opzionale — è la fase finale del workflow.

## Quando SR non funziona

SR è ottimizzata per **item-specific processing** (fatti atomici, vocabolario, procedure discrete). Fallisce su:

| Tipo conoscenza | Efficacia SR | Perché |
|-----------------|-------------|--------|
| Fatti, lessico, formule | Alta | Si presta all'atomizzazione |
| Procedure tecniche | Moderata | Richiede pratica fisica variata |
| Comprensione complessa | Bassa | Atomizzare perde la visione d'insieme |
| Sintesi e relazioni tra concetti | Bassa | Serve elaborazione relazionale, non recupero di item |

**Failure mode principale — cue-dependency**: se le card sono sempre nello stesso contesto (stesso software, stessa interfaccia), la memoria diventa dipendente da quel contesto e collassa in situazioni diverse.

**Fix**: **Interleaving** — mescolare card di topic diversi nella stessa sessione forza il cervello a *scegliere* la strategia giusta invece di applicarla meccanicamente.

## Come si applica

**A your-use-case**: quando imparo un nuovo concetto operativo (pricing logic, algoritmo your-marketplace, configurazione n8n), la SR serve per i **fatti atomici e le procedure critiche**. Per la comprensione sistemica (come funziona il mercato vintage, come progettare un workflow), serve elaborazione relazionale (mappe, connessioni tra note) — non card.

**Regola pratica**: se un concetto risponde al test "So What?" (ha impatto diretto sul lavoro), vale una card. Se è solo interessante, probabilmente no.

## Connected to

[[obsidian-spaced-repetition]] | [[flashcard-design]] | [[20-ore-competenza]] | [[generation-effect]] | [[notetaking-science]] | [[dual-coding]] | [[your-mental-models]]