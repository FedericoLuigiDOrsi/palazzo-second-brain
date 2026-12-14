---
title: "Awesome Claude Code — risorse filtrate per [USER]"
date: 2026-05-09
status: new
domain: ai
subtopic: claude
topic: "claude ecosystem"
tags: [ai/claude, ai, tooling, reference]
source: "hesreallyhim/awesome-claude-code"
source_url: "https://github.com/hesreallyhim/awesome-claude-code"
related: ["[[claude-orchestratore-stack]]", "[[claude-code]]", "[[claude-multi-agent-patterns]]", "[[claude-delega-framework-5-layer]]", "[[mcp-model-context-protocol]]", "[[compound-engineering]]"]
flashcards: false
---

# Awesome Claude Code — risorse filtrate

Curated list ufficiale (43k★, repo `hesreallyhim/awesome-claude-code`) — 226 risorse attive divise in 10 categorie. Il repo è in fase di riorganizzazione del README, ma la fonte autoritativa è `THE_RESOURCES_TABLE.csv`.

Questa nota tiene solo ciò che è **genuinamente nuovo** per te rispetto a `[[claude-orchestratore-stack]]`. Skippo Superpowers, Frontend Design, Vercel React BP, Webapp Testing (già nello stack), il concetto generale dei 5 layer, Plan Mode, Git Worktrees.

---

## Gap detection — sintesi

✅ **GIÀ NEL VAULT**: 5-layer model, Superpowers, Firecrawl, Frontend Design, Vercel React BP, Webapp Testing, Stop/UserPromptSubmit hook concept, Multi-agent Opus/Sonnet, Git Worktrees, CLAUDE.md discipline.

⚠️ **DA APPROFONDIRE** (concetto noto, implementazioni nuove): hooks specifici, multi-agent comms, output styles, status lines, usage monitors.

🆕 **GENUINAMENTE NUOVO**: Compound Engineering, RIPER workflow, Ralph Wiggum loop disciplina, Encyclopedia of Agentic Coding Patterns, Agentic Workflow Patterns, Container Use isolation, agnix linter, n8n_agent slash commands.

---

## 1. Hooks specifici da provare

Concetto noto, queste sono implementazioni che valgono il tempo di test.

