---
title: "Voice Agents Stack 2026 — Retell, Vapi, Hume, Eleven"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: agenti
topic: "voice agents"
tags: [ai/agenti, voice, agent, example]
source: "NotebookLM AI Landscape 2026 — 52 fonti"
source_url: ""
aliases: ["voice agent 2026", "retell vapi hume", "voice ai stack", "agenti vocali"]
related: ["[[ai-landscape-2026-notebooklm]]", "[[mcp-model-context-protocol]]", "[[claude-glossario-2026]]"]
flashcards: false
---

# Voice Agents Stack 2026

## Concetto

Nel 2026 i voice agent escono dalla zona "demo cool" ed entrano in produzione su scala enterprise. Quattro player dominano stack diversi: **Hume EVI** per empatia (latenza percepita <500ms), **Retell** per call center scale (compliance HIPAA/SOC2), **Vapi** per builder che vogliono BYOM (Bring Your Own Model), **Eleven v3** per la voce sintetica espressiva (audio tag, dialogue mode, 70+ lingue).

Non sono concorrenti diretti: sono layer diversi dello stack. Tipicamente: Eleven o Hume per la voce, Retell o Vapi per l'infrastruttura di chiamata, MCP/n8n per l'orchestrazione con CRM/database.

## Perché è importante

Per your-use-case apre 3 use case concreti che oggi sono manuali: gestione recall fornitori, follow-up spedizioni in ritardo (chiamata al corriere), customer service inbound multilingua. Una chiamata umana costa 3-8€; un voice agent ben configurato la porta sotto 0.50€ con qualità accettabile sui task ripetitivi.

## Come si applica

### Mappa decisionale rapida

| Layer | Tool | Quando |
|-------|------|--------|
| **Voice synthesis** | Eleven v3 | Voice-over reel, audio batch, dialogue tra speaker, italiano espressivo |
| **Voice synthesis** | Hume EVI | Conversazione real-time empatica, customer service complesso |
| **Voice infrastructure** | Retell | Volumi alti, compliance, integrazione CRM enterprise |
| **Voice infrastructure** | Vapi | Builder che vuole portare il suo LLM/STT, API-first |
| **STT batch** | Google Chirp 3 | Trascrizione multilingua a basso costo |
| **Audio cleanup pre-agent** | Krisp VIVA 2.0 | Cancellazione rumore + accent conversion |

### Stack consigliato per your-use-case (ipotesi minima)

```
Customer call inbound
  ↓
Krisp VIVA 2.0 (cleanup) → Google Chirp 3 (STT)
  ↓
Claude Sonnet 4.6 via MCP (intent + risposta)
  ↓
Eleven v3 (voice synthesis con tag emotivi)
  ↓
Vapi/Retell (delivery + SIP trunking)
  ↓
n8n webhook → Airtable (log + ticket se escalation)
```

### Use case concreti your-use-case

1. **Recall fornitori vintage** — agent outbound che chiama fornitori per chiedere disponibilità lotti, prezzo, condizioni. Risparmia 2-4h/settimana.
2. **Follow-up corrieri** — agent che chiama il numero del corriere quando un pacco è in ritardo, naviga IVR, chiede status, scrive nota in Airtable. Oggi è tempo perso del team ops.
3. **Customer service multilingua** — chiamate inbound da clienti EU (DE, FR, ES, IT). Hume + Eleven gestiscono tono, n8n logga e crea ticket per casi che richiedono umano.

### Ordine di adozione consigliato

1. Inizia con **Eleven v3** per voice-over content (rischio basso, ROI immediato)
2. Poi **Vapi** per pilot outbound su 1 task (recall fornitori), volumi piccoli
3. Solo se il pilot regge, scala con **Retell** per inbound + integrazione CRM

## ⚠️ Red flag

- I case study Retell ($280k/mese MDS, NPS +38% Pine Park) sono **marketing del vendor**, non benchmark indipendenti. Sono utili come ordine di grandezza, non come promessa.
- **Latenze dichiarate** (Hume 300ms, Retell 600ms) sono in laboratorio. In produzione con SIP + LLM call sopra, aspettati 800-1200ms reali.
- **Eleven v3 audio tag** funzionano bene in inglese, in italiano la prosodia è ancora discontinua su frasi >15 secondi.
- Compliance HIPAA/SOC2 conta solo se vendi a US/healthcare — per your-use-case in EU è GDPR il vincolo.

## Connected to

[[ai-landscape-2026-notebooklm]] | [[mcp-model-context-protocol]] | [[claude-glossario-2026]] | [[marketplace-daily-ops]]
