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

# Second Brain System — Guida Operativa

*last updated: 2026-05-10*

Sistema di gestione della conoscenza personale su Obsidian, orchestrato da Claude Code tramite CLAUDE.md. Filosofia: imparare solo il 20% genuinamente nuovo rispetto a ciò che già sai.
Vedi architettura estesa: [[jarvis-second-brain-network-design]]

## Struttura cartelle

| Cartella | Scopo | Regola operativa |
|----------|-------|-----------------|
| `/Inbox` | Dogana pre-import strutturata per tipo | Sottocartelle: `studio/` (output studia), `digest/` (newsletter), `proposed-skills/`, root (quick capture) |
| `/Inbox/studio` | Note-workspace pipeline studia | Temporanea — max 7 giorni, poi promuovi in /Topics |
| `/Inbox/digest` | Digest newsletter giornalieri | Read-only — scan rapido, nessun processing richiesto |
| `/Topics` | Conoscenza elaborata per argomento | Una nota = un concetto. Frontmatter completo obbligatorio |
| `/Reference` | Sintesi, fonti esterne, materiale di sistema | File di configurazione, source lists, design doc |
| `/Flashcards` | Flashcard per spaced repetition | Usa comando `flash [nota]` per generare |
| `/MOC` | Map of Content — indici per area | Emergono gradualmente (non si progettano a priori) |
| `/Log` | learning-log.md, sessioni di studio | Aggiorna ad ogni sessione |
| `/_templates` | Template riutilizzabili | Non modificare senza ragione |

**Tier system (da VAULT-INDEX.md):**
- Atom: 1–2 note → link diretto in INDEX
- Cluster: 3–7 note → sezione raggruppata nel domain block
- MOC: 8–19 note → MOC dedicata
- Hub: 20+ note → Hub con MOC figlie

## Frontmatter standard

````yaml
---
title: "Titolo nota"
date: YYYY-MM-DD
status: new | in-progress | consolidated
domain: business | ai | learning | example | personal
topic: "argomento principale"
tags: [tag1, tag2, tag3]          # minuscolo, max 5, almeno 1 dominio
source: "origine"
source_url: "URL se disponibile"
related: ["[[NotaCorrelata1]]", "[[NotaCorrelata2]]"]
flashcards: true | false
---
````

Tag speciali: `nuovo` (appena acquisito) | `da-approfondire` (gap identificato)

## Comandi disponibili

### Intake & Salvataggio
| Comando | Azione |
|---------|--------|
| `salva [contenuto]` | Intake → Gap Detection → salva in /Inbox |
| `cerca [query]` | Cerca nel vault per concetto o relazione |
| `gap [argomento]` | Identifica cosa manca nella conoscenza su un argomento |
| `collega [nota1] a [nota2]` | Aggiunge wikilink bidirezionale tra due note |

### Recupero & Review
| Comando | Azione |
|---------|--------|
| `flash [nota/topic]` | Genera flashcard e salva in /Flashcards |
| `review` | Active recall (3–5 domande) + spaced repetition check |
| `log` | Mostra ultime 10 voci del learning-log |
| `status` | Conta note per cartella, ultima sessione, note senza wikilink |
| `moc [area]` | Crea o aggiorna Map of Content per un'area |

### Research Engine
| Comando | Azione |
|---------|--------|
| `studia [argomento]` | Pipeline completa: vault scan → WebSearch+ADRF → NotebookLM → nota-workspace in /Inbox/studio/ |
| `research [topic]` | Alias di `studia` |
| `inbox review` | Checklist processing: lista studio e digest con età e prossimo step |
| `ricerca [topic]` | Genera prompt Perplexity multi-segnale — legacy, chat-only |
| `score [lista-link]` | Scoring ADRF con pesi per dominio |
| `calibrate` | Aggiorna pesi ADRF per dominio da feedback esplicito |

### Vault Health
| Comando | Azione |
|---------|--------|
| `audit` | Scansiona vault: report salute, nessuna modifica |
| `heal` | Corregge frontmatter e wikilink; chiede conferma per spostamenti |

## Pipeline Studia — Inbox-based

Attivata da `studia [argomento]` (o alias `research`). Claude esegue tutto in sessione e deposita il risultato nell'Inbox. [USER] non interagisce in chat — trova la nota in Obsidian e lavora da lì.

