# Second Brain System Documentation — Design Doc

**Data:** 2026-05-08
**Autore:** [USER] (brainstorming con Claude Code)
**Stato:** Approvato — pronto per implementazione

---

## Contesto

Il vault Second Brain di [USER] è operativo con 169 Topics, 47 Reference, 22 MOC, 10 set Flashcards e un sistema di ricerca (Research Engine) completamente funzionante. Manca un documento che spieghi il sistema a un livello meta: logica, funzioni, filosofia di apprendimento e fonti delle scelte sui prompt.

**Obiettivo:** creare documentazione in due livelli — uno operativo nel vault, uno narrativo e condivisibile fuori dal vault — per preservare la conoscenza del sistema e abilitare la replica da parte di collaboratori (es. nodi del Jarvis Network).

---

## Decisioni chiave

- **Approccio 3 — Parallelo, granularità diversa**: due documenti distinti con scopi e pubblici diversi
- **Documento A** (vault): quick-reference operativo, wikilinked, per uso quotidiano
- **Documento B** (external): README-style narrativo, GitHub/Notion ready, per onboarding collaboratori
- **Filosofia**: mix operativo + "perché" per funzionalità, con reference al vault — nessuna sezione accademica separata
- **Setup per replica**: incluso nel Documento B, non nel A

---

## Documento A — Vault Note (quick-reference operativo)

**Path:** `/Reference/second-brain-system-guide.md`

**Frontmatter:**
```yaml
---
title: "Second Brain System — Guida Operativa"
date: 2026-05-08
status: consolidated
domain: learning
topic: "second brain, PKM, obsidian"
tags: [learning, obsidian, pkm, workflow, second-brain]
source: "Architettura [USER]"
source_url: ""
related: ["[[jarvis-second-brain-network-design]]", "[[pipeline-ricerca-fonti]]", "[[adrf-calibration]]", "[[obsidian-moc-strategy]]", "[[obsidian-workflow-operations]]", "[[learning-science-cards]]"]
flashcards: false
---
```

**Sezioni:**

1. **Cos'è questo sistema** (3 righe) — link a `[[jarvis-second-brain-network-design]]`
2. **Struttura cartelle** — tabella: cartella | scopo | note
   - Inbox / Topics / Reference / Flashcards / MOC / Log / _templates
3. **Standard frontmatter YAML** — blocco copiabile con tutti i campi e valori validi
4. **Comandi disponibili** — tabella completa con sintassi + descrizione breve
   - salva, cerca, gap, flash, review, status, moc, collega, log, ricerca, research, score, calibrate, audit, heal
5. **Workflow di sessione** — sequenza: intake → gap detection → salvataggio → log → flashcard
6. **Self-Heal protocol** — `audit` (nessuna modifica) vs `heal` (corregge), 5 health checks
7. **Vault health metrics** — dove leggere stato: VAULT-INDEX.md, learning-log.md
8. **Link di sistema** — elenco puntato di wikilink verso: `[[adrf-calibration]]`, `[[ricerca-fonti-prompts]]`, `[[obsidian-moc-strategy]]`, `[[obsidian-workflow-operations]]`, VAULT-INDEX.md, learning-log.md, CLAUDE.md

---

## Documento B — External README (onboarding + documentazione narrativa)

**Path:** `/Users/[USERNAME]/Desktop/Second Brain/docs/SECOND-BRAIN-SYSTEM.md`

**Sezioni:**

### 1. Overview
- Cosa è il sistema, chi lo usa
- Filosofia core: imparare solo il 20% genuinamente nuovo
- Differenza da un vault Obsidian generico

### 2. Filosofia di apprendimento
Per ogni principio: nome + principio teorico (1 riga) + come è implementato nel sistema + reference al vault.

| Principio | Implementazione | Vault ref |
|-----------|-----------------|-----------|
| Gap Detection (Regola 20%) | Fase 2 di ogni sessione STUDIO | `[[pipeline-ricerca-fonti]]` |
| Feynman Technique | Fase 4 consolidamento | `[[learning-science-cards]]` |
| Spaced Repetition | Comandi `flash` + `review` | `[[learning-science-cards]]` |
| Note atomiche | Una nota = un concetto | `[[obsidian-moc-strategy]]` |
| Wikilink obbligatori | Ogni nota → almeno 1 link | `[[obsidian-moc-strategy]]` |
| Active Recall | Comando `review` | `[[learning-science-cards]]` |
| Signal Density (ADRF) | Scoring fonti con pesi per dominio | `[[adrf-calibration]]` |

