# Prompt template — Workflow Ricerca v1 (Tavily edition)

Tutti i prompt e config usati nei nodi del workflow n8n.

---

## 1. Tavily Search — 4 query parallele con domain filter

Ognuno di questi è inviato come singolo POST a `https://api.tavily.com/search`.
Tavily restituisce JSON strutturato con `results` array, ogni result ha `url`, `title`, `content` (snippet), `score` (relevance 0-1), `published_date`.

A differenza di Perplexity, qui non scriviamo prompt prosa: combiniamo **query short** + **domain filter** per discrimination per dominio.

### Query A — Engineering / Build

```json
{
  "api_key": "{{ $vars.TAVILY_API_KEY }}",
  "query": "{{ topic + focus }} GitHub implementation code documentation",
  "search_depth": "advanced",
  "max_results": 10,
  "include_domains": [
    "github.com",
    "docs.python.org",
    "developer.mozilla.org",
    "kubernetes.io",
    "docs.docker.com"
  ],
  "include_answer": false,
  "include_raw_content": false
}
```

### Query B — Community Insight

```json
{
  "api_key": "{{ $vars.TAVILY_API_KEY }}",
  "query": "{{ topic + focus }} discussion practitioner experience problems",
  "search_depth": "advanced",
  "max_results": 10,
  "include_domains": [
    "reddit.com",
    "news.ycombinator.com",
    "stackoverflow.com",
    "lobste.rs"
  ]
}
```

### Query C — Learning / Long-form

```json
{
  "api_key": "{{ $vars.TAVILY_API_KEY }}",
  "query": "{{ topic + focus }} tutorial deep dive technical explanation",
  "search_depth": "advanced",
  "max_results": 10,
  "include_domains": [
    "youtube.com",
    "medium.com",
    "dev.to",
    "substack.com",
    "towardsdatascience.com"
  ]
}
```

### Query D — Advanced / Academic / Industry Reports

```json
{
  "api_key": "{{ $vars.TAVILY_API_KEY }}",
  "query": "{{ topic + focus }} research paper whitepaper analysis",
  "search_depth": "advanced",
  "max_results": 5,
  "include_domains": [
    "arxiv.org",
    "semanticscholar.org",
    "acm.org",
    "ieee.org",
    "mckinsey.com",
    "bcg.com"
  ]
}
```

**Tavily response structure** (per nodo Aggregate):

```json
{
  "query": "...",
  "results": [
    {
      "title": "...",
      "url": "https://...",
      "content": "snippet 200-500 chars",
      "score": 0.94,
      "published_date": "2024-08-15"
    }
  ],
  "response_time": 1.2
}
```

**Note**:
- `search_depth: "advanced"` costa 1 credit Tavily, `basic` ne costa 0.5 ma estrae meno contesto. Usiamo advanced.
- Per topic in italiano, considera aggiungere `"include_domains"` con domini IT (rivisteit.com, ilfoglio.it, ecc.) per query specifiche.
- `include_raw_content: false` perché v1 usa solo snippet. v2 attiverà `true` per content fetching integrato.

---

## 2. Haiku 4.5 — Scoring ADRF batch

Singola call, batch di tutti i link aggregati. Output JSON strutturato.

```
You are a research source evaluator. Score each URL using the ADRF formula:

Score = 0.35·A + 0.30·D + 0.25·R + 0.10·F

- Authority (A, 0-10): source credibility. GitHub repo with >500 stars + recent commits = 9-10. Reddit thread with >50 technical comments = 7-8. Personal blog unknown = 3-4. Official docs = 9-10.
- Depth (D, 0-10): content depth from URL/title. Paper / complete repo / video >30min = 9-10. Short post / overview = 3-4.
- Relevance (R, 0-10): topical fit to "{{ $json.topic }}".
- Freshness (F, 0-10): year >2024 = 10. 2022-2023 = 7. 2020-2021 = 5. <2020 = 3 (unless classic reference).

Practical rules:
- github.com → high A if main repo (not fork), README rich, starred
- reddit.com/r/[technical_subreddit] → medium-high A if long thread
- youtube.com → high D only if title suggests technical depth, not basic tutorial
- medium.com/personal blogs → judge case-by-case from title

Topic: {{ $json.topic }}
Focus: {{ $json.focus || "no specific focus" }}

URLs to score:
{{ $json.urls_with_metadata }}

Output ONLY valid JSON, no other text:
{
  "scored": [
    {
      "url": "...",
      "title": "...",
      "A": 0-10,
      "D": 0-10,
      "R": 0-10,
      "F": 0-10,
      "score": float,
      "reason_if_low": "string or null"
    }
  ]
}
```