**L'Inbox è la dogana pre-import**: spazio di lavoro temporaneo dove smistare, approfondire e decidere dove catalogare il materiale.

````
studia [argomento]
  ↓
FASE 1 — Vault scan
  Grep /Topics, /Reference, /Flashcards → gap detection
  ✅ già noto / ⚠️ da approfondire / 🆕 genuinamente nuovo
  ↓
FASE 2 — WebSearch + scoring ADRF
  WebSearch diretto (no Perplexity salvo community/forum esplicito)
  Score = 0.35·A + 0.30·D + 0.25·R + 0.10·F → tenere ≥ 6.5
  ↓
FASE 3 — NotebookLM MCP
  Crea notebook → carica fonti filtrate (max 30) → query Q1-Q4
  Claude sintetizza il report (non copia output grezzo)
  ↓
FASE 4 — Crea nota Inbox
  /Inbox/studio/YYYY-MM-DD-studio-[argomento].md
````

**Struttura nota prodotta:**

| Sezione | Contenuto |
|---------|-----------|
| Gap Detection | Compilata da Claude — già noto / da approfondire / nuovo |
| Note vault correlate | Wikilink a note esistenti rilevanti |
| Fonti trovate | Scoring ADRF — tenere/scartare |
| Report | Sintesi Claude (WebSearch + NotebookLM) |
| Sezione ricerca — [X] | Spazio vuoto dove [USER] incolla materiale extra |
| Next actions | Checklist: leggere / smistare / catalogare |

Dopo elaborazione: la nota va spostata da /Inbox → /Topics o /Reference con naming corretto.

## Workflow di sessione

````
INPUT (fonte: YouTube / PDF / articolo / appunti)
  ↓
FASE 1 — Intake
  Ricevi la fonte. Leggi note esistenti nel vault sul topic.
  ↓
FASE 2 — Gap Detection
  ✅ GENUINAMENTE NUOVO → da imparare
  ✅ GIÀ NEL VAULT → salta
  ⚠️ DA APPROFONDIRE → marca status: in-progress
  ↓
FASE 3 — Salvataggio
  Usa `salva` → crea nota in /Inbox con frontmatter → collega a note esistenti
  ↓
FASE 4 — Consolidamento
  Feynman test (spiega il concetto a voce) → `flash` se complesso → applicazione a your-use-case/progetto reale
  ↓
FASE 5 — Log
  Aggiorna /Log/learning-log.md con voce sessione
````

## Self-Heal Protocol

**`audit`** — solo lettura, nessuna modifica. Output: tabella issues per categoria.
**`heal`** — corregge automaticamente. Chiede conferma prima di spostare file.

5 health checks:
1. **Frontmatter incompleto** — campi mancanti o `status: new` su note in /Topics
2. **Wikilink mancanti** — note senza nessun `[[link]]`
3. **Note orfane** — note non referenziate da nessun'altra nota
4. **Inbox stale** — note in /Inbox/studio/ con `date` >7 giorni (digest esclusi)
5. **Tag non conformi** — maiuscoli, >5 tag, assenza tag di dominio

**Auto-correction durante sessione:** dopo ogni scrittura, Claude rilegge il file creato, verifica frontmatter e wikilink, corregge immediatamente senza aspettare segnalazione.

## Vault health metrics

- **Stato generale**: `VAULT-INDEX.md` — contatori aggiornati dopo ogni sessione
- **Ultima sessione**: `[[learning-log]]` — ultime 10 voci con comando `log`
- **Note non elaborate**: Inbox count in VAULT-INDEX header

## Link di sistema

- [[adrf-calibration]] — pesi ADRF per dominio, aggiornati con `calibrate`
- [[ricerca-fonti-prompts]] — template prompt Perplexity A/B/C/D
- [[obsidian-moc-strategy]] — teoria MOC, note atomiche, wikilink strategy
- [[obsidian-workflow-operations]] — daily notes, Templater, Bases
- [[pipeline-ricerca-fonti]] — gap detection e filtraggio fonti
- [[learning-science-cards]] — spaced repetition, Feynman, active recall
- [[VAULT-INDEX]] — mappa strutturale del vault con tier system
- [[learning-log]] — log sessioni di apprendimento
- [[CLAUDE]] — configurazione agente Second Brain
