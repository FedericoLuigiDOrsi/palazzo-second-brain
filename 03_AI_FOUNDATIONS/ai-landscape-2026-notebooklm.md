---
title: "AI Landscape 2026 — Hub NotebookLM (52 fonti + 10 report)"
date: 2026-05-07
status: consolidated
domain: ai
subtopic: landscape
topic: "ai-landscape-2026"
tags: [ai/landscape, landscape, notebooklm, reference]
source: "NotebookLM — 52 fonti curate via scoring ADRF + 10 report generati"
source_url: ""
aliases: ["AI tools 2026", "panorama AI maggio 2026", "AI landscape hub"]
related: ["[[claude-glossario-2026]]", "[[claude-multi-agent-patterns]]", "[[mcp-model-context-protocol]]", "[[voice-agents-stack-2026]]", "[[video-generation-2026]]", "[[image-generation-2026-fashion]]", "[[google-models-2026]]"]
flashcards: false
---

# AI Landscape 2026 — Hub NotebookLM

Hub di riferimento al panorama AI a maggio 2026. Punto d'ingresso a 52 fonti curate (ADRF score ≥ 6.5) caricate in un singolo NotebookLM, da cui sono stati generati 10 report tematici. Le note `Topics` collegate filtrano il segnale dal rumore.

---

## Ricerca: come è stato costruito

Pipeline standard `ricerca [topic]` in 3 step:
1. **Step 1** — 5 prompt Perplexity multi-segnale (engineering, community, learning, advanced, meta-landscape) per text/code, image, video, audio/voce, orchestrazione
2. **Step 2** — Scoring ADRF (Authority 0.35 · Depth 0.30 · Relevance 0.25 · Freshness 0.10) sui ~71 link grezzi raccolti → 52 tenuti, 19 scartati (soglia ≥ 6.5)
3. **Step 3** — Caricamento in NotebookLM singolo + generazione 10 report tematici tramite 9 prompt customize

---

## 52 fonti caricate (per categoria)

### Meta-landscape & report
- hai.stanford.edu/ai-index/2026-ai-index-report
- a16z.com/the-state-of-generative-media-2026
- stateofartificialintelligence.com
- karpathy.bearblog.dev/sequoia-ascent-2026
- latent.space/p/2026

### Text & Code
- artificialanalysis.ai/leaderboards/models
- github.com/aider-ai/aider
- platform.claude.com — whats-new-claude-4-7
- arxiv.org/abs/2601.03267
- reddit.com/r/ClaudeAI — 52_controlled_benchmarks_on_claude_code
- vellum.ai/llm-leaderboard
- morphllm.com/swe-bench-pro
- llm-stats.com
- datacamp.com/blog/best-agentic-ide
- replit.com/agent4
- windsurf.com/download

### Image generation & editing
- github.com/comfy-org/ComfyUI
- docs.midjourney.com/.../Version
- developers.googleblog.com/imagen-4-now-available
- stability.ai — introducing-stable-diffusion-3-5
- gemini.google/overview/image-generation
- news.adobe.com/.../firefly-image-3
- adobe.com/products/photoshop/generative-fill
- krea.ai
- flux-2.com/image/flux-2-pro

### Video generation & editing
- runwayml.com/research/introducing-runway-gen-4.5
- developers.googleblog.com/introducing-veo-3-1
- openai.com/index/sora-2
- blog.google — veo-3-1-ingredients-to-video
- runwayml.com/research/introducing-runway-gen-4
- huggingface.co/Lightricks/LTX-Video
- lumalabs.ai/ray
- blog.adobe.com — luma-ray3-firefly
- heygen.com/blog/best-ai-video-generators
- zapier.com/blog/best-ai-video-generator
- reddit.com/r/AI_Agents — top_4_ai_tools_for_video_creation_in_2026
- reddit.com/r/AI_UGC_Marketing — best_for_creating_reels
- pika.art

### Audio, voice & music
- developers.openai.com/api/docs/guides/realtime
- elevenlabs.io/v3
- suno.com/blog/v5-5
- podcast.adobe.com — enhance-speech
- hume.ai/empathic-voice-interface
- cartesia.ai/vs/elevenlabs-vs-playht
- fal.ai/learn/tools/ai-music-generators
- descript.com/studio-sound
- izotope.com/en/products/rx
- openrouter.ai/google/chirp-3/pricing
- retellai.com
- vapi.ai
- udio.com
- krisp.ai