**apiyi request** (POST `https://api.apiyi.com/v1/chat/completions`):

```json
{
  "model": "claude-haiku-4-5-20251001",
  "max_tokens": 4096,
  "messages": [
    { "role": "system", "content": "You return only valid JSON. No prose, no markdown fences." },
    { "role": "user", "content": "{{ prompt above }}" }
  ]
}
```

Header: `Authorization: Bearer sk-XXX` (la tua key apiyi).
Response parsing: `data.choices[0].message.content` (formato OpenAI Chat Completions).

---

## 3. Sonnet 4.6 — Synthesis grounded

Riceve link tenuti (score ≥ 6.5) + topic + focus. Genera sintesi strutturata.

```
You are a research synthesizer producing grounded, citation-rich knowledge for a personal Second Brain.

Topic: {{ $json.topic }}
Focus (optional): {{ $json.focus || "general overview" }}

Sources to ground on (high-quality, ADRF score ≥ 6.5):
{{ $json.sources_with_metadata }}

Produce a structured synthesis in Italian ([USER]'s working language) with these EXACT 5 sections:

## Concetti chiave
[The core ideas a practitioner must understand. 250-400 words. Inline citations [Fonte N] where N matches source list. No bullet dumps — write in prose.]

## Stato dell'arte
[What is currently established practice as of {{ now.year }}. 250-400 words. Cite sources for non-obvious claims. Flag explicitly when something is contested or evolving.]

## Anti-pattern
[What experts say does NOT work, and why. 200-350 words. Concrete examples from the sources. This section is critical — do not skip even if sources are mostly positive.]

## Open questions
[What is still disputed, unknown, or under-researched. 150-250 words. Phrase as actual questions [USER] might investigate further.]

## Connessioni con vault your-use-case
[How this topic connects to vintage fashion resale, e-commerce, marketplace dynamics, or AI/automation if relevant. 150-300 words. If no obvious connection, say so explicitly — do not force it.]

Then add this final section:

## Da promuovere in /Topics

[List 2-4 atomic note titles that should be created from this synthesis. Format as Obsidian wikilinks: [[topic-name-here]]. These should be specific, narrow, and atomic — not the broad topic itself.]

CONSTRAINTS:
- Italian language throughout
- Inline citations [Fonte 1], [Fonte 2], etc. where N matches the position in the source list
- No emojis, no markdown decorations beyond standard headings
- Do not invent facts — if sources don't support a claim, omit it
- Length total: 1000-1700 words
```

**apiyi request** (POST `https://api.apiyi.com/v1/chat/completions`):

```json
{
  "model": "claude-sonnet-4-6",
  "max_tokens": 4096,
  "messages": [
    { "role": "user", "content": "{{ prompt above }}" }
  ]
}
```

Header: `Authorization: Bearer sk-XXX`. Stessa credential di Haiku/Reranker.

**Switch modello** (esempi):
- Cheap: `"model": "kimi-k2-0905"` o `"model": "kimi-k2.6"` — saving 5-8x
- Premium: `"model": "claude-opus-4-7"` — top quality
- Reasoning: `"model": "claude-sonnet-4-6-thinking"` — extended thinking

---

## 4. BGE Reranker v2-m3 (NEW)

Tra Aggregate & Dedup e Haiku Scoring. Riordina i 35-40 link grezzi per relevance al topic, mantiene top 20.

**apiyi request** (POST `https://api.apiyi.com/v1/rerank`):

```json
{
  "model": "bge-reranker-v2-m3",
  "query": "{{ topic }} {{ focus }}",
  "documents": [
    "title 1: snippet 1",
    "title 2: snippet 2",
    "title N: snippet N"
  ],
  "top_n": 20,
  "return_documents": false
}
```

