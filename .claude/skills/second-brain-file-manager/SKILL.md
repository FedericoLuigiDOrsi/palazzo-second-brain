---
name: second-brain-file-manager
description: "Use when managing a Second Brain Obsidian vault — creating notes, searching, generating MOCs, creating flashcards, updating the learning log, or running the full study pipeline. Triggers on commands: salva, cerca, moc, flash, gap, collega, log, status, studia, research."
---

# Second Brain — Obsidian File Manager

## Vault Structure

```
/Inbox/       → YYYY-MM-DD_argomento.md  (note nuove)
/Topics/      → una nota per argomento principale
/Reference/   → riassunti da fonti esterne
/Flashcards/  → flashcard cloze
/MOC/         → Map of Content — indici tematici
/Log/         → learning-log.md (file unico)
```

Vault root: `{{VAULT_ROOT}}/` — replace with the absolute path to your vault in CLAUDE.md

## Frontmatter Standard

```yaml
---
title: "Titolo della nota"
date: YYYY-MM-DD
status: new | in-progress | consolidated
domain: business | ai | learning | project | personal
topic: "argomento principale"
tags: [tag1, tag2, tag3]
source: "origine (YouTube, libro, articolo)"
source_url: "URL se disponibile"
aliases: []
related: ["[[NotaCorrelata1]]", "[[NotaCorrelata2]]"]
flashcards: false
---
```

**Aliases:** aggiungi varianti del termine (abbreviazioni, nomi alternativi) — Obsidian le usa per le unlinked mentions automatiche.

**Tag rules:** minuscolo, max 5, almeno 1 di dominio (`tech`, `business`, `design`). Usa `nuovo` se appena acquisito, `da-approfondire` se gap.

## Convenzione Tag Nidificati

Il primo tag di ogni nota rappresenta la posizione nella gerarchia dominio/subtopic, in formato `dominio/subtopic`. Sostituisce il tag piatto del dominio (non si sommano — si nidifica).

**Esempio prima:**
```yaml
domain: project
tags: [project, automazione, n8n]
```

**Esempio dopo (con subtopic system):**
```yaml
domain: project
subtopic: system
tags: [project/system, automazione, n8n]
```

**Regole:**
- Il primo tag è SEMPRE il nested tag del dominio/subtopic — eccetto per domini `flat` (vedi `_vault-config.md`)
- Per domini flat (es. `personal`, `learning` sotto soglia 8): tag piatto `personal`, nessun campo `subtopic`
- `FROM #project` in Dataview matcha tutti i figli (`project/system`, `project/saas`, ecc.) — aggregazione automatica
- `FROM #project/system` filtra solo il subtopic specifico
- Il campo `domain` resta nel frontmatter per retrocompatibilità con Dataview esistenti

## Workflow: Studia

Eseguito quando l'utente scrive `studia [argomento]` o `research [argomento]` (alias). Produce una nota-workspace in `/Inbox/` senza interazione in chat. l'utente trova tutto nell'Inbox di Obsidian.

### Pipeline

**FASE 1 — Vault scan**
1. Grep `/Topics/`, `/Reference/`, `/Flashcards/` per argomento (escludi `/Inbox/`, `/notebooklm-mcp/`)
2. Classifica ogni risultato: ✅ già noto / ⚠️ da approfondire / 🆕 genuinamente nuovo
3. Raccogli wikilink delle note correlate trovate

**FASE 2 — WebSearch + scoring ADRF**
1. Esegui WebSearch per fonti primarie (NO Perplexity, salvo richiesta esplicita community/forum)
2. Applica scoring ADRF (pesi in `/Reference/adrf-calibration.md`): Score = 0.35·A + 0.30·D + 0.25·R + 0.10·F
3. Tieni solo fonti ≥ 6.5, scarta il resto

**FASE 3 — NotebookLM MCP**
1. `notebook_create` con nome argomento
2. `source_add` per ogni URL filtrato (max 30)
3. Query: Q1 Fondamenti / Q2 Applicazione pratica / Q3 Confronto (se ha alternative) / Q4 Flashcard
4. Claude sintetizza il report dai risultati — non copia output grezzo

