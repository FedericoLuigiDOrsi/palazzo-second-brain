---
title: "Studio: Modelli Cinesi Open Source — Image Generation 2026"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "image-generation-cinese"
tags: [ai/prompting, image-gen, open-source, costi]
source: "WebSearch + NotebookLM (15 fonti)"
related: ["[[marketplace-ai-prompting]]", "[[marketplace-prompt-engineering]]", "[[AI — Map of Content]]"]
flashcards: false
---

# Studio: Modelli Cinesi Open Source — Image Generation 2026
---

## Gap Detection

✅ **Già nel vault:**
- [[marketplace-ai-prompting]] — architettura prompt W3+W7 per Gemini/Nano Banana (your-use-case specifico)
- [[marketplace-prompt-engineering]] — formula struttura prompt per foto prodotto

⚠️ **Da approfondire:**
- Nano Banana Pro vs 2: differenze di pricing e use case (nota W3 your-use-case non distingue)

🆕 **Genuinamente nuovo:**
- Panorama completo modelli cinesi OSS (HunyuanImage, Wan, Qwen-Image, Z-Image, GLM-Image)
- Pricing per immagine API vs self-host (mai documentato nel vault)
- Workflow ibrido multi-modello per ottimizzare costi
- Best practices prompting specifiche per modelli cinesi (diverse da MJ/SD)

## Note vault correlate

