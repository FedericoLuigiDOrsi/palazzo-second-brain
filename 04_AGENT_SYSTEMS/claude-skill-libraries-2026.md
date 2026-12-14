---
title: "Claude Code — Skill Libraries 2026 (comparison)"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, skills, tools]
source: "NotebookLM — Anthropic + Firecrawl + community"
source_url: ""
aliases: ["skill libraries claude", "skills 2026", "comparison skill claude"]
related: ["[[claude-glossario-2026]]", "[[claude-orchestratore-stack]]", "[[claude-delega-framework-5-layer]]", "[[openclaw-skill-system]]"]
flashcards: false
---

# Claude Code — Skill Libraries 2026 (comparison)

## Concetto

Le skill sono il **moltiplicatore di produttività 10x→50x** di Claude Code. Senza skill, Claude è un junior dev di talento con amnesia cronica: ogni sessione ricomincia da zero. Con skill, ha memoria persistente, capacità estese e standard di team codificati. La sfida non è "installare tutto" — un eccesso di skill genera rumore cognitivo. È **selezionare il minimo set che blinda la qualità architettonica**.

## Le due categorie strategiche

**Capability Uplift** — Forniscono abilità che Claude non ha nativamente.
*Esempi: Firecrawl (web scraping), Playwright (browser automation), parser PDF/DOCX*

**Encoded Preference** — Codificano gli standard del team. Sono la difesa primaria contro l'**AI Slop**.
*Esempi: Vercel React Best Practices, Frontend Design (anti-font-default), pattern di commit*

---

## Tabella comparativa skill libraries top 2026

| Nome | Autore | Tipo | Cosa fa | Target | Curva | Maturità |
|---|---|---|---|---|---|---|
| **Anthropic Skills** | Anthropic | Repo ufficiale | Core repo: PDF, DOCX, MCP generation (129k★) | Tutti | 1/5 | Stable |
| **Superpowers** | obra | Framework | SDLC con sub-agenti + TDD forzato (40.9k★) | Multi-step | 4/5 | Stable |
| **Firecrawl Skill** | Firecrawl | Capability | Accesso web autonomo (80% recall) via CLI | Data-heavy | 2/5 | Stable |
| **Frontend Design** | Anthropic | Encoded Pref | Bandisce font Inter/Roboto, anti-AI-slop | UI/UX | 2/5 | Stable |
| **Vercel Web Design** | Vercel | Encoded Pref | Audit UI vs 100+ regole accessibility (133k installs/wk) | Compliance | 1/5 | Stable |
| **Vercel React Best Practices** | Vercel | Encoded Pref | 57 regole performance, no waterfall | React/Next | 2/5 | Stable |
| **GStack** | Garry Tan (YC) | Framework | Modella Claude come team YC (Office Hours, QA, Design) | Startup | 3/5 | Stable |
| **Vercel Composition Patterns** | Vercel | Encoded Pref | Risolve "Prop Hell" (no boolean flags) | Architetti FE | 3/5 | Stable |
| **Trail of Bits Security** | Trail of Bits | Capability | Vulnerability scan via CodeQL + Semgrep | Security | 4/5 | Stable |
| **Awesome Claude Plugins** | quemsah | Marketplace | Indice community curato (8.7k★) | Esploratori | 1/5 | Beta |
| **Marketing Skills** | Corey Haines | Encoded Pref | 32 skill CRO + SEO (12.9k★) | Growth | 2/5 | Stable |
| **Webapp Testing** | Anthropic | Capability | Playwright automation per validazione UI | QA | 3/5 | Stable |
| **Skill Creator** | Anthropic | Tool | Q&A interattivo per generare SKILL.md | Custom builders | 1/5 | Stable |
| **The Startup** | rsmdt | Template | Workflow bootstrap rapido SaaS | Founders | 2/5 | Beta |
| **Claude Code Marketplace** | jmanhype | Marketplace | Indice plugin per CLI | Power users | 1/5 | Beta |
| **Ralph Claude Code** | Frank Bria | Skill | Business automation workflow enterprise | Business devs | 3/5 | Beta |

---

## Setup ottimale: priorità top-down (sforzo minimo, massimo impatto)

