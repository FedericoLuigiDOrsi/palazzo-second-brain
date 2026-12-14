---
title: "Google AI Models 2026 — Gemini 3.1, Chirp 3, Lyria 3, Gemma 4"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: landscape
topic: "google AI"
tags: [ai/landscape, google, gemini, models]
source: "NotebookLM AI Landscape 2026 — 52 fonti"
source_url: ""
aliases: ["gemini 3.1", "google AI 2026", "chirp 3", "lyria 3", "gemma 4"]
related: ["[[ai-landscape-2026-notebooklm]]", "[[claude-glossario-2026]]", "[[image-generation-2026-fashion]]", "[[video-generation-2026]]"]
flashcards: false
---

# Google AI Models 2026

## Concetto

Google nel 2026 ha smesso di vendere "un modello" e vende un'**ecosistema tier-based** dove ogni layer ha un fit specifico. Quattro famiglie principali: **Gemini 3.1** (testo/reasoning + 1M context), **Chirp 3** (speech-to-text multilingua), **Lyria 3** (music generation), **Gemma 4** (open weights on-device). Più Imagen 4, Nano Banana Pro/2 (image), Veo 3.1 (video) trattati altrove.

Lo shift chiave: il **router intelligente** (simile a GPT-5 unified) decide tra Pro, Flash e Flash Lite in base alla complessità del task. Tu paghi quello che usi davvero.

## Perché è importante

Per chi costruisce automazioni n8n con LLM nel 2026, Gemini 3.1 Flash Lite è il modello più cost-efficient sul mercato per task di estrazione dati massiva (descrizioni capi, classificazione, tagging). 1M token di context risolve casi RAG che con Claude richiederebbero chunking complesso.

Per your-use-case specificamente: **Chirp 3 a $0.016/min** è la soluzione più economica per trascrivere audio (note vocali magazzino, video sourcing, recording fornitori) prima di passarli a un LLM per estrazione strutturata.

## Come si applica

### Mappa dei modelli per use case

| Modello | Fit ideale | Pricing indicativo | Note |
|---------|-----------|-------------------|------|
| **Gemini 3.1 Pro** | RAG massivo, reasoning multimodale, 1M context | Tier alto | Per task dove serve profondità |
| **Gemini 3.1 Flash** | Bilanciato velocità/qualità, tool use | ~$0.10-0.30/1M tokens | Default per agenti n8n |
| **Gemini 3.1 Flash Lite** | Estrazione dati massiva, classificazione | ~½ del costo Flash | Per batch >1000 record |
| **Chirp 3** | STT multilingua (24 GA + 77 preview) | ~$0.016/min | Trascrizione audio batch |
| **Lyria 3 Pro** | Brani musicali completi 48kHz | ~$0.08/brano (verifica) | Branding sonoro, sigle video |
| **Lyria 3 Clip** | Loop e micro-branding | ~$0.04/clip 30s (verifica) | Stinger, transizioni |
| **Gemma 4 26B A4B** | On-device, privacy-first, MoE 3.8B active | Open Apache 2.0 | Locale, no API call |
| **Imagen 4** | Image generation tier alto | API Google AI Studio | Alternativa a Nano Banana per casi specifici |

### Pattern utili

**RAG su catalogo your-use-case**
- Gemini 3.1 Pro con 1M context permette di caricare tutto il catalogo (descrizioni + metadata) in un solo prompt invece che vector DB + retrieval. Trade-off: latenza alta, costo alto. Conviene se il catalogo è <500k token.

**Voice intake magazzino**
- Operatore registra nota vocale ("Trench Burberry blu, taglia 50, macchia fodera...") → Chirp 3 trascrive → Gemini 3.1 Flash Lite estrae JSON strutturato → Airtable.
- Costo: <0.05€ per capo. Risparmia 30-60s di data entry per pezzo.

**On-device per dati sensibili**
- Gemma 4 26B A4B (MoE con 3.8B parametri attivi) gira su Mac con M-series. Use case: pricing logic, dati clienti, esperimenti senza inviare dati a Google. Apache 2.0 = uso commerciale libero.

### Connessione all'ecosistema your-use-case

I prompt fashion your-use-case (W3 + W7, vedi [[marketplace-ai-prompting]]) usano già Gemini per immagine. Estendere a Gemini 3.1 Flash per il copy structurato e Chirp 3 per voice intake è il prossimo step di integrazione naturale.

## ⚠️ Red flag

- **Versioning Gemini confuso**: 3.0, 3.1, 3 Pro, 3 Pro Image, Nano Banana (variant), Imagen 4 — Google rinomina spesso. Verifica sempre il modello esatto prima di scrivere su prod.
- **Pricing Chirp 3 e Lyria 3** ($0.016/min e $0.08/brano) citati nei report sono **da confermare sui pricing ufficiali Google Cloud**. I tier cambiano.
- **1M context window**: utile in teoria, ma il "lost in the middle" effect persiste. Sopra 200-300k token reali la qualità del retrieval interno cala. Non è magia.
- **Gemma 4 on-device**: 26B parametri totali richiedono ~16GB RAM dedicati anche con MoE. Non gira su MacBook base.
- **Lyria copyright risk**: addestrato su dataset Google, ma l'output musicale è sotto scrutinio legale (come Suno e Udio). Per uso commerciale your-use-case verificare TOS aggiornati.

## Connected to

[[ai-landscape-2026-notebooklm]] | [[claude-glossario-2026]] | [[image-generation-2026-fashion]] | [[video-generation-2026]] | [[marketplace-ai-prompting]]
