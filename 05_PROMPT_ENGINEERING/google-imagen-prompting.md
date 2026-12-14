---
title: "Studio: Google Imagen 4 / Gemini Image — Prompting Best Practices 2026"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "google-image-gen-prompting"
tags: [ai/prompting, google, gemini, imagen, image-gen]
source: "WebSearch + documentazione ufficiale Google"
related: ["[[marketplace-ai-prompting]]", "[[prompt-library-visual]]", "[[AI — Map of Content]]"]
flashcards: false
---

# Studio: Google Imagen 4 / Gemini Image — Prompting Best Practices 2026
---

## Gap Detection

✅ **Già nel vault:**
- [[marketplace-ai-prompting]] — uso di Nano Banana Pro (Gemini 3 Pro Image) per W3 your-use-case

🆕 **Genuinamente nuovo:**
- Famiglia Google image gen è più ampia del solo Nano Banana: Imagen 4 (Fast/Standard/Ultra), Gemini 3 Pro Image, Nano Banana Pro, Gemini 2.5 Flash Image
- Imagen 4 vs Nano Banana Pro: due modelli distinti con use case diversi
- Pricing differenziato per tier ($0.02 Fast → $0.06 Ultra)
- Best practices Google ufficiali (Google Cloud Vertex AI docs)
- Structured prompt format consigliato da Google stessa

## Note vault correlate

