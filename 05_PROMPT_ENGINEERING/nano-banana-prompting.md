---
title: "Studio: Nano Banana 2 vs Pro — Prompting Best Practices"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "nano-banana-prompting"
tags: [ai/prompting, gemini, image-gen, google]
source: "WebSearch + documentazione ufficiale Google"
related: ["[[marketplace-ai-prompting]]", "[[marketplace-prompt-engineering]]", "[[prompt-library-visual]]"]
flashcards: false
---

# Studio: Nano Banana 2 vs Pro — Prompting Best Practices
---

## Gap Detection

✅ **Già nel vault:**
- [[marketplace-ai-prompting]] — uso applicato di Nano Banana Pro per W3 your-use-case
- [[marketplace-prompt-engineering]] — formula PBR e struttura prompt per foto prodotto

⚠️ **Da approfondire:**
- Differenze NB2 vs NB Pro: quando usare quale in contesto your-use-case

🆕 **Genuinamente nuovo:**
- Nano Banana 2 (GEMPIX2) — basato su Gemini 3.1 Flash, non su Pro
- Few-shot con fino a 14 immagini reference — feature che non stiamo sfruttando
- Search Grounding (connessione a Google Search) — ignoto
- Confronto pricing NB2 vs NB Pro (NB2 più economico a ogni tier)

## Note vault correlate