---

## 10 report generati (NotebookLM)

| # | Report | Audience | Note di affidabilità |
|---|--------|----------|----------------------|
| 1 | Executive Snapshot — Panorama AI maggio 2026 | [USER] | Buono ma cita case study marketing come fossero benchmark |
| 2 | Text & Code Deep Dive | [USER] | Solido sui pattern già nel vault, sospetto sui benchmark numerici (MathArena, GPQA Elite) |
| 3 | Image Generation — Focus Fashion | [USER] | Verificare esistenza Midjourney v8.1 e pricing GPU minutes |
| 4 | Video Generation Deep Dive | [USER] | Veo 3.1 Scene Extension 140s da verificare, pricing volatili |
| 5 | Audio, Voice & Music | [USER] | Eleven v3 specs miste con v2, Lyria 3 pricing da confermare |
| 6 | Agenti & Orchestrazione (non generato) | [USER] | — |
| 7 | Comparativo costi 1000 capi/mese (non generato) | [USER] | — |
| 8 | Decision Report your-use-case Q3-Q4 2026 | [USER] | Sezioni sensate ma KPI ($280k/mese MDS, NPS +38%) sono case study marketing |
| 9 | Onboarding team — Guida Operativa your-use-case | Team | Buono come copy formativo, contiene gli stessi numeri sospetti |
| 10 | Analisi Evoluzione 2025-2026 | [USER] | Sintesi onesta, è il piú affidabile come overview |

I file md originali sono salvati fuori vault (cartella NotebookLM personale), non duplicati qui per evitare propagazione di allucinazioni.

---

## ⚠️ Red flags — claim da non citare senza verifica

NotebookLM tende a ripetere claim viste su 1-2 fonti come fossero universali. Da maneggiare con le pinze:

1. **Midjourney v8.1 (rilascio 30 aprile 2026)** — l'ultima versione confermata pubblicamente è v7. Probabile ricostruzione speculativa.
2. **"Costo $25.50/mese per 1000 capi your-use-case end-to-end"** (Report 9) — numero ottimistico che non considera retry, fail rate, voice/video. Non usare per pricing reale.
3. **"Medical Data Systems $280.000/mese recovered"** + **"Pine Park NPS +38%"** — case study marketing Retell AI, citati in 3 report come verità di settore.
4. **"CONTRACT.md riduce costi 54% e qualità da 5/10 a 9/10"** — viene da UN benchmark singolo (r/ClaudeAI 52 benchmarks). Pattern utile, NON legge fisica.
5. **"Cache hit rate 98%"** — stesso cherry-pick.
6. **Pricing volatili**: Sora Pro $200/mo, Google AI Ultra $249.99/mo, Lyria 3 Pro $0.08/brano, Chirp 3 $0.016/min — verifica sui siti ufficiali prima di citarli al team.
7. **Benchmark sospetti**: "MathArena Apex SOTA", "Video-MMMU leader", "GPQA Diamond Elite" senza link verificabili.
8. **Hume EVI ~300ms latency** — dato di marketing, non benchmark indipendente.

---

## Cosa è solido (ground truth confermato dal vault)

- Pattern **Sonnet authors / Haiku implements** → coerente con [[claude-multi-agent-patterns]]
- **L0/L1/L2 codebase indexing** + cache come driver costo → coerente con vault
- **MCP come standard di integrazione** → confermato in [[mcp-model-context-protocol]]
- **Agent Teams paralleli più costosi del sequenziale** → coerente con multi-agent patterns
- **CLAUDE.md vs CONTRACT.md** (constitution vs task brief) → già nel glossario

---

## Note Topics derivate (segnale filtrato)

- [[voice-agents-stack-2026]] — Retell, Vapi, Hume, Eleven v3 → opportunità voice agent your-use-case
- [[video-generation-2026]] — Sora 2, Veo 3.1, Runway Gen-4.5 + use case reel/catalogo
- [[image-generation-2026-fashion]] — Nano Banana Pro/2, Firefly 3, MJ → split workflow editorial vs batch
- [[google-models-2026]] — Gemini 3.1 Pro/Flash/Lite, Chirp 3, Lyria 3, Gemma 4

## Connected to

[[claude-glossario-2026]] | [[claude-multi-agent-patterns]] | [[claude-skill-libraries-2026]] | [[mcp-model-context-protocol]] | [[marketplace-prompt-engineering]] | [[marketplace-ai-prompting]]
