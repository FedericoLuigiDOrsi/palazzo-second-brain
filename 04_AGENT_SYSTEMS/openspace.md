---
title: "OpenSpace — self-evolving skill framework per agenti AI"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: claude
topic: "openspace"
tags: [ai/claude, openspace, skill-system, self-evolving]
source: "HKUDS/OpenSpace + ispezione diretta /tmp/openspace"
source_url: "https://github.com/HKUDS/OpenSpace"
aliases: ["openspace", "self-evolving skills", "skill engine HKUDS"]
related: ["[[OpenClaw — Map of Content]]", "[[mcp-model-context-protocol]]", "[[claude-glossario-2026]]"]
flashcards: false
---

## Concetto

OpenSpace è un framework Python che trasforma un agente AI in un sistema con un quaderno di ricette che si aggiorna da solo. Ogni esecuzione di task viene registrata, un Analyzer LLM la rilegge, e un Evolver propone diff alle skill esistenti — riparandole (FIX), specializzandole (DERIVED), o estraendo pattern nuovi (CAPTURED). Tutto versionato in un DAG con lineage tracciabile (parent_skill_ids, generation, change_summary).

Differenza chiave da Anthropic Skills: quelle sono statiche, scritte e mantenute a mano. OpenSpace chiude il loop — la skill si riscrive sulla base dell'esperienza.

## Perché è importante

Il problema reale che affronta — "skill che si rompono quando le API cambiano, e nessuno se ne accorge finché tutto va in errore" — è un pain concreto in qualsiasi sistema di agenti in produzione. Per your-use-case, dove dipendiamo da scraping your-marketplace/your-auction-site e workflow n8n, è un rischio reale.

Ma la soluzione proposta ha trade-off pesanti:
- Evolver senza safety rails (no max_diff_size, no rollback) — rischio di corruzione skill
- Costo per task con evoluzione attiva: $0.30-1.50 vs $0.05-0.20 standard
- Skill esistenti Claude Code non importabili senza rewrite sostanziale

## Come si applica

**Decisione (sintesi tesi-preliminare):** PIVOT, non GO completo.

Adottiamo i pattern (skill DAG con lineage, capture from session, quality metrics manuali) senza installare OpenSpace come runtime per Claude Code. Eventuale uso futuro: workshop sperimentale isolato in `/tmp/openspace-experiments/` per task your-use-case specifici (candidato: monitor your-marketplace strutturato), mai connesso al runtime produzione.

Pattern estraibili immediatamente:
1. Frontmatter `parent_skill: [[xxx]]` + `change_summary` per versionare manualmente skill che evolvono
2. Skill custom `extract-skill-from-session` che a fine sessione propone uno SKILL.md riusabile
3. Track manuale di `applied_rate` / `completion_rate` su skill chiave

## Architettura (5 layer)

| Layer | Cartella | Verdetto |
|-------|----------|----------|
| Self-Evolution Engine | `skill_engine/` | research-prototype (loop reale, mancano safety rails) |
| Unified Grounding | `grounding/` | mixed (shell ✅ / web ✅ / MCP ⚠️ beta / GUI ⚠️ research) |
| Cloud Community | `cloud/` | locale + sync manuale CLI |
| Agent System | `agents/` | layer sottile su LiteLLM |
| Communication Gateway | `communication/` | WhatsApp + Feishu adapter |

Storage: SQLite locale + sidecar `.skill_id` accanto a SKILL.md.
Default LLM: `openrouter/anthropic/claude-sonnet-4.5`.

Tre entrypoint MCP (`openspace-mcp`) espongono 4 tool: `execute_task`, `search_skills`, `fix_skill`, `upload_skill`.

## Connected to

[[OpenClaw — Map of Content]] | [[mcp-model-context-protocol]] | [[claude-glossario-2026]]

°01-architettura-reale °02-stack-sicurezza-costi °03-confronto-openclaw-anthropic °tesi-preliminare-2026-05-09

## Flashcard

Q: Quali sono i 3 trigger di evoluzione skill in OpenSpace e cosa fanno?
A: {{FIX = ripara skill rotta in-place (stesso name+path, nuovo skill_id, parent = versione precedente). DERIVED = crea versione specializzata o composta da 1+ parent (nuovo nome, nuova directory). CAPTURED = estrae pattern nuovo da execution riuscita senza skill parent (root node DAG)}}

Q: Perché OpenSpace è classificato come PIVOT e non GO per lo stack di [USER]?
A: {{Tre motivi: skill Claude Code esistenti richiedono rewrite per essere compatibili (frontmatter sì, body no — manca tool calls espliciti); Evolver senza safety rails (no max_diff_size, no rollback) è rischio per skill produzione; costo per task con evoluzione 5-10× superiore a Claude Code standard}}

Q: Qual è la differenza tra skill_id e skill name in OpenSpace?
A: {{skill_id è l'identifier univoco di una specifica versione (es. `weather__imp_a1b2c3d4`). name è il nome logico condiviso tra tutte le versioni FIXED della stessa skill. Una FIX produce nuovo skill_id ma stesso name+path; una DERIVED produce nuovo nome e nuova directory}}