**FASE 4 — Crea nota Inbox**
Crea `/Inbox/studio/YYYY-MM-DD-studio-[argomento-slug].md` con questo template:

```markdown
---
title: "Studio: [Argomento]"
date: YYYY-MM-DD
status: new
domain: [dominio rilevato]
topic: "[argomento]"
tags: [studio, [dominio], da-processare]
source: "ricerca Claude"
related: []
flashcards: false
---

# Studio: [Argomento]
*Dogana pre-import — smistare dopo elaborazione*

---

## Gap Detection

✅ **Già nel vault:**
- [[nota1]] — [cosa coprono]

⚠️ **Da approfondire:**
- [concetto] — [gap specifico]

🆕 **Genuinamente nuovo:**
- [concetto] — [perché è nuovo]

## Note vault correlate

[[nota1]] | [[nota2]] | [[nota3]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. [URL] — Score: X.X | A:X D:X R:X F:X

### Scartate
- [URL] — motivo: [superficiale / irrilevante / duplicato]

---

## Report

[Sintesi Claude elaborata da WebSearch + NotebookLM — non output grezzo]

---

## Sezione ricerca — [area o fonte A]

> *incolla qui materiale da leggere / smistare*

## Sezione ricerca — [area o fonte B]

> *incolla qui*

---

## Next actions

- [ ] Leggere doc: [titolo]
- [ ] Smistare fonte → [[Topics/[argomento].md]]
- [ ] Approfondire: [concetto specifico]
- [ ] Creare nota Topic consolidata dopo elaborazione
```

5. Aggiorna log: `| YYYY-MM-DD | studio | [argomento] | studia [argomento] |`

### Output all'utente

```
✅ Nota studio creata: /Inbox/YYYY-MM-DD-studio-[argomento].md

📊 Gap detection: X già noti / X da approfondire / X genuinamente nuovi
🔗 Fonti: X tenute / X scartate
📓 Notebook NotebookLM: "[argomento]" — X fonti
📋 Log aggiornato

→ Apri la nota in Obsidian per lavorarci
```

---

## Workflow: Crea Nota

1. Verifica duplicati in `/Topics/` e `/Inbox/` — se esiste, **APPENDI**, non creare
1.5. **Determina nested tag**: leggi `_vault-config.md`. Se il dominio della nota è `attivo`:
   - Identifica subtopic dal contenuto della nota
   - Primo tag: `[dominio]/[subtopic]` (sostituisce `[dominio]` piatto)
   - Frontmatter: aggiungi `subtopic: [valore]`
   Se il dominio è `flat`: primo tag piatto `[dominio]`, nessun campo `subtopic`.
2. Nome file:
   - `/Inbox/` → `YYYY-MM-DD_[argomento-slug].md` (nota temporanea, data nel nome)
   - `/Topics/` → `[argomento-slug].md` (conoscenza permanente, data solo nel frontmatter)
3. Struttura contenuto:

```markdown
## Concetto
[definizione chiara — 3-5 frasi, Feynman standard. Inizia dalla metafora o dal perché, non dalla definizione tecnica]

> [!example] Esempio
> [caso concreto — usa il tuo progetto principale / Second Brain quando possibile. Un esempio vale più di 3 frasi di spiegazione]

## Come funziona
[meccanismo — spiega il PERCHÉ e il COME, non solo il cosa. 2-4 frasi sul processo sottostante]

> [!tip] Applicazione pratica
> [step o pattern applicabile direttamente, in 1-3 righe. Cosa fare concretamente]

## Perché conta
[1-2 frasi sul valore reale specifico per l'utente — evita ovvietà generiche]

> [!warning] Gotcha
> [limite, errore comune, o condizione di fallimento — ometti questa sezione se non esiste un gotcha reale]

## Schema (solo se ci sono ≥ 3 relazioni tra concetti da visualizzare)
```mermaid
graph LR
    A[Concetto principale] --> B[Produce]
    A --> C[Dipende da]
    B --> D[Risultato]
