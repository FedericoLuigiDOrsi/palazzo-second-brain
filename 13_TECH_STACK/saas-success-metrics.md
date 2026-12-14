---
title: "SaaS — Success Metrics: MRR, Churn, LTV, CAC"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: ops
topic: "SaaS building"
tags: [saas/ops, business, metriche, nuovo]
source: "Studio approfondimento gap MOC your-use-case SaaS — sessione 2026-05-05"
source_url: ""
aliases: ["saas metrics", "MRR ARR", "churn retention", "LTV CAC", "unit economics SaaS"]
related: ["[[saas-pricing-retention]]", "[[marketplace-saas-as-is-to-be]]", "[[marketplace-unit-economics]]", "[[marketplace-saas-icp]]"]
flashcards: false
---

# SaaS — Success Metrics: MRR, Churn, LTV, CAC

## Concetto

Le metriche di un SaaS non sono "numeri da reportare agli investitori". Sono il sistema nervoso del business: misurano se il prodotto sta crescendo, perdendo clienti o bruciando soldi. Senza queste metriche, l'architettura tecnica più pulita del mondo non ti dice se stai vincendo o perdendo.

Sono diverse dalle metriche di un e-commerce o di un'app: in un SaaS il valore non è la singola transazione — è il **rapporto continuativo** col cliente. Ogni metrica risponde a una domanda specifica su quel rapporto.

## Perché è importante

Tre regole non negoziabili nei SaaS early-stage:
1. **Misuri o perdi** — un cliente che sta per andarsene oggi ti costa il triplo di uno acquisito
2. **MRR > Revenue** — un cliente che paga €600 una volta vale 1/4 di uno che paga €60/mese per 24 mesi
3. **LTV:CAC ≥ 3:1** — sotto questa soglia stai pagando per acquisire clienti più di quanto valgono

---

## Le 7 metriche fondamentali

### 1. MRR — Monthly Recurring Revenue
**Formula:** Σ(ricavi ricorrenti mensili da tutti i clienti attivi)  
**ARR** (Annual Recurring Revenue) = MRR × 12

Non confondere MRR con il "fatturato del mese". Un setup fee one-shot da €500 NON è MRR. Una subscription €60/mese È MRR.

**Sotto-componenti da tracciare separatamente:**
- **New MRR**: nuovi clienti acquisiti questo mese
- **Expansion MRR**: clienti esistenti che hanno fatto upgrade (Starter → Pro)
- **Churned MRR**: clienti persi questo mese (negativo)
- **Contraction MRR**: clienti che hanno fatto downgrade (Pro → Starter)

```
MRR Net Change = New + Expansion − Churned − Contraction
```

Questa decomposizione è più importante del numero MRR totale: un MRR che cresce per nuovi clienti ma con churn alto è una vasca che perde acqua.

---

### 2. Churn — Logo Churn vs Revenue Churn
Due tipi di churn diversi, spesso confusi.

**Logo Churn** (o Customer Churn):
```
Logo Churn % = (clienti persi nel mese / clienti attivi a inizio mese) × 100
```

**Revenue Churn**:
```
Revenue Churn % = (MRR perso nel mese / MRR a inizio mese) × 100
```

Se perdi 1 cliente Starter (€30) su 100 clienti totali con MRR €5.000:
- Logo Churn = 1% (sembra ottimo)
- Revenue Churn = 0.6% (anche meglio — il cliente perso era piccolo)

**Caso opposto:** se perdi 1 Pro (€150) su 100:
- Logo Churn = 1%
- Revenue Churn = 3% (allarme — hai perso un cliente ad alto valore)

**Benchmark SMB SaaS:**
- Eccellente: <2%/mese
- Sano: 2-5%/mese
- Allarme: >7%/mese (a 7%/mese, in un anno hai perso 58% dei clienti)

---

### 3. NRR — Net Revenue Retention
La metrica più importante in un SaaS dopo i 12 mesi di vita. Misura quanto cresce (o decresce) il revenue dei clienti **esistenti**, escludendo i nuovi.

```
NRR % = ((MRR cohort start + Expansion − Contraction − Churn) / MRR cohort start) × 100
```

**Cosa significa:**
- **NRR < 100%** → la base clienti sta perdendo valore (churn > expansion). Stai correndo per stare fermo
- **NRR = 100%** → l'expansion compensa esattamente il churn
- **NRR > 100%** → la base esistente cresce da sola (i clienti aggiornano, comprano add-on). Questo è il graal del SaaS

