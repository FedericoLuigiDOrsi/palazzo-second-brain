---
title: "McKinsey 7S — Framework per l'Allineamento Organizzativo"
date: 2026-05-06
status: consolidated
domain: business
subtopic: strategia
topic: "Diagnosi e allineamento dell'organizzazione aziendale"
tags: [business/strategia, organizzazione, team, framework]
source: "Corso PISO (Progettazione e Innovazione Sistemi Organizzativi) — Università [USER] II"
source_url: ""
aliases: ["7S", "McKinsey 7S", "allineamento organizzativo", "change management"]
related: ["[[business-process-management]]", "[[framework-analisi-strategica]]", "[[strategic-co-pilot]]"]
flashcards: false
---

## Concetto

Il modello McKinsey 7S descrive un'organizzazione attraverso **7 variabili interdipendenti**. L'idea centrale: un'organizzazione funziona bene quando tutte e 7 le leve sono **allineate** tra loro. Se cambi una, devi verificare l'impatto su tutte le altre. Non puoi ottimizzare una singola variabile in isolamento.

## Perché è importante

È il framework più utile per diagnosticare perché un'organizzazione non funziona come dovrebbe, o per pianificare un cambiamento senza creare danni collaterali. Per your-use-case SaaS che sta scalando: ogni decisione (assumo qualcuno, cambio processo, aggiungo feature) va letta attraverso le 7S per capire cosa si porta dietro.

---

## Le 7 Variabili

```
         Strategy
            |
    Structure ——— Systems
         \       /
          \     /
     Shared Values  ← al centro di tutto
          /     \
         /       \
      Skills ——— Style
            |
           Staff
```

Le 7 leve si dividono in **Hard S** (più facili da cambiare, tangibili) e **Soft S** (più difficili, intangibili ma spesso decisive).

---

### Hard S

#### 1. Strategy (Strategia)
Il piano per creare vantaggio competitivo. Come l'azienda intende raggiungere i suoi obiettivi nel tempo.

- Domande chiave: Dove stiamo andando? Come creiamo valore rispetto ai concorrenti? Qual è il nostro posizionamento?
- **your-use-case**: strategia = costruire il SaaS verticale per il resale vintage europeo, con moat nella pipeline AI di catalogazione

#### 2. Structure (Struttura)
Come è organizzata l'azienda. Gerarchia, divisione dei ruoli, linee di riporto.

- Domande chiave: Chi riporta a chi? Come sono divise le responsabilità? Funzionale, divisionale, matriciale?
- **your-use-case early stage**: struttura piatta — founder + collaboratori specifici per funzione (tech, ops, marketing). Nessuna gerarchia formale necessaria ora.

#### 3. Systems (Sistemi)
I processi e le procedure quotidiane. Come il lavoro viene effettivamente svolto e monitorato. Include sistemi IT, metriche, workflow.

- Domande chiave: Come funzionano i processi core? Quali sistemi usiamo (n8n, Airtable, Supabase)? Come monitoriamo le performance?
- **your-use-case**: sistemi = pipeline n8n AI, Airtable per stock, your-marketplace API, dashboard KPI

---

### Soft S

#### 4. Shared Values (Valori Condivisi) — al centro
Il nucleo dell'organizzazione. Valori, cultura, principi guida che definiscono l'identità. È la variabile più difficile da cambiare e quella che influenza tutte le altre.

- Domande chiave: In cosa crediamo? Cosa guida le nostre decisioni quando le regole non dicono cosa fare?
- **your-use-case**: valori = curation > volume, autenticità > marketing vuoto, operazioni AI-first, qualità del listing come rispetto per il compratore

#### 5. Style (Stile di Leadership)
Come i manager guidano e prendono decisioni. Cultura manageriale, approccio al problem solving, stile di comunicazione.

- Domande chiave: Come si prendono le decisioni? C'è spazio per il disaccordo? Si lavora per obiettivi o per presenze?
- **your-use-case**: stile = task-based, ownership distribuita, documentazione > meeting, bias verso l'azione

