---
title: "apiyi — Studio scelta modelli AI"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: landscape
topic: "model-selection-apiyi"
tags: [ai/landscape, apiyi, modelli, pricing, multi-provider]
source: "docs.apiyi.com"
source_url: "https://docs.apiyi.com/llms.txt"
aliases: ["api yi", "apiyi", "model routing apiyi"]
related: ["[[n8n]]", "[[marketplace-w3-workflow]]", "[[marketplace-w7-semantic-labeller]]"]
flashcards: false
---

# apiyi — Studio scelta modelli AI

> Hub multi-provider che mette OpenAI, Anthropic, Google, DeepSeek, Qwen, Kimi, GLM, Grok dietro **un'unica API key** e tre protocolli compatibili (OpenAI / Claude / Gemini nativi). Sostituisce la gestione di N account provider con un solo billing.

## Concetto

apiyi è un **proxy aggregatore** di 200+ modelli LLM. Punta uno SDK ufficiale (OpenAI, Anthropic, Google) al loro endpoint invece che a quello del vendor — il codice esistente non cambia, solo `base_url` e `api_key`. Pricing scontato vs. ufficiale (~20% in meno cumulando bonus ricarica + cambio).

**Endpoint:**
- Principale: `https://api.apiyi.com/v1`
- Backup: `https://vip.apiyi.com/v1`

**Protocolli compatibili:**
- OpenAI Chat Completions / Responses
- Anthropic Messages (Claude nativo)
- Gemini nativo
- Streaming SSE, multimodale (testo + immagini + frame video)

## Perché è importante

Per i sistemi di [USER] (your-use-case, n8n, Claude Code) significa **un solo punto di pagamento e routing** invece di gestire 5 provider separati. Vantaggi concreti:

- **Test A/B di modelli** senza riscrivere integrazioni — cambi `model: "..."` e basta
- **Failover** tra provider in caso di rate limit / downtime
- **Pricing aggregato** + sconti volume (utile per W3 / W7 dove ogni capo costa N chiamate)
- **Modelli regional** (Qwen, GLM, Kimi) altrimenti difficili da raggiungere senza account cinese

## Come si applica — decision matrix per use case [USER]

*Model ID verificati sull'account apiyi al 2026-05-09.*

| Use case | Model ID | Perché |
|----------|----------|--------|
| **Coding top / Claude Code** | `claude-opus-4-7` | Flagship Anthropic, generazione corrente. Ha anche `-thinking` per reasoning esteso |
| **Coding default / agenti** | `claude-sonnet-4-6` | Costo/qualità migliore per il 90% dei task. Variante `-thinking` se serve reasoning |
| **Coding cheap (batch / loop)** | `gemini-3-flash-preview` o `qwen3-coder-plus` | SWE-bench alto, frazione del costo. Per agent loop n8n |
| **Coding ultra-cheap** | `deepseek-v4-flash` o `glm-5.1` | Per task massivi; valida la qualità prima di scalare |
| **W3 AI Processor (analisi capi multimodale)** | `claude-haiku-4-5-20251001` o `gemini-2.5-flash` | Throughput alto, vision nativa, prezzo basso |
| **W7 Semantic Labeller (volume)** | `gemini-2.5-flash-lite` o `qwen3.6-flash` | Classificazione su migliaia di capi → ottimizza token cost |
| **Long context (vault, PDF lunghi)** | `gemini-2.5-pro` (2M ctx) | Unico con 2M context. Ideale analisi vault completo |
| **Reasoning complesso (one-shot)** | `gpt-5.4-pro` o `claude-opus-4-7-thinking` | Solo quando giustificato — i più cari |
| **OCR (documenti, label vintage)** | `deepseek-ocr` o `qwen-vl-ocr-latest` | OCR specializzato, più accurato di vision generico |
| **Image gen — your-marketplace wall** | `nano-banana-2` o `gemini-3.1-flash-image-preview-4k` | Volume, sfondo wall, costo basso |
| **Image gen — your-auction-site premium** | `nano-banana-pro` o `gemini-3-pro-image-preview-4k` | 4K, sfondo bianco professionale |
| **Image edit (preserva identità prodotto)** | `flux-kontext-pro` o `seedream-5-0-260128` | Edit controllato, non rigenerazione |
| **Video generation** | `veo-3.1-4k` o `veo-3.1-fast` (per draft) | Pipeline marketing/social your-use-case |
| **Embedding catalogo** | `gemini-embedding-2-preview` o `bge-m3` | bge-m3 è open e gratis-equivalente, gemini-emb-2 è premium |
| **Reranking (search results)** | `bge-reranker-v2-m3` | Pipeline RAG: embedding + rerank |