**Benchmark:** NRR ≥ 110% è considerato "best-in-class" (Snowflake, Datadog superano 130%).

Per your-use-case SaaS questo è cruciale: se un cliente Starter (100 SKU/mese) cresce e passa a Pro (500 SKU/mese), l'NRR cattura quella crescita organica del business del cliente — la value metric paga da sola.

---

### 4. CAC — Customer Acquisition Cost
Quanto spendi (in marketing + sales + tempo founder) per ogni nuovo cliente acquisito.

```
CAC = (totale spesa S&M nel periodo) / (nuovi clienti acquisiti nel periodo)
```

**Trappola comune:** dimenticare di includere il tempo del founder. Se [USER] passa 10h/settimana a fare demo individuali a 4 nuovi clienti/mese, e il suo tempo vale €50/h:
```
Tempo founder mensile = 10h × 4 settimane × €50 = €2.000
CAC reale per cliente = €2.000 / 4 = €500
```
Anche con €0 di ads, il CAC non è zero. Mai.

---

### 5. LTV — Lifetime Value
Il revenue totale che un cliente medio ti porta in tutta la durata del rapporto.

```
LTV = ARPU × Gross Margin % × (1 / Churn mensile %)
```

**Esempio applicato a your-use-case SaaS:**
- ARPU = €60/mese
- Gross Margin = 75% (dopo costi infra/AI per cliente)
- Churn mensile = 5%

```
LTV = €60 × 0.75 × (1/0.05) = €60 × 0.75 × 20 = €900
```

Ogni cliente vale ~€900 in totale durante la sua vita media di 20 mesi. Sotto questa cifra, ha senso spendere per acquisirlo. Sopra, perdi soldi.

---

### 6. LTV:CAC Ratio
Il rapporto chiave che ti dice se il modello business sta funzionando.

```
LTV:CAC ratio = LTV / CAC
```

