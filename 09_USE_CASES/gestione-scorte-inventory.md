---
title: "Gestione delle Scorte e Inventory Management"
date: 2026-05-06
status: consolidated
domain: business
subtopic: operations
topic: "Ottimizzazione delle scorte, magazzino, acquisti"
tags: [business/operations, magazzino, acquisti, lean]
source: "Corso Logistica Industriale — Università [USER] II"
source_url: ""
aliases: ["EOQ", "inventory", "scorte", "magazzino", "riordino", "stock management"]
related: ["[[lean-operations-wcm]]", "[[marketplace-daily-ops]]", "[[marketplace-intake-flow]]"]
flashcards: false
---

## Concetto

Gestire le scorte significa trovare l'equilibrio tra due costi opposti: il costo di avere troppo stock (capitale immobilizzato, spazio, rischio obsolescenza) e il costo di avere troppo poco (vendite perse, clienti delusi, stockout). Il modello EOQ e i suoi derivati danno una risposta matematica a "quanto comprare" e "quando riordinare".

## Perché è importante

Per your-use-case: ogni capo in magazzino non ancora venduto è capitale fermo. Comprare troppo di una categoria rallenta la rotazione e blocca liquidità. Comprare troppo poco significa perdere opportunità di sourcing. La gestione scorte è la leva operativa più diretta sulla liquidità del business.

---

## Classificazione dei costi delle scorte

| Tipo di costo | Esempi | Comportamento |
|---------------|--------|---------------|
| **Costo di acquisto** | Prezzo pagato per il capo | Fisso per unità |
| **Costo di mantenimento** | Spazio, assicurazione, capitale immobilizzato | Proporzionale allo stock medio |
| **Costo di ordinazione** | Tempo per sourcing, trasporto, ispezione | Fisso per ogni ordine |
| **Costo di stockout** | Vendite perse, cliente insoddisfatto | Proporzionale alla domanda non servita |

---

## Modello EOQ — Economic Order Quantity

La quantità ottimale da ordinare che minimizza la somma di costi di mantenimento + costi di ordinazione.

```
EOQ = √(2 × D × K / h)
```
- **D** = domanda annuale (unità)
- **K** = costo fisso per ordine (€)
- **h** = costo di mantenimento per unità per anno (€)

**Logica**: ordini grandi → meno ordini → costi ordinazione bassi → ma stock medio alto → costi mantenimento alti. L'EOQ trova il punto di minimo.

**Applicato a your-use-case** — esempio ragionamento:
- Se sourci 50 capi al mese e ogni sessione di sourcing costa 3 ore di lavoro → K = valore di quelle ore
- Il costo di mantenimento include capitale immobilizzato (costo capo × tasso opportunità) + spazio
- L'EOQ ti dice se conviene fare 1 sessione grossa/mese o 2 sessioni piccole

---

## Punto di Riordino (Reorder Point)

Quando avviare un nuovo ordine, considerando il lead time di fornitura.

```
ROP = domanda media giornaliera × lead time (giorni) + scorta di sicurezza
```

**Scorta di sicurezza**: buffer per coprire variabilità della domanda e del lead time. Più alta l'incertezza, più alta la scorta di sicurezza richiesta.

---

## Classificazione ABC delle scorte

Pareto applicato all'inventario: non tutto lo stock merita la stessa attenzione.

| Classe | % articoli | % valore | Gestione |
|--------|-----------|----------|---------|
| **A** | 10-20% | 70-80% | Controllo frequente, scorte basse, riordino preciso |
| **B** | 20-30% | 15-20% | Controllo periodico |
| **C** | 50-70% | 5-10% | Controllo minimo, ordini grandi poco frequenti |

**Applicato a your-use-case**:
- Classe A: capi archive, designer, alta rotazione → monitoraggio continuo, pricing dinamico
- Classe B: capi mid-tier con buona domanda
- Classe C: capi generici, commodity → listing automatico, prezzi bassi fissi

---

## Rotazione delle Scorte (Inventory Turnover)

```
Rotazione = Costo del venduto / Scorte medie
```

Indica quante volte l'anno viene "svuotato e riempito" il magazzino.

- **Alta rotazione** = buona efficienza, poco capitale immobilizzato, capi freschi
- **Bassa rotazione** = stock fermo, liquidità bloccata, rischio obsolescenza

Per your-use-case: un capo che non vende dopo 60-90 giorni va rivalutato (prezzo troppo alto? foto scarsa? listing errato?).

**Days Sales of Inventory (DSI)**:
```
DSI = 365 / Rotazione
```
Quanti giorni in media un capo rimane in magazzino prima di essere venduto.

---

## MRP — Material Requirements Planning

Pianificazione fabbisogni materiali basata sulla domanda prevista. Risponde a:
- **Cosa** devo comprare?
- **Quanto**?
- **Quando**?

Parte dalla domanda futura (forecast) e "esplode" i fabbisogni a ritroso, tenendo conto dei lead time e delle scorte esistenti. Per your-use-case SaaS, il principio si applica alla pianificazione delle sessioni di sourcing: partire dal target di listing/mese e calcolare quanto stock serve acquisire, con quanto anticipo.

---

## Layout e parametri del magazzino

**Criteri di assegnazione delle ubicazioni**:
- **Frequenza di prelievo** (fast mover vicino all'uscita)
- **Raggruppamento per famiglia** (stesso brand/categoria insieme)
- **FIFO** (First In First Out): i capi più vecchi davanti, i nuovi dietro → riduce obsolescenza

**Parametri prestazionali chiave**:
- **Accuratezza inventario**: % articoli con posizione e quantità corrette nel sistema
- **Tempo di prelievo**: tempo per trovare e preparare un ordine
- **Densità di stoccaggio**: unità stoccate per m²

---

## Come si applica

**Per your-use-case magazzino fisico**:
- Classificazione ABC dei capi per valore/rotazione → capi A sempre a portata, C in fondo
- Definire un "punto di riordino" per le categorie più vendute: quando scendo sotto X pezzi di una categoria, pianifica sourcing
- Monitorare DSI per categoria: se una categoria supera 90 giorni → problema di pricing o di domanda

**Per your-use-case SaaS**:
- I clienti del SaaS sono loro stessi gestori di magazzino → il prodotto deve aiutarli con classificazione ABC automatica e alert di rotazione bassa
- La feature "Stock Health" (capi fermi >60gg) è un'applicazione diretta di questi concetti

## Connected to

[[lean-operations-wcm]] | [[marketplace-daily-ops]] | [[marketplace-intake-flow]] | [[marketplace-unit-economics]]
