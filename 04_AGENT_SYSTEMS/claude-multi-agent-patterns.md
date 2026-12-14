---
title: "Claude — 5 pattern di orchestrazione multi-agent"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, multi-agent, orchestration]
source: "NotebookLM — Anthropic engineering + Managed Agents API + community"
source_url: ""
aliases: ["multi-agent patterns claude", "orchestrazione claude", "5 pattern multi-agent"]
related: ["[[multi-agent-systems]]", "[[claude-glossario-2026]]", "[[claude-delega-framework-5-layer]]", "[[claude-orchestratore-stack]]"]
flashcards: false
---

# Claude — 5 pattern di orchestrazione multi-agent

## Concetto

Nel 2026 l'orchestrazione multi-agent non è più "feature avanzata": è la differenza tra produrre come un developer e produrre come un team. Anthropic ha dimostrato che un sistema multi-agente Opus + Sonnet **supera del +90.2% un singolo Opus** su task complessi. Ma **costa 15x in token**: il pattern giusto va scelto col bilancino, non per default.

## Il dato chiave

Performance multi-agent vs single-agent (Anthropic Research):
- +90.2% accuratezza su ricerche breadth-first
- Codebase massive: 12.5M LOC refactored in 7 ore con 99.9% accuratezza (vLLM/Rakuten)
- Token consumption spiega l'**80% della varianza** nelle performance

---

## Pattern 1 — Sequential Subagent (la catena di montaggio)

**Funzionamento**: output dell'Agente A diventa input dell'Agente B. Lineare, deterministico.

**Quando usarlo**: quando la correttezza dello step N è prerequisito per N+1.
*Esempio: generazione schema DB → poi scrittura API → poi test.*

**Quando NON usarlo**: task esplorativi o paralleli. Il blocco di uno step ferma tutto.

**Costo**: **basso/medio** (token lineari).

**Use case canonico**: Build Loop *Plan-Implement-Verify-Review*; correzione di bug critici dove la regressione non è ammessa.

---

## Pattern 2 — Parallel Subagent Dispatch (fan-out strategico)

**Funzionamento**: orchestratore divide un macro-task in sotto-task indipendenti eseguiti **simultaneamente**. Risultati sintetizzati a fine ciclo.

**Quando usarlo**: quando vuoi ridurre il *time-to-completion* fino al 90%. Task indipendenti che non condividono stato.
*Esempio: scaffolding di 5 microservizi; audit security simultaneo su più repo; auditing UI contro standard diversi.*

**Tecnica**: **Git Worktrees** per branch paralleli senza conflitti filesystem. Header API beta `managed-agents-2026-04-01` per primary thread + session thread isolati.

**Quando NON usarlo**: task con forti dipendenze tra loro.

**Costo**: **alto** (picchi di token, ma massima efficienza temporale).

---

## Pattern 3 — Lead-Worker (Anthropic Research Pattern)

**Funzionamento**: Lead Agent (Opus 4) coordina Worker Agents (Sonnet 4) specializzati. Lead pianifica e sintetizza, Worker eseguono.

**Quando usarlo**: query *breadth-first* (esplorazione orizzontale) su codebase massive. Quando un singolo agente si fossilizzerebbe su un unico path logico.
*Esempio: ricerca board members per intero S&P 500; refactoring di codebase 10M+ LOC; analisi competitor multipli in parallelo.*

**Performance**: +90.2% vs single-agent (test Anthropic).

**Costo**: **molto alto** (15x token vs chat singola). Giustificato solo se il valore del task supera i limiti della singola context window.

**Use case canonico**: Anthropic Research System (built-multi-agent-research-system).

---

## Pattern 4 — Swarm / Team (collettivo non-gerarchico)

**Funzionamento**: agenti con ruoli predefiniti (Designer, QA, DevOps, Reviewer) intervengono in base a trigger o "Office Hours". **No orchestratore rigido**. Si passano il task in base alla competenza.

**Quando usarlo**: feature end-to-end dove serve consenso tra ruoli diversi prima del merge.

**Quando NON usarlo**: rischio di **"Agent Slop"** — agenti che discutono all'infinito senza produrre. Mitigazione: decomposizione strategica del problema con confini chiari per ogni sotto-task.

**Costo**: **alto** (intensità di messaggi inter-agente).

**Esempio canonico**: GStack di Garry Tan (Office Hours, QA reviewer, design reviewer); CrewAI/AutoGen integrazioni con Claude.

---

## Pattern 5 — Agent-as-a-Tool (delega via skill)