**Benchmark:**
- **<1:1** → stai bruciando soldi a ogni cliente. Modello rotto.
- **1:1 — 3:1** → sopravvivi ma non scali (ogni euro investito ne ritorna pochi)
- **3:1** → benchmark di salute (regola d'oro SaaS)
- **>5:1** → potresti **sotto-investire** in growth (stai lasciando crescita sul tavolo)

**Esempio your-use-case SaaS:**
- LTV €900 / CAC €500 = **1.8:1** → sotto soglia salute, va sistemato. Soluzioni: aumentare ARPU (upsell Pro), ridurre churn (onboarding migliore), abbassare CAC (referral, content)

---

### 7. CAC Payback Period
In quanti mesi recuperi il CAC speso per acquisire un cliente.

```
CAC Payback = CAC / (ARPU × Gross Margin)
```

**Esempio your-use-case SaaS:**
- CAC €500, ARPU €60, GM 75%
- Payback = €500 / (€60 × 0.75) = €500 / €45 = **~11 mesi**

**Benchmark:**
- <12 mesi = sano (cash recovery rapido)
- 12-18 mesi = accettabile per B2B SMB
- >18 mesi = stress sul cash flow (devi finanziare l'acquisizione fino al recupero)

Il payback period è la metrica chiave per chi bootstrappa: se incassi €60/mese e hai speso €500 per acquisire il cliente, hai 11 mesi di "buco" da finanziare con il tuo capitale.

---

## Quick Math — your-use-case SaaS al break-even

Numeri fissati nella bozza team (M4 settembre 2026):
- Target M4: **5 beta, 2+ paganti**
- ARPU stimato: **€55-65/mese** → uso €60 medio
- Break-even: **~25 clienti paganti**
- Costi infra MVP: **€105-160/mese** → uso €130 medio

**Verifica break-even:**
```
25 clienti × €60 ARPU = €1.500 MRR
Costi infra = €130/mese
Contribution margin = €1.500 − €130 = €1.370/mese
```

Il €1.370/mese non copre il tempo di [USER] né eventuali team. Il "break-even" dichiarato copre solo l'infra. Per break-even reale (founder + part-time team) probabilmente servono **40-60 clienti paganti**.

**Scenari LTV:CAC a 25 clienti:**

| Scenario | Churn | LTV | CAC | LTV:CAC | Payback |
|---|---|---|---|---|---|
| Aggressive (cold outbound) | 5%/mese | €900 | €500 | 1.8:1 ⚠️ | 11 mesi |
| Realistic (referral mix) | 4%/mese | €1.125 | €300 | 3.75:1 ✅ | 7 mesi |
| Best case (content-driven) | 3%/mese | €1.500 | €150 | 10:1 ✅ | 3.3 mesi |

**Implicazione:** se [USER] fa solo cold outbound dei top seller your-marketplace/your-auction-site, con 10h/settimana del suo tempo, il modello non sostiene la crescita. Servono fin da subito leve di acquisizione "scalabili" (referral, content, partnership).

---

## Cosa NON tracciare (vanity metrics)

Metriche che sembrano importanti ma non guidano decisioni:

- **Numero totale di iscrizioni** — non distingue trial da paganti, gonfia l'ego
- **Pageview, sessioni** — utili in e-commerce, irrilevanti in B2B SaaS
- **Numero di feature usate** — meglio "tempo al primo Aha! Moment"
- **Numero di follower social** — non correla con ricavi
- **GMV processato** (in e-commerce per altri) — non è il TUO revenue

**Regola:** una metrica conta se può cambiare una decisione. Se "abbiamo 1.000 iscritti" non cambia cosa fai domani, è vanity.

---

## Quando ogni metrica entra in dashboard

Nella roadmap MVP M0 → M4 (maggio → settembre 2026):

| Metrica | Entra in dashboard a | Perché lì |
|---|---|---|
| **MRR scomposto** (New/Expansion/Churn) | M3 (billing live) | Senza Stripe attivo, non c'è MRR reale |
| **Logo Churn + Revenue Churn** | M3 (billing live) | Servono almeno 30 giorni di paganti |
| **CAC** (anche solo del tempo founder) | M0 (subito) | [USER] già spende tempo — va tracciato |
| **LTV stima** | M3 con dati reali, M0 con assumption | Stima inizialmente da benchmark, poi da dati |
| **LTV:CAC ratio** | M4 (60+ giorni di dati paganti) | Serve denominatore stabile |
| **CAC Payback** | M4 | Stessa logica del ratio |
| **NRR** | Mese 12+ post-launch | Richiede una cohort matura per essere significativo |

---

## Come si applica a your-use-case

**Dashboard cliente paga (parte del prodotto):** mostra al cliente le SUE metriche operative (SKU processati, sell-through, errori) — questa è UX, non finanza.

**Dashboard founder (solo [USER]):** è dove vivono MRR, churn, CAC, LTV, payback. Strumenti minimali per iniziare:
- **Stripe Dashboard** → MRR scomposto out-of-the-box gratis
- **ChartMogul / Baremetrics** (€100-200/mese) → analytics SaaS-native quando si scala
- **Spreadsheet manuale** per CAC e LTV nei primi 6 mesi (basta Google Sheets aggiornato settimanalmente)

**Trigger d'azione concreti basati su metriche:**
- Logo Churn >5%/mese per 2 mesi consecutivi → pause growth, indaga retention
- CAC Payback >18 mesi → ferma il canale di acquisizione più costoso
- NRR <100% al mese 12 → il prodotto non sta crescendo organicamente, problema di value metric

## Connected to
[[saas-pricing-retention]] | [[marketplace-saas-as-is-to-be]] | [[marketplace-unit-economics]] | [[marketplace-saas-icp]] | [[your-use-case SaaS — Map of Content]]

## Flashcard
Q: Perché LTV:CAC = 3:1 è il benchmark di salute e cosa significa avere 1.5:1 vs 8:1?
A: {{3:1 = ogni €1 speso per acquisire un cliente ne ritorna €3 nel suo lifetime — copre i costi e lascia margine per reinvestire. 1.5:1 = sopravvivi ma non scali (poco margine per growth). 8:1 = stai sotto-investendo in growth, lasci crescita sul tavolo che competitor potrebbero prendere.}}

Q: Qual è la differenza tra Logo Churn e Revenue Churn e perché entrambe contano?
A: {{Logo Churn = % di clienti persi sul totale (conta le persone). Revenue Churn = % di MRR perso sul totale (conta i soldi). Possono divergere: perdere 1 cliente Pro €150 su 100 = Logo 1%, Revenue 3%. Tracciare solo Logo Churn nasconde la perdita dei clienti ad alto valore.}}

Q: Cos'è NRR e perché >100% è il segno di un SaaS sano?
A: {{Net Revenue Retention = quanto cresce/decresce il revenue dei clienti esistenti (esclusi nuovi). >100% significa che l'expansion (upgrade, add-on) compensa più del churn — la base esistente cresce da sola. Best-in-class >110%. È il vero indicatore che la value metric funziona: i clienti che crescono pagano automaticamente di più.}}
