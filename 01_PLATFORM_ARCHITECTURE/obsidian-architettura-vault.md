---
title: "Obsidian — Architettura Vault e Graph Engine"
date: 2026-04-27
status: consolidated
domain: learning
subtopic: obsidian
topic: "obsidian internals"
tags: [learning/obsidian, pkm, graph]
source: "NotebookLM — obsidian-sources dataset"
related: ["[[Obsidian — Map of Content]]", "[[obsidian-sources]]", "[[pipeline-ricerca-fonti]]"]
flashcards: false
---

## Concetto

Un vault Obsidian è una cartella locale sul tuo computer. Nessun cloud, nessun database proprietario — solo file `.md` standard apribili con qualsiasi editor. Dentro ogni vault c'è una cartella nascosta `.obsidian/` che contiene tutta la configurazione: plugin, temi, keybinding, stato dell'app.

Il grafo non è salvato da nessuna parte: viene ricostruito dinamicamente ogni volta leggendo i `[[wikilink]]` dentro i file.

## Struttura interna

```
vault/
├── .obsidian/          ← motore: plugin, temi, config, stato UI
├── Note1.md
├── Note2.md
└── subfolder/
```

**File `.md`:** plain text, sintassi Markdown standard. Interoperabili con VS Code, Notepad, qualsiasi editor.

**Frontmatter:** blocco YAML all'inizio del file. Definisce metadati strutturati (tag, alias, date, custom fields) senza toccare il corpo del testo.

```yaml
---
title: "Esempio"
tags: [tag1, tag2]
date: 2026-04-27
---
```

## Topologia delle reti (modello Baran, 1964)

Tre modelli applicabili a qualsiasi vault:

| Modello | Struttura | Flessibilità | Navigabilità | Limite |
|---------|-----------|-------------|--------------|--------|
| **Centralizzato** | Tutto converge in un indice unico | Bassa | Bassa (imbuto) | Collo di bottiglia al centro |
| **Distribuito** | Nessun indice, solo link diretti | Altissima | Difficile (caotico) | Impossibile orientarsi a scala |
| **Decentralizzato (MOC)** | Più hub locali come fari | Alta | Ottima (landmark) | Richiede manutenzione MOC |

Il modello decentralizzato è l'unico che scala: libertà di una rete distribuita + navigabilità di una gerarchia.

## Come viene costruito il grafo

Ogni nota = **nodo**. Ogni `[[wikilink]]` = **edge** (arco bidirezionale).

- I link sono bidirezionali: Obsidian crea automaticamente i **backlink** (link in entrata) senza che tu li scriva esplicitamente
- Anche i **tag** funzionano come nodi virtuali (senza file fisico associato) se filtrati nella graph view
- Il grafo non esiste come struttura dati persistente — viene calcolato al volo dal contenuto dei file

## Algoritmo Force-Directed

Obsidian usa un **force-directed graph drawing** (fisica simulata in real-time):

| Forza | Meccanismo | Effetto |
|-------|------------|---------|
| **Attrazione** | I link agiscono come molle | Nodi collegati si avvicinano |
| **Repulsione** | Tutti i nodi si respingono (legge di Coulomb) | Evita sovrapposizioni visive |

L'algoritmo itera continuamente fino all'equilibrio → per questo il grafo è interattivo e "tremolante" quando muovi un nodo.

L'obiettivo dell'algoritmo è minimizzare l'energia totale del sistema — non ha un punto finale definito, itera finché il layout è "stabile abbastanza".

**Parametri configurabili (sezione Forces):**

| Parametro | Effetto |
|-----------|---------|
| `Link force` | Intensità attrazione tra nodi collegati — valori alti rendono i cluster più compatti |
| `Repel force` | Intensità repulsione tra tutti i nodi — valori alti allargano il grafo |
| `Center force` | Attrazione gravitazionale verso il centro — condensa tutto verso il centro schermo |
| `Link distance` | Distanza di riposo preferenziale tra nodi collegati |

**Effetto pratico:** note densamente interconnesse formano cluster spontanei — argomenti correlati si raggruppano senza che tu debba organizzarli manualmente.

## Goldilocks Zone — profondità ottimale del Local Graph

| Depth | Cosa mostra | Utilità |
|-------|-------------|---------|
| 1 | Solo i link diretti della nota | Ridondante (già visibile nel testo) |
| **2-3** | **Connessioni di secondo e terzo ordine** | **Zona ottimale — rivela pattern non ovvi** |
| 4+ | Tutto ciò che è lontanamente collegato | Rumore visivo indistinguibile |

Impostazione consigliata per uso quotidiano: **Depth 2**.

## Grafo Globale vs Grafo Locale

| | Globale | Locale |
|-|---------|--------|
| **Scope** | Tutto il vault | Solo la nota aperta |
| **Uso** | Panoramica, isole, cluster | Navigazione contestuale |
| **Profondità** | — | Configurabile (1, 2, 3 livelli) |

## Performance e Limiti su Vault Grandi

Oltre le ~1.000 note, il **Grafo Globale diventa un problema**:

| Soglia | Sintomo |
|--------|---------|
| ~1.000 note | Rallentamenti evidenti nel grafo globale |
| **~3.000 note** | **Navigazione visiva + browsing manuale diventano impossibili — efficienza solo da ricerca + link strutturati** |
| ~8.000 note (link densi) | Build del grafo >10 minuti, scroll/zoom impossibili |
| 10.000-50.000 note | Grafo globale inutilizzabile |

**Cause tecniche:**
- Il calcolo force-directed pesa su **un singolo core CPU** (non è parallelizzabile facilmente)
- Ogni nodo e arco viene renderizzato fisicamente in real-time

**Workaround:**
- Forzare accelerazione hardware GPU per il processo Obsidian a livello OS
- **Strategia power user:** disabilitare il Grafo Globale e usare solo il **Local Graph**
- **Mobile**: creare un profilo leggero (`.obsidian_mobile`) escludendo plugin pesanti come Dataview e Omnisearch — riservare la potenza analitica al desktop. Startup lento su mobile = troppi plugin attivi (renderizza solo i link della nota attiva fino alla profondità scelta) — rimane istantaneo anche su vault enormi

## Come si applica

Per your-use-case / Second Brain: la qualità del grafo dipende direttamente dalla qualità dei `[[wikilink]]`. Note senza link = nodi isolati = isole invisibili nel grafo. Ogni nota salvata qui deve avere almeno un link a una nota esistente.

L'algoritmo force-directed significa che se crei cluster di note su your-use-case, Obsidian le raggrupperà automaticamente nel grafo — senza folder o tag aggiuntivi.

## Connected to
[[Obsidian — Map of Content]] | [[pipeline-ricerca-fonti]] | [[obsidian-sources]] | [[your-mental-models]]
