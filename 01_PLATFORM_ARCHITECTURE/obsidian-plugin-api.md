---
title: "Obsidian — Plugin API, Sviluppo e Sicurezza"
date: 2026-04-27
status: consolidated
domain: learning
subtopic: obsidian
topic: "obsidian plugin development"
tags: [learning/obsidian, plugin-dev]
source: "NotebookLM — obsidian-sources dataset"
related: ["[[Obsidian — Map of Content]]", "[[obsidian-architettura-vault]]", "[[obsidian-workflow-operations]]"]
flashcards: false
---

## Architettura API — Oggetto globale `App`

L'accesso all'intero vault avviene attraverso l'oggetto globale `App`, che espone tre moduli principali:

| Modulo | Cosa controlla | Uso tipico |
|--------|---------------|------------|
| `app.vault` | File system del vault (lettura, scrittura, creazione file) | Leggere/scrivere note `.md` |
| `app.workspace` | Interfaccia utente (pannelli, foglie, viste attive) | Aprire note, gestire layout |
| `app.metadataCache` | Indice dei metadati (frontmatter, link, backlink) | Leggere proprietà, seguire link tra note |

`MetadataCache` è la struttura più importante per plugin che lavorano sui link: contiene l'indice pre-compilato di tutti i wikilink e backlink del vault — non serve rileggere i file raw.

## Struttura minima di un plugin

```
plugin-folder/
├── manifest.json    ← metadati: id, name, version, minAppVersion
└── main.js          ← codice TypeScript/JavaScript compilato
```

**manifest.json** è obbligatorio — senza di esso Obsidian non riconosce il plugin.

Sviluppo consigliato in TypeScript (il repo `obsidian-api` espone i tipi ufficiali). Usa `obsidian-sample-plugin` come punto di partenza.

## Gestione eventi — memory leak trap

I plugin devono registrare e **de-registrare** correttamente gli event listener. Pattern corretto:

```typescript
// Registra evento tramite this.registerEvent()
// Obsidian lo pulisce automaticamente al disable del plugin
this.registerEvent(
  this.app.vault.on('modify', (file) => {
    // handler
  })
);

// ❌ MAI usare addEventListener direttamente senza de-registrarlo
// → memory leak quando il plugin viene disabilitato
```

Stessa regola per `setInterval`: usare `this.registerInterval()` invece di `setInterval()` raw.

## Sicurezza — rischi dei plugin community

I plugin community hanno **accesso completo al file system** del vault. Non è sandboxed.

Regole operative:
- Usare solo plugin con molte stelle, revisioni recenti e repository attivo
- **Limitare il numero di plugin attivi** — ogni plugin è un potenziale vettore di rischio e una fonte di latenza
- Non installare plugin da fonti non verificate (BRAT per beta testing aumenta il rischio)
- Tenere i plugin aggiornati (vulnerabilità note vengono patchate)

## Git — backup e version control

Obsidian non ha backup nativo. **Git è la soluzione raccomandata** per i power user:

```bash
# Setup base
cd ~/Desktop/Second\ Brain
git init
git add .
git commit -m "vault snapshot"
```

Vantaggi:
- Cronologia completa delle modifiche
- Protezione da cancellazioni accidentali
- Protezione da corruzione file durante la sincronizzazione (iCloud/Obsidian Sync)
- Possibilità di rollback a qualsiasi stato del vault

Plugin consigliato: `Obsidian Git` (auto-commit e push configurabili).

## Connected to
[[Obsidian — Map of Content]] | [[obsidian-architettura-vault]] | [[obsidian-workflow-operations]] | [[obsidian-sources]]
