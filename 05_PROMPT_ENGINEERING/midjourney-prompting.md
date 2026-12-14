---
title: "Studio: Midjourney v7 — Prompting Best Practices 2026"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "midjourney-prompting"
tags: [ai/prompting, midjourney, image-gen]
source: "WebSearch + docs ufficiali Midjourney"
related: ["[[prompt-library-visual]]", "[[marketplace-prompt-engineering]]", "[[AI — Map of Content]]"]
flashcards: false
---

# Studio: Midjourney v7 — Prompting Best Practices 2026
---

## Gap Detection

✅ **Già nel vault:**
- [[prompt-library-visual]] — ingredienti visivi generali (applicabili anche a MJ)
- [[marketplace-prompt-engineering]] — formula struttura prompt (parzialmente applicabile)

🆕 **Genuinamente nuovo:**
- Midjourney v7 è il default model da Q3 2025
- Omni Reference (--oref) — nuova feature di consistenza oggetti/personaggi
- Parametri v7: --s, --chaos, --weird, --quality (range aggiornati)
- Testo rendering v7 a 95%+ accuracy (drastico miglioramento vs v5/v6)
- Differenza struttura prompt v7 vs v6 e versioni precedenti

## Note vault correlate

[[prompt-library-visual]] | [[marketplace-prompt-engineering]] | [[photo-psychology-ctr]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. https://docs.midjourney.com/hc/en-us/articles/32023408776205-Prompt-Basics — Score: 9.75 | Ufficiale
2. https://www.datacamp.com/tutorial/midjourney-v7 — Score: 8.80 | DataCamp
3. https://www.superside.com/blog/midjourney-prompts — Score: 8.45 | Superside (agenzia professionale)
4. https://printify.com/blog/midjourney-prompts/ — Score: 7.80 | Printify
5. https://skywork.ai/blog/midjourney-prompts-formulas-2025/ — Score: 7.70 | SkyWork

---

## Report

### Midjourney v7 — cosa è cambiato

v7 è default da Q3 2025. Migliorie principali:
- Dettaglio molto più alto (mani, volti, illuminazione)
- **Text rendering 95%+ accuracy** — se hai bisogno di testo in immagine, MJ v7 è ora competitivo
- Omni Reference (--oref) — feature chiave per consistenza
- Natural language understanding migliorato — prompt narrativi > keyword spam

**Nota critica:** Midjourney rimane subscription-only, nessuna API pubblica. Ottima UX, ma locked. Per volume alto o integrazione in pipeline automatizzate → vedi alternative cinesi OSS.

---

### Struttura prompt v7

**Formula beginner:**
```
[Soggetto] + [Medium/Stile] + [Illuminazione] + [Aspect Ratio]
```

**Formula avanzata (v7 native language):**
Scrivi come una **frase descrittiva**, non una lista di keyword.
```
❌ woman, reading, café, sunlight, warm, cozy, bokeh
✅ A woman reading in a sun-lit café corner, late afternoon light angling through tall windows, shallow depth of field
```

v7 capisce il linguaggio naturale: le frasi descrittive producono risultati migliori delle keyword list.

---

### Parametri chiave v7

| Parametro | Range | Funzione |
|-----------|-------|----------|
| `--ar` | libero | Aspect ratio (es. `--ar 3:2`, `--ar 9:16`) |
| `--s` | 0–1000 | Stylize: 0 = letterale, 1000 = pittorico/artistico |
| `--chaos` | 0–100 | Variazione tra i 4 risultati |
| `--weird` | 0–3000 | Deviazione surreale dall'output atteso |
| `--quality` | 0.25–2 | Qualità render (default 1; 2 = lento + costoso) |
| `--style raw` | — | Disattiva l'estetica default MJ, più letterale |

**Valori utili per product photography:**
- `--s 200-400` per bilanciare realtà e qualità estetica
- `--chaos 0-10` per coerenza (se vuoi variazioni simili)
- `--ar 4:5` o `--ar 1:1` per listing your-marketplace
- `--style raw` se vuoi output meno "illustrato" e più fotografico

---

### Feature v7 da usare

**Omni Reference (--oref [URL])**
Permette di mantenere consistenza di un oggetto o personaggio specifico attraverso prompt diversi. Simile al few-shot di Nano Banana Pro.
```
/imagine product photo of vintage bomber jacket --oref [URL foto capo] --ar 4:5 --s 300
```

**Style Reference (--sref [URL])**
Applica l'estetica/mood di una immagine di riferimento al nuovo output.
```
/imagine vintage denim jacket on mannequin --sref [URL foto stile editoriale] --s 500
```

**Text Rendering (v7)**
- Tenere testo breve (1-3 parole)
- Mettere il testo tra **virgolette** nel prompt
- Aggiungere `legible text, clear typography` al prompt

---

### Prompting per product photography (applicabilità your-use-case)

Midjourney è forte su estetica editoriale e rendering creativo, ma meno preciso nell'aderenza al capo reale. Non è la scelta per pipeline automatizzata W3 (non ha API). Invece:

**Uso pratico per your-use-case:**
1. **Concept exploration**: generare idee di shoot, mood, background styling prima del set reale
2. **Campagne social**: immagini editoriali per Instagram/campagne brand (non listing your-marketplace)
3. **Moodboard**: generare visual references per nuovi drop tematici

**Formula product shot MJ v7:**
```
Vintage [categoria] [materiale] [colore], editorial product photography,
styled on [surface/context], [lighting description], 
shot with 85mm lens, shallow depth of field, high detail,
--ar 4:5 --s 400 --style raw
```

**Aggiungere testo in immagine:**
```
Product poster for vintage bomber jacket, "ARCHIVE DROP SS26" in bold sans-serif,
minimal design, dark background, editorial photography style,
--ar 2:3 --s 600
```

---

### Limitazioni MJ v7 vs alternative

- **No API pubblica** — impossibile integrare in n8n/workflow automatizzato
- **Subscription model** — costo fisso mensile indipendentemente dal volume
- **No fine-tuning** — non addestrabile sul proprio style/manichino
- **Aderenza letterale bassa** — interpreta artisticamente, non segue istruzioni precise come Hunyuan/NB Pro

Per pipeline W3 your-use-case: **Midjourney non è la scelta giusta**. Rimane utile per creatività manuale editoriale.

---

## Sezione ricerca — materiale da incollare

> *incolla qui esempi prompt MJ v7, screenshot output, parametri testati*

---

## Next actions

- [ ] Testare `--oref` con foto manichino your-use-case standard
- [ ] Testare `--sref` con moodboard editorial wall per drop concept
- [ ] Creare nota Topic: `Topics/ai/prompting/midjourney-prompting.md`
- [ ] Decidere: investire in MJ subscription per creatività editoriale? Marco Ferrante check prima