#### 6. Staff (Persone)
Chi fa parte dell'organizzazione. Non solo organigramma, ma profili, motivazioni, energie disponibili.

- Domande chiave: Chi abbiamo? Di chi abbiamo bisogno? Le persone giuste sono nei ruoli giusti?
- **your-use-case**: team distribuito, ognuno con ownership chiara di un'area. Gap attuale: BD/sales per il lancio SaaS

#### 7. Skills (Competenze)
Le capabilities distintive dell'organizzazione. Non le competenze individuali, ma ciò che l'organizzazione **sa fare meglio** come sistema.

- Domande chiave: In cosa siamo eccezionalmente bravi? Cosa non sappiamo fare? Cosa dobbiamo imparare?
- **your-use-case**: skills forti = AI catalogazione, listing ottimizzato, pipeline automazione. Skills da sviluppare = sales B2B, supporto clienti SaaS

---

## Come usare il modello

### Per diagnosticare un problema
Quando qualcosa non funziona, mappa le 7S e cerca il disallineamento.

**Esempio**: nuova feature SaaS lanciata ma i clienti non la usano.
- Strategy: è allineata agli obiettivi del cliente? ✓
- Systems: il workflow per usarla è chiaro? **❌ — onboarding assente**
- Skills: il team sa supportare i clienti nell'adozione? **❌ — no CS dedicato**
→ Il problema non è la feature, è systems + skills.

### Per pianificare un cambiamento
Prima di fare un cambiamento importante, chiediti: quale delle 7S sto modificando? Quali altre S verranno impattate?

**Esempio**: aggiungo una persona al team (Staff).
- Struttura: cambia qualcosa nell'organigramma?
- Skills: porta competenze mancanti o duplica quelle esistenti?
- Style: si adatta alla cultura operativa?
- Shared Values: condivide i valori del team?

### Per confrontare con i concorrenti
Le 7S permettono di fare un'analisi comparativa: in quale delle 7 leve sei più forte? In quale sei più debole rispetto ai competitor?

---

## 7S applicato a your-use-case SaaS — snapshot attuale

| S | Stato attuale | Gap / Azione |
|---|--------------|-------------|
| Strategy | ✅ Chiara: SaaS verticale per resale vintage EU | Comunicarla meglio all'esterno |
| Structure | ✅ Flat, task-based | Definire ownership formale per area |
| Systems | 🟡 Pipeline AI buona, ma monitoring ancora manuale | Automatizzare dashboard KPI |
| Shared Values | ✅ Curation, AI-first, qualità | Documentarli → onboarding nuovi membri |
| Style | ✅ Async, ownership distribuita | Mantenere con la crescita |
| Staff | 🟡 Team tecnico forte | Manca profilo BD/sales per lancio |
| Skills | 🟡 AI + ops forti | Da sviluppare: CS e sales B2B |

---

## Differenza con altri framework

| Framework | Focus | Quando usarlo |
|-----------|-------|--------------|
| **7S** | Allineamento interno dell'organizzazione | Diagnosi + pianificazione del cambiamento |
| **SWOT** | Interno vs esterno (punti forza/debolezza + opportunità/minacce) | Analisi strategica generale |
| **BSC** | Misurazione delle performance su 4 prospettive | Monitoraggio e KPI |
| **Porter 5 forze** | Attrattività del settore esterno | Analisi competitiva di mercato |

I framework non si escludono — si usano insieme. 7S per capire l'interno, Porter per capire l'esterno, BSC per misurare.

---

## Come si applica

Prima di ogni decisione organizzativa rilevante (assumere, cambiare processo, pivotare strategia, lanciare nuova feature), fai un check rapido delle 7S:
- Quale leva sto modificando?
- Quali altre vengono impattate?
- C'è disallineamento da correggere?

## Connected to

[[business-process-management]] | [[framework-analisi-strategica]] | [[balanced-scorecard-indici-bilancio]] | [[strategic-co-pilot]]
