---
title: "Flashcard Design — Come Scrivere Card Efficaci"
date: 2026-05-08
status: in-progress
domain: learning
subtopic: cognizione
topic: "learning science"
tags: [learning/cognizione, nuovo, obsidian]
source: "NotebookLM (Matuschak prompts essay + Dunlosky + FSRS docs)"
source_url: "https://andymatuschak.org/prompts/"
aliases: ["card writing", "prompt writing SR", "flashcard efficaci"]
related: ["[[obsidian-spaced-repetition]]", "[[spaced-repetition-science]]"]
flashcards: false
---

## Concetto

Una flashcard è un **segnale (cue)** che deve innescare un percorso di recupero specifico — non un test di memorizzazione meccanica. La qualità della card determina la qualità dell'apprendimento: card mal scritte generano l'illusione di sapere senza consolidamento reale.

## Perché è importante

Card composte o ambigue inquinano l'algoritmo FSRS: se una card contiene 3 concetti e ne dimentichi uno, l'algoritmo non può isolare quale atomo ha fallito. I 21 pesi vengono calibrati su dati sbagliati → scheduling impreciso → meno ritenzione per lo stesso tempo investito.

## Il Principio di Atomicità (Matuschak)

Ogni card deve testare **un solo concetto**. Non è solo scelta didattica — è necessità algoritmica.

❌ **Sbagliato** — card composita:
```
Q: Cos'è FSRS e in cosa differisce da SM-2?
A: FSRS usa 21 pesi e modella Difficulty/Stability/Retrievability, SM-2 usa Ease Factor fisso
```

✅ **Giusto** — due card atomiche:
```
Q: In FSRS, cosa rappresenta la "Retrievability"?
A: La probabilità di richiamare correttamente un'informazione in un dato momento

Q: Perché FSRS è più accurato di SM-2?
A: Perché ottimizza 21 pesi sui ReviewLog dell'utente invece di usare un Ease Factor fisso
```

## Le 5 Regole

**1. Formato domanda::risposta**
Usa `::` per fatti diretti, `:::` per definizioni reversibili (genera 2 card), `==testo==` per cloze.

**2. Interrogazione elaborativa — chiedi il "perché"**
Non testare il fatto, testare il meccanismo. "Perché X?" produce ritenzione molto superiore a "Cos'è X?".

❌ `Q: FSRS usa 21 pesi. A: Vero`
✅ `Q: Come vengono ottimizzati i 21 pesi di FSRS? A: Analizzando il ReviewLog storico dell'utente`

**3. Cloze deletion — ometti il concetto, non il contesto**
La parte omessa deve essere **il cuore** del concetto. Il contesto va lasciato visibile per guidare il recupero.

❌ `Il recupero è un ==modificatore della memoria== secondo ==Bjork==.`
→ troppo omesso, il cervello punta sul nome proprio invece del concetto

✅ `Secondo Bjork, l'atto del recupero è un "==modificatore della memoria==" perché altera la forza del legame neurale.`
→ il contesto guida, l'omissione testa il concetto chiave

**4. Zero "crutches" (stampelle)**
Evitare frasi identiche al testo originale: permettono recupero per riconoscimento sintattico, non per comprensione. Riformula sempre con parole tue.

**5. Autosufficienza**
La card deve contenere tutto il contesto necessario per il recupero senza consultare fonti esterne. Se leggendo la domanda non capisci di cosa parla senza memoria del contesto → riscrivila.

## Checklist prima di creare una card

- [ ] Supera il test "So What?"— ha impatto diretto sul lavoro?
- [ ] È atomica — testa un solo concetto?
- [ ] La risposta è univoca — una sola risposta corretta possibile?
- [ ] Zero crutches — nessuna frase copiata dalla fonte?
- [ ] C'è il "perché" — testa meccanismo, non solo fatto?
- [ ] Se cloze: l'omissione è il cuore, non il dettaglio?
- [ ] È autosufficiente senza contesto esterno?

## Cosa NON mettere in SR

| Includi | Escludi |
|---------|---------|
| Modelli mentali applicabili | Fatti facilmente googleabili |
| Procedure critiche (errore non ammesso) | Rilettura passiva travestita da card |
| Meccanismi causali (perché) | Concetti che richiedono sintesi (→ usare note connesse) |
| Definizioni operative | Dettagli di contorno senza impatto |

## Protocollo MVP (minimum viable)

- **Max 15-20 min/giorno** di review — oltre questa soglia la qualità del feedback degrada
- **Feedback onesto**: Again (oblio totale) / Hard (recupero faticoso) / Good (corretto con sforzo) / Easy (zero sforzo → intervallo esteso aggressivamente)
- **Non gonfiare il deck**: preferisci 50 card di alta qualità a 300 card mediocri

## Connected to

[[obsidian-spaced-repetition]] | [[spaced-repetition-science]] | [[generation-effect]] | [[notetaking-science]] | [[your-cognitive]]