| Tool | Cosa fa | Perché ti serve |
|---|---|---|
| **TDD Guard** [↗](https://github.com/nizos/tdd-guard) | Blocca write se violano TDD | Forza disciplina sulla webapp QC your-use-case |
| **Dippy** [↗](https://github.com/ldayton/Dippy) | AST-based: auto-approve safe bash, prompt destructive | Risolve permission fatigue senza disabilitare safety |
| **parry** [↗](https://github.com/vaporif/parry) | Prompt injection scanner per tool I/O | Sicurezza quando Claude tocca dati cliente your-use-case |
| **Plannotator** [↗](https://github.com/backnotprop/plannotator) | UI per annotare il plan prima di approvare | Forza Plan Mode disciplinato (regola #3 del tuo stack) |
| **HCOM (Hook Comms)** [↗](https://github.com/aannoo/claude-hook-comms) | Comms real-time tra subagent via @-mention | Rilevante per il tuo `palazzo-skill` roster (Marco/Riccardo/Giulia/etc) |
| **CC Notify** [↗](https://github.com/dazuiba/CCNotify) | Desktop notifications su input/completion | Utile per session lunghe in background |
| **cchooks** [↗](https://github.com/GowayLee/cchooks) | Python SDK per scrivere hook puliti | Se decidi di scrivere hook custom |

---

## 2. Slash Commands utili

Il 90% sono boilerplate (commit, PR, doc). Tieni solo questi:

- **/create-hook** [↗](https://github.com/omril321/automated-notebooklm/blob/main/.claude/commands/create-hook.md) — scaffold nuovi hook con detection del tuo stack
- **/tdd**, **/tdd-implement** — Red-Green-Refactor enforced
- **/create-prp**, **/prd-generator** [↗](https://github.com/dredozubov/prd-generator) — PRD auto-genera da conversazione (rilevante per SaaS pre-code)
- **/create-worktrees** — gestione worktree per branch paralleli
- **/context-prime**, **/prime**, **/rsi** — pattern di context loading (per il vault Second Brain potrebbe essere il modello giusto per `/load-vault`)
- **/run-ci** — itera fix finché CI passa
- **n8n_agent** [↗](https://github.com/kingler/n8n_agent/tree/main/.claude/commands) — **DIRETTAMENTE rilevante**: set di slash command per code analysis, QA, design su workflow n8n

---

## 3. Agent Skills oltre Superpowers

| Skill | Valore per te |
|---|---|
| **Compound Engineering Plugin** [↗](https://github.com/EveryInc/compound-engineering-plugin) | Disciplina: errori → lessons → opportunità. Concettualmente forte. |
| **Context Engineering Kit** [↗](https://github.com/NeoLabHQ/context-engineering-kit) | Pattern token-minimal — riduce costo e migliora qualità output |
| **Trail of Bits Security Skills** [↗](https://github.com/trailofbits/skills) | Audit professionale (CodeQL, Semgrep). Per quando la webapp QC tocca dati reali |
| **TÂCHES Resources** [↗](https://github.com/glittercowboy/taches-cc-resources) | Meta-skill: skill-auditor, hook creation. Utile per mantenere your skill roster |
| **Claude Scientific Skills** [↗](https://github.com/K-Dense-AI/claude-scientific-skills) | Skill per research/analysis/finance/writing — qualità alta |
| **read-only-postgres** [↗](https://github.com/jawwadfirdousi/agent-skills) | SELECT/EXPLAIN su Postgres con limit + timeout. Per debug DB your-use-case |
| **Codex Skill** [↗](https://github.com/skills-directory/skill-codex) | Delega a Codex da Claude Code (handoff cross-agent) |
| **Everything Claude Code** [↗](https://github.com/affaan-m/everything-claude-code) | "Standalone value" — broad coverage SDLC |

---

## 4. Workflows & Knowledge Guides — alta priorità

**Da leggere come fonte di pattern**, non da copiare alla cieca:

- **Encyclopedia of Agentic Coding Patterns** [↗](https://aipatternbook.com) — 190+ pattern. Reference book.
- **Agentic Workflow Patterns** [↗](https://github.com/ThibautMelen/agentic-workflow-patterns) — pattern Anthropic con diagrammi Mermaid e code examples
- **Claude Code Tips** [↗](https://github.com/ykdojo/claude-code-tips) — 35 tips pratici: voice input, container per task rischiosi, conversation cloning, multi-model orchestration
- **Claude Code Handbook** [↗](https://nikiforovall.blog/claude-code-rules/) — best practices distillate
- **Claude Code System Prompts** [↗](https://github.com/Piebald-AI/claude-code-system-prompts) — i system prompt interni di Claude Code (Plan/Explore/Task subagent, compact, security review). Vale come riferimento per scrivere CLAUDE.md di qualità.
- **RIPER Workflow** [↗](https://github.com/tony/claude-code-riper-5) — Research/Innovate/Plan/Execute/Review come fasi separate con memoria branch-aware
- **AB Method** [↗](https://github.com/ayoubben18/ab-method) — spec-driven, mission incrementali tramite subagent
- **Claude Code PM** [↗](https://github.com/automazeio/ccpm) — PM workflow completo con agent + slash command
- **Simone** [↗](https://github.com/Helmi/claude-simone) — sistema di documenti+processi per project planning
- **Design Review Workflow** [↗](https://github.com/OneRedOak/claude-code-workflows/tree/main/design-review) — automated UI/UX review (utile per [CLIENT-PROJECT] + your-use-case webapp)

### Ralph Wiggum (loop autonomo)
Hai già il plugin `ralph-loop:ralph-loop` come skill. Per disciplinarlo:

- **The Ralph Playbook** [↗](https://github.com/ClaytonFarr/ralph-playbook) — guida teorica + pratica (la migliore)
- **Ralph for Claude Code** [↗](https://github.com/frankbria/ralph-claude-code) — exit detection, rate limit, circuit breaker
- **Ralph Wiggum Marketer** [↗](https://github.com/muratcankoylan/ralph-wiggum-marketer) — applicazione a copywriting (concept rilevante per your-use-case content)

---

## 5. Tooling — il livello che ti manca

### Usage monitor (costo + token)
- **ccusage** [↗](https://github.com/ryoppippi/ccusage) — CLI dashboard locale, costo + token
- **better-ccflare** [↗](https://github.com/tombii/better-ccflare/) — web UI ricca, fork attivo di ccflare
- **Claude Code Usage Monitor** [↗](https://github.com/Maciek-roboblog/Claude-Code-Usage-Monitor) — terminale real-time con burn rate

### Productivity / config
- **Claude Code Templates** [↗](https://github.com/davila7/claude-code-templates) — collection con dashboard analytics
- **claudekit** [↗](https://github.com/carlrannaberg/claudekit) — auto-save checkpoint, 20+ subagent (incluso oracle gpt-5)
- **ccexp** [↗](https://github.com/nyatinte/ccexp) — TUI per esplorare config + slash command
- **ContextKit** [↗](https://github.com/FlineDev/ContextKit) — 4-phase planning + quality agent
- **agnix** [↗](https://github.com/agent-sh/agnix) — **linter per CLAUDE.md/AGENTS.md/SKILL.md/hook/MCP**. Lo dovresti usare per il vault.
- **ClaudeCTX** [↗](https://github.com/foxj77/claudectx) — switch intera config con un comando (per cambiare contesto your-use-case/Client Site/vault)
- **claude-rules-doctor** [↗](https://github.com/nulone/claude-rules-doctor) — detect dead `.claude/rules/` files

### Session continuity
- **recall** [↗](https://github.com/zippoxer/recall) — full-text search sessioni passate
- **cchistory** [↗](https://github.com/eckardt/cchistory) — bash history per sessioni Claude
- **claude-code-tools** [↗](https://github.com/pchalasani/claude-code-tools) — anti-compaction + handoff Claude↔Codex
- **claude-devtools** [↗](https://github.com/matt1398/claude-devtools) — desktop app, session observability

### Multi-agent / parallelo
- **Container Use** [↗](https://github.com/dagger/container-use) — multi-agent isolati in container Dagger
- **Happy Coder** [↗](https://github.com/slopus/happy) — controlla Claude Code da phone con push notification
- **Claude Squad** [↗](https://github.com/smtg-ai/claude-squad) — multi-Claude/Codex/Aider in workspace separati (terminale)
- **The Agentic Startup** [↗](https://github.com/rsmdt/the-startup) — orchestratore "actually works"

### Voice
- **VoiceMode MCP** [↗](https://github.com/mbailey/voicemode) — voice input con Whisper.cpp + Kokoro local
- **stt-mcp-server-linux** [↗](https://github.com/marcindulak/stt-mcp-server-linux) — push-to-talk locale Docker

---

## 6. Status Lines (concetto nuovo o sotto-utilizzato)

Status line custom = vedi token, costo, branch, context % senza muovere terminal.

- **Claude HUD** [↗](https://github.com/jarrodwatts/claude-hud) — context, tools, agents, todos. La più completa.
- **claude-powerline** [↗](https://github.com/Owloops/claude-powerline) — vim-style, real-time usage + git
- **CCometixLine** [↗](https://github.com/Haleclipse/CCometixLine) — Rust, alta performance, TUI config

---

## 7. Output Styles (concetto nuovo per te)

Output style = come Claude formatta le risposte. Configurabile via `~/.claude/`.

- **ccoutputstyles** [↗](https://github.com/viveknair/ccoutputstyles) — 15+ template + CLI
- **Output Styles - Debugging** [↗](https://github.com/JamieM0/claude-output-styles) — root cause analysis, systematic debugging mindset

---

## 8. CLAUDE.md di qualità — esempi da studiare

La tua regola "max 250 righe, falsificabile" trova conferma in:

- **pre-commit-hooks** [↗](https://github.com/aRustyDev/pre-commit-hooks) — "thorough but not verbose" (citato come esemplare nel repo)
- **SteadyStart** [↗](https://github.com/steadycursor/steadystart/blob/main/CLAUDE.md) — direttive chiare su style, permission, ruolo, doc per team
- **HASH** [↗](https://github.com/hashintel/hash/blob/main/CLAUDE.md) — PR review process strutturato

---

## Master CSV

Se vuoi rifiltrare con criteri diversi, il file completo (226 righe attive) è in `/tmp/acc.csv` o si scarica da:
```
https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/THE_RESOURCES_TABLE.csv
```

---

## Prossimi step suggeriti (priorità)

1. **agnix** — installa e gira sul tuo `.claude/` per validare CLAUDE.md, AGENTS.md, hook
2. **ccusage o better-ccflare** — visibilità sui costi (mancante)
3. **TDD Guard + Dippy** — disciplina + permission fatigue (due hook, 30min setup)
4. **Encyclopedia of Agentic Coding Patterns** — leggilo come reference book, segna i pattern utili in `/Topics/claude-multi-agent-patterns.md`
5. **n8n_agent slash commands** — adattali al tuo workflow your-use-case W3/W7
6. **Compound Engineering** — concetto da promuovere a `/Topics/` (errori → lessons)

---

## Connected to

[[claude-orchestratore-stack]] | [[claude-code]] | [[claude-multi-agent-patterns]] | [[claude-delega-framework-5-layer]] | [[claude-spec-driven-workflow]] | [[claude-deep-research-workflows]] | [[mcp-model-context-protocol]] | [[multi-agent-systems]] | [[marketplace-agent-roster]]