```

## Connected to
[[nota1]] | [[nota2]]

## Flashcard
Q: [domanda che testa comprensione reale, non memorizzazione]
A: {{risposta cloze}}
```

4. Aggiorna `/Topics/[argomento].md` con link alla nuova nota
5. Appendi a `/Log/learning-log.md`:
   ```
   | YYYY-MM-DD | [argomento] | [concetto chiave] | [fonte] |
   ```

## Workflow: Cerca

1. grep `/Topics/` e `/Inbox/` per parole chiave
2. Formato risultati:
```
📄 [NomeNota] — [percorso]
🏷️ Tags: [tag1, tag2]
📅 Data: YYYY-MM-DD
💡 Preview: [prima frase]
```

## Workflow: MOC

**Quando creare una MOC:** solo quando raggiungi 5+ note sullo stesso tema. Non crearla prima — lascia che le note atomiche si accumulino finché il tema diventa denso.

Crea/aggiorna `/MOC/[argomento]-MOC.md`:

```markdown
# MOC: [Argomento]
*Ultimo aggiornamento: YYYY-MM-DD*

## Fondamentali
- [[nota1]] — [perché è qui: ruolo nel tema, non solo cosa contiene]
- [[nota2]] — [idem]

## Concetti avanzati
- [[nota3]] — [idem]

## Da approfondire
- `[ ]` [concetto mancante] — [perché è un gap]

## Connessioni con altri topic
- [[MOC-TopicCorrelato]]

<!-- Opzionale: indice dinamico Dataview -->
```dataview
LIST
FROM #[tag-argomento]
SORT date DESC
```
```

## Workflow: Flashcard

1. Leggi nota sorgente
2. Identifica max 5 concetti chiave
3. Crea `/Flashcards/[argomento]-cards.md`:

```markdown
# Flashcard: [Argomento]

## Card 1
**Q:** [domanda su comprensione reale, non memorizzazione]
**A:** {{risposta chiave}}
**Context:** [contesto opzionale]
```

4. Aggiorna frontmatter nota originale: `flashcards: true`

## Workflow: Dominio (gestione tassonomia)

Comando per gestire `_vault-config.md` (root del vault).

### `dominio list`
1. Leggi `{{VAULT_ROOT}}/_vault-config.md`
2. Stampa la tabella "Domini e Subtopic"

### `dominio add [nome] [subtopic1, subtopic2, ...]`
1. Leggi `_vault-config.md`
2. Se il dominio esiste già:
   - Mostra subtopic correnti
   - Chiedi: "Aggiornare i subtopic? Verranno aggiunti, non sostituiti. [sì/no]"
   - Se sì: appendi i nuovi subtopic alla lista esistente (deduplicati)
3. Se il dominio è nuovo:
   - Aggiungi nuova riga alla tabella con `Soglia: 8`, `Stato: attivo`
4. Aggiorna anche la sezione "Stato fasi" con riga per il nuovo dominio
5. Conferma esecuzione: "✅ Dominio `[nome]` aggiornato in _vault-config.md"
6. Chiedi: "Vuoi che riprocessi le note esistenti del dominio? [sì → smista / no]"

### `dominio remove [nome]`
1. Mostra warning: "Rimuovere `[nome]` dal config NON tocca le note esistenti né i tag. Continuare? [sì/no]"
2. Se sì: rimuovi le righe dal config
3. Conferma: "✅ Dominio rimosso dal config — note e tag intatti"

## Workflow: Smista (routing per subtopic)

Instrada le note di un dominio verso il subtopic corretto. Due modalità: dry-run (default, solo frontmatter) e `--move` (sposta file).

### `smista [dominio]` — dry-run

1. **Leggi config**: apri `_vault-config.md`, trova la riga del dominio. Se non esiste → "❌ Dominio `[dominio]` non in config. Usa `dominio add` prima."
2. **Estrai subtopic** della riga (es. `system, saas, core, brand, ops`)
3. **Scansiona note**: usa Bash per trovare tutte le note con `domain: [dominio]`:
   ```bash
   grep -l "^domain: [dominio]" "{{VAULT_ROOT}}/Topics/"*.md
   ```
