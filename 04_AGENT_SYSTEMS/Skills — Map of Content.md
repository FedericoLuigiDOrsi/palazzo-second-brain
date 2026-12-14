---
title: "Skills — Map of Content"
date: 2026-05-09
status: in-progress
domain: ai
topic: "claude code skills"
tags: [moc, skills, claude-code, plugins, index]
related: ["[[Skills Encyclopedia]]", "[[Claude Code — Skill Libraries 2026 (comparison)]]", "[[OpenClaw — Skill System & ClawHub]]", "[[Claude Orchestratore — Mappa mentale e stack 2026]]"]
flashcards: false
---

# Skills — Map of Content

Mappa di tutte le skill disponibili a [USER] (runtime Claude Code + vault). Entry point graph-friendly. Per descrizioni complete e use-case → [[Skills Encyclopedia]].

> **Quando usare questa MOC vs Encyclopedia**
> - **MOC**: scopri/scegli un'area, naviga il graph
> - **Encyclopedia** (file primary): ctrl+F per skill specifica, lookup veloce

---

## Quick lookup — top use-case

| Situazione | Skill |
|------------|-------|
| Stress test su decisione | `strategic-sparring` |
| Customer discovery | `customer-discovery` |
| Studio settore/competitor | `market-intelligence` |
| Idee creative your-use-case | `example-creative-brain` |
| Filtra coerenza brand | `brand-architect` |
| Architettura n8n / pipeline AI | `tech-architect` |
| Vale la pena comprare? | `market-intelligence` |
| Identifica capo vintage | `market-intelligence` |
| Prompt MJ / Nano Banana | `midjourney-prompt` / `example-nano-banana-prompt-director` |
| Pitch deck | `ppt-architect` |
| Scrittura codice (TDD) | `superpowers:test-driven-development` |
| Bug | `superpowers:systematic-debugging` |
| Brainstorm prima di codare | `superpowers:brainstorming` |
| Vault management | `second-brain-file-manager` |
| Notion ops | `notion:create-page` / `dt-notion-os-architect` |
| Client Site | `client-brand-encoder` |

---

## Categorie

### 1. Superpowers — process meta-skill `15`
Skill di processo (TDD, debugging, brainstorming, plans, code review, skill creation). Vengono prima delle implementative.
→ Sezione 1 in [[Skills Encyclopedia]]

Highlights:
- `superpowers:brainstorming` — prima di ogni feature
- `superpowers:test-driven-development` — codice critico
- `superpowers:systematic-debugging` — bug strani
- `superpowers:verification-before-completion` — niente "fatto" senza prova
- `extract-skill-from-session` — cattura pattern ricorrente
- `skill-creator:skill-creator` — crea/optimizza skill da zero

### 2. Palazzo Skill Team `palazzo-skill` `11`
Sparring partner umani simulati con background reale fashion/resale/SaaS.
→ Sezione 2 in [[Skills Encyclopedia]]

Decisione & strategia: Marco Ferrante, Alessandro Riva, Elena Ricci
Ricerca & mercato: Beatrice Sartori, Martina Russo, Francesco Leone, Riccardo Mancini
Crescita & ops: Andrea Moretti, Luca Bernardi
Tech & creative: Davide Vitali, Giulia Conti

> Sequenza tipica pre-launch: Elena (piano) → Beatrice + Martina (esecuzione) → Marco (stress test) → Alessandro (esecuzione)

### 3. Second Brain & Knowledge `5`
- `second-brain-file-manager` — gestione vault Obsidian
- `daily-newsletter-digest` — pull Substack giornaliero
- `example-creative-brain` — direzioni creative (genera)
- `example-nano-banana-prompt-director` — prompt Gemini Image
- (vedi anche `extract-skill-from-session` in sez. 1)

### 4. AI Tooling `5`
- `claude-api` — Anthropic SDK build/debug
- `prompt-master` — prompt cross-LLM
- `midjourney-prompt` — prompt MJ strutturati
- `full-output-enforcement` — anti-troncamento
- `simplify` — review codice cambiato

### 5. Frontend & Design `9`
`frontend-design`, `design-taste-frontend`, `stitch-design-taste`, `minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design`, `redesign-existing-projects`, `image-to-code`, `client-brand-encoder`

### 6. Vercel Suite `25+`
Bootstrap, deploy, Next.js, AI SDK, storage, auth, marketplace, performance.
→ Sezione 6 in [[Skills Encyclopedia]] per dettaglio
> Dormienti finché your-use-case SaaS non sceglie Vercel/Next.js

### 7. Notion `8`
- `notion:find` / `search` / `database-query`
- `notion:create-task` / `create-database-row` / `create-page`
- `notion:tasks:setup` / `build` / `plan` / `explain-diff`
- `dt-notion-os-architect` — architetto completo your-use-case OS

### 8. Productivity & Workflow `9`
- `ppt-architect` — pitch deck
- `loop` (sessione) / `schedule` (cron remoto)
- `update-config` / `keybindings-help` / `fewer-permission-prompts`
- `commit-commands:commit` / `commit-push-pr` / `clean_gone`
- `ralph-loop:*` — task iterativi

### 9. Database & Code Quality `5`
- `supabase-postgres-best-practices` — Postgres pro
- `claude-md-management:claude-md-improver` / `revise-claude-md`
- `init` — init CLAUDE.md su nuovo repo
- `review` / `security-review`

### 10. Feature Development `4`
- `feature-dev:feature-dev` — orchestrator
- `feature-dev:code-explorer` / `code-architect` / `code-reviewer`

### 11. Vault-stored skills (non runtime) `8+`
- `.agents/skills/tavily-*` (8) — Tavily search/extract/crawl/map/research
- `Inbox/proposed-skills/` — draft di skill da estrarre, attualmente vuoto

---

## Navigazione vault

- [[Skills Encyclopedia]] — file primary, descrizione completa
- [[Claude Code — Skill Libraries 2026 (comparison)]] — comparison di skill libraries esterne
- [[OpenClaw — Skill System & ClawHub]] — sistema skill di OpenClaw
- [[Claude Orchestratore — Mappa mentale e stack 2026]] — visione orchestratore Claude
- [[Claude Code — Framework di delega in 5 layer]] — quando usare quale skill

## Mantenimento

Aggiornare quando:
- Installi/disinstalli plugin → aggiorna conteggi qui + Encyclopedia
- Promuovi una skill da `Inbox/proposed-skills/` → aggiungi in categoria appropriata
- Aggiungi skill custom → aggiungi voce + categoria
