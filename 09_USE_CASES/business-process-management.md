---
title: "Business Process Management — Progettare e Ottimizzare i Processi"
date: 2026-05-06
status: consolidated
domain: business
subtopic: strategia
topic: "Progettazione, analisi e ottimizzazione dei processi aziendali"
tags: [business/strategia, operations, processo, workflow, organizzazione]
source: "Corso PISO (Progettazione e Innovazione Sistemi Organizzativi) — Università [USER] II"
source_url: ""
aliases: ["BPM", "BPR", "Business Process Management", "process owner", "WBS", "RACI", "flow chart"]
related: ["[[lean-operations-wcm]]", "[[workflow-based-thinking]]", "[[marketplace-daily-ops]]", "[[ops-optimizer]]"]
flashcards: false
---

## Concetto

Il **Business Process Management (BPM)** è la gestione sistematica dei processi aziendali per migliorarne efficienza ed efficacia, tenendo conto non solo delle tecniche di mappatura ma dell'intera organizzazione: struttura, persone, cultura, sistemi. Un processo è una successione di attività collegate che trasformano un input in un output di valore per il cliente.

## Perché è importante

I problemi operativi di un'azienda sono quasi sempre problemi di processo, non di persone. Prima di automatizzare o delegare, devi sapere esattamente come funziona un flusso — chi fa cosa, in che ordine, con quali responsabilità. Per your-use-case: il flusso acquisizione → catalogazione → listing → vendita → spedizione è un processo. Mapparlo correttamente dice dove si perde tempo e dove si creano errori.

---

## BPM vs BPR — la differenza chiave

| | **BPR (Business Process Reengineering)** | **BPM (Business Process Management)** |
|---|---|---|
| Approccio | Radicale, discontinuo | Graduale, continuo |
| Chi guida | Consulenti esterni, top-down | Team interno, bottom-up + top-down |
| Obiettivo | Riprogettazione totale del processo | Miglioramento progressivo |
| Timing | Intervento una tantum | Ciclo continuo |
| Rischio | Alto (cambiamento brusco) | Basso (iterativo) |

**Quando usare BPR**: crisi, fusioni, cambio radicale di modello di business.
**Quando usare BPM**: miglioramento continuo, scaling, automazione progressiva.

**Tre livelli di intervento BPM** (da meno a più radicale):
1. **Process Management**: razionalizzazione → fix di disfunzioni evidenti
2. **Process Improvement**: riprogettazione graduale per migliorare efficienza/efficacia
3. **Business Process Reengineering**: riprogettazione totale legata alla strategia

---

## Le origini del BPM — 4 filoni

1. **Porter** (filone strategico) — catena del valore: i processi primari e di supporto determinano il vantaggio competitivo
2. **TQM** (Total Quality Management) — miglioramento continuo della qualità attraverso analisi e riprogettazione dei processi
3. **ICT** — sistemi ERP e software gestionali che integrano i processi tra reparti
4. **BPR** — Hammer e Champy: riprogettazione radicale come risposta a sfide competitive

---

## Come si descrive un processo — le 4 fasi

### Fase 1 — Scheda di Processo
Documento di sintesi che definisce:
- Nome e descrizione del processo
- Unità organizzativa responsabile
- Altre unità coinvolte
- **Utenti** (interni ed esterni) e loro esigenze
- Input del processo
- Output atteso
- Vincoli normativi
- Processi collegati (upstream/downstream)

### Fase 2 — WBS (Work Breakdown Structure)
Diagramma ad albero che scompone il processo in livelli progressivamente più dettagliati:
```
Processo principale
├── Macro-fase A
│   ├── Attività A1
│   └── Attività A2
└── Macro-fase B
    ├── Attività B1
    └── Attività B2
```

**Regole WBS**:
- Congruenza con lo scopo del processo
- Omogeneità delle attività all'interno di ogni blocco
- Zero ridondanze e sovrapposizioni
- Le sotto-attività di livello n+1 sono **sufficienti e necessarie** a realizzare l'attività n

### Fase 3 — Flow Chart (Diagramma di Flusso)
Rappresentazione visuale del flusso delle attività. Mostra:
- Sequenza delle attività e chi le esegue (per corsie/swimlane)
- Inizio e fine del processo
- Decision point (biforcazioni)
- Output intermedi

**Simboli standard**:
- Rettangolo → attività
- Rombo → decisione (sì/no)
- Ovale → inizio/fine
- Freccia → flusso

### Fase 4 — Matrice RACI (delle Responsabilità)
Matrice a doppia entrata: righe = attività, colonne = attori.

