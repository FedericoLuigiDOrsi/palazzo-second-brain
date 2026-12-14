---
title: "Obsidian — Link, Tag, Folder: Strategia e Ottimizzazione Grafo"
date: 2026-04-27
status: consolidated
domain: learning
subtopic: obsidian
topic: "obsidian PKM strategy"
tags: [learning/obsidian, pkm, graph]
source: "NotebookLM — obsidian-sources dataset"
related: ["[[Obsidian — Map of Content]]", "[[obsidian-architettura-vault]]", "[[obsidian-sources]]"]
flashcards: false
---

## Tre strumenti, tre logiche diverse

| Strumento | Collega | Limite | Auto-update |
|-----------|---------|--------|-------------|
| `[[wikilink]]` | Nota → Nota specifica | Nessuno | ✅ Sì (auto-refactoring) |
| `#tag` | Nota → Categoria astratta | Nessun file fisico | ❌ No (trova-e-sostituisci manuale) |
| Folder | Nota → Contenitore | Una sola cartella per nota | ✅ Sì (file system) |

## Wikilink — Dettagli chiave

- **Auto-refactoring**: rinominare un file aggiorna automaticamente tutti i `[[link]]` che lo puntano in tutto il vault
- Cliccare su un link inesistente **crea la nota al volo**
- **Unlinked mentions**: Obsidian mostra dove il titolo di una nota appare nel testo di altri file anche senza link esplicito — utile per trovare connessioni implicite

## Tag — Dettagli chiave

- Supportano **gerarchia**: `#argomento/sotto-argomento`
- **Non si aggiornano automaticamente**: rinominare un tag richiede plugin di terze parti o trova-e-sostituisci manuale su tutto il vault (rischioso)
- Attivare i tag nel graph view li mostra come nodi virtuali — ma i tag di "stato" diventano buchi neri (vedi sotto)

## Folder — Dettagli chiave

- Tassonomia rigida e gerarchica, esattamente come un file system tradizionale
- **Limite hard**: una nota può esistere in una sola cartella alla volta
- Ottimale per archiviazione in blocco (es. tutto il progetto X in una cartella)

---

## Quando usare cosa

| Strumento | Usalo per | Evitalo per |
|-----------|-----------|-------------|
| **Folder** | Progetti con fine chiara, archiviazione in blocco | Organizzare la conoscenza (troppo rigido) |
| **Tag** | Stati trasversali (`#todo`, `#bozza`, `#q1-2025`), tipologie (`#libro`, `#meeting`) | Relazioni tra idee specifiche |
| **Link `[[]]`** | PKM: mappare relazioni tra concetti, note che approfondiscono altre note | Concetti periferici (usa soft link) |

---

## 4 Strategie per un grafo pulito

### 1. Evita l'over-linking
Linkare ogni parola crea **hub giganteschi senza significato** che distorcono il layout force-directed. Regola: linka solo quando il concetto di destinazione **approfondisce genuinamente** l'argomento della nota corrente.

Per concetti periferici usa un **soft link**: scrivi la parola senza `[[]]`, o usa un simbolo convenzionale (es. `°concetto`) per segnalare l'esistenza senza inquinare il grafo. Le unlinked mentions permettono comunque di trovare le connessioni.

### 2. Usa le MOC come punti di riferimento
Le MOC (Maps of Content) sono **note-indice di ordine superiore** che raggruppano link tematici con contesto (spiegano *perché* le note sono collegate, non solo elencano link).

Nel grafo, le MOC diventano spontaneamente **hub centrali visivi** attorno a cui si organizzano cluster puliti — riducono la necessità di folder profondi e rendono la navigazione molto più intuitiva.

### 3. Nascondi i tag di stato dal grafo
Tag come `#todo`, `#bozza`, `#persona` — se abilitati nella graph view — diventano **"buchi neri"**: nodi che attraggono centinaia di file non correlati, distruggendo il layout force-directed.

Regola: nel graph filter, mostra solo tag che rappresentano **argomenti/concetti** (es. `#machine-learning`), non stati operativi.

### 4. Usa il Local Graph sopra ~1.000 note
Oltre questa soglia il Grafo Globale diventa denso e poco navigabile. Il **Local Graph a profondità 2-3** mostra solo i concetti attorno alla nota attiva — scopre connessioni che nel grafo globale si perderebbero nel rumore.

---

## Come si applica (your-use-case / Second Brain)

- Le note di questo vault usano **link `[[]]`** per la conoscenza, **tag** solo per stato (`nuovo`, `da-approfondire`) e dominio (`tech`, `business`)
- Ogni MOC in `/MOC/` è un hub tematico — dovrebbe avere molti link in entrata da note di `/Topics/`
- Non linkare concetti generici come "markdown" o "YAML" — usare soft link o lasciare non linkato

## Connected to
[[Obsidian — Map of Content]] | [[obsidian-architettura-vault]] | [[obsidian-sources]] | [[pipeline-ricerca-fonti]]
