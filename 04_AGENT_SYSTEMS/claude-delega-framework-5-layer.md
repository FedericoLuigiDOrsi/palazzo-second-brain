---
title: "Claude Code — Framework di delega in 5 layer"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, framework, delega]
source: "NotebookLM — Anthropic Agentic Coding Trends Report 2026 + community"
source_url: ""
aliases: ["framework delega claude", "5 layer delega tecnica", "cosa delegare a claude"]
related: ["[[claude-glossario-2026]]", "[[claude-orchestratore-stack]]", "[[claude-skill-libraries-2026]]", "[[claude-multi-agent-patterns]]"]
flashcards: false
---

# Claude Code — Framework di delega in 5 layer

## Concetto

Nel 2026 il vero problema non è "Claude può farlo?" ma "**fino a che livello posso delegare senza supervisione attiva?**". Il framework distingue 5 layer di delega: dal task atomico autonomo al task dove Claude fallisce sistematicamente. Capire dove ogni task cade è quello che separa un orchestratore da uno che subisce gli output.

## Il dato chiave: Collaborative Paradox

Anthropic Agentic Coding Trends Report 2026: gli ingegneri usano AI per il **60% del lavoro**, ma riescono a delegare completamente solo lo **0-20%** dei task. Il resto richiede supervisione strategica. La verificabilità conta più della complessità concettuale.

---

## I 5 layer

### LAYER 1 — Task atomici autonomi (zero-touch)
**Cosa**: unità di lavoro isolate, testabili, senza dipendenze incrociate complesse.
**Esempi:**
- Refactoring di funzioni isolate
- Generazione unit test per una funzione
- Documentazione inline (JSDoc/TSDoc)
- Correzione bug triviali rilevati dai linter

**% del carico totale**: ~20%
**Setup richiesto**: Claude Code base, accesso a file singoli per minimizzare il rumore di contesto.
**Red flag**: **hallucination di dipendenze** — Claude può inventarsi librerie inesistenti o versioni incompatibili. Verifica sempre `package.json` post-intervento.

---

### LAYER 2 — Workflow ripetibili con skill (efficienza codificata)
**Cosa**: procedure operative codificate in skill custom o pre-fatte. Quando il task ricorre 3+ volte, codificalo.
**Esempi:**
- Generazione PR description standard
- Audit di sicurezza ricorrente
- Refactor pattern noti (es. "trasforma callback in async/await")
- Setup boilerplate progetto nuovo

**% del carico totale**: ~15-20%
**Setup richiesto**: skill in `.claude/skills/` con `SKILL.md` ben fatto, hook `UserPromptSubmit` per attivazione automatica via keyword detection.
**Red flag**: **deriva del contesto**. Skill troppo voluminose o contraddittorie degradano le performance. Mantieni `SKILL.md` sotto 500 righe e usa AgentLint per validare coerenza.

---

### LAYER 3 — Feature complete con Plan Mode + verification
**Cosa**: implementazione di feature end-to-end con review checkpoint. È **il cuore della produzione**.
**Esempi:**
- Costruire un nuovo endpoint API + test
- Implementare una pagina con auth + business logic
- Migrare un componente da pattern A a pattern B
- Refactor di un modulo intero

**% del carico totale**: ~60% — il grosso del lavoro
**Setup richiesto:**
- PRD scritto (1-2 pagine: vision, user, feature, stack, data model)
- Plan Mode obbligatorio prima dell'implementazione
- **Architettura Orchestrator-Worker** (Opus pianifica, Sonnet implementa) → +90.2% performance
- Git Worktrees per parallelismo
- Verification: test automatici + build checker prima del merge

**Costo**: ~15x token rispetto a chat singola. Giustificato solo se il task ha valore proporzionato.

**Red flag**: **Decorative Pricing** — Claude implementa interfacce di billing/limiti che *sembrano* funzionare ma non sono enforced nel backend. Test case obbligatorio: "tenta accesso a feature Pro con token Free". Se passa, gating fallito.

---

### LAYER 4 — Architettura e decisioni di design (co-pilota strategico)
**Cosa**: l'umano mantiene il controllo decisionale. Claude propone trade-off, l'umano sceglie.
**Esempi:**
- Microservizi vs monolite modulare
- Scegliere tra Postgres, MongoDB, SQLite
- Pattern di multi-tenancy (Pool/Silo/Hybrid)
- Strategia di caching

**% del carico totale**: ~5-10%
**Setup richiesto:**
- Sessioni "Office Hours" (skill GStack) per consulenze tecniche strutturate
- Deep Research mode di Claude per analizzare panorama tecnico
- Logging delle decisioni come ADR (Architectural Decision Record)

