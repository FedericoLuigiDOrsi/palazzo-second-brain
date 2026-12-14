---
title: "Obsidian Templater — Template Avanzati con Logica"
date: 2026-04-28
status: consolidated
domain: learning
subtopic: obsidian
topic: "obsidian PKM"
tags: [learning/obsidian, pkm]
source: "Documentazione Templater plugin"
source_url: "https://silentvoid13.github.io/Templater/"
aliases: ["templater", "obsidian templater"]
related: ["[[obsidian-architettura-vault]]", "[[obsidian-workflow-operations]]", "[[Obsidian — Map of Content]]"]
flashcards: false
---

## Concetto

Templater è un plugin Obsidian che estende i template nativi con variabili dinamiche, logica JavaScript, e funzioni di sistema. Mentre i template nativi inseriscono testo statico, Templater può calcolare la data corrente, chiedere input all'utente, eseguire script, e modificare il file creato in base al contesto. È lo strumento per standardizzare la creazione di note senza inserire dati a mano.

## Variabili utili per il vault

```js
2026-05-09          // data odierna
20-ore-competenza                       // titolo del file
null  // input utente
Topics/personal/stack               // cartella del file
```

## Template pratico per nuova nota Topics

```markdown
---
title: "null"
date: 2026-05-09
status: consolidated
domain: null
topic: ""
tags: []
source: ""
source_url: ""
aliases: []
related: []
flashcards: false
---

## Concetto

## Perché è importante

## Come si applica

## Connected to
```

## Configurazione

1. Community Plugins → installa "Templater"
2. Settings → Templater → Template folder: `_templates`
3. Abilitare "Trigger Templater on new file creation" per applicare template automaticamente
4. Assegnare hotkey (es. `Ctrl+T`) per inserire template da menu

## Connected to

[[obsidian-architettura-vault]] | [[obsidian-workflow-operations]] | [[Obsidian — Map of Content]]