### Priorità 1 — Fondamenta orchestrazione
**Superpowers (obra)**
- Automatizza scomposizione task complessi in subagent isolati
- Workflow RED-GREEN-REFACTOR forzato (Claude cancella codice se non c'è test fallito preventivo)
- **Neutralizza** la tendenza dell'AI a procedere per tentativi
- *Da installare per primo, sempre.*

### Priorità 2 — Dati e ricerca affidabile
**Firecrawl Skill**
- Comandi `firecrawl map`, `search`, `agent` per recupero documentazione real-time
- Risolve l'obsolescenza del modello (knowledge cutoff)
- 80% content recall vs <40% di una semplice search
- *Indispensabile quando il modello "indovina" valori vecchi.*

### Priorità 3 — Qualità e standard frontend
**Frontend Design + Vercel React Best Practices**
- Frontend Design → bandisce default mediocri (Inter, Roboto, gradient generici)
- Vercel React BP → 57 regole performance, elimina request waterfalls
- Insieme: riducono complessità del codice generato del ~40%
- *Indispensabili per ogni interfaccia visibile al cliente.*

### Priorità 4 — Automazione e testing
**Webapp Testing (Playwright)**
- Automatizza validazione end-to-end in browser reale
- Chiude il ciclo "feature creata → feature verificata"
- *Aggancialo a uno Stop Hook per fare verify automatico post-implementazione.*

---

## Il tessuto connettivo: hook architecture

Le skill da sole non bastano. Serve una **multi-layered auto-activation architecture** via hook:

- **`UserPromptSubmit` hook**: analizza l'intento del prompt e inietta promemoria di attivazione skill (es. *"🎯 SKILL CHECK: usa backend-dev-guidelines"*) **prima** che Claude risponda
- **`Stop` hook**: esegue build/test/lint dopo la risposta, raccomanda fix se necessario

Questo trasforma il `CLAUDE.md` da archivio statico a **sistema di controllo dinamico**.

---

## Anti-pattern documentati

**Skill bloat** — Installare 20 skill perché "fa figo". Risultato: contesto saturato, performance degradate. Mantieni il set core sotto le 6 skill.

**Skill non maintained** — Skill community con ultimo commit nel 2024. Verifica recency prima di installare. Stable > popolare.

**SKILL.md > 500 righe** — La skill stessa diventa rumore. Spezzala o tagliala.

**Skill che si contraddicono** — Es. una vuole TypeScript strict, l'altra accetta `any`. Audita con AgentLint o test manuale.

---

## Perché è importante

Una skill ben fatta vale **mesi di onboarding di un developer junior**. Standardizza decisioni che altrimenti vanno ri-spiegate ogni sessione. Ma una skill mal fatta o non-mantained costa più di quanto rende. La selezione è **decisione strategica**, non collezione.

## Come si applica

**Per il tuo profilo (builder your-use-case, futuro SaaS B2B):**

Day-1 install set:
1. Superpowers
2. Firecrawl
3. Frontend Design
4. Vercel React Best Practices
5. Webapp Testing

Plus due skill da scrivere tu, custom your-use-case:
- `example-pricing-rules` (Encoded Preference, già parzialmente codificato in `/Topics/example-pricing-engine`)
- `example-photo-prompts` (Encoded Preference, codifica gli standard fotografici M5 APARTMENT_AUTHENTIC)

Le tue skill custom your-use-case esistenti nel sistema (Marco Ferrante, Riccardo Mancini, etc.) sono già **Capability Uplift** disciplinate — vedi `[[marketplace-agent-roster]]`.

## Connected to
[[claude-glossario-2026]] | [[claude-orchestratore-stack]] | [[claude-delega-framework-5-layer]] | [[claude-multi-agent-patterns]] | [[openclaw-skill-system]] | [[marketplace-agent-roster]] | [[claude-power-stack-notebooklm-reports]]

## Flashcard
Q: Quali sono le 5 skill core da installare per prime nel 2026 e in che ordine?
A: {{1. Superpowers (orchestrazione + TDD forzato). 2. Firecrawl (web scraping affidabile). 3. Frontend Design (anti-AI-slop). 4. Vercel React Best Practices (57 regole performance). 5. Webapp Testing (Playwright validation). Più skill custom per i tuoi standard di dominio.}}

Q: Differenza pratica tra "Capability Uplift" ed "Encoded Preference" skill?
A: {{Capability Uplift = Claude impara a fare cose nuove (web scraping con Firecrawl, parsing PDF). Encoded Preference = Claude impara a fare le cose come le facciamo noi (regole React Vercel, format commit, ban font generici).}}

Q: Cos'è il pattern multi-layered auto-activation con hook?
A: {{UserPromptSubmit hook analizza il prompt e inietta promemoria di skill da usare prima della risposta. Stop hook esegue build/test/lint dopo. Trasforma CLAUDE.md da archivio statico a sistema di controllo dinamico.}}
