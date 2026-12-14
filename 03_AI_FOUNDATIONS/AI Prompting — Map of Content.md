---
title: "AI Prompting — Map of Content"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "moc-prompting"
tags: [ai/prompting, moc, prompt-engineering]
source: "Sessione studio 2026-05-11"
aliases: ["prompting moc", "prompt engineering map"]
related: ["[[AI — Map of Content]]", "[[AI Master — Map of Content]]", "[[marketplace-ai-prompting]]", "[[pipeline-ricerca-fonti]]"]
flashcards: false
---

# AI Prompting — Map of Content
*Ultimo aggiornamento: 2026-05-11*

> Librerie di prompting per modelli testuali e image gen. Entry point per capire come promptare ciascun modello in modo efficace.

---

## Text Models

- [[claude-prompting]] — Adaptive Thinking, XML tags, few-shot, prompt caching, model selection (Haiku/Sonnet/Opus). Il modello più usato nel vault.
- [[chatgpt-prompting]] — Due famiglie opposte: GPT (4o, 4.1) vs o-series (o3, o4-mini). Prompting radicalmente diverso. Structured Outputs, reasoning_effort.
- [[perplexity-prompting]] — Search-first: prompt come guardrail per il motore web. Regole critiche: no few-shot, no URL nel testo. Focus modes, Sonar API.

## Image Generation

### Modelli Google / Gemini
- [[nano-banana-prompting]] — NB Pro vs NB 2: NB2 è il nuovo default (95% qualità, 2× veloce). Few-shot con 14 reference images. Editing conversazionale.
- [[google-imagen-prompting]] — Familia Imagen 4 (Fast/Standard/Ultra) distinta da Gemini 3 Pro Image. Structured prompt format ufficiale Google.

### Modelli occidentali
- [[midjourney-prompting]] — v7 default da Q3 2025. Omni Reference (--oref), Style Reference (--sref). No API pubblica: solo uso manuale editoriale.

### Modelli cinesi open source
- [[chinese-image-models]] — HunyuanImage 3.0, Qwen-Image, Z-Image-Turbo, Wan2.x, GLM-Image. Costo, deploy, prompting specifico. Z-Image-Turbo: $0.015/img vs $0.05 NB Pro.

---

## Concetti trasversali

### Principi che cambiano per modello
| Tecnica | Claude | ChatGPT GPT | ChatGPT o-series | Perplexity |
|---------|--------|------------|-----------------|-----------|
| Few-shot | ✅ 3-5 esempi | ✅ 1-5 esempi | ⚠️ solo se necessario | ❌ mai |
| Chain-of-Thought | `<thinking>` tags | "pensa passo dopo passo" | ❌ già interno | N/A |
| URL nel prompt | N/A | N/A | N/A | ❌ allucinati |
| XML tags | ✅ nativo | ✅ funziona | ✅ funziona | N/A |
| Ruolo/Persona | ✅ system prompt | ✅ system prompt | ⚠️ developer message | ✅ system prompt |

### Prompt caching (Claude API)
Cache read = 10% prezzo base. Struttura: Tools → System (static) → Messages (dynamic). Non modificare system prompt a runtime.

### Model selection rapido
- **Claude**: Sonnet 4.6 default → Haiku 4.5 per batch semplice → Opus 4.7 per agent complessi
- **OpenAI**: GPT-4.1 default → o4-mini per ragionamento → o3 per alta posta
- **Image**: NB2 default → NB Pro per hero con testo critico → Z-Image-Turbo per volume economico

---

## Connessioni con sistemi your-use-case

- [[marketplace-ai-prompting]] — architettura W3 + W7, prompt modulari Gemini. Quick win: implementare prompt caching su W7 n8n.
- [[marketplace-prompt-engineering]] — formula PBR e struttura prompt per foto prodotto
- [[prompt-library-visual]] — vocabolario ingredienti visivi (angoli, luce, materiali)

---

## Gap aperti

- `[ ]` Test Z-Image-Turbo vs NB Pro su prompt W3 your-use-case — coerenza manichino da validare
- `[ ]` Implementare prompt caching su W7 n8n — stima risparmio ~10× su cache hit
- `[ ]` Testare NB2 (vs NB Pro) su prompt W3: output visivo a confronto
- `[ ]` Testare few-shot con 14 reference images NB Pro — manichino your-use-case consistente
- `[ ]` Sonar API in n8n — gap detection automatica trend resale
- `[ ]` GPT-4.1 Structured Outputs su workflow copy — garantire schema Description_V2

---

## Note vault correlate

[[claude-glossario-2026]] | [[pipeline-ricerca-fonti]] | [[ai-modello-app-harness]] | [[AI — Map of Content]]

---

```dataview
LIST
FROM #ai/prompting
SORT date DESC
```