| Attività | Ruolo A | Ruolo B | Ruolo C |
|---------|---------|---------|---------|
| Attività 1 | **R** | I | C |
| Attività 2 | A | **R** | I |

- **R** — Responsible: chi esegue l'attività
- **A** — Accountable: chi approva / è responsabile del risultato
- **C** — Consulted: chi viene consultato prima
- **I** — Informed: chi viene informato dopo

**Regola**: ogni attività deve avere **esattamente 1 Accountable**. Più A = confusione. Zero A = nessun ownership.

---

## KPI di processo

Cinque categorie di indicatori per monitorare un processo:

| Categoria | Cosa misura | Esempio your-use-case |
|-----------|------------|-----------------|
| **Volume** | Quantità di lavoro | Capi catalogati/settimana |
| **Qualità** | Conformità all'output atteso | % listing senza errori |
| **Efficienza** | Risorse impiegate vs output | Minuti/capo nel flusso catalogazione |
| **Costo** | Costo per unità di output | Costo medio per listing completo |
| **Tempo/Servizio** | Velocità di risposta | Tempo da acquisizione a listing live |

**Ciclo di monitoraggio**:
1. Definisci il target
2. Misura periodicamente il valore corrente
3. Calcola lo scostamento
4. Identifica azioni correttive
5. Verifica l'esito

---

## Process Owner

Figura responsabile del processo end-to-end. Esistono due ruoli:

**Process Owner Strategico**: responsabilità globale, pianifica/organizza/controlla il processo, visione cross-funzionale.

**Process Owner Operativo**: gestisce l'avanzamento quotidiano, risolve blocchi, coordina gli attori coinvolti.

I 4 livelli di Hammer (crescente potere/responsabilità):
1. Analizza il processo e suggerisce miglioramenti (informale)
2. Ruolo esplicito, coordina per migliorare le performance
3. Budget proprio, scelta delle risorse, forte influenza
4. Manager/dirigente che decide sulla struttura e sulla strategia

---

## Strutture organizzative — Modello di Galbraith

La struttura dipende dal contesto. Regola semplice:

| Variabile | → Struttura Funzionale | → Struttura Divisionale |
|-----------|----------------------|------------------------|
| N° prodotti/mercati | Pochi | Molti |
| Tasso di innovazione | Basso | Alto |
| Economie di scala | Alte | Basse |
| Dimensioni | Piccola/nazionale | Grande/internazionale |

**Struttura funzionale**: reparti per funzione (marketing, produzione, IT…). Efficiente ma poco flessibile.

**Struttura divisionale**: reparti per prodotto/mercato/area geografica. Flessibile ma duplica risorse.

**Struttura a matrice**: ibrida. Manager funzionali + project manager. Potente ma complessa da gestire.

**Modello Meccanicistico** (ambiente stabile): gerarchico, rigido, ottimizzato per efficienza. Adatto a produzione di scala.

**Modello Organicistico** (ambiente instabile): orizzontale, adattivo, orientato all'innovazione. Adatto a startup e ambienti dinamici.

---

## Approccio olistico al BPM

Non basta ridisegnare un processo su carta. L'implementazione richiede cambiamenti su **tutte le dimensioni del sistema organizzativo**:

```
Struttura → chi riporta a chi, come sono divisi i reparti
Processi → come si svolge il lavoro
Sistemi di gestione → come si valutano/incentivano le persone
Cultura → valori condivisi, comportamenti attesi
Competenze → skillset disponibili
```

Toccare solo i processi e ignorare le persone → il processo nuovo non viene adottato.

---

## Come si applica

**Per your-use-case flusso operativo**:
1. Scheda di processo per ogni macro-flusso (acquisizione, catalogazione, listing, spedizione)
2. WBS per scomporlo in attività elementari
3. Flow chart per visualizzare chi fa cosa e dove ci sono colli di bottiglia
4. RACI per eliminare ambiguità su ownership delle attività
5. KPI di processo per monitorare throughput e qualità

**Per your-use-case SaaS**:
- Il prodotto stesso aiuta i clienti a gestire i loro processi operativi → avere chiari i concetti BPM ti permette di progettare feature che mappano il loro flusso reale (es. onboarding guidato che definisce il processo del cliente prima di configurare il tool)

## Connected to

[[lean-operations-wcm]] | [[workflow-based-thinking]] | [[marketplace-daily-ops]] | [[ops-optimizer]] | [[mckinsey-7s-organizzazione]]
