---
title: "NotebookLM Reports — Claude Power Stack 2026 (7 report)"
date: 2026-05-07
status: consolidated
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, ai, reference, notebooklm]
source: "NotebookLM — 62 fonti scorate ADRF (skills, MCP, multi-agent, vibe coding)"
source_url: ""
aliases: ["claude power stack", "notebooklm claude reports"]
related: ["[[claude-glossario-2026]]", "[[claude-delega-framework-5-layer]]", "[[claude-skill-libraries-2026]]", "[[claude-multi-agent-patterns]]", "[[claude-orchestratore-stack]]", "[[multi-agent-systems]]", "[[claude-code]]", "[[mcp-model-context-protocol]]", "[[openclaw-skill-system]]"]
flashcards: false
---

# NotebookLM Reports — Claude Power Stack 2026

> 7 report tecnici prodotti da NotebookLM sul dataset di 62 fonti curate (sessione 2026-05-07). I concetti genuinamente nuovi sono stati estratti in `/Topics/claude-*`. Questo file è l'indice navigabile.

## Dataset di partenza
- 62 fonti tenute (score ADRF ≥ 6.5), 6 cluster tematici
- Cluster: Anthropic Official (15) | Superpowers & marketplace (9) | Multi-agent orchestration (11) | Vibe coding & workflow (14) | Engineering competitor (3) | Community Reddit/HN (10)
- Lista completa nei prompt research (vedi Reference/claude-power-stack-research-prompts.md se salvato)

## Indice dei 7 report

| # | Report | Estratto in nota Topics |
|---|---|---|
| 1 | Guida Strategica Orchestratore (briefing per builder) | `[[claude-orchestratore-stack]]` |
| 2 | Glossario Avanzato Ecosistema Claude (32 termini) | `[[claude-glossario-2026]]` |
| 3 | Skill Libraries Comparison (16 librerie con tabella) | `[[claude-skill-libraries-2026]]` |
| 4 | Orchestrazione Multi-Agente: i 5 pattern dominanti | `[[claude-multi-agent-patterns]]` + update `[[multi-agent-systems]]` |
| 5 | Framework di Delega Tecnica (5 layer) | `[[claude-delega-framework-5-layer]]` |
| 6 | Workflow End-to-End SaaS B2B con Claude Code | `[[saas-day1-cheatsheet]]` aggiornata + `[[claude-orchestratore-stack]]` |
| 7 | Test di Comprensione Professionale (12 domande) | `[[Flashcards/claude-power-stack-cards]]` |

---

## Estratti chiave (quick reference)

### Il salto concettuale 2026: da assistente a orchestratore

- "AI-assisted coding" → "**Agentic Delegation**": non scrivi codice, **dirigi agenti**
- 60% del lavoro ingegneristico oggi è gestito via AI, ma solo **0-20%** è delegabile completamente (Collaborative Paradox dell'Anthropic Trends Report 2026)
- Il vantaggio non viene dalla velocità del modello, ma dalla **Context Engineering** (qualità di CLAUDE.md + skill + hook)
- Time-to-Revenue compresso: SaaS MVP da 3-6 mesi a 2-4 settimane (case study reali)

### I 5 layer di estensione di Claude Code

1. **Skills** — manuali e kit attrezzi (Capability Uplift vs Encoded Preference)
2. **Hooks** — sensori dell'officina (UserPromptSubmit, Stop event)
3. **Slash Commands** — macchine a ciclo rapido (/dev-docs, /build-and-fix)
4. **MCP Servers** — allacciamenti utility (Airtable, Slack, DB, GitHub)
5. **Subagents** — specialisti in stanze separate (context window isolate)

### Performance e dati chiave (Anthropic Research)

- **Multi-agent (Opus + Sonnet) supera single-agent del 90.2%** su task complessi
- **Cost: 15x token** rispetto a chat singola → giustificato solo per task ad alto valore
- **Token consumption spiega l'80% della varianza** nelle performance
- **Codebase massive**: vLLM/Rakuten ha completato refactoring 12.5M LOC in 7 ore con 99.9% accuratezza

### Le 5 skill da installare per prime (priorità top-down)

1. **Superpowers** (obra) — orchestrazione TDD + sub-agenti
2. **Firecrawl Skill** — accesso web autonomo (80% recall)
3. **Frontend Design** (Anthropic) — anti-AI-slop estetico
4. **Vercel React Best Practices** — 57 regole performance
5. **Webapp Testing** (Anthropic) — Playwright automation

### I 3 anti-pattern fatali

1. **Decorative Pricing** — UI di billing ma logica gating mancante. Test obbligatorio: tenta accesso feature Pro con token Free
2. **Kitchen-sink CLAUDE.md** — file >250 righe, regole vaghe, "scrivi buon codice"
3. **Vibe coding senza specs** — niente PRD, Claude indovina convenzioni → debito tecnico invisibile

### Le 3 regole d'oro AgentLint per CLAUDE.md

1. **<250 righe** — oltre, il context budget esplode
2. **Regole falsificabili** — "ogni async ha timeout", non "scrivi codice robusto"
3. **Cattura decisioni, non comportamenti** — "abbiamo scelto Prisma perché X", non "usa Prisma"
4. **Revisione trimestrale** — il contesto decade, va epurato ogni 90 giorni

---

## Stack di default 2026 (sintesi)

| Componente | Tech consigliato |
|---|---|
| Orchestratore | Claude Code + CLAUDE.md disciplinato |
| Multi-agent | Opus 4 (lead) + Sonnet 4 (worker) via Managed Agents API |
| Skill core | Superpowers + Firecrawl + Frontend Design + Vercel React BP |
| Sviluppo parallelo | Git Worktrees + Parallel Subagent Dispatch |
| Hooks | UserPromptSubmit (skill activation) + Stop (build/test verify) |
| MCP | GitHub + Linear/Notion + Postgres/Supabase + Sentry |
| CI/CD | GitHub Actions v1.0 con `@claude` trigger |
| Backend monitoring | PM2 (log-readable per agent) |
| Logging structure | AGENTS.md per gerarchia subagent |

---

## Vocabolario emergente da padroneggiare

- **Context Engineering** — la "nuova programmazione" 2026
- **Progressive Disclosure** — skill caricano metadati (~100 token) prima del corpo (~5000 token)
- **Surge Staffing** — iniettare capacità produttiva istantanea su codebase sconosciute
- **Agentic Delegation** — paradigma 2026 (vs AI-assisted coding 2024)
- **Collaborative Paradox** — 60% lavoro AI-driven, ma solo 0-20% delegabile completamente
- **AI Slop** — output generico (font Inter/Roboto, UI senza anima) da combattere con skill
- **Context Drift** — perdita orientamento agente in sessioni lunghe
- **Decorative Pricing** — anti-pattern: UI billing senza enforcement reale

## Connected to
[[claude-glossario-2026]] | [[claude-delega-framework-5-layer]] | [[claude-skill-libraries-2026]] | [[claude-multi-agent-patterns]] | [[claude-orchestratore-stack]] | [[multi-agent-systems]] | [[claude-code]] | [[mcp-model-context-protocol]] | [[openclaw-skill-system]] | [[saas-day1-cheatsheet]]
