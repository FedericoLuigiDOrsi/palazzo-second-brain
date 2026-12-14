---
title: "Template Prompt Perplexity — Ricerca Fonti"
date: 2026-05-08
status: consolidated
domain: ai
subtopic: agenti
topic: "ricerca fonti notebooklm"
tags: [ai/agenti, perplexity, notebooklm, workflow, tool]
source: "Second Brain Agent"
source_url: ""
related: ["[[learning-log]]"]
flashcards: false
---

# Template Prompt Perplexity — Ricerca Fonti

Usati dal comando `ricerca [topic]`. Sostituisci `[TOPIC]` con l'argomento specifico.

Il sistema ha due livelli:
- **Fast Layer (A/B/C/D)** — URL-only, nessuna vault injection. Usa quando vuoi un dataset di fonti per NotebookLM.
- **Synthesis Layer (E/F/G)** — vault-anchored. L'agente inietta automaticamente il VAULT CONTEXT block prima di ogni prompt. Usa quando vuoi sintesi diretta o fonti per gap specifici.

---

## Prompt A — Engineering/Build

```
Find the top 10 GitHub repositories and official documentation links for [TOPIC].
Output: only URLs, one per line, no explanations.
Focus on: active repos (>100 stars, recent commits), official docs, real code implementations.
```

## Prompt B — Community Insight

```
Find the top 10 Reddit threads or forum discussions about [TOPIC].
Output: only URLs, one per line, no explanations.
Focus on: substantive discussions, expert replies, real problems and edge cases (not beginner Q&A).
```

## Prompt C — Learning/Spiegazione

```
Find the top 10 YouTube videos and technical blog posts that explain [TOPIC] in depth.
Output: only URLs, one per line, no explanations.
Focus on: long-form content, technical depth, specific implementations (not high-level overviews).
```

## Prompt D — Advanced (opzionale)

```
Find the top 5 academic papers or whitepapers about [TOPIC].
Output: only URLs, one per line, no explanations.
Focus on: recent publications, high citation, primary sources.
```

---

## SYNTHESIS LAYER — Prompt vault-anchored

> Il VAULT CONTEXT block viene generato automaticamente dall'agente. Non compilare manualmente.

### Come viene costruito il VAULT CONTEXT

L'agente esegue questo processo prima di generare E/F/G:

1. **Vault scan** — cerca note con titolo, tag o frontmatter `topic` che matchano il topic. Esclude `/Inbox/`, `/notebooklm-mcp/`.
2. **Level classification** (prima match vince):
   - Nessuna nota trovata → `no prior knowledge`
   - Nota in `/Inbox` o `status: new` → `surface familiarity`
   - Nota in `/Topics`, `status: in-progress` → `working knowledge`
   - Nota in `/Topics`, `status: consolidated`, ≥ 3 wikilink → `solid understanding`
3. **Context block costruito**:
```
VAULT CONTEXT (auto-generated):
I have [level] of [topic].
Known: [max 5 concetti chiave dalla nota].
Focus beyond: [3-5 gap specifici non coperti dalla nota, o vuoto se nota assente].
```
Per `solid understanding` si aggiunge: `Skip introductory material. Assume practitioner-level baseline.`

---

### Prompt raccomandati per livello di conoscenza

| Livello | Prompt consigliato | Perché |
|---|---|---|
| `no prior knowledge` | E | Ottieni una sintesi fondamentale prima di cercare fonti |
| `surface familiarity` | E + F | Sintesi per consolidare + contrasto per andare oltre |
| `working knowledge` | F + G | Failure cases + applicazione pratica nel tuo contesto |
| `solid understanding` | F + G | Solo critique e applicazione — salta i fondamentali |

---

### Prompt E — Report Sintetico

```
[VAULT CONTEXT]

Write a structured report on [TOPIC] covering:
1. Core mechanism — how and why it works
2. Key variables — what changes the outcome and in what direction
3. Failure modes — what breaks it, under what conditions
4. Current state — what has changed in the last 18 months
5. Open questions — what is still disputed or unknown

Format: prose sections, no bullet dumps.
Length: 400-600 words per section.
Cite sources inline. Flag low-confidence claims explicitly.
Do not cover what is already known (see VAULT CONTEXT above).
```

### Prompt F — Contrasto & Failure

```
[VAULT CONTEXT]

For [TOPIC], find sources that document:
- Failure cases and post-mortems
- Practitioner critiques (what experts say doesn't work in practice)
- Edge cases where standard advice breaks down
- Contrarian perspectives with supporting evidence

Output: URLs only, one per line.
Exclude: introductory content, success stories without failure analysis,
opinion pieces without evidence.
Prioritize: forums, practitioner blogs, case studies, technical post-mortems.
```

### Prompt G — Applicazione Pratica

```
[VAULT CONTEXT]

Find sources on how [TOPIC] is applied specifically in [CONTEXT].

Output: URLs only, one per line.
Focus on: concrete implementations, configuration examples, operational lessons.
Exclude: theoretical overviews, academic papers without applied sections,
content not specific to [CONTEXT].
```

**Auto-fill `[CONTEXT]`** (applicato dall'agente):
- Topic contiene `example`, `your-marketplace`, `resale`, `vintage` → `vintage resale e-commerce`
- Topic contiene `n8n`, `automazione`, `workflow`, `webhook` → `n8n workflow automation`
- Topic contiene `saas`, `stripe`, `auth`, `tenant` → `small team SaaS`
- Altrimenti → chiede conferma all'utente

---

## Scoring ADRF (dopo aver raccolto i link)

Usa il comando `score [lista-link]`. Formula:

```
Score = 0.35·A + 0.30·D + 0.25·R + 0.10·F
```

| Dimensione | Criteri |
|------------|---------|
| **Authority (A)** | GitHub (stars >500, commit recenti) = 9-10 · Reddit tecnico (>50 commenti) = 7-8 · Blog sconosciuto = 3-4 |
| **Depth (D)** | Paper / repo completo / video >30min = 9-10 · Post breve / overview = 3-4 |
| **Relevance (R)** | Pertinenza al topic — valuta da URL, titolo, piattaforma |
| **Freshness (F)** | >2023 = 10 · 2021-2022 = 7 · <2020 = 4 (salvo classici) |

**Soglia**: tieni score ≥ 6.5. Scarta il resto.

Output atteso:
```
📊 SCORING — [topic]

TENERE (score ≥ 6.5):
1. [URL] — Score: X.X | A:X D:X R:X F:X

SCARTARE (score < 6.5):
- [URL] — Score: X.X — motivo: [superficiale / irrilevante / duplicato]

TOTALE: [N tenuti] / [N totali]
```

Salva la lista filtrata in `/Reference/[topic]-sources.md`.
