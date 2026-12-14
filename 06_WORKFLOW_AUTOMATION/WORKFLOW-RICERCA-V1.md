# Workflow Ricerca v1 — n8n + Tavily + apiyi

**Status**: spec implementabile
**Ambiente target**: n8n self-hosted (`n8n.example.com`)
**Versione**: 1.0 (Tavily + apiyi proxy + BGE reranker)

---

## Cosa fa

Input: `{ topic: string, focus?: string }` via webhook
Output: JSON con `sources_md` + `synthesis_md` (stringhe markdown pronte per scrittura vault)

Tempo: 2-3 minuti per topic
Costo: ~$0.05-0.07 per topic
Speedup vs manuale: 15-20x

---

## Pipeline (7 step)

```
[Webhook POST /research]
        ↓
[Set Context]
        ↓
[Build 4 Queries] (Code: prompts + domain filter)
        ↓
[Tavily Search × 4 paralleli]
   ├── Engineering (github, docs sites)
   ├── Community (reddit, HN, stackoverflow)
   ├── Learning (youtube, medium, dev.to, substack)
   └── Advanced (arxiv, semanticscholar, mckinsey, bcg)
        ↓
[Aggregate & Dedup] → ~35-40 link grezzi
        ↓
[BGE Reranker v2-m3] (apiyi) → ordina per relevance al topic
        ↓
[Apply Rerank] → top 20 link
        ↓
[Haiku 4.5 ADRF Scoring] (apiyi) → scoring batch JSON
        ↓
[Parse Scoring] → split kept (≥6.5) / dropped
        ↓
[Sonnet 4.6 Synthesis grounded] (apiyi) → 6 sezioni italiano
        ↓
[Assemble Output] → sources_md + synthesis_md
        ↓
[Respond to Webhook] → JSON return al chiamante
```

---

## Stack scelto

| Componente | Servizio | Modello |
|------------|----------|---------|
| Search | Tavily | search-advanced |
| Rerank | apiyi proxy | `bge-reranker-v2-m3` |
| Scoring | apiyi proxy | `claude-haiku-4-5-20251001` |
| Synthesis | apiyi proxy | `claude-sonnet-4-6` |

**Vantaggio architetturale**: 3 nodi LLM su un singolo endpoint (apiyi). Una sola credential, switch modelli = cambia stringa.

---

## Setup credentials (una volta sola)

### 1. Tavily (Variable)

n8n → Settings → Variables → New
- Key: `TAVILY_API_KEY`
- Value: `tvly-XXXXX`

Tavily passa la key nel body, non in header → usa Variables.

### 2. apiyi (Credential)

n8n → Credentials → New → Header Auth
- Name: `apiyi API`
- Header Name: `Authorization`
- Header Value: `Bearer sk-XXXXX`

Linka questa credential ai 3 nodi: BGE Reranker, Haiku ADRF Scoring, Sonnet Synthesis.

---

## Modelli e costi

| Step | Modello | Costo/topic |
|------|---------|-------------|
| Tavily search × 4 | tavily-advanced | $0 (free tier) o $0.02 |
| BGE rerank | `bge-reranker-v2-m3` | ~$0.001 |
| ADRF scoring | `claude-haiku-4-5-20251001` (top 20 only) | ~$0.003 |
| Synthesis | `claude-sonnet-4-6` | ~$0.05 |
| **Totale** | | **~$0.054 free / $0.074 paid** |

A 5 ricerche/giorno = 150/mese × 4 query Tavily = 600/mese → entro free tier
Costo solo apiyi: ~$8/mese a 5/giorno.

---

## Endpoint

| Componente | URL |
|------------|-----|
| Webhook trigger | `POST n8n.example.com/webhook/research` |
| Tavily Search | `POST api.tavily.com/search` |
| apiyi Rerank | `POST api.apiyi.com/v1/rerank` |
| apiyi Chat | `POST api.apiyi.com/v1/chat/completions` |

---

## Trigger options

### A. cURL diretto (test)

```bash
curl -X POST https://n8n.example.com/webhook/research \
  -H "Content-Type: application/json" \
  -d '{"topic": "...", "focus": "..."}'
```

### B. Templater button da Obsidian (consigliato)

Vedi `SETUP-GUIDE.md` Step 9 per snippet completo.

### C. Skill Claude Code (futuro)

Skill custom in `~/.claude/skills/ricerca-perplexity/` che chiama il webhook e scrive il JSON di output direttamente nel vault.

---

## Output structure nel vault

```
/Reference/research/<topic-slug>/
├── sources.md       (lista filtrata + scoring ADRF + post-rerank info)
└── synthesis.md     (sintesi grounded 6 sezioni con citazioni inline)
```

---

## Limiti v1 (da risolvere in v2)

| Limite | Impact | v2 |
|--------|--------|-----|
| Nessun pre-check vault | duplica info che già hai | Smart Connections API integration |
| Nessun content fetch | sintesi solo da snippet | trafilatura/yt-dlp parallel fetch + raw_content Tavily |
| Nessun lock topic | trigger paralleli stesso topic = 3 file | lock file |
| Output via webhook return | richiede chiamante che scrive vault | direct write via MCP Tools |
| No notifica completion | check manuale | Telegram bot notification |

---

## Switch modelli rapido

In ogni nodo HTTP apiyi (Haiku Scoring, Sonnet Synthesis), cambia la stringa `model` nel body. Esempi:

**Cheap mode** (saving 5-8x sulla synthesis):
- Sonnet → `kimi-k2-0905` o `kimi-k2.6`

**Premium mode** (top quality):
- Sonnet → `claude-opus-4-7` o `claude-sonnet-4-6-thinking`

**Reasoning mode**:
- Sonnet → `claude-sonnet-4-6-thinking`
- Haiku → `claude-haiku-4-5-20251001-thinking`

Test su topic noto prima di switchare in produzione.

---

## File correlati

- `workflow-ricerca-v1.json` — workflow esportato n8n importabile
- `prompts.md` — template prompt + endpoint detail
- `SETUP-GUIDE.md` — step-by-step installazione 25 minuti