[[marketplace-ai-prompting]] | [[marketplace-prompt-engineering]] | [[prompt-library-visual]] | [[photo-psychology-ctr]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. https://ai.google.dev/gemini-api/docs/image-generation — Score: 9.75 | Docs ufficiali
2. https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-best-practices — Score: 9.75 | Google Cloud Docs ufficiali
3. https://deepmind.google/models/gemini-image/pro/ — Score: 9.75 | DeepMind ufficiale
4. https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana — Score: 9.45 | Google Cloud ufficiale
5. https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/ — Score: 9.45 | Google Blog ufficiale
6. https://blog.google/innovation-and-ai/products/nano-banana-pro/ — Score: 9.45 | Google Blog ufficiale
7. https://ai.google.dev/gemini-api/docs/imagen — Score: 9.20 | Docs ufficiali Imagen
8. https://gemini.google/overview/image-generation/ — Score: 8.85 | Gemini ufficiale
9. https://dev.to/googleai/nano-banana-pro-prompting-guide-strategies-1h9n — Score: 8.80 | Google AI su DEV
10. https://fal.ai/learn/tools/nano-banana-pro-vs-nano-banana-2 — Score: 8.15 | fal.ai (inference provider)
11. https://journal.everypixel.com/nano-banana-2-gemini-flash-image — Score: 7.90 | Everypixel Journal
12. https://www.atlabs.ai/blog/the-ultimate-nano-banana-pro-prompting-guide-mastering-gemini-3-pro-image — Score: 7.95 | Atlabs
13. https://wavespeed.ai/blog/posts/nano-banana-2-vs-nano-banana-pro-whats-the-difference/ — Score: 7.50 | WaveSpeed
14. https://blog.laozhang.ai/en/posts/nano-banana-pro-vs-nano-banana-2 — Score: 7.50 | LaoZhang

---

## Report

### NB Pro vs NB 2 — 7 differenze chiave

| Feature | NB Pro | NB 2 |
|---------|--------|-------|
| Base model | Gemini 3 Pro | Gemini 3.1 Flash |
| Speed (1K res) | 10-20s | 4-6s |
| Speed (4K res) | 30-60s | 15-30s |
| Qualità | Leader assoluto | ~95% di Pro |
| Testo EN | Superiore | Buono |
| Testo ZH | Buono | **Migliore di Pro** |
| Prezzo | Più costoso | Significativamente più basso |
| Default (da apr 2026) | Override per lavori premium | **Sì, nuovo default** |

**Quando usare NB Pro:**
- Testo nell'immagine è critico (marketing mockup, poster, label)
- Massima qualità richiesta (hero image finale)
- Prompt complessi con molti soggetti interagenti

**Quando usare NB 2 (nuovo default):**
- Iterazione rapida (esplorazione varianti)
- Volume medio-alto (risparmio costo)
- Testo in cinese o bidirezionale

---

### Capacità uniche — da sfruttare nel workflow your-use-case

**1. Few-Shot Reference (fino a 14 immagini)**
Nano Banana Pro accetta fino a 14 immagini di riferimento per mantenere consistenza di brand/character. Per your-use-case: si potrebbero passare foto del manichino standard + foto del capo come anchors multipli, potenzialmente risolvendo il problema di coerenza identità manichino su iterazioni.

Esempio di uso:
```
Reference images: [foto manichino standard FRONT] [foto manichino standard BACK] [foto capo input]
Prompt: Maintain exact mannequin identity from references. Generate [FRONT/BACK] view of this garment on this mannequin.
```

**2. Thinking Process (ragionamento pre-generazione)**
NB Pro "pensa" al prompt prima di generare, rilevando errori logici e inconsistenze. Utile per prompt W3 complessi con molte condizioni condizionali (sleeveless/non-sleeveless, corpo superiore/inferiore, profilo example/thevault_archive).

**3. Search Grounding**
Connessione a Google Search per diagrammi e rendering fattuali accurati. Meno rilevante per product photography.

**4. Conversational Editing**
NB Pro supporta editing multi-turn conversazionale: invece di riscrivere il prompt da zero, si può fare:
```
"Make the lighting warmer"
"Change the background to white seamless"
"The collar looks wrong, fix it maintaining the exact fabric"
```
Potenzialmente utile per correzioni W3 senza rigenerare da zero.

---

### Best practices prompting — Nano Banana (NB Pro e NB 2)

**Struttura prompt ottimale:**
```
[Soggetto + aggettivi] doing [Azione] in [Luogo/Contesto].
[Composizione/Angolo camera]. [Luce/Atmosfera]. [Stile/Media].
```

**Cosa NON fare più (era Imagen 2):**
- Keyword spam: `4k, trending on artstation, masterpiece, ultra realistic` — obsoleto
- Ripetizione di aggettivi sinonimi — NB capisce il linguaggio naturale
- Prompt corti e generici → usare descrizioni narrative

**Cosa FARE (NB Pro/2):**
- Specificare composizione e angolo: `overhead shot`, `close-up detail`, `full body`
- Specificare luce: `soft diffused light from left`, `studio softbox`
- Specificare contesto/scopo: `"Create a product photo for a premium vintage jacket listing on your-marketplace"`
- Per testo: mettere esatto testo tra virgolette nel prompt
- Raffinamento iterativo: non aspettarsi il risultato finale al primo tentativo
- Usare follow-up conversazionali: `"Make the shadows softer"` invece di rigenerare

**Per product photography (rilevante your-use-case):**
```
[Soggetto capo dettagliato: categoria, materiale, colore HEX, brand].
[Tipo manichino: matte black tailoring mannequin torso].
[Background: aged European plaster wall / white seamless #FFFFFF].
[Luce: natural window light from left / studio softbox even lighting].
[Angolo: front view / back view]. [Fabric: gravity-based drape, tactile texture].
negative: plastic texture, floating shadows, watermark, distorted proportions
```

---

### Pricing NB Pro vs NB 2 (tramite aggregatori, maggio 2026)

- NB Pro: ~$0.05/img (aggregatori come laozhang.ai — 80% off listino ufficiale)
- NB 2: significativamente più basso per ogni tier (dati precisi: verificare su fal.ai)
- Gestione account Gemini API diretto: verificare free tier limits

**Considerazione pratica per W3 your-use-case:** se il 95% della qualità di NB Pro è sufficiente per i listing your-marketplace (non hero image finale), NB 2 con risparmio di costo è la scelta corretta per la pipeline W3. NB Pro va riservato per your-auction-site o campagne marketing.

---

## Sezione ricerca — materiale da incollare

> *incolla qui esempi prompt W3 con NB 2, screenshot output, note su few-shot*

---

## Next actions

- [ ] Testare few-shot (14 reference images) su NB Pro: manichino your-use-case consistente
- [ ] Testare NB 2 su prompt W3 standard: output vs NB Pro — differenza visibile?
- [ ] Creare nota Topic: `Topics/ai/prompting/nano-banana-prompting.md`
- [ ] Aggiornare [[marketplace-ai-prompting]]: aggiungere sezione NB2 vs Pro + few-shot
- [ ] Verificare pricing NB 2 su fal.ai o Gemini API diretto
