---
title: "Obsidian — Workflow Operativo: Daily Notes, Bases, Templater, AI"
date: 2026-04-27
status: consolidated
domain: learning
subtopic: obsidian
topic: "obsidian workflow"
tags: [learning/obsidian, pkm, workflow]
source: "NotebookLM — obsidian-sources dataset"
related: ["[[Obsidian — Map of Content]]", "[[obsidian-moc-strategy]]", "[[obsidian-architettura-vault]]"]
flashcards: false
---

## Daily Notes — Layer di cattura senza attrito

La **nota giornaliera** è il driver operativo del sistema: uno spazio per il "brain dump" rapido che evita di frammentare l'attenzione durante il lavoro profondo.

**Principio chiave:** non sprecare tempo a categorizzare o taggare durante la cattura. Butta tutto nella Daily Note. L'organizzazione avviene dopo, non durante.

### Timeline Arc
Legando ogni pensiero a una coordinata temporale (la data), si risolve il problema delle note orfane: ogni idea ha un contesto storico. La MOC o nota permanente viene creata solo durante la revisione — non al momento della cattura.

Plugin utili: `Periodic Notes` + `Calendar` per automatizzare la creazione delle daily notes.

---

## Roll-up — Knowledge Ingesting Process (Revisione Ciclica)

La vera conoscenza non nasce dalla cattura, ma dal processo di **distillazione periodica**:

```
Daily Notes (cattura grezza)
    ↓ revisione settimanale/mensile
Note Permanenti (concetti consolidati)
    ↓ quando il tema è denso
MOC (indice tematico)
```

In questa fase le idee "si scontrano e interagiscono" — si elimina il rumore, si consolidano le sintesi. Senza questo ciclo, il vault diventa un accumulatore passivo invece di un generatore di insight.

**Frequenza consigliata:** revisione settimanale per estrarre permanenti, mensile per aggiornare le MOC.

---

## Templater — Coerenza strutturale automatica

Il plugin **Templater** automatizza la creazione di note con struttura predefinita. Ogni nota nasce con:
- Frontmatter corretto (tags, domain, status)
- Link alla MOC di riferimento
- Sezioni standard (Concetto, Perché è importante, Come si applica)

**Effetto:** non devi decidere la struttura ogni volta → focus sul contenuto. La coerenza formale aumenta esponenzialmente la velocità di recupero futuro.

Senza template → ogni nota è diversa → ricerca e Dataview diventano inaffidabili.

---

## Obsidian Bases — Database nativo (feature recente)

**Bases** è l'evoluzione nativa oltre Dataview: trasforma le Properties del vault in un vero database locale.

| Feature | Bases | Dataview |
|---------|-------|---------|
| Tipo | Nativo (built-in) | Plugin community |
| Viste | Table, Cards, Lista | Solo tabelle/liste |
| Formule | Sì (date, calcoli) | Query DQL |
| Performance | Ottimizzata | Può laggare su vault grandi |

**Uso pratico:**
- Tracciare stato lettura libri: `status = "in-lettura"` → vista cards automatica
- Calcolare progressi: `date(today) - date(started)` per monitorare velocità apprendimento
- Gestire task your-use-case: filtrare per priorità, scadenza, categoria

I dati rimangono in Markdown locale — non dipendi da servizi esterni.

---

## Cartelle per AI e Ricerca Semantica

Nonostante la filosofia "folderless", le cartelle sono essenziali per l'integrazione con AI locali (LLM):

**Perché le cartelle aiutano l'AI:**
- Permettono di puntare l'LLM su segmenti specifici: *"Riassumi solo /Journal dell'ultimo mese"*
- Forniscono isolamento semantico per motori di ricerca (es. Omnisearch, backend Rust)
- Senza cartelle, l'AI deve scansionare tutto il vault per ogni query → lento e impreciso

**Regola:** le cartelle non sono gerarchie rigide di organizzazione — sono **confini semantici** per gli strumenti di ricerca e AI.

Struttura consigliata con AI in mente:
```
/Inbox      → cattura grezza, da processare
/Topics     → conoscenza elaborata per argomento
/Reference  → fonti esterne, sintesi
/Journal    → daily notes e log
/MOC        → mappe tematiche
```

## Connected to
[[Obsidian — Map of Content]] | [[obsidian-moc-strategy]] | [[obsidian-architettura-vault]] | [[obsidian-link-tag-folder-strategy]] | [[your-energy]]