## Gotcha operativi

- **GPT-5.x family**: `temperature` deve essere `1`, usa `max_completion_tokens` (no `max_tokens`), niente `top_p`. Se passi parametri vecchi → errore silenzioso.
- **Modelli appena rilasciati**: instabilità nei primi giorni-settimane (timeout, errori). Testa SEMPRE in staging prima di metterli in workflow n8n produttivi.
- **Suffisso `-c`**: alcuni modelli hanno varianti `-c` con throughput o pricing diverso → leggi `/faq/model-name-suffix-c`.
- **Whitelist token**: puoi creare API key che accettano solo certi modelli — usalo per limitare i costi di un workflow specifico (es. W7 può chiamare SOLO Haiku).
- **Bilanciamento**: non c'è auto-failover tra modelli diversi. Implementa retry logic in n8n / codice se vuoi cascading.

## Strategia consigliata per your-use-case

1. **Production critical** (W3, customer-facing): `claude-sonnet-4-6` primary + `claude-haiku-4-5-20251001` fallback
2. **Batch / W7 / sperimentazione**: `gemini-2.5-flash-lite`, `deepseek-v4-flash`, `qwen3.6-flash` (5-10x meno costoso, valida qualità prima)
3. **Coding (Claude Code)**: `claude-opus-4-7` per task complessi, `claude-sonnet-4-6` default. Test `gpt-5.3-codex` come alternativa
4. **Image gen marketplace**: `nano-banana-2` per your-marketplace (volume), `nano-banana-pro` o `gemini-3-pro-image-preview-4k` per your-auction-site premium
5. **Embedding catalogo**: `bge-m3` (gratis-equivalent) → vector store. Per qualità top: `gemini-embedding-2-preview`
6. **OCR label/cartellini**: `deepseek-ocr` (specializzato, più accurato di vision generico)

## Inventario modelli — highlight cutting-edge disponibili

Modelli di frontiera attualmente accessibili (2026-05-09):

- **Anthropic**: Opus 4.7 (+thinking), Sonnet 4.6 (+thinking), Haiku 4.5 (+thinking)
- **OpenAI**: GPT-5.5, GPT-5.4 / 5.4-pro / 5.4-thinking-all, GPT-5.3-codex, GPT-5.1-codex-max
- **Google**: Gemini 3.1 Pro Preview (+thinking), Gemini 3 Flash Preview, Gemini 3.1 Flash Lite Preview
- **DeepSeek**: V4-pro, V4-flash, V3.2, R1-0528
- **xAI**: Grok 4.3, Grok 4.20 Beta (multi-agent), Grok-code-fast-1
- **Cinesi**: GLM 5.1, Kimi K2.6, Qwen 3.6 (max-preview / plus / flash), MiniMax M2.7
- **Image**: GPT-Image-2 / 2-VIP / 2-all, Nano Banana 2 / Pro, FLUX 2 (max/pro/flex), Seedream 5
- **Video**: VEO 3.1 (4k, fast, landscape variants)
- **Embedding**: Gemini Embedding 2 Preview, bge-m3 (open), text-embedding-3-large, qwen3-vl-embedding
- **Reranker**: bge-reranker-v2-m3

Convenzione naming: il suffisso `-thinking` attiva reasoning esteso (più caro, qualità superiore su task complessi). `-fast`, `-flash`, `-mini`, `-nano`, `-lite` = varianti più economiche e veloci.

## Da approfondire

- `[ ]` OpenClaw — agent tool proprietario apiyi (alternativa a Claude Code?)
- `[ ]` Test concreto Sonnet 4.6 vs Opus 4.5 su task your-use-case reali
- `[ ]` Pricing reale per W7 a regime: 1000 capi/mese × N chiamate
- `[ ]` Setup multi-key con whitelist per separare costi per workflow

## Connected to

[[n8n]] — il routing apiyi vive nei workflow n8n di your-use-case
[[marketplace-w3-workflow]] — W3 AI Processor consuma chiamate multimodali
[[marketplace-w7-semantic-labeller]] — W7 è il consumer più sensibile al pricing

## Risorse

- Index docs: https://docs.apiyi.com/llms.txt
- Pricing live: https://www.apiyi.com/account/pricing
- Model selection guide: https://docs.apiyi.com/faq/model-selection-guide
- Changelog: https://docs.apiyi.com/changelog
