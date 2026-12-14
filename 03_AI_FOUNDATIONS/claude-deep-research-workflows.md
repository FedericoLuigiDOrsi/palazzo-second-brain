---
title: "Claude Deep Research — Workflow e Architetture"
date: 2026-05-08
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, research, deep-research, nuovo]
source: "NotebookLM — community Reddit ClaudeAI + Anthropic"
source_url: ""
aliases: ["deep research claude", "hyperresearch", "5-layer research", "pseudo deep research"]
related: ["[[pipeline-ricerca-fonti]]", "[[claude-skill-libraries-2026]]", "[[claude-multi-agent-patterns]]", "[[mcp-model-context-protocol]]"]
flashcards: false
---

# Claude Deep Research — Workflow e Architetture

## Concetto

Il "deep research" con Claude non è cercare meglio — è **forzare un processo cognitivo strutturato** invece di accettare la prima sintesi superficiale. Esistono tre architetture principali: HyperResearch (16 step, Claude Code), il modello a 5 strati cognitivi (qualsiasi Claude), e il sistema pseudo-deep research a 5 artefatti (senza accesso nativo al web). Tutte risolvono lo stesso problema: Claude senza struttura fa "parcheggio cognitivo" — accetta il primo risultato plausibile invece di esplorare in profondità.

## Perché è importante

I report superficiali sono un **rischio operativo**. Se stai valutando un mercato, un competitor, o una tecnologia, una sintesi generica ti dà sicurezza falsa. Queste architetture impongono a Claude di andare dove i motori di ricerca standard non arrivano: hidden insights, failure cases, practitioner reality.

## Come si applica

Per your-use-case: quando fai research su un nuovo mercato (es. resale archive fashion Germania), un competitor (es. Depop pro pricing), o una tecnologia (es. visual search API), usi queste strutture invece di un singolo prompt.

---

## Le 3 architetture

### 1 — Modello a 5 Strati Cognitivi

Pipeline universale applicabile a qualsiasi ricerca:

| Layer | Nome | Focus |
|-------|------|-------|
| 1 | **Surface Scan** | Perimetro del dominio, mappatura iniziale |
| 2 | **Structure** | Framework analitici (PESTEL, Porter, JTBD) |
| 3 | **Depth Dive** | Hidden insights, failure cases, practitioner reality |
| 4 | **Adjacent Opportunities** | Connessioni laterali, sinergie inter-settore |
| 5 | **Horizon Flags** | Trend emergenti, segnali di rischio a lungo termine |

Il Layer 3 è il core differenziante: forza Claude a cercare **cosa non funziona** e **cosa fanno davvero i pratici**, non solo cosa dice la teoria.

Include 12 framework analitici (PESTEL, Porter's Five Forces, JTBD) e un protocollo **red-team**: Claude argomenta contro le proprie conclusioni per eliminare bias di conferma.

---

### 2 — Pseudo-Deep Research (Sistema 5 Artefatti)

Per chi non ha accesso alle modalità di ricerca native. Sistema a ciclo chiuso — non lineare: i risultati di una fase possono forzare l'aggiornamento delle precedenti.

| Fase | Agente | Output |
|------|--------|--------|
| Pianificazione | Orchestrator | **Artifact 1:** Research Plan (si aggiorna se qualità scende) |
| Scoperta | Analyst Agent | **Artifact 2:** Source Material + URL documentati |
| Validazione | Verifier Agent | **Artifact 3:** Analysis & Synthesis |
| Red-Team | Red-Team Agent | **Artifact 4:** Quality Validation |
| Sintesi | Storyteller Agent | **Artifact 5:** Comprehensive Report PDF-ready |

**Trigger self-healing:** l'Artifact 1 si aggiorna automaticamente se le metriche di qualità scendono sotto soglia o se vengono rilevate 3+ contraddizioni irrisolte tra fonti.

---

### 3 — HyperResearch (Claude Code)

Framework open-source per Claude Code. Pipeline a 16 step con:
- **Persistent knowledge store**: base di conoscenza ricercabile e cumulabile tra sessioni
- **Source Tensions**: il sistema identifica attivamente conflitti tra dati e genera query di approfondimento per risolverli
- **crawl4ai**: cattura informazioni da sessioni autenticate (LinkedIn, Twitter/X) — accede alla "practitioner reality" invisibile ai motori standard
- **MCP pgvector**: embeddings su Postgres per persistenza semantica tra sessioni diverse

Differenza vs standard: gestisce le contraddizioni tra fonti come segnale attivo, non come rumore da ignorare.

---

## Science Storyteller Agent (caso d'uso)

Pattern di pubblicazione autonoma end-to-end che dimostra lo scaling del modello:

- **Research Paper Analyst**: recupera paper da arXiv, PubMed, OpenAlex → valutazione qualitativa 1-10 → identifica potenziali breakthrough (≥8/10)
- **Science Storyteller**: clusterizza temi, scrive post ~3000 parole con citazioni IEEE, pubblica via API

Risultati empirici in 3 settimane: 129 documenti analizzati → 35+ breakthrough identificati → 15 articoli pubblicati automaticamente.

---

## Differenza strutturale: Skill vs Prompt

| | Prompt | Skill (tree-based) |
|-|--------|-------------------|
| Persistenza | Singola sessione | Ogni risposta del progetto |
| Struttura | Lista piatta | Albero decisionale con sotto-istruzioni |
| Trigger | Manuale | Automatico (slash command, keyword) |
| Analogia | Istruzione singola | Master specialistico su commissione |

La skill non è un "prompt lungo" — è un **sistema decisionale gerarchico** che Claude usa per selezionare il percorso operativo corretto senza input manuale continuo.

## Connected to
[[pipeline-ricerca-fonti]] | [[claude-skill-libraries-2026]] | [[claude-multi-agent-patterns]] | [[mcp-model-context-protocol]] | [[claude-delega-framework-5-layer]]

## Flashcard
Q: Quali sono i 5 strati del modello cognitivo deep research e qual è il più differenziante?
A: {{Surface Scan → Structure → Depth Dive → Adjacent Opportunities → Horizon Flags. Il Layer 3 (Depth Dive) è il core: forza hidden insights, failure cases e practitioner reality — quello che i motori standard non trovano.}}

Q: Cos'è il "Source Tensions" protocol in HyperResearch?
A: {{Il sistema identifica attivamente i conflitti tra dati raccolti da fonti diverse e genera automaticamente query di approfondimento per risolverli. Le contraddizioni sono segnale da esplorare, non rumore da ignorare.}}

Q: Quando si attiva il self-healing dell'Artifact 1 nel sistema pseudo-deep research?
A: {{Quando le metriche di qualità scendono sotto soglia O quando vengono rilevate 3+ contraddizioni irrisolte tra fonti. Il Research Plan si aggiorna dinamicamente per riorientare la ricerca.}}
