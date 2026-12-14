---
title: "NotebookLM MCP — Comandi e Tool"
date: 2026-05-09
status: consolidated
domain: ai
subtopic: mcp
topic: "notebooklm mcp integration"
tags: [ai/mcp, mcp, notebooklm, ricerca, automazione]
source: "jacob-bd/notebooklm-mcp-cli"
source_url: "https://github.com/jacob-bd/notebooklm-mcp-cli"
related: ["[[ricerca-fonti-prompts]]", "[[adrf-calibration]]", "[[ricerca-cognitive-principles]]"]
flashcards: false
---

# NotebookLM MCP — Comandi e Tool

Riferimento operativo per `notebooklm-mcp-cli` integrato nel vault.
Auth: `user@example.com` (free tier — max 30 fonti/notebook, ~50 query/day).

Setup completo documentato in `CLAUDE.md` → sezione *NotebookLM MCP — STATO REALE*. Pipeline `research` STEP 5 usa questi comandi automaticamente.

---

## Use case 1 — Creare notebook da lista fonti scored

**Da CLI** (post `score`, salvataggio in `/Reference/[topic]-sources.md`):
```bash
nlm create notebook "[topic]" --sources url1 url2 url3 ...
# oppure
nlm notebook create "[topic]"
nlm add source [notebook_id] [url1]
nlm add source [notebook_id] [url2]
```

**Da Claude Code** (tool MCP attesi):
- `create_notebook(name, sources?)` — crea notebook, opzionalmente con fonti iniziali
- `add_source(notebook_id, url|text|drive_id)` — aggiunge una fonte
- `list_notebooks()` — lista tutti i notebook
- `get_notebook(notebook_id)` — dettaglio notebook + fonti

**Regola**: se la lista scored eccede 30, tieni top-30 per score.

---

## Use case 2 — Query grounded sulle fonti

Dopo aver caricato le fonti, applica le 4 query standard del workflow `research`:

### Q1 — Fondamenti
```
Spiega [topic] come se dovessi insegnarlo a uno studente avanzato.
Copri: meccanismo, variabili chiave, failure mode, stato attuale.
Cita le fonti caricate inline. Flag claim a bassa confidenza.
```

### Q2 — Applicazione pratica
```
Come si applica [topic] in [CONTEXT — vintage resale / n8n workflows / SaaS small team]?
Output: 5-7 azioni concrete con pre-requisiti e metriche di successo.
Solo da fonti caricate. Se non c'è evidenza diretta, dichiaralo.
```

### Q3 — Confronto (solo se topic ha alternative)
```
Confronta [opzione A] vs [opzione B] su: costo, tempo di setup, manutenzione, scalabilità.
Output: tabella + raccomandazione per [CONTEXT].
Cita fonti per ogni claim.
```

### Q4 — Flashcard
```
Genera 8-12 flashcard atomiche su [topic] dalle fonti caricate.
Format: domanda secca + risposta 1-3 frasi.
Copri solo concetti che richiedono memorizzazione (non discussioni aperte).
```

**CLI**: `nlm query [notebook_id] "prompt..."`
**MCP**: `query_notebook(notebook_id, query)`

---

## Use case 3 — Generazione asset di consolidamento

Da usare dopo Q1-Q4 quando il topic merita asset persistenti.

| Asset | Quando | CLI | MCP tool atteso |
|-------|--------|-----|-----------------|
| Audio overview | Topic da rivedere passivamente | `nlm audio create [notebook_id]` | `create_audio` |
| Flashcards | Topic con concetti memorizzabili | `nlm flashcards create [notebook_id]` | `create_flashcards` |
| Mindmap | Topic con molte sotto-aree | `nlm mindmap create [notebook_id]` | `create_mindmap` |
| Report | Topic da documentare | `nlm report create [notebook_id]` | `create_report` |
| Quiz | Topic da auto-testare | `nlm quiz create [notebook_id]` | `create_quiz` |
| Slides | Pitch / presentazione | `nlm slides create [notebook_id]` | `create_slides` |
| Video | Walkthrough visivo | `nlm video create [notebook_id]` | `create_video` |

