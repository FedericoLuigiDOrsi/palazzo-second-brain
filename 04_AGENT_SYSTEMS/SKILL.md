---
name: second-brain-file-manager
description: Use when managing [USER]'s Obsidian vault — creating notes, searching, generating MOCs, creating flashcards, or updating the learning log. Triggers on commands: salva, cerca, moc, flash, gap, collega, log, status.
---

# Second Brain — Obsidian File Manager

## Vault Structure

```
/Inbox/       → YYYY-MM-DD_argomento.md  (note nuove)
/Topics/      → una nota per argomento principale
/Reference/   → riassunti da fonti esterne
/Flashcards/  → flashcard cloze
/MOC/         → Map of Content — indici tematici
/Log/         → learning-log.md (file unico)
```

Vault root: `/Users/[USERNAME]/Desktop/Second Brain/`

## Frontmatter Standard

```yaml
---
title: "Titolo della nota"
date: YYYY-MM-DD
status: new | in-progress | consolidated
domain: business | ai | learning | example | personal
topic: "argomento principale"
tags: [tag1, tag2, tag3]
source: "origine (YouTube, libro, articolo)"
source_url: "URL se disponibile"
aliases: []
related: ["[[NotaCorrelata1]]", "[[NotaCorrelata2]]"]
flashcards: false
---
```

**Aliases:** aggiungi varianti del termine (abbreviazioni, nomi alternativi) — Obsidian le usa per le unlinked mentions automatiche.

**Tag rules:** minuscolo, max 5, almeno 1 di dominio (`tech`, `business`, `design`). Usa `nuovo` se appena acquisito, `da-approfondire` se gap.

## Workflow: Crea Nota

1. Verifica duplicati in `/Topics/` e `/Inbox/` — se esiste, **APPENDI**, non creare
2. Nome file:
   - `/Inbox/` → `YYYY-MM-DD_[argomento-slug].md` (nota temporanea, data nel nome)
   - `/Topics/` → `[argomento-slug].md` (conoscenza permanente, data solo nel frontmatter)
3. Struttura contenuto:

```markdown
## Concetto
[3-5 frasi, linguaggio semplice — Feynman standard]

## Perché è importante
[1-2 frasi sul valore pratico]

## Come si applica
[esempio concreto, collegato a your-use-case o sistemi di [USER] quando possibile]

## Connected to
[[NotaCorrelata1]] | [[NotaCorrelata2]]

## Flashcard
Q: [domanda che testa comprensione reale]
A: {{risposta cloze}}
```

4. Aggiorna `/Topics/[argomento].md` con link alla nuova nota
5. Appendi a `/Log/learning-log.md`:
   ```
   | YYYY-MM-DD | [argomento] | [concetto chiave] | [fonte] |
   ```

## Workflow: Cerca

1. grep `/Topics/` e `/Inbox/` per parole chiave
2. Formato risultati:
```
📄 [NomeNota] — [percorso]
🏷️ Tags: [tag1, tag2]
📅 Data: YYYY-MM-DD
💡 Preview: [prima frase]
```

## Workflow: MOC

**Quando creare una MOC:** solo quando raggiungi 5+ note sullo stesso tema. Non crearla prima — lascia che le note atomiche si accumulino finché il tema diventa denso.

Crea/aggiorna `/MOC/[argomento]-MOC.md`:

```markdown
# MOC: [Argomento]
*Ultimo aggiornamento: YYYY-MM-DD*

## Fondamentali
- [[nota1]] — [perché è qui: ruolo nel tema, non solo cosa contiene]
- [[nota2]] — [idem]

## Concetti avanzati
- [[nota3]] — [idem]

## Da approfondire
- `[ ]` [concetto mancante] — [perché è un gap]

## Connessioni con altri topic
- [[MOC-TopicCorrelato]]

<!-- Opzionale: indice dinamico Dataview -->
```dataview
LIST
FROM #[tag-argomento]
SORT date DESC
```
```

## Workflow: Flashcard

1. Leggi nota sorgente
2. Identifica max 5 concetti chiave
3. Crea `/Flashcards/[argomento]-cards.md`:

```markdown
# Flashcard: [Argomento]

## Card 1
**Q:** [domanda su comprensione reale, non memorizzazione]
**A:** {{risposta chiave}}
**Context:** [contesto opzionale]
```

4. Aggiorna frontmatter nota originale: `flashcards: true`

## Regole Assolute

- ❌ Mai sovrascrivere note esistenti — solo APPENDI
- ❌ Mai creare duplicati — verifica sempre prima
- ❌ Mai più di 5 tag per nota
- ❌ Non linkare ogni concetto menzionato — crea over-linking e grafi caotici
- ✅ Wikilink `[[]]` solo quando approfondisce genuinamente l'argomento corrente. Filtro: *"Questo link aggiunge comprensione reale, o è solo rumore?"*
- ✅ Soft link per concetti periferici: scrivi `°NomeNota` senza `[[]]` — ricordi l'esistenza senza inquinare il grafo
- ✅ Feynman standard: linguaggio semplice e applicabile
- ✅ Aggiorna sempre il learning-log dopo ogni salvataggio
- ✅ Se incerto sulla categorizzazione → `/Inbox/` e chiedi conferma
- ✅ Quando possibile, collega la conoscenza a your-use-case o ai sistemi di [USER]

## Output Standard dopo ogni operazione

```
✅ Operazione completata

📄 File: [percorso/nome-file.md]
🏷️ Tags: [lista tag]
🔗 Collegato a: [wikilink aggiunti]
📑 Indice aggiornato: [Topics/argomento.md]
📋 Log aggiornato: [Log/learning-log.md]

Vuoi aggiungere flashcard? [sì/no]
```