**Red flag**: **vibe-coding architetturale**. Accettare un suggerimento perché "sembra corretto" senza validare i trade-off a lungo termine. Distinguere micro-ottimizzazioni (es. `useMemo`) da colli di bottiglia reali (API waterfalls).

---

### LAYER 5 — Task dove Claude fallisce ancora (aree di rischio reale)
**Cosa**: limiti invalicabili dove l'intervento manuale è l'unica opzione sicura.
**Esempi documentati di fallimento:**
1. **Dipendenze circolari complesse** — Claude fatica con grafi di dipendenze che richiedono visione olistica
2. **Permissività dei tipi** — tendenza a usare `any` o tipi troppo larghi che degradano la sicurezza
3. **Autorizzazioni critiche** — manca check di authz su rotte API sensibili o config security non testabili in sandbox

**Setup di mitigazione:**
- **Stop Hooks** che forzano review umana prima di operazioni che mutano dati sensibili
- **Falsifiable checkers**: ogni PR deve passare build checker che bloccano esplicitamente uso di `any` o violazioni di pattern di sicurezza
- Audit periodico con Trail of Bits Security Skill (CodeQL + Semgrep)

---

## Tabella riassuntiva

| Layer | % carico | Supervisione | Rischio | Setup minimo |
|---|---|---|---|---|
| 1 — Task atomici | 20% | Bassa | Hallucination dependencies | Claude base |
| 2 — Workflow skill | 15-20% | Bassa-media | Deriva del contesto | Skill + hook |
| 3 — Feature complete | 60% | Media (review) | Decorative Pricing | PRD + Plan + Worktrees + Verify |
| 4 — Architettura | 5-10% | Alta (umano decide) | Vibe-coding architetturale | Office Hours + ADR |
| 5 — Failure zones | <5% | Massima (manuale) | Authz/types/circolar deps | Stop Hook + auditor skill |

---

## Cosa significa praticamente per te

**Day-1 setup ottimale:**
- Layer 1 → delega liberamente, verifica `package.json` ogni volta
- Layer 2 → costruisci 3-5 skill core nelle prime settimane
- Layer 3 → mai senza PRD + Plan Mode + verification check
- Layer 4 → tu decidi sempre, Claude ti aiuta a esplorare
- Layer 5 → review umana obbligatoria, anche se ti rallenta

**Errore tipico del builder che parte:** delegare al Layer 3 senza PRD ("tanto Claude lo fa") e poi accorgersi 2 settimane dopo che il gating del piano Pro non funziona perché l'UI mascherava un backend incompleto.

## Perché è importante

Senza questo framework, il rischio è duplice: **delegare troppo** (e finire con codice fragile in produzione) o **delegare troppo poco** (e sprecare l'80% del valore di Claude). Il framework è la "diga" tra ottimismo e prudenza.

## Come si applica

Per un futuro SaaS B2B (target 50-300 clienti SMB):
- **Mese 1-2**: Layer 1 + 2 + alcuni task Layer 3 con verification ferrea
- **Mese 3+**: Layer 3 a regime con Orchestrator-Worker, parallel dispatch su feature multiple
- **Sempre**: Layer 4 e 5 con presidio umano

your-use-case oggi: la maggior parte delle automazioni (n8n, classificazione, pricing) cade in **Layer 2** — workflow ripetibili che vale la pena codificare come skill.

## Connected to
[[claude-glossario-2026]] | [[claude-orchestratore-stack]] | [[claude-skill-libraries-2026]] | [[claude-multi-agent-patterns]] | [[claude-power-stack-notebooklm-reports]] | [[saas-decision-framework-pre-code]]

## Flashcard
Q: Quanti % del lavoro tecnico è completamente delegabile a Claude nel 2026 secondo Anthropic?
A: {{0-20%. Il 60% del lavoro è AI-driven, ma la delega completa è limitata. Il resto richiede supervisione strategica. È il "Collaborative Paradox" del Trends Report 2026.}}

Q: Qual è l'anti-pattern "Decorative Pricing" e come lo testi?
A: {{Claude implementa UI di billing/limiti che sembrano funzionare ma non sono enforced nel backend. Test obbligatorio: tenta accesso a feature Pro con token Free. Se passa, gating fallito.}}

Q: Quali sono le 3 zone in cui Claude fallisce sistematicamente nel 2026?
A: {{1. Dipendenze circolari complesse (manca visione olistica del grafo). 2. Permissività dei tipi (tendenza a usare any). 3. Autorizzazioni critiche (manca check authz su rotte API sensibili).}}