**Funzionamento**: un agente specializzato è esposto a un altro come uno strumento granulare. Le skill sono il caso d'uso più diffuso.

**Quando usarlo**: quando vuoi mantenere il context principale pulito. La skill carica le sue istruzioni solo on-demand (progressive disclosure).

**Esempi:**
- Capability Uplift: Firecrawl (scraping), Playwright (testing), parser PDF
- Encoded Preference: Vercel Design Guidelines (audit UI), Trail of Bits Security

**Costo**: **medio** (ottimizzato per uso on-demand).

---

## Matrice decisionale

| Tipo di task | Pattern | Vantaggio | Costo |
|---|---|---|---|
| Bug fixing rapido | Sequential | Coerenza + verifica binaria | Basso |
| Feature discovery | Parallel Dispatch | -90% tempo | Medio-Alto |
| Sviluppo full-stack | Swarm / Team | Specializzazione ruoli | Alto |
| Codebase analysis massiva | Lead-Worker | 99.9% accuratezza su 12M+ LOC | Molto Alto (15x) |
| Standard & compliance | Agent-as-a-Tool | Aderenza Encoded Preference | Medio |

---

## Le 3 regole d'oro dell'architetto

1. **Regole falsificabili** in CLAUDE.md (AgentLint standard) — verifica binaria, no soft commands. <250 righe.
2. **Auto-attivazione via hook** — `UserPromptSubmit` (skill check) + `Stop` (build/error verify) per garantire enforcement deterministico.
3. **Revisione trimestrale** — il contesto decade. Epura CLAUDE.md ogni 90 giorni per eliminare istruzioni obsolete.

---

## Anti-pattern multi-agent

**Multi-agent prematuro** — Setup di Lead-Worker per task semplici. Il costo 15x non è giustificato. **Default raccomandato: usa single-agent Sonnet finché non hai un caso d'uso reale di breadth-first.**

**Agent Slop** — agenti che discutono senza produrre output concreto. Mitigato da decomposizione strategica + timeout sui round di iterazione.

**Context drift in subagent** — un subagent eredita troppo contesto dal lead, perde focus. Mitigato da subagent dispatcher che passa solo la slice di contesto necessaria.

**Worker model wrong** — usare Opus come worker quando Sonnet basta. Spreco di token.

---

## Perché è importante

L'errore tipico del builder che scopre i multi-agent: setup elaborato per progetti che girerebbero meglio con un singolo Sonnet + buona skill. **L'orchestrazione paga solo quando i suoi vantaggi (parallelismo, specializzazione, breadth-first) superano il costo +15x token.**

## Come si applica

**Per il tuo workflow attuale (your-use-case + futuro SaaS):**

- Default 90% dei task → **single-agent Sonnet con skill core**
- Quando devi esplorare in parallelo (es. analisi 10 competitor, 10 categorie merceologiche) → **Parallel Dispatch**
- Quando devi gestire codebase grossa (futuro SaaS a 50k+ LOC) → **Lead-Worker** in modalità review
- Quando vuoi codificare standard di team (futuro team your-use-case) → **Agent-as-a-Tool** con skill Encoded Preference
- Sequential e Swarm: solo quando hai un caso d'uso concreto, non a default

## Connected to
[[multi-agent-systems]] | [[claude-glossario-2026]] | [[claude-delega-framework-5-layer]] | [[claude-orchestratore-stack]] | [[claude-skill-libraries-2026]] | [[claude-power-stack-notebooklm-reports]] | [[marketplace-agent-roster]]

## Flashcard
Q: Quale pattern multi-agent usare per refactoring di codebase massive (10M+ LOC)?
A: {{Lead-Worker (Anthropic Research Pattern). Lead Opus pianifica, Worker Sonnet implementano. +90.2% performance vs single-agent. Costo: 15x token. Esempio: vLLM ha refactored 12.5M LOC in 7 ore con 99.9% accuratezza.}}

Q: Quando usare Parallel Dispatch e quando NON usarlo?
A: {{USA quando hai task indipendenti senza condivisione di stato (audit multipli, scaffolding microservizi, ricerca multi-direzione). NON USA quando i task hanno forti dipendenze tra loro — sintetizzare i risultati diventa più costoso del parallelismo.}}

Q: Cos'è "Agent Slop" e come si previene?
A: {{Anti-pattern dello Swarm dove agenti discutono all'infinito senza produrre output. Mitigazione: decomposizione strategica del problema con confini chiari per ogni sotto-task + timeout sui round di iterazione + role definition rigida.}}
