---
title: "Virtual Try-On (VTON) — Confronto modelli e integrazione n8n"
date: 2026-05-05
status: consolidated
domain: example
topic: "ai-image-generation"
subtopic: system
tags: [example/system, ai, example, foto]
source: "NotebookLM (ComfyUI fashion + character consistency sources)"
source_url: ""
aliases: ["virtual try-on", "VTON", "FASHN", "on-model AI"]
related: ["[[marketplace-ai-prompting]]", "[[photo-psychology-ctr]]", "[[marketplace-w3-workflow]]"]
flashcards: true
---

## Concetto

Il Virtual Try-On (VTON) è la tecnica che trasferisce un capo d'abbigliamento reale su una figura umana mantenendo i dettagli originali: loghi, cuciture, pattern, texture. Esistono due famiglie di approcci con caratteristiche fondamentalmente diverse per il listing e-commerce.

---

## 1. Modelli VTON dedicati vs. Flux img2img

| Approccio | Fidelity capo | Setup | Caso d'uso ottimale |
|-----------|--------------|-------|----------------------|
| **FASHN API** | Alta | Bassissimo (HTTP + API key) | Listing e-commerce, garment fidelity critica |
| **MagicClothing** (ComfyUI) | Alta | Alto (ComfyUI locale/cloud) | Produzione locale, controllo totale |
| **SALTON / SAL-VTON** | Alta | Medio (landmark automatici) | Pipeline ComfyUI semi-automatizzata |
| **Flux Redux + Fill** | Bassa/Media | Molto alto (ComfyUI + segmentazione) | Campagne editoriali, mood > fedeltà |
| **Flux img2img (reference)** | Media | Medio (API cloud) | Prototipazione rapida, capi generici |
| **IP-Adapter Flux** | Bassa | Alto (GPU cloud: RunPod/Replicate) | Style transfer, non listing |

**Perché Flux img2img fallisce per i listing:** tratta il capo come "riferimento stilistico" e lo ricrea da zero. Loghi, testi, pattern complessi vengono alterati o persi. Funziona solo per capi generici senza grafica.

**Perché FASHN vince per your-use-case:** addestrato su dataset VITON-HD, deforma il capo reale sull'anatomia del modello preservando ogni dettaglio. È un'API REST: in n8n = 1 nodo HTTP Request.

---

## 2. FASHN API — come funziona

Input richiesti:
- `garment_image`: foto del capo (il prodotto da vendere)
- `model_image`: foto del modello/persona su cui indossarlo
- `api_key`: chiave dall'account FASHN

Output: immagine on-model con garment trasferito fedelmente.

Pricing: pay-per-use (a consumo per immagine generata).

**Integrazione n8n:** nodo HTTP Request → endpoint FASHN → immagine risultante → Airtable.

---

## 3. Character consistency — come risolverla senza ComfyUI

Il problema: ogni chiamata FASHN genera un output con il modello fornito. Se ogni listing usa una foto modello diversa → incoerenza visiva del profilo.

**Soluzione pratica (non serve ComfyUI):**
1. Sessione pre-produzione una tantum: generare 5-10 foto modello "base" con Flux Apiyi usando i prompt rawAesthetics + figureType
2. Salvare queste foto in Airtable come asset riutilizzabili (campo `model_base`)
3. Per ogni listing: FASHN usa sempre la stessa foto modello base → consistenza garantita

Figure A (headless): nessun problema di consistenza del viso — qualsiasi foto base funziona.
Figure B (character): una foto base fissa → stesso personaggio su tutti i listing.

Alternare A e B per ottenere varianza naturale senza incoerenza.

---

## 4. Aesthetic control con FASHN

FASHN è ottimizzato per fidelity, non per estetica "raw". Il controllo estetico si ottiene a monte, sulla foto modello base:
- La foto modello base viene generata con prompt rawAesthetics (grain, luce finestra, ombre naturali)
- FASHN eredita il contesto visivo della foto base nell'output
- Il capo viene inserito in un contesto già "autentico"

---

## Come si applica

Per your-use-case W3: sostituire il nodo Flux img2img con FASHN API. Pipeline:
1. Pre-produzione: generare model_base photos (Flux + rawAesthetics) → salvare in Airtable
2. Per listing: `foto_prodotto_FRONT` + `model_base` → FASHN → foto on-model → Airtable

## Connected to

[[marketplace-ai-prompting]] | [[photo-psychology-ctr]] | [[marketplace-w3-workflow]]

## Flashcard

Q: Perché Flux img2img non è adatto per listing e-commerce di abbigliamento con loghi o grafiche?
A: {{Flux tratta il capo come "riferimento stilistico" e lo ricrea da zero — loghi, testi e pattern vengono alterati. I modelli VTON dedicati (FASHN, MagicClothing) deformano il capo reale preservandone ogni dettaglio.}}

Q: Come si risolve il character consistency problem in un pipeline FASHN senza ComfyUI?
A: {{Pre-produzione una tantum: generare 5-10 foto modello "base" raw con Flux, salvarle in Airtable. Ogni listing riusa la stessa foto base → FASHN produce output consistenti senza GPU locale.}}

Q: Qual è il vantaggio di FASHN rispetto a IP-Adapter Flux per integrazione n8n?
A: {{FASHN è un'API REST: 1 nodo HTTP Request, API key, nessuna GPU da gestire. IP-Adapter richiede ComfyUI su cloud GPU (RunPod/Replicate) con fidelity comunque inferiore per listing commerciali.}}
