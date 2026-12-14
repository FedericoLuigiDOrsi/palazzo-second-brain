---
title: "[MARKETPLACE] Dashboard Proxy — Monitoraggio Salute Account"
date: 2026-04-28
status: consolidated
domain: example
topic: "your-marketplace"
subtopic: your-marketplace
tags: [example/your-marketplace, your-marketplace, example, metriche]
source: "Sintesi personale"
source_url: ""
aliases: ["dashboard proxy your-marketplace", "your-marketplace analytics proxy"]
related: ["[[your-marketplace-metriche-kpi]]", "[[your-marketplace-feed-personalizzato]]", "[[[MARKETPLACE] — Map of Content]]"]
flashcards: false
---

## Concetto

[MARKETPLACE] non offre analytics native per venditori — nessun CTR, nessun impression count, nessun funnel. La "dashboard proxy" è un sistema di metriche inferite che si possono raccogliere manualmente o automatizzare, usando i dati disponibili (visualizzazioni listing, like, messaggi, vendite, rating) per ricavare indicatori della salute dell'account e della performance algoritmica.

## Metriche proxy disponibili

| Metrica Proxy | Come si calcola | Cosa segnala |
|---------------|-----------------|--------------|
| CTR stimato | Like / Visualizzazioni | Attrattività foto+titolo |
| Conversion rate | Vendite / Messaggi ricevuti | Qualità pricing e descrizione |
| Engagement rate | (Like + Messaggi) / Views | Interesse reale vs scroll passivo |
| Velocity di vendita | Giorni medi listing → venduto | Pricing e domanda |
| Rating salute | Media stelle + cancellazioni% | Trust Score |

## Setup manuale minimo

Foglio settimanale (Airtable o Notion) con colonne:
- Data snapshot
- Listing attivi totali
- Nuove visualizzazioni (delta settimanale)
- Nuovi like (delta)
- Messaggi ricevuti
- Vendite settimana
- Calcoli derivati: CTR, CR, revenue/listing

## Automazione possibile

Con n8n: trigger settimanale che legge i dati Airtable (se si tiene traccia del lifecycle listing con date e status) e calcola le metriche aggregate. Non si può scrapare [MARKETPLACE] direttamente — i dati vanno inseriti manualmente o inferiti dal sistema interno.

## Segnali di allarme

- CTR < 8%: foto di copertina da ottimizzare per tutti i listing in quella fascia
- CR messaggi < 30%: pricing troppo alto o descrizione insufficiente
- Zero like nei primi 7 giorni: listing fuori dal feed, valutare refresh

## Connected to

[[your-marketplace-metriche-kpi]] | [[your-marketplace-feed-personalizzato]] | [[n8n]] | [[[MARKETPLACE] — Map of Content]]