### 3. Architettura del vault
- Struttura cartelle con spiegazione scopo
- Tier system: Atom (1-2) / Cluster (3-7) / MOC (8-19) / Hub (20+)
- VAULT-INDEX: cos'è, come si aggiorna, perché esiste
- Frontmatter standard: ogni campo con motivazione

### 4. Comandi e workflow
Per ogni comando: sintassi | cosa fa | principio teorico (1 riga) | esempio concreto.
Comandi raggruppati in categorie:
- **Intake & Salvataggio**: `salva`, `cerca`, `gap`, `collega`
- **Recupero & Review**: `flash`, `review`, `log`, `status`, `moc`
- **Research Engine**: `ricerca`, `research`, `score`, `calibrate`
- **Vault Health**: `audit`, `heal`

### 5. Research Engine — pipeline completa
- Punto di ingresso: `research [topic]`
- Step 1: Gap Detection dal vault (già noto / genuinamente nuovo / da approfondire)
- Step 2: Prompt Perplexity domain-aware con context injection dei gap
- Step 3: ADRF Scoring — formula, pesi per dominio, motivazione scelte
- Step 4: Handoff NotebookLM — query strutturate per modulo
- Step 5: Salvataggio in vault + update log
- Diagramma testuale del flusso

### 6. Self-Heal Protocol
- `audit`: scansiona, produce report, nessuna modifica
- `heal`: corregge frontmatter e wikilink, chiede conferma per spostamenti
- 5 health checks: frontmatter incompleto, wikilink mancanti, note orfane, inbox stale, tag non conformi
- Auto-correction durante sessione attiva

### 7. Setup per replicare
- Prerequisiti: Obsidian (1.x+ — versione corrente su obsidian.md/releases), Claude Code CLI, CLAUDE.md
- Struttura minima da creare (cartelle + file indice)
- File di sistema da copiare: CLAUDE.md, VAULT-INDEX.md, _templates/, adrf-calibration.md, ricerca-fonti-prompts.md
- Configurazione CLAUDE.md: campi da personalizzare (identità, contesto utente, aree principali)
- Prima sessione: sequenza di comandi per inizializzare il sistema

### 8. Fonti e riferimenti
- Tiago Forte — Building a Second Brain → principio Inbox + elaborazione → link `[[pipeline-ricerca-fonti]]`
- Richard Feynman — Feynman Technique → comando `flash` + consolidamento → link `[[learning-science-cards]]`
- Sönke Ahrens — How to Take Smart Notes (Zettelkasten) → note atomiche + wikilink → link `[[obsidian-moc-strategy]]`
- Hermann Ebbinghaus — Curva dell'oblio → spaced repetition + `review` → link `[[learning-science-cards]]`
- Josh Kaufman — Le prime 20 ore → Regola 20%, gap detection → link `[[20-ore-competenza]]`
- ADRF scoring → derivato da metodologie di information retrieval accademico → link `[[adrf-calibration]]`

---

## Vincoli e note implementative

- Il Documento A non deve replicare contenuto già presente in note esistenti: deve linkare, non duplicare
- Il Documento B deve essere autosufficiente: un lettore senza accesso al vault deve capire il sistema
- Entrambi i documenti devono avere una riga "last updated: YYYY-MM-DD" per facilitare il mantenimento
- Il Documento B include i wikilink Obsidian come riferimenti testuali (non come link cliccabili), con nota che sono navigabili solo dentro il vault

---

## File da creare / modificare

| File | Azione | Note |
|------|--------|------|
| `/Reference/second-brain-system-guide.md` | Crea | Documento A — vault note |
| `/docs/SECOND-BRAIN-SYSTEM.md` | Crea | Documento B — README esterno |
| `/Log/learning-log.md` | Aggiorna | Aggiungi voce sessione |
| `VAULT-INDEX.md` | Aggiorna | Aggiungi reference al Documento A |

---

## Sequenza di implementazione

1. Crea Documento A (vault note) — integra wikilink verso note esistenti, verifica frontmatter
2. Crea Documento B (README esterno) — segui struttura sezione per sezione
3. Aggiorna learning-log.md con voce sessione
4. Aggiorna VAULT-INDEX.md con link al Documento A
