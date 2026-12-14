---
title: "Claude Ecosystem — Glossario operativo 2026"
date: 2026-05-07
status: consolidated
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, glossario, agent]
source: "NotebookLM — 62 fonti (Anthropic + community + engineering essays)"
source_url: ""
aliases: ["claude glossary", "vocabolario claude", "termini claude code"]
related: ["[[claude-code]]", "[[claude-delega-framework-5-layer]]", "[[claude-multi-agent-patterns]]", "[[mcp-model-context-protocol]]", "[[openclaw-skill-system]]"]
flashcards: false
---

# Claude Ecosystem — Glossario operativo 2026

## Concetto

Per dominare Claude Code nel 2026 non basta saperlo "usare bene": serve il vocabolario preciso che separa un builder che subisce l'output da uno che orchestra il sistema. Ogni termine qui è una leva strategica, non jargon.

---

## Fondamenta dell'interazione

**Slash Command** — Comandi rapidi (`/dev-docs`, `/build-and-fix`) che attivano sub-agenti o funzionalità senza scrivere prompt lunghi. *Analogia: scorciatoie da tastiera in software pro.* **Standard ufficiale.**

**Tool Use** — Capacità di Claude di invocare funzioni esterne (file, terminale, ricerche web) per agire nell'ambiente. *Analogia: artigiano che non solo spiega, ma prende in mano martello e chiodi.* **Standard ufficiale.**

**Plan Mode** — Claude analizza e disegna una strategia step-by-step prima di toccare codice. *Analogia: sopralluogo dell'architetto prima del cantiere.* **Standard ufficiale.**

**Extended Thinking** — Catena di pensiero interna (scratchpad) visibile per ragionare su problemi complessi prima della risposta. *Analogia: il matematico che annota i passaggi a margine.* **Standard ufficiale.**

---

## Architettura di estensione

**Skill** — Directory con `SKILL.md` + script che insegna a Claude nuove capacità. Due tipi:
- **Capability Uplift**: nuove abilità (es. Firecrawl per web scraping)
- **Encoded Preference**: standard del team (es. format commit, regole React)
*Analogia: modulo di memoria installato nel cervello di un esperto.* **Standard ufficiale (Agent Skills spec).**

**Hook** — Script TypeScript che intercettano eventi (UserPromptSubmit, Stop) per automazioni pre/post prompt. *Analogia: guardiano che ispeziona ogni pacco in entrata/uscita.* **Standard ufficiale.**

**Plugin** — Bundle che impacchetta MCP server + skill + subagent + hook in un unico pacco distribuibile. *Analogia: suite software con strumenti coordinati.* **Standard ufficiale.**

**MCP Server** — Processo che espone tool e data source (GitHub, Slack, DB) a Claude via Model Context Protocol. *Analogia: adattatore universale tra Claude e qualsiasi "presa" dati.* **Standard ufficiale.**

**MCP Client** — App che si connette a un MCP server (Claude Code, Cursor). Garantisce interoperabilità: un tool scritto per Claude funziona ovunque. **Standard ufficiale.**

**Skill Marketplace** — Registri community (skills.sh) per scoprire e installare skill pre-costruite. *Analogia: App Store della programmazione assistita.* **Emergente.**

---

## Orchestrazione e multi-agent

**Subagent** — Assistente AI specializzato in context window isolato per preservare la memoria del Lead Agent. *Analogia: capocantiere che delega elettricista e idraulico.* **Standard ufficiale.**

**Multi-agent Orchestration** — Lead Agent (Opus) coordina Worker Agents (Sonnet) per task non lineari. **+90.2% performance vs single-agent** su ricerche complesse (dati Anthropic). **Standard ufficiale.**

**Managed Agents** — Agenti via API (header `managed-agents-2026-04-01`) che condividono filesystem ma hanno thread isolati. *Analogia: esperti in stanze separate che leggono lo stesso archivio.* **Standard ufficiale (Beta API).**

**Swarm** — Pattern decentralizzato dove gli agenti si passano il task in base alla competenza, senza orchestratore rigido. *Analogia: stormo di uccelli reattivo.* **Emergente / community.**

**Parallel Agents** — Esecuzione simultanea di agenti su rami indipendenti (Git Worktrees). Risolve il context window bottleneck. **Pratica raccomandata.**

**Agent-as-a-Tool** — Pattern dove un agente specializzato è esposto a un altro agente come uno strumento. *Analogia: chiamare un consulente esterno per un report specialistico.* **Standard ufficiale.**

---

## Metodologie

**Context Engineering** — Pratica di curare e limitare le info fornite a Claude. La "nuova programmazione" 2026. *Analogia: pulire il tavolo operatorio prima di un intervento.* **Standard.**

**Progressive Disclosure** — Skill caricano solo metadati (~100 token) all'inizio; le istruzioni complete (~5000 token) solo se il task è pertinente. Risparmia budget contesto. **Standard.**

**Spec-Driven Development** — Si scrivono PRD e design docs rigorosi *prima* che gli agenti scrivano codice. *Analogia: progetto esecutivo millimetrico prima di ordinare materiali.* **Best practice ufficiale.**

**Vibe Coding** — Approccio intuitivo basato su prompt naturali, senza specs formali. *Analogia: cucinare a occhio.* Utile per prototipi, **rischioso in produzione**. **Termine community** (coniato da Andrej Karpathy).

