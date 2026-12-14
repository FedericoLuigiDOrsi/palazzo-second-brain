---
title: "Balanced Scorecard e Indici di Bilancio"
date: 2026-05-06
status: consolidated
domain: business
subtopic: finanza
topic: "Misurazione delle performance aziendali e analisi finanziaria"
tags: [business/finanza, kpi, strategia, controllo-gestione]
source: "Corso SCM (Sistemi di Controllo Manageriali) + EOA II — Università [USER] II"
source_url: ""
aliases: ["BSC", "Balanced Scorecard", "ROE", "ROI", "ROS", "indici di bilancio", "conto economico", "stato patrimoniale"]
related: ["[[marketplace-unit-economics]]", "[[marketplace-saas-financial-model]]", "[[framework-analisi-strategica]]"]
flashcards: false
---

## Concetto

La **Balanced Scorecard (BSC)** è un sistema di misurazione delle performance che parte dalla strategia e la traduce in obiettivi misurabili su 4 prospettive. Non è solo un cruscotto di KPI — è lo strumento che collega la visione a lungo termine con le azioni operative quotidiane.

## Perché è importante

Le metriche finanziarie da sole guardano al passato. La BSC aggiunge dimensioni forward-looking (clienti, processi, crescita) che anticipano i risultati finanziari futuri. Per your-use-case SaaS: i KPI tecnici (conversioni, churn, NPS) sono gli indicatori leading; il MRR è l'indicatore lagging.

---

## Le 4 Prospettive della BSC

```
Prospettiva Economico-Finanziaria
           ↑
Prospettiva Clienti
           ↑
Prospettiva Processi Interni
           ↑
Prospettiva Crescita e Apprendimento (base)
```

Le frecce indicano la catena causale: investire in persone/processi → migliora l'experience cliente → genera risultati finanziari.

### 1. Crescita e Apprendimento (base)
Sviluppo delle persone, innovazione, cultura. È la fondazione: senza questa prospettiva solida, le altre crollano.
- KPI tipici: competenze sviluppate, soddisfazione dipendenti, progetti R&D completati, formazione ore/persona

### 2. Processi Interni
Efficienza e qualità dei processi operativi. Come funzionano i flussi interni.
- KPI tipici: lead time, % difetti/non conformità, tempo ciclo, rotazione magazzino, tempo evasione ordini

### 3. Clienti
Come i clienti percepiscono l'azienda. È il ponte tra operazioni e risultati finanziari.
- KPI tipici: Customer Satisfaction (CSAT), NPS, Tasso di fidelizzazione (retention), churn rate, market share

### 4. Economico-Finanziaria (vertice)
I risultati economici sono la conseguenza delle tre prospettive sottostanti.
- KPI tipici: ROE, ROI, ROS, ricavi, MRR, break-even, margini

---

## BSC applicata a your-use-case SaaS

| Prospettiva | Obiettivo | KPI |
|-------------|-----------|-----|
| Crescita | Team formato su AI catalogazione | Ore formazione/mese |
| Processi | Listing time <10 min/capo | Tempo medio listing |
| Processi | Error rate descrizioni <5% | % listing con errori |
| Clienti | Retention alta | Logo churn <3%/mese |
| Clienti | Soddisfazione | NPS >40 |
| Finanziaria | Crescita ricavi | MRR M-o-M growth |
| Finanziaria | Sostenibilità | LTV:CAC >3:1 |

---

## Documenti contabili — struttura base

### Stato Patrimoniale (SP)
Fotografia dell'azienda a una data: **cosa possiede** (Attivo) vs **come è finanziata** (Passivo + Patrimonio Netto).

```
ATTIVO                          PASSIVO + PATRIMONIO NETTO
Attività correnti               Passività correnti
 - Cassa                         - Debiti fornitori
 - Crediti commerciali           - Debiti a breve termine
 - Scorte                       Passività non correnti
Attività non correnti            - Debiti a lungo termine
 - Immobili, impianti           Patrimonio Netto
 - Immateriali (brevetti)        - Capitale sociale
 - Partecipazioni                - Utili/Perdite
```