[[marketplace-ai-prompting]] | [[marketplace-prompt-engineering]] | [[prompt-library-visual]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. https://ai.google.dev/gemini-api/docs/image-generation — Score: 9.75 | Google AI Dev ufficiale
2. https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/gemini-image-generation-best-practices — Score: 9.75 | Vertex AI ufficiale
3. https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide — Score: 9.75 | Vertex AI prompt guide
4. https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/3-pro-image — Score: 9.75 | NB Pro model card
5. https://blog.google/products-and-platforms/products/gemini/image-generation-prompting-tips/ — Score: 9.45 | Google Blog ufficiale
6. https://ai.google.dev/gemini-api/docs/imagen — Score: 9.20 | Imagen docs ufficiali
7. https://ai.google.dev/gemini-api/docs/prompting-strategies — Score: 9.75 | Prompting strategies ufficiali
8. https://www.techradar.com/ai-platforms-assistants/gemini/i-upgraded-my-ai-image-prompts-using-geminis-advice-specifying-lighting-layouts-and-even-fonts-changed-everything — Score: 7.80 | TechRadar

---

## Report

### La famiglia Google Image Gen — chiarimento

Google ha **più modelli** di image gen, spesso confusi tra loro:

| Modello | Posizionamento | Costo/img | Note |
|---------|---------------|-----------|------|
| **Imagen 4 Fast** | Speed-optimized | $0.020 | Bilanciato qualità/velocità |
| **Imagen 4 Standard** | Balanced | $0.040 | Standard quality |
| **Imagen 4 Ultra** | Maximum quality | $0.060 | Massima qualità |
| **Gemini 3 Pro Image** (Nano Banana Pro) | Professional editing | $0.035 | Editing conversazionale, thinking, few-shot |
| **Nano Banana Pro** | Community name for Gemini 3 Pro Image | — | Stesso modello |
| **Gemini 2.5 Flash Image** | Budget-friendly | $0.039 | Economico |

**Quando usare Imagen 4 vs Gemini 3 Pro Image:**
- **Imagen 4**: generazione batch, output consistente, meno interattivo
- **Gemini 3 Pro Image / NB Pro**: editing conversazionale multi-turn, reasoning complesso, few-shot references, text rendering preciso

Per W3 your-use-case: Nano Banana Pro (Gemini 3 Pro Image) è la scelta corretta per il reasoning e la coerenza del manichino.

---

### Structured Prompt Format — ufficiale Google

Formula consigliata da Google Cloud Vertex AI docs:

```
[Soggetto + aggettivi] doing [Azione] in [Luogo/Contesto].
[Composizione/Angolo camera]. [Luce/Atmosfera]. [Stile/Media].
```

**Esempio minimo:**
```
A ceramic coffee mug with matte navy blue glaze on a white marble countertop.
Close-up shot from slightly above. Soft natural lighting from the left.
Commercial photography style, 50mm lens.
```

**Esempio avanzato per product photography:**
```
Vintage olive green MA-1 bomber jacket on a matte black tailoring mannequin.
Full body front view, complete garment from collar to hem, nothing cropped.
Aged European plaster wall background with visible brick patches.
Natural window light from upper left, soft shadows. Tactile nylon texture visible.
Commercial editorial photography, 85mm f/2.8.
negative: floating shadows, distorted proportions, plastic texture, watermark
```

---

### Best practices ufficiali Google (sintesi)

**1. Specificità invece di genericità**
```
❌ "fantasy armor"
✅ "ornate elven plate armor, etched with silver leaf patterns, high collar, 
     pauldrons shaped like falcon wings, dark steel with gold trim"
```

**2. Fornire contesto di scopo**
Il modello capisce meglio se spiega PERCHÉ generi l'immagine:
```
✅ "Create a product listing photo for a high-end vintage fashion marketplace. 
    The jacket should look desirable and authentic."
```

**3. Specifiche di composizione e luce**
Questi due elementi hanno impatto enorme secondo i test TechRadar:
- Composizione: `overhead shot`, `rule of thirds`, `centered`, `close-up detail`
- Luce: `soft diffused from upper left`, `dramatic side lighting`, `studio softbox`, `natural golden hour`

**4. Raffinamento iterativo (specialmente per NB Pro)**
Non aspettarsi il risultato finale al primo tentativo. Workflow consigliato:
1. Genera draft con prompt iniziale
2. Follow-up conversazionale: `"Make the lighting warmer"`, `"The collar looks off, fix it"`
3. Finale: `"Apply the exact same framing to the back view"`

Questo approccio riduce il numero di generazioni totali del 60-70% vs rigenerare da zero.

**5. Negative prompt (dove supportato)**
Per Imagen 4 e NB Pro tramite API: specificare cosa escludere migliora la coerenza.
```
negative: blurry, distorted, watermark, text artifacts, floating shadows, 
           deformed hands, plastic mannequin look
```

**6. Per testo nell'immagine**
- Mettere il testo esatto tra virgolette
- Specificare font/stile: `"bold sans-serif"`, `"elegant script"`, `"neon sign effect"`
- Specificare lingua se ambiguo
- Tenere testo breve: 2-10 parole funzionano meglio di frasi lunghe

---

### Imagen 4 per batch pipeline

Imagen 4 Fast ($0.020/img) è il candidato per pipeline ad alto volume dove:
- Non serve editing multi-turn
- La qualità "standard" è sufficiente
- Velocità e costo contano (es. generazione thumbnail, bozze)

Per your-use-case W3: **Imagen 4 Fast non è adatta** — il W3 richiede il reasoning e la coerenza del manichino che solo NB Pro (Gemini 3 Pro Image) può garantire con few-shot references.

Possibile uso alternativo: generare varianti di background per test A/B prima di rigenerare tutto con NB Pro.

---

### Accesso API

- **Gemini API** (ai.google.dev): accesso diretto a Gemini 3 Pro Image + Imagen
- **Vertex AI**: enterprise, più configurabile, better SLA
- **Aggregatori** (laozhang.ai, wavespeed.ai): 50-80% off listino ufficiale

Per your-use-case: verificare se l'accesso attuale a NB Pro passa già da Gemini API o da aggregatori.

---

## Sezione ricerca — materiale da incollare

> *incolla qui esempi di prompt con Imagen 4, note su A/B test NB Pro vs Imagen 4, pricing reale*

---

## Next actions

- [ ] Chiarire: your-use-case W3 usa NB Pro via Gemini API diretta o aggregatore?
- [ ] Testare Imagen 4 Fast per varianti background (costo ridotto)
- [ ] Leggere Vertex AI best practices docs ufficiali (link 2 e 3 in lista fonti)
- [ ] Creare nota Topic: `Topics/ai/prompting/google-imagen-prompting.md`
- [ ] Aggiornare [[marketplace-ai-prompting]]: aggiungere sezione Imagen 4 vs NB Pro per use case diversi