[[marketplace-ai-prompting]] | [[marketplace-prompt-engineering]] | [[prompt-library-visual]] | [[AI — Map of Content]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. https://github.com/Tencent-Hunyuan/HunyuanImage-3.0 — Score: 9.75 | A:10 D:9 R:10 F:10
2. https://github.com/Wan-Video/Wan2.2 — Score: 9.25 | A:10 D:9 R:8 F:10
3. https://www.runpod.io/articles/guides/comfy-ui-flux — Score: 8.70 | A:9 D:8 R:9 F:9
4. https://www.bentoml.com/blog/a-guide-to-open-source-image-generation-models — Score: 8.45 | A:8 D:8 R:9 F:9
5. https://wavespeed.ai/blog/posts/hunyuan-image-3-0-complete-guide-2026/ — Score: 8.15 | A:7 D:8 R:9 F:10
6. https://www.siliconflow.com/articles/en/best-open-source-image-generation-models-2025 — Score: 8.05 | A:8 D:7 R:9 F:9
7. https://comfy.org/cloud/pricing/ — Score: 8.05 | A:9 D:7 R:7 F:10
8. https://www.runpod.io/blog/open-source-model-roundup-2025 — Score: 8.10 | A:9 D:7 R:8 F:9
9. https://blog.laozhang.ai/en/posts/ai-image-generation-api-comparison-2026 — Score: 7.95 | A:6 D:8 R:9 F:10
10. https://dev.to/czmilo/tencent-hunyuan-image-30-complete-guide-in-depth-analysis-of-the-worlds-largest-open-source-57k3 — Score: 7.95 | A:6 D:8 R:9 F:10
11. https://www.mindstudio.ai/blog/what-is-wan-2-6-image — Score: 7.60 | A:7 D:7 R:8 F:10
12. https://budgetpixel.com/blog/best-open-source-image-models-right-now-hunyuan-image-3-vs-qwen-image-vs-z-image-turbo — Score: 7.45 | A:6 D:7 R:8 F:10
13. https://zimage.design/blog/z-image-vs-flux-comparison/ — Score: 7.45 | A:6 D:7 R:8 F:10
14. https://www.pixazo.ai/blog/top-open-source-image-generation-models — Score: 7.50 | A:6 D:7 R:9 F:9
15. https://www.secondtalent.com/resources/chinese-llms-for-ai-image-generation/ — Score: 7.05 | A:5 D:7 R:9 F:9

### Scartate
- https://overchat.ai/models/hunyuan-image — Score: 5.05 — superficiale
- https://renovateqr.com/blog/chinese-ai-models-april-2026 — Score: 5.80 — bassa autorità
- https://test-news.aibase.com/news/21623 — Score: 5.05 — duplicato/superficiale

---

## Report

### Il landscape 2026: i 5 modelli da conoscere

I lab cinesi hanno rilasciato open source (o open-weights) alcuni dei modelli di image gen più capaci al mondo. La differenza con i player US è strutturale: i modelli americani top (DALL-E, Imagen, Nano Banana) sono API-only. I cinesi si possono self-hostare, fine-tunare, e mettere in produzione senza lock-in.

**HunyuanImage-3.0 (Tencent)**
- 80B parametri totali, 13B attivi per token (architettura MoE)
- Architettura autoregressiva multimodale nativa — modella testo e immagine in un unico framework
- Non il classico DiT: "pensa" prima di generare, comprende world knowledge e prompt fino a 1000+ caratteri
- Licenza: Tencent Hunyuan Community License (commerciale sì, con attribuzione)
- VRAM: ≥ 3×80GB — non per consumer, richiede A100/H100
- Costo API: ~$0.030-0.06/img su aggregatori
- Punto forte: realismo premium, composizioni complesse, testo bilingue
- Punto debole: costosissimo da self-hostare; al momento solo text-to-image (editing planned)

**Qwen-Image (Alibaba/Qwen)**
- 20B+ parametri, architettura Diffusion + LLM
- Licenza: Apache 2.0 (commercial-ready senza restrizioni)
- Il suo superpower è il **text rendering multilingue**: font consistency, spatial alignment su sfondi complessi, EN+ZH+altro
- Supporta editing avanzato: style transfer, object insertion/removal, pose modification, background replacement
- Variante distillata: **Qwen-Image-Lightning** (12-25× più veloce, 4-8 step, no quality loss)
- Costo API: ~$0.015/img (4-5× più economico di Hunyuan)
- Punto forte: versatilità generazione+editing, testo, workflow complessi
- Punto debole: editing può essere instabile — usare prompt rewriting tool ufficiale

**Z-Image-Turbo (Alibaba/Tongyi-MAI)**
- 6B parametri, architettura S3-DiT (Scalable Single-Stream DiT)
- Licenza: Apache 2.0 full (incluso commerciale, fine-tuning, self-hosting)
- Sub-second generation su H800; gira su 16GB VRAM consumer (RTX 4080/4090/3090)
- **Speed King**: ~1s a 1024×1024 su H800. Competitivo con modelli molto più grandi su benchmark standard
- Bilingual typography (EN+ZH) post-training nativo — il migliore per testo nelle immagini
- Costo API: ~$0.015/img (identico a Qwen)
- Punto forte: volume, iterazione rapida, batch, edge deployment, costo zero friction
- Punto debole: ecosystem più piccolo vs SD/FLUX (meno LoRA community)

**Wan2.x (Alibaba)**
- 14B parametri base, architettura DiT MoE
- Wan 2.1 e 2.2: Apache 2.0. **Wan 2.6: commerciale** (API-only, ~$0.03/img)
- Focus principale: video (fino a 1080p/24fps). Image è secondario (editing, i2i, t2i)
- Versione leggera 1.3B-1.4B: gira con 8.19GB VRAM
- Utile per: product shot variations con reference image, character consistency multi-clip
- Punto debole: per image-only non è il top; per video è tra i migliori open source

**GLM-Image (Zhipu AI / Z.ai)**
- 9B AR generator + 7B DiT decoder + Glyph Encoder dedicato
- Architettura ibrida AR+DiT: il migliore open source assoluto per tipografia densa (infografiche, poster, menu, packaging)
- Licenza: open source (verificare commercial terms su Zhipu repo)
- Punto di forza unico: Glyph Encoder rende il testo denso leggibile dove tutti gli altri falliscono
- Limite: target resolution deve essere divisibile per 32; prompt testo deve usare virgolette + prompt enhancement via GLM-4.7

---

### Pricing: confronto per immagine (maggio 2026)

| Modello | Prezzo/img | Note |
|---------|-----------|------|
| GPT Image 1 Mini (Low) | $0.005 | Più economico in assoluto |
| Z-Image-Turbo | $0.015 | Speed King, Apache 2.0 |
| Flux 2 Schnell | $0.015 | Buon rapporto qualità/prezzo |
| Qwen-Image | $0.015 | Text rendering ottimo |
| Imagen 4 Fast (Google) | $0.020 | Bilanciato |
| Hunyuan Image 3.0 | $0.030-0.06 | Premium, costoso |
| Gemini 3 Pro Image | $0.035 | Editing conversazionale |
| **Nano Banana Pro** | **~$0.05** | Tramite aggregatori (80% off da listino) |
| Midjourney | Subscription | No API pubblica; ottima UX |

**Scale economics (100K img/mese):**
- GPT Image 1 Mini: $500/mese
- Z-Image-Turbo: $1.500/mese
- Flux 2 Schnell: $1.500/mese
- Imagen 4 Fast: $2.000/mese
- Hunyuan Image 3.0: $3.000-6.000/mese
- GPT Image 1.5 (Std): $4.000/mese

**Self-hosting Z-Image-Turbo su RunPod:**
- RTX 3090 (24GB): ~$0.22/hr community cloud
- Z-Image-Turbo genera ~1 img/sec su H800 → costo reale per immagine < fraction of cent a volume
- Setup: ComfyUI + template RunPod, first launch ~10min, poi istantaneo

---

### Best practices prompting — modelli cinesi

**Differenza fondamentale vs Midjourney:**
- Midjourney: interpretazione artistica, stylistic bias, prompt brevi funzionano bene
- Modelli cinesi (Hunyuan, Qwen): **aderenza letterale**, world-knowledge reasoning, prompt lunghi = meglio

**Struttura prompt universale per modelli cinesi:**
```
[Soggetto + dettagli] → [Stile] → [Composizione] → [Luci]
```

**HunyuanImage — tecniche specifiche:**
- Prompt fino a 1000+ caratteri: sfruttare la lunghezza
- Usare version Instruct per Chain-of-Thought (analizza, espande, poi genera)
- Prompt in cinese a volte migliori per contenuti culturalmente specifici
- Quality boosters ancora utili: `high detail, sharp focus, photorealistic, 4K`

**Z-Image-Turbo — tecniche specifiche:**
- Workflow "concept → refine": genera molte variazioni fast, poi rifinisci
- Per testo nell'immagine: il migliore — nessun tool aggiuntivo necessario

**Testo nelle immagini — regole universali:**
1. Metti il testo tra **virgolette** nel prompt: `"scrivi 'BRAND NAME' sull'etichetta"`
2. Specifica lingua esplicitamente: `"in italiano"`, `"in inglese"`
3. Descrivi font/stile: `"sans-serif bold"`, `"neon sign"`, `"handwritten"`
4. Testo breve funziona meglio (2-10 parole)
5. Per Hunyuan: usa inference steps 40-50 per immagini text-heavy

**Wan2.x per video — struttura prompt:**
```
[Stile globale] → [Shot 1 (0-2s): scena apertura] → [Shot 2 (2-5s): azione] → 
[Movimento camera] → [Audio]
```
Prompt expansion automatica tramite LLM (opzionale, aggiunge 3-4s)

---

### Applicabilità your-use-case

**Scenario: sostituire Nano Banana Pro per W3 (foto prodotto)**

Attuale: Nano Banana Pro → ~$0.05/img tramite aggregatori

Alternativa 1 — Z-Image-Turbo ($0.015/img API, o self-host):
- Risparmio: ~70% vs NB Pro
- Pro: Apache 2.0, fast, buon photorealism
- Contro: meno "ragionamento" sul capo, meno world knowledge
- Test necessario: manichino your-use-case (matte black torso + muro europeo)

Alternativa 2 — Qwen-Image ($0.015/img):
- Simile costo, migliore per testo se description_v2 integrata nell'immagine
- Editing suite utile per varianti

Alternativa 3 — Workflow ibrido:
- Z-Image-Turbo per esplorare variazioni (fast/cheap)
- Nano Banana Pro solo per hero images finali
- Risparmio stimato: 50-60% vs tutto NB Pro

**Gap critico da validare**: i modelli cinesi mantengono la coerenza identità manichino (matte black torso, red pole) su iterazioni multiple? Richiede test pratico.

---

## Sezione ricerca — materiale da incollare

> *incolla qui ulteriori link, thread Reddit, benchmark che trovi*

---

## Next actions

- [ ] Testare Z-Image-Turbo su RunPod con prompt W3 your-use-case standard → confronto output vs NB Pro
- [ ] Testare Qwen-Image per generazione descrizioni prodotto con testo embedded
- [ ] Creare nota Topic consolidata: `Topics/ai/prompting/chinese-image-models.md`
- [ ] Aggiungere voce "confronto costi image gen" a [[marketplace-ai-prompting]]
- [ ] Aggiornare `_vault-config.md`: subtopic `prompting` già aggiunto ✅
- [ ] Smistare in `Topics/ai/prompting/` dopo validazione