### Conto Economico (CE)
Flusso di ricavi e costi in un periodo. Dice se l'azienda **guadagna o perde** e perché.

**Riclassificazione a Margine di Contribuzione (MdC)**:
```
Ricavi netti
- Costi variabili
= MARGINE DI CONTRIBUZIONE (MdC)
- Costi fissi
= UTILE OPERATIVO (EBIT)
- Interessi passivi
= Risultato prima delle imposte (EBT)
- Imposte
= UTILE NETTO
```

**Riclassificazione a Valore Aggiunto**:
```
Ricavi - Acquisti da terzi = VALORE AGGIUNTO
```
Misura quanto "valore" l'azienda crea autonomamente vs. quanto esternalizza.

---

## Indici di Bilancio

### Redditività
| Indice | Formula | Cosa misura |
|--------|---------|-------------|
| **ROE** | Utile netto / Patrimonio netto | Rendimento per l'azionista |
| **ROI** | Risultato operativo / Capitale investito | Efficienza del capitale totale |
| **ROS** | Risultato operativo / Ricavi | Efficienza operativa (margine su vendite) |
| **ROT** | Ricavi / Capitale investito | Velocità di rotazione del capitale |

**Relazione fondamentale**: ROI = ROS × ROT
- Puoi migliorare ROI aumentando i margini (ROS) **oppure** vendendo di più con lo stesso capitale (ROT)

### Solidità Patrimoniale
| Indice | Formula | Soglia | Significato |
|--------|---------|--------|-------------|
| **IIF** (Indipendenza Finanziaria) | Patrimonio netto / Totale attivo | >0.5 ideale | Quanto sei autofinanziato |
| **IID** (Indebitamento) | Capitale di terzi / Patrimonio netto | <1 sano | Dipendenza da debiti |

IIF basso + IID alto = struttura finanziaria rischiosa, dipendente da debiti.

### Liquidità
| Indice | Formula | Soglia | Significato |
|--------|---------|--------|-------------|
| Current Ratio | Attivo corrente / Passivo corrente | >1 | Copertura debiti a breve |
| Quick Ratio | (Attivo corrente - Scorte) / Passivo corrente | >0.8 | Liquidità immediata |

---

## Break-Even Point

Il punto in cui i ricavi coprono esattamente i costi totali. Sotto → perdita. Sopra → profitto.

```
BEP (unità) = Costi Fissi / (Prezzo unitario - Costo variabile unitario)
BEP (€) = Costi Fissi / (1 - Costi variabili / Ricavi)
```

**Margine di contribuzione unitario** = Prezzo - Costo variabile
→ ogni unità venduta contribuisce di questa cifra a coprire i costi fissi.

**Applicato a your-use-case SaaS**:
- Costi fissi mensili ≈ €130 (infra) + tempo founder
- ARPU ≈ €86
- BEP operativo ≈ 2 clienti (copertura infra)
- BEP reale (incluso costo founder) ≈ 38-40 clienti

---

## Mappa Strategica (BSC avanzata)

Versione visuale della BSC che mostra le **relazioni causa-effetto** tra obiettivi delle 4 prospettive. Le frecce collegano: "se faccio X (crescita/processi) → ottengo Y (clienti) → che genera Z (finanziario)".

Utile per comunicare la strategia al team e per validare che i KPI scelti siano coerenti con la direzione.

---

## Come si applica

Per your-use-case SaaS: la BSC è lo scheletro del sistema di monitoraggio mensile. Le 4 prospettive corrispondono ai 4 layer del business: tech/team → prodotto → clienti → numeri. Quando si costruisce una dashboard, la BSC dice cosa deve esserci e perché.

Per il pitch: gli investitori leggono il bilancio (CE + SP) e gli indici (ROE, burn rate, runway). Conoscere questi strumenti significa poter rispondere alle domande senza incertezza.

## Connected to

[[marketplace-unit-economics]] | [[marketplace-saas-financial-model]] | [[framework-analisi-strategica]] | [[lean-operations-wcm]]