4. **Inferenza subtopic** per ogni nota — applica queste regole in ordine:
   - Se filename contiene un subtopic esatto (es. `project-workflow-v3.md → subtopic `system` per via di `v3` legato a workflow tecnico legato a workflow tecnico) → match diretto
   - Se frontmatter `topic` contiene il subtopic → usa quello
   - Se nessun match certo → marca come `⚠️ incerto`
5. **Mostra tabella proposta**:
   ```
   📦 SMISTAMENTO — [dominio] (N note trovate)
   
   Topics/project-workflow-v3.md          → subtopic: system
   Topics/project-saas-architecture.md   → subtopic: saas
   ⚠️ Topics/project-daily-ops.md       → incerto: [s]ystem / [o]s / [skip]
   
   Procedere con dry-run (solo frontmatter, nessun file spostato)? [sì/no]
   ```
6. **Risolvi gli incerti**: per ogni `⚠️`, chiedi all'utente il subtopic
7. **Su conferma**:
   - Per ogni nota: leggi frontmatter, aggiungi/aggiorna `subtopic: [valore]`, riscrivi il primo tag da `[dominio]` a `[dominio]/[subtopic]`
   - Output finale:
   ```
   ✅ Smistamento completato (dry-run)
   - 22 note aggiornate (frontmatter)
   - 1 nota saltata (skip)
   - File NON spostati. Per spostare: `smista [dominio] --move`
   ```
8. **Aggiorna `_vault-config.md`**: nella tabella "Stato fasi", marca `Fase 1: ✅ fatta YYYY-MM-DD`

### `smista [dominio] --move`

1. **Pre-check**: tutte le note del dominio devono avere `subtopic` nel frontmatter (Fase 1 completata)
   - Se mancano → "❌ Esegui prima `smista [dominio]` per popolare i subtopic"
2. **Pre-check**: ogni nota dev'essere in `/Topics/[nome].md` (non già in sottocartella)
3. **Crea sottocartelle** se mancanti: `Topics/[dominio]/[subtopic]/` per ogni subtopic in uso
4. **Mostra tabella di spostamento**:
   ```
   📦 SPOSTAMENTO FILE — [dominio]
   
   Topics/note-topic-name.md → Topics/domain/subtopic/note-topic-name.md
   ...
   
   Procedere? Wikilink Obsidian restano validi (risoluzione per filename). [sì/no]
   ```
5. **Su conferma**: usa `mv` per ogni file. NON modificare frontmatter (già fatto in Fase 1).
6. **Aggiorna `_vault-config.md`**: nella tabella "Stato fasi", marca `Fase 2: ✅ fatta YYYY-MM-DD`
7. Output finale con conteggio file spostati.

### Regole `smista`

- ❌ Mai spostare file senza conferma esplicita
- ❌ Mai riscrivere wikilink `[[]]` — non serve, Obsidian risolve per filename
- ✅ Mai più di 1 dominio per esecuzione
- ✅ Per domini `Stato: flat` nel config: solo aggiornamento frontmatter (no `subtopic`, tag piatto). Riscrivi tag se vecchio formato non è coerente.

## Workflow: Aggrega (MOC Master)

Crea o aggiorna la MOC aggregata di un dominio.

### `aggrega [dominio]`

1. **Leggi config**: trova il nome MOC aggregata in "MOC Aggregate attive". Se non esiste → genera nome `[Dominio] Master — Map of Content` e aggiorna config.
2. **Trova sub-MOC**: scansiona `/MOC/` per file il cui titolo contiene il nome dominio (case-insensitive) ma NON contiene "Master".
   - Esempio per `ai`: trova `AI — Map of Content.md`, `AI Foundations — Map of Content.md`, `AI Systems — Map of Content.md`
3. **Estrai sezioni "Gap / Da approfondire"**: per ogni sub-MOC, leggi le righe sotto la sezione `## Gap / Da approfondire` o `## Da approfondire` (regex per intestazione, fino alla prossima `## ` o EOF).
4. **Determina fase Dataview**:
   - Se esiste `/Topics/[dominio]/` come directory → Fase 2 (subfolder)
   - Altrimenti → Fase 1 (flat). In entrambi i casi i Dataview usano `FROM #[dominio]` — il nested tag funziona uguale, ma documentiamo per chiarezza nel commento del file.
5. **Crea/aggiorna** `/MOC/[Dominio] Master — Map of Content.md` con questo template:

````markdown
---
title: "[Dominio] Master — Map of Content"
date: YYYY-MM-DD
status: in-progress
domain: [dominio]
subtopic: master
topic: "moc-master-[dominio]"
tags: [[dominio]/master, moc, aggregato]
source: "Aggregato da sub-MOC"
aliases: ["[Dominio] hub"]
related: [LISTA_SUB_MOC_COME_WIKILINK]
flashcards: false
---

# [Dominio] Master — Map of Content
*Ultimo aggiornamento: YYYY-MM-DD*

> Aggregatore di N layer [Dominio]. Entry point unico.

---

## Stato sistema
*[da curare a mano dopo prima generazione — la skill lascia un placeholder esplicito]*
- TODO: 2-3 righe di sintesi: dove siamo, cosa è live, next priority

## Sub-Map

- [[Sub-MOC 1]] — [descrizione ruolo, estratta dal `>` blockquote della sub-MOC se presente]
- [[Sub-MOC 2]] — [...]
- [[Sub-MOC 3]] — [...]

## Gap aperti (aggregati)

**Da [[Sub-MOC 1]]:**
- [riga 1 estratta]
- [riga 2 estratta]

**Da [[Sub-MOC 2]]:**
- [...]

## Note recenti

```dataview
LIST FROM #[dominio]
SORT date DESC
LIMIT 10
```

## Da consolidare

```dataview
LIST FROM #[dominio]
WHERE status = "new"
SORT date ASC
```

## Connessioni con altri domini

- [LISTA AUTOMATICA: estratta dai campi `related:` delle sub-MOC]
````

6. **Output finale**:
   ```
   ✅ MOC Master creata: /MOC/[Dominio] Master — Map of Content.md
   - N sub-MOC aggregate
   - X gap estratti
   - Sezione "Stato sistema" lasciata vuota (placeholder TODO) — curala a mano
   ```
7. **Aggiorna log**: appendi a `/Log/learning-log.md`:
   ```
   | YYYY-MM-DD | moc-aggregata | [Dominio] Master | aggrega [dominio] |
   ```

### Regole `aggrega`

- ❌ Mai sovrascrivere "Stato sistema" se già curato a mano (rilevato se non contiene "TODO" e non è vuoto)
- ❌ Mai eliminare contenuto dalla MOC esistente — solo APPENDI o AGGIORNA sezioni autogenerate
- ✅ Sezioni autogenerate (Sub-Map, Gap aperti, Dataview, Connessioni): sempre rigenerate da zero
- ✅ Sezione "Stato sistema": touched solo alla prima creazione, poi mai più

## Workflow: Inbox Review

Comando: `inbox review`

Scansiona le sottocartelle strutturate dell'Inbox e produce una checklist di processing.

**Struttura Inbox:**
```
/Inbox/
├── studio/        ← output pipeline studia — richiedono ~15min processing
├── digest/        ← daily digest newsletter — richiedono ~5min scan
├── proposed-skills/  ← skill draft da revisionare
└── [root]         ← quick capture libero
```

**Esecuzione:**
1. Leggi i file in `/Inbox/studio/` — ordina per data crescente (più vecchi prima)
2. Leggi i file in `/Inbox/digest/` — ordina per data crescente
3. Per ogni file in `studio/`: calcola l'età in giorni dalla `date` nel frontmatter
4. Per ogni file in `studio/`: estrai la prima riga del blocco `## Next actions` come hint
5. Genera output in chat (non scrivere su file):

```
## 📥 Inbox Review — YYYY-MM-DD

### 📚 Studio (N note — processa ~15min l'una)
| Età | Nota | Prossimo step |
|-----|------|---------------|
| X gg | studio-argomento1 | Creare nota Topics |
| Y gg | studio-argomento2 | Leggere doc: ... |

### 📰 Digest (N note — scan ~5min l'una)
| Età | Nota |
|-----|------|
| X gg | YYYY-MM-DD-daily-digest |

### ⏳ Stale (>7 giorni)
- studio-argomento-vecchio — 12 gg — considera: processa o cancella

📋 Totale: N studio · M digest · K stale
```

**Regole:**
- ❌ Non modificare nessun file
- ✅ Segnala come `⏳ Stale` qualsiasi nota studio >7 giorni
- ✅ Se `studio/` è vuoto: "✅ Inbox studio pulita"
- ✅ Se `digest/` è vuoto: "✅ Digest tutti letti"

---

## Tabella Comandi

| Comando | Azione |
|---------|--------|
| `studia [argomento]` | Pipeline completa: vault scan → WebSearch+ADRF → NotebookLM → nota-workspace in /Inbox/studio/ |
| `research [argomento]` | Alias di `studia` |
| `inbox review` | Checklist processing: lista note studio e digest con età e prossimo step |
| `salva [contenuto]` | Crea nota in `/Inbox/` con frontmatter standard + nested tag `[dominio]/[subtopic]` se config attivo |
| `cerca [query]` | Ricerca nel vault |
| `moc [argomento]` | Crea/aggiorna MOC tematica (singolo argomento, non aggregata) |
| `flash [nota]` | Genera flashcard cloze |
| `dominio list` | Stampa tabella domini da `_vault-config.md` |
| `dominio add [nome] [subtopic1, ...]` | Aggiunge/aggiorna dominio nel config |
| `dominio remove [nome]` | Rimuove dominio dal config (non tocca note) |
| `smista [dominio]` | Dry-run: aggiunge `subtopic` al frontmatter + nested tag (no spostamenti) |
| `smista [dominio] --move` | Sposta file in `Topics/[dominio]/[subtopic]/` dopo conferma |
| `aggrega [dominio]` | Crea/aggiorna MOC Master del dominio |

## Regole Assolute

- ❌ Mai sovrascrivere note esistenti — solo APPENDI
- ❌ Mai creare duplicati — verifica sempre prima
- ❌ Mai più di 5 tag per nota
- ❌ Non linkare ogni concetto menzionato — crea over-linking e grafi caotici
- ✅ Wikilink `[[]]` solo quando approfondisce genuinamente l'argomento corrente. Filtro: *"Questo link aggiunge comprensione reale, o è solo rumore?"*
- ✅ Soft link per concetti periferici: scrivi `°NomeNota` senza `[[]]` — ricordi l'esistenza senza inquinare il grafo
- ✅ Feynman standard: linguaggio semplice e applicabile
- ✅ Aggiorna sempre il learning-log dopo ogni salvataggio
- ✅ Se incerto sulla categorizzazione → `/Inbox/` e chiedi conferma
- ✅ Quando possibile, collega la conoscenza ai sistemi e progetti attivi dell'utente
- ✅ Prima di `smista`/`aggrega`: leggi sempre `_vault-config.md` come source of truth
- ✅ Tag nidificato `[dominio]/[subtopic]` come primo tag — sostituisce il tag piatto del dominio
- ❌ Mai modificare `_vault-config.md` senza che l'utente lo abbia richiesto via comando `dominio`

## Output Standard dopo ogni operazione

```
✅ Operazione completata

📄 File: [percorso/nome-file.md]
🏷️ Tags: [lista tag]
🔗 Collegato a: [wikilink aggiunti]
📑 Indice aggiornato: [Topics/argomento.md]
📋 Log aggiornato: [Log/learning-log.md]

Vuoi aggiungere flashcard? [sì/no]
```