**Response** (Cohere/Voyage style):

```json
{
  "results": [
    { "index": 5, "relevance_score": 0.95 },
    { "index": 12, "relevance_score": 0.88 },
    { "index": 0, "relevance_score": 0.82 }
  ]
}
```

**Note**:
- `index` è la posizione del documento nell'array originale `documents[]`
- `top_n: 20` è ottimale per 35-40 link grezzi. Se Tavily restituisce <25 link totali, alza a `top_n: 25` o non perderai nulla.
- Costo trascurabile (~$0.001 per call) — ROI massimo: scarti rumore prima di pagare LLM scoring
- Multilingue: BGE-M3 supporta italiano nativamente, meglio dei reranker solo-EN

---

## 5. Output assembly (n8n Code node)

Assembla `sources_md` e `synthesis_md` da inviare nel webhook response.

```javascript
const items = $input.all();
const topic = $('Webhook').first().json.topic;
const focus = $('Webhook').first().json.focus || "";
const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const today = new Date().toISOString().split("T")[0];
const startTime = $('Webhook').first().json._startTime || Date.now();
const duration = Math.round((Date.now() - startTime) / 1000);

const scored = $('Haiku Scoring').first().json.scored;
const synthesis = $('Sonnet Synthesis').first().json.synthesis;
const kept = scored.filter(s => s.score >= 6.5);
const dropped = scored.filter(s => s.score < 6.5);

const cost = (
  0.04 +                                    // Perplexity x4
  (scored.length * 0.0001) +                // Haiku scoring
  0.06                                      // Sonnet synthesis
).toFixed(3);

const sources_md = `---
title: "Fonti — ${topic}"
date: ${today}
status: new
domain:${' '}
topic: "${topic}"
tags: [research, sources]
source: "Perplexity workflow v1"
focus: "${focus}"
research_cost: ${cost}
research_duration_sec: ${duration}
---

# Fonti — ${topic}

${focus ? `**Focus**: ${focus}\n\n` : ""}

## TENERE (score ≥ 6.5)

| URL | Score | A | D | R | F |
|-----|-------|---|---|---|---|
${kept.map(s => `| [${s.title || 'link'}](${s.url}) | ${s.score.toFixed(1)} | ${s.A} | ${s.D} | ${s.R} | ${s.F} |`).join('\n')}

## SCARTARE (score < 6.5)

| URL | Score | Motivo |
|-----|-------|--------|
${dropped.map(s => `| ${s.url} | ${s.score.toFixed(1)} | ${s.reason_if_low || 'low score'} |`).join('\n')}

**Totale**: ${kept.length} tenute / ${scored.length} scansionate
**Costo**: $${cost} | **Durata**: ${duration}s
`;

const synthesis_md = `---
title: "Sintesi — ${topic}"
date: ${today}
status: new
domain:${' '}
topic: "${topic}"
tags: [research, synthesis]
source: "Perplexity workflow v1 grounded"
focus: "${focus}"
related: []
---

# Sintesi — ${topic}

${synthesis}

---

## Fonti citate

${kept.map((s, i) => `[Fonte ${i+1}] [${s.title || s.url}](${s.url})`).join('\n')}
`;

return {
  json: {
    topic,
    slug,
    stats: {
      total: scored.length,
      kept: kept.length,
      dropped: dropped.length,
      cost: parseFloat(cost),
      duration_sec: duration
    },
    sources_md,
    synthesis_md
  }
};
```

---

## Note pratiche

- I prompt sono già testati in stile manuale; verificali su 1-2 topic noti prima di automatizzare in massa
- Se Sonnet allucina connessioni con your-use-case forzate, riduci la sezione finale (la versione corrente fa "if no obvious connection, say so explicitly", ma il modello a volte forza)
- Se Haiku scoring è troppo generoso (>80% link tenuti), abbassa la soglia a 7.0 invece di 6.5
- Per topic molto recenti (<6 mesi), aumenta peso F nello scoring da 0.10 a 0.20