**Download**: `nlm download [notebook_id] [artifact_id]` → file locale, da salvare in `/Reference/[topic]-assets/`.

**Flashcards**: dopo `nlm flashcards create`, esportare e convertire nel formato del template `_templates/flashcard.md`, salvataggio in `/Flashcards/[topic]-cards.md`.

---

## Use case 4 — Manutenzione e auth

```bash
nlm login --check          # verifica auth valida
nlm login                  # re-auth (apre Chromium)
nlm login --clear          # reset profilo + re-auth (cambio account)
nlm doctor                 # diagnostica installazione
nlm list notebooks         # lista notebook esistenti
nlm delete notebook [id]   # elimina notebook
```

**Cookie scadenza**: 2-4 settimane con auto-refresh. Se vedi 401/403 → `nlm login`.

---

## Use case 5 — Operazioni avanzate

| Comando | Uso |
|---------|-----|
| `nlm batch` | Operazioni su più notebook contemporaneamente |
| `nlm cross` | Query cross-notebook (cerca un concetto in più notebook) |
| `nlm pipeline` | Multi-step: crea notebook → add sources → query → download in un comando |
| `nlm research` | Discover sources tramite NotebookLM stesso |
| `nlm share` | Condivisione notebook (link pubblico/privato) |
| `nlm export` | Export verso Google Docs/Sheets |
| `nlm tag` | Organizzazione notebook per tag |

`nlm pipeline` è il candidato più forte per automazione end-to-end del flusso `research`. Da testare quando workflow stabile.

---

## Tool MCP completi (lista attesa, ~35)

I nomi esatti vanno verificati post-restart Claude Code (`claude mcp list` mostra il server, ma i tool individuali appaiono solo dopo connessione attiva). Categorie attese:

- **Notebook**: `list_notebooks`, `create_notebook`, `get_notebook`, `delete_notebook`, `rename_notebook`, `share_notebook`, `tag_notebook`
- **Sources**: `add_source`, `list_sources`, `delete_source`, `sync_source`, `get_source_content`
- **Query**: `query_notebook`, `chat_notebook`, `cross_notebook_query`
- **Generation**: `create_audio`, `create_video`, `create_slides`, `create_mindmap`, `create_report`, `create_quiz`, `create_flashcards`, `create_infographic`, `create_data_table`
- **Artifacts**: `list_artifacts`, `get_artifact`, `download_artifact`, `delete_artifact`, `export_artifact`
- **Notes**: `create_note`, `list_notes`, `update_note`
- **Research**: `research_sources` (discover automatico)

Aggiornare questa nota dopo il primo run con i nomi reali.

---

## Workflow consigliato (post `score`)

```
1. score [link list]                 → top-30 filtrati
2. salva /Reference/[topic]-sources  → backup permanente
3. create_notebook "[topic]"          → ottieni notebook_id
4. add_source × N                     → carica fonti
5. query Q1 Fondamenti                → sintesi grounded
6. query Q2 Applicazione              → action items per your-use-case/n8n/SaaS
7. (opzionale) query Q3 Confronto     → se topic ha alternative
8. create_flashcards                  → esporta in /Flashcards/
9. (opzionale) create_audio           → per consolidamento passivo
10. log → /Log/learning-log.md       → registra sessione
```

---

## Limiti e quando NON usare

- Pipeline n8n di produzione → usa Sonar API + Sonnet (vedi roadmap in `CLAUDE.md`). NotebookLM MCP è **fragile**, non per sistemi critici.
- Topic con >30 fonti rilevanti → split in più notebook tematici (es. `[topic]-foundations` + `[topic]-advanced`).
- >50 query/day → ferma e riprendi domani. Non c'è retry automatico.