**Ralph Loop** — Ciclo di feedback iterativo (spesso via hooks) dove Claude corregge autonomamente errori finché build/test/lint non passano. *Analogia: robot aspirapolvere che ripassa sulla macchia.* **Termine community** (origine: utente Reddit JokeGold5455).

**Superpowers** — Framework multi-agente (`obra/superpowers`) che struttura SDLC con brainstorming, planning e TDD forzato. *Analogia: kit di potenziamento che trasforma un operatore in unità d'élite.* **Framework celebre.**

---

## File di configurazione e sistema

**CLAUDE.md** — File config + memoria a lungo termine nella root del progetto. **Regole 2026:**
- **<250 righe** (pena: context budget esploso)
- **Regole falsificabili** (es. "ogni async ha timeout", non "scrivi buon codice")
- **Cattura decisioni, non comportamenti** ("abbiamo scelto Prisma perché X")
- **Revisione trimestrale** (il contesto decade)
*Analogia: manuale d'uso personalizzato consegnato al pilota di un'auto da corsa.* **Standard ufficiale.**

**AGENTS.md** — File complementare per gestione subagent: ruoli, permessi, protocolli di comunicazione. *Analogia: organigramma aziendale.* **Pratica emergente.**

**AgenticOS** — Visione di un OS dove l'interfaccia primaria è una rete coordinata di agenti che gestiscono risorse. *Analogia: passare da auto manuale a un autista privato.* **Visionario / emergente.** *(1 sola fonte, vedi nota di cautela)*

**Computer Use** — Tecnologia preview Anthropic: Claude interagisce con GUI standard (clic, digitazione) come un umano. *Analogia: assistente che apre browser e compila form per te.* **Preview ufficiale.**

**Agent SDK** — Kit per integrare programmaticamente Claude Code in app e pipeline CI/CD (Python + TypeScript). Fondamentale per automazione enterprise via GitHub Actions. **Standard ufficiale.**

---

## Termini emergenti da padroneggiare

**Agentic Delegation** — Il paradigma 2026: non scrivi codice, deleghi flussi a sistemi multi-agente. **Termine emergente, ufficiale Anthropic.**

**Collaborative Paradox** — 60% del lavoro è AI-driven, ma solo 0-20% è delegabile completamente. Documentato in *Anthropic Agentic Coding Trends Report 2026*.

**AI Slop** — Output generico, font default, UI senza carattere. Da combattere con skill come Frontend Design. **Termine community.**

**Surge Staffing** — Iniettare capacità produttiva istantanea su codebase sconosciute in ore. **Trends Report 2026.**

**Decorative Pricing** — Anti-pattern: UI di billing perfetta ma logica gating non implementata nel backend. Test obbligatorio: provare ad accedere a feature Pro con token Free. **Termine community → entrato in literature.**

**Context Drift** — Perdita di orientamento dell'agente in sessioni lunghe. Mitigato da subagent isolation e CLAUDE.md disciplinato.

**Context Bloat** — Hook di formattazione (es. Prettier su file grandi) possono iniettare fino a **160k token** di system-reminder. Da monitorare.

---

## Perché è importante

Quando un sviluppatore senior ti dice "il problema è il context drift, ti serve uno Stop hook che faccia rilint e una skill di Encoded Preference per neutralizzare l'AI Slop" — adesso sai esattamente cosa propone, sai se ha senso per il tuo stadio, e sai chiedere "ma il CLAUDE.md è sotto le 250 righe?" come prima domanda di sanity check.

## Come si applica

Per il tuo workflow attuale: **CLAUDE.md disciplinato + 4-5 skill core + Plan Mode di default**. Tutto il resto (multi-agent, swarm, AgenticOS) entra solo quando un caso d'uso reale lo richiede. Vedi `[[claude-orchestratore-stack]]` per lo stack di default operativo.

## Connected to
[[claude-code]] | [[claude-delega-framework-5-layer]] | [[claude-skill-libraries-2026]] | [[claude-multi-agent-patterns]] | [[claude-orchestratore-stack]] | [[mcp-model-context-protocol]] | [[multi-agent-systems]] | [[openclaw-skill-system]] | [[claude-power-stack-notebooklm-reports]]

## Flashcard
Q: Differenza tra Capability Uplift skill e Encoded Preference skill?
A: {{Capability Uplift = nuove abilità che Claude non ha nativamente (es. Firecrawl per web scraping). Encoded Preference = standard del team (es. format commit, regole React). Le prime espandono il raggio d'azione, le seconde mantengono coerenza architettonica.}}

Q: Cos'è la Progressive Disclosure delle skill e perché è importante?
A: {{Le skill caricano inizialmente solo metadati (~100 token nome+descrizione). Le istruzioni complete (~5000 token) si caricano solo se il task è pertinente. Risparmia budget contesto e previene il rumore decisionale.}}

Q: Le 3 regole AgentLint per un CLAUDE.md disciplinato?
A: {{1. Sotto 250 righe. 2. Regole falsificabili ("ogni async ha timeout", non "scrivi codice robusto"). 3. Cattura decisioni, non comportamenti ("abbiamo scelto X perché Y"). + revisione trimestrale obbligatoria.}}
