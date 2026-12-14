# Second Brain System Documentation — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Creare due documenti di documentazione del sistema Second Brain — una vault note quick-reference operativa e un README esterno narrativo per collaboratori che vogliono replicare il sistema.

**Architecture:** Approccio parallelo con granularità diversa. Documento A (vault) è quick-reference wikilinked per uso quotidiano. Documento B (external) è narrativo e autosufficiente per onboarding. Non si sovrappongono: A linka, B spiega.

**Spec di riferimento:** `docs/superpowers/specs/2026-05-08-second-brain-documentation-design.md`

---

## File map

| File | Azione | Responsabilità |
|------|--------|----------------|
| `/Reference/second-brain-system-guide.md` | Crea | Documento A — vault note operativa |
| `/docs/SECOND-BRAIN-SYSTEM.md` | Crea | Documento B — README esterno |
| `/Log/learning-log.md` | Aggiorna | Voce sessione |
| `VAULT-INDEX.md` | Aggiorna | Reference al Documento A nella sezione Learning |

---

## Task 1: Documento A — Vault Note quick-reference

**File:**
- Create: `/Users/[USERNAME]/Desktop/Second Brain/Reference/second-brain-system-guide.md`

### Contesto
La vault note è il quick-reference operativo per chi usa il sistema ogni giorno. Non deve spiegare: deve elencare, linkare, richiamare. Ogni sezione è una tabella o un blocco copiabile. Non duplicare contenuto già nelle note linkate — punta a loro.

- [ ] **Step 1: Verifica che il file non esista**

```bash
ls "/Users/[USERNAME]/Desktop/Second Brain/Reference/second-brain-system-guide.md"
```

Expected: `No such file or directory`

- [ ] **Step 2: Crea il file con frontmatter e sezione 1**

Il file deve iniziare esattamente così:

```markdown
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

*last updated: 2026-05-08*

Sistema di gestione della conoscenza personale su Obsidian, orchestrato da Claude Code tramite CLAUDE.md. Filosofia: imparare solo il 20% genuinamente nuovo rispetto a ciò che già sai.
Vedi architettura estesa: [[jarvis-second-brain-network-design]]
```

- [ ] **Step 3: Aggiungi sezione 2 — Struttura cartelle**

```markdown
## Struttura cartelle

| Cartella | Scopo | Regola operativa |
|----------|-------|-----------------|
| `/Inbox` | Note grezze, da processare | Temporanea — max 7 giorni, poi sposta in /Topics |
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
```

- [ ] **Step 4: Aggiungi sezione 3 — Frontmatter standard**

```markdown
## Frontmatter standard

```yaml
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
```

Tag speciali: `nuovo` (appena acquisito) | `da-approfondire` (gap identificato)
```

- [ ] **Step 5: Aggiungi sezione 4 — Comandi disponibili**

```markdown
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
| `ricerca [topic]` | Genera prompt Perplexity multi-segnale (A/B/C/D) |
| `research [topic]` | Gap detection + prompt Perplexity + query NotebookLM in un output |
| `score [lista-link]` | Scoring ADRF con pesi per dominio |
| `calibrate` | Aggiorna pesi ADRF per dominio da feedback esplicito |

### Vault Health
| Comando | Azione |
|---------|--------|
| `audit` | Scansiona vault: report salute, nessuna modifica |
| `heal` | Corregge frontmatter e wikilink; chiede conferma per spostamenti |
```

- [ ] **Step 6: Aggiungi sezione 5 — Workflow di sessione**

```markdown
## Workflow di sessione

```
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
```
```

- [ ] **Step 7: Aggiungi sezione 6 — Self-Heal protocol**

```markdown
## Self-Heal Protocol

**`audit`** — solo lettura, nessuna modifica. Output: tabella issues per categoria.
**`heal`** — corregge automaticamente. Chiede conferma prima di spostare file.

5 health checks:
1. **Frontmatter incompleto** — campi mancanti o `status: new` su note in /Topics
2. **Wikilink mancanti** — note senza nessun `[[link]]`
3. **Note orfane** — note non referenziate da nessun'altra nota
4. **Inbox stale** — note in /Inbox con `date` >7 giorni
5. **Tag non conformi** — maiuscoli, >5 tag, assenza tag di dominio

**Auto-correction durante sessione:** dopo ogni scrittura, Claude rilegge il file creato, verifica frontmatter e wikilink, corregge immediatamente senza aspettare segnalazione.
```

- [ ] **Step 8: Aggiungi sezione 7 e 8 — Vault health metrics e Link di sistema**

```markdown
## Vault health metrics

- **Stato generale**: `VAULT-INDEX.md` — contatori aggiornati dopo ogni sessione
- **Ultima sessione**: `[[Log/learning-log]]` — ultime 10 voci con comando `log`
- **Note non elaborate**: Inbox count in VAULT-INDEX header

## Link di sistema

- [[adrf-calibration]] — pesi ADRF per dominio, aggiornati con `calibrate`
- [[ricerca-fonti-prompts]] — template prompt Perplexity A/B/C/D
- [[obsidian-moc-strategy]] — teoria MOC, note atomiche, wikilink strategy
- [[obsidian-workflow-operations]] — daily notes, Templater, Bases
- [[pipeline-ricerca-fonti]] — gap detection e filtraggio fonti
- [[learning-science-cards]] — spaced repetition, Feynman, active recall
- VAULT-INDEX.md — mappa strutturale del vault con tier system
- Log/learning-log.md — log sessioni di apprendimento
- CLAUDE.md — configurazione agente Second Brain
```

- [ ] **Step 9: Verifica il file creato**

Rileggi il file e controlla:
- Frontmatter: tutti i campi presenti, `status: consolidated`, tag max 5
- Almeno 6 wikilink `[[...]]` nel corpo del documento
- Tutte le tabelle comandi complete (16 comandi totali)
- Nessun placeholder "TBD" o sezione vuota

```bash
grep -c "\[\[" "/Users/[USERNAME]/Desktop/Second Brain/Reference/second-brain-system-guide.md"
```

Expected: numero ≥ 6

---

## Task 2: Documento B — External README narrativo

**File:**
- Create: `/Users/[USERNAME]/Desktop/Second Brain/docs/SECOND-BRAIN-SYSTEM.md`

### Contesto
Il README è autosufficiente: un collaboratore senza accesso al vault deve capire il sistema completo e poterlo replicare. Usa headers H2/H3. I wikilink Obsidian appaiono come testo riferimento (es. `→ vault: obsidian-moc-strategy`) con nota che sono navigabili solo nel vault.

- [ ] **Step 1: Verifica che la cartella docs esista**

```bash
ls "/Users/[USERNAME]/Desktop/Second Brain/docs/"
```

Expected: lista con `superpowers/` già presente.

- [ ] **Step 2: Crea il file con header e sezione 1 — Overview**

```markdown
# Second Brain System — Documentazione

*last updated: 2026-05-08 | Autore: [USER]*

> I wikilink in questo documento (es. `→ vault: nome-nota`) sono navigabili solo dentro il vault Obsidian. Sono inclusi come riferimenti per chi ha accesso al sistema originale.

---

## 1. Overview

Il **Second Brain System** è un sistema di gestione della conoscenza personale costruito su Obsidian e orchestrato da Claude Code tramite un file di configurazione (`CLAUDE.md`). Non è un vault Obsidian generico: è un sistema operativo per l'apprendimento progettato intorno a una filosofia precisa.

**Filosofia core:** imparare solo il 20% genuinamente nuovo rispetto a ciò che già sai. Ogni sessione inizia con una fase di gap detection — il sistema legge il vault e identifica cosa è già presente prima di acquisire qualsiasi nuovo contenuto. Il risultato è un vault dove ogni nota aggiunge valore reale invece di accumulare ridondanza.

**Differenza da un vault Obsidian generico:**
- L'agente Claude Code opera direttamente sui file del vault tramite CLI
- Il CLAUDE.md configura l'agente con identità, contesto utente, comandi e workflow
- Il Research Engine automatizza la pipeline: fonte → gap detection → scoring → salvataggio
- Il Self-Heal Protocol mantiene la qualità strutturale del vault in autonomia
```

- [ ] **Step 3: Aggiungi sezione 2 — Filosofia di apprendimento**

```markdown
## 2. Filosofia di apprendimento

Ogni funzione del sistema deriva da un principio teorico. La tabella mostra il collegamento diretto.

| Principio | Teoria di riferimento | Implementazione nel sistema | Vault ref |
|-----------|----------------------|----------------------------|-----------|
| **Gap Detection (Regola 20%)** | Josh Kaufman — *Le prime 20 ore*: la competenza reale richiede solo il 20% critico di un dominio | Fase 2 obbligatoria di ogni sessione STUDIO: il vault viene letto prima di acquisire qualsiasi nuova fonte | `→ vault: pipeline-ricerca-fonti` |
| **Note atomiche** | Sönke Ahrens — *How to Take Smart Notes* (Zettelkasten): una nota = un concetto, mai contenitore | Ogni nota in /Topics copre un solo concetto. Le MOC sono indici, non contenitori. | `→ vault: obsidian-moc-strategy` |
| **Wikilink obbligatori** | Zettelkasten: il valore della conoscenza nasce dalle connessioni, non dai contenuti isolati | Regola hard: ogni nota deve linkare ad almeno un'altra nota. `heal` corregge le note orfane. | `→ vault: obsidian-moc-strategy` |
| **Feynman Technique** | Richard Feynman: se non riesci a spiegarlo semplicemente, non lo hai capito davvero | Fase 4 di consolidamento: dopo il salvataggio, spiega il concetto a voce. Se inceppi, hai trovato il gap reale. | `→ vault: learning-science-cards` |
| **Spaced Repetition** | Hermann Ebbinghaus — curva dell'oblio: senza ripetizione distribuita nel tempo, la memoria decade esponenzialmente | Comandi `flash` (genera flashcard) + `review` (active recall + spaced repetition check) | `→ vault: learning-science-cards` |
| **Active Recall** | Testing Effect (Roediger & Karpicke, 2006): recuperare informazioni dalla memoria rafforza più della semplice rilettura | Comando `review`: genera 3–5 domande sulle ultime sessioni, non mostra risposte finché non hai risposto | `→ vault: learning-science-cards` |
| **Signal Density (ADRF)** | Information Retrieval: non tutte le fonti hanno lo stesso valore — Authority, Depth, Relevance, Freshness sono metriche distinte | Scoring ADRF con pesi calibrati per dominio (es. AI: A=0.35, D=0.30; Growth: A=0.45, threshold=7.0 per filtrare pseudoscienza) | `→ vault: adrf-calibration` |
```

- [ ] **Step 4: Aggiungi sezione 3 — Architettura del vault**

```markdown
## 3. Architettura del vault

### Struttura cartelle

| Cartella | Scopo | Regola |
|----------|-------|--------|
| `/Inbox` | Cattura rapida, note grezze | Temporanea — max 7 giorni prima di elaborare |
| `/Topics` | Conoscenza elaborata, note atomiche | Una nota = un concetto. Frontmatter completo obbligatorio. |
| `/Reference` | Sintesi esterne, file di sistema, source lists, design doc | Non modificare senza aggiornare i contatori in VAULT-INDEX |
| `/Flashcards` | Flashcard per spaced repetition | Generati dal comando `flash` — non creare manualmente |
| `/MOC` | Map of Content — indici per area tematica | Emergono gradualmente quando un cluster supera 8 note |
| `/Log` | Log sessioni (`learning-log.md`) | Aggiornato ad ogni sessione dal comando `log` |
| `/_templates` | Template Obsidian riutilizzabili | Non modificare senza necessità |

### Tier system

Il vault usa un sistema a 4 livelli per strutturare la crescita:

| Tier | Soglia | Struttura | Esempio |
|------|--------|-----------|---------|
| **Atom** | 1–2 note | Link diretto in VAULT-INDEX | Una singola nota su un tool |
| **Cluster** | 3–7 note | Sezione raggruppata nel domain block | 4 note su un framework |
| **MOC** | 8–19 note | MOC dedicata + link da VAULT-INDEX | Obsidian PKM con 7 note |
| **Hub** | 20+ note o 3+ MOC figlie | Hub con MOC figlie collegate | AI con 58 note e 3 MOC |

**Regola operativa:** quando un sub-topic supera la soglia del tier successivo, crea la struttura corrispondente e aggiorna i contatori in VAULT-INDEX.md.

### VAULT-INDEX.md

Il file di stato del vault. Header con contatori globali (Topics / Reference / Flashcards / Inbox / MOC), poi domain block con tier per ogni area. Si aggiorna dopo ogni sessione — è la mappa strutturale del sistema.

### Frontmatter standard

Ogni nota in /Topics deve avere tutti questi campi:

```yaml
---
title: "Titolo nota"
date: YYYY-MM-DD
status: new | in-progress | consolidated
domain: business | ai | learning | example | personal
topic: "argomento principale"
tags: [tag1, tag2]          # minuscolo, max 5, almeno 1 tag dominio (es. "ai", "business")
source: "origine"
source_url: "URL se disponibile"
related: ["[[NotaCorrelata1]]", "[[NotaCorrelata2]]"]
flashcards: true | false
---
```

Tag speciali: `nuovo` se appena acquisito, `da-approfondire` se gap identificato ma non ancora risolto.
```

- [ ] **Step 5: Aggiungi sezione 4 — Comandi e workflow**

```markdown
## 4. Comandi e workflow

I comandi si scrivono in chat con Claude Code. Non sono comandi bash — sono istruzioni in linguaggio naturale riconosciute dall'agente tramite CLAUDE.md.

### Intake & Salvataggio

| Comando | Sintassi | Principio | Esempio |
|---------|----------|-----------|---------|
| `salva` | `salva [contenuto o link]` | Building a Second Brain (Forte): cattura senza attrito, organizza dopo | `salva https://youtu.be/xyz — video su n8n webhooks` |
| `cerca` | `cerca [query]` | Recupero semantico dal vault | `cerca concetti su spaced repetition` |
| `gap` | `gap [argomento]` | Gap Detection (Regola 20%) | `gap agent orchestration` |
| `collega` | `collega [[nota1]] a [[nota2]]` | Zettelkasten: valore dalle connessioni | `collega [[adrf-calibration]] a [[pipeline-ricerca-fonti]]` |

### Recupero & Review

| Comando | Sintassi | Principio | Esempio |
|---------|----------|-----------|---------|
| `flash` | `flash [nota o topic]` | Spaced repetition (Ebbinghaus) | `flash obsidian-moc-strategy` |
| `review` | `review` | Active recall (Testing Effect) | `review` → 3–5 domande sulle ultime sessioni |
| `log` | `log` | Tracciabilità sessioni | `log` → ultime 10 voci del learning-log |
| `status` | `status` | Audit rapido senza modifiche | `status` → contatori per cartella |
| `moc` | `moc [area]` | MOC Theory (Ahrens): indici emergenti | `moc AI` |

### Research Engine

| Comando | Sintassi | Cosa fa |
|---------|----------|---------|
| `ricerca` | `ricerca [topic]` | Genera 4 prompt Perplexity (A/B/C/D) domain-aware |
| `research` | `research [topic]` | Gap detection + prompt Perplexity + query NotebookLM in un output |
| `score` | `score [lista URL]` | Scoring ADRF con pesi per dominio |
| `calibrate` | `calibrate` | Aggiorna pesi ADRF da feedback esplicito |

### Vault Health

| Comando | Azione | Modifica file? |
|---------|--------|----------------|
| `audit` | Scansiona, produce report issues | No |
| `heal` | Corregge frontmatter e wikilink | Sì — chiede conferma per spostamenti |
```

- [ ] **Step 6: Aggiungi sezione 5 — Research Engine**

```markdown
## 5. Research Engine — pipeline completa

Il Research Engine è il sistema operativo dell'apprendimento. Punto di ingresso: `research [topic]`.

```
research [topic]
  ↓
BLOCCO 1 — Gap Detection
  Legge il vault → classifica:
  ✅ GIÀ NEL VAULT (salta)
  ✅ GENUINAMENTE NUOVO (da acquisire)
  ⚠️ DA APPROFONDIRE (base presente, non consolidato)
  ↓
BLOCCO 2 — Prompt Perplexity (domain-aware)
  Seleziona tipi in base al dominio rilevato.
  Inietta i gap identificati in ogni prompt.
  Output: prompt A/B/C/D pronti da copiare in Perplexity.
  [Prompt A — Engineering/Build]: repo GitHub, documentazione ufficiale
  [Prompt B — Community Insight]: Reddit, forum, discussioni tecniche
  [Prompt C — Learning/Spiegazione]: YouTube, blog tecnici long-form
  [Prompt D — Advanced, opzionale]: paper accademici, whitepaper
  ↓
BLOCCO 3 — Query NotebookLM
  Dopo aver caricato le fonti in NotebookLM, usa queste query:
  Q1 (Fondamenti) | Q2 (Applicazione pratica) | Q3 (Confronto) | Q4 (Flashcard)
  ↓
score [lista-link]
  Formula ADRF: Score = 0.35·A + 0.30·D + 0.25·R + 0.10·F
  Pesi calibrati per dominio (→ vault: adrf-calibration)
  Threshold: 6.5 (default) | 7.0 (growth) | 6.0 (example/creative)
  ↓
salva → /Inbox → gap detection → /Topics → log
```

**Formula ADRF:**
- **A — Authority** (0.35 default): GitHub stars/recency, Reddit tecnico, blog autorevolezza
- **D — Depth** (0.30 default): paper/repo completo/video >30min = 9–10; post breve = 3–4
- **R — Relevance** (0.25 default): pertinenza al topic, valutata da URL + titolo + piattaforma
- **F — Freshness** (0.10 default): >2023 = 10; 2021–22 = 7; <2020 = 4 (salvo classici)

I pesi variano per dominio. Esempio: nel dominio `growth`, Authority sale a 0.45 e threshold a 7.0 per filtrare pseudoscienza wellness. Nel dominio `example`, Relevance sale a 0.40 perché fonti specifiche per vintage resale sono rare. `→ vault: adrf-calibration`
```

- [ ] **Step 7: Aggiungi sezione 6 — Self-Heal Protocol**

```markdown
## 6. Self-Heal Protocol

### Comandi

**`audit`** — solo lettura. Scansiona il vault e produce una tabella con tutti gli issues per categoria. Non modifica nessun file.

**`heal`** — corregge automaticamente i problemi trovati. Per spostamenti di file, chiede conferma esplicita prima di agire.

### 5 Health checks

| Check | Problema | Correzione automatica |
|-------|----------|----------------------|
| Frontmatter incompleto | Campi mancanti o `status: new` in /Topics | Aggiunge campi mancanti con valori ragionevoli |
| Wikilink mancanti | Note senza nessun `[[link]]` | Propone wikilink basati sul contenuto |
| Note orfane | Note non referenziate da nessun'altra nota | Segnala — non corregge (richiede giudizio umano) |
| Inbox stale | Note in /Inbox con `date` >7 giorni | Segnala per elaborazione |
| Tag non conformi | Maiuscoli, >5 tag, assenza tag dominio | Normalizza tag esistenti |

### Auto-correction durante sessione

Dopo ogni operazione di scrittura o modifica su un file del vault, l'agente:
1. Rilegge il file appena creato/modificato
2. Verifica frontmatter completo e wikilink validi
3. Corregge immediatamente senza aspettare segnalazione
4. Registra le correzioni nel learning-log
```

- [ ] **Step 8: Aggiungi sezione 7 — Setup per replicare**

```markdown
## 7. Setup per replicare

### Prerequisiti

- **Obsidian** (1.x+ — versione corrente su obsidian.md/releases) installato localmente
- **Claude Code CLI** installato (`npm install -g @anthropic/claude-code` o via Homebrew)
- Account Anthropic attivo con accesso API

### Struttura minima da creare

```
/MioVault/
  Inbox/
  Topics/
  Reference/
  Flashcards/
  MOC/
  Log/
    learning-log.md
  _templates/
  VAULT-INDEX.md
  CLAUDE.md
```

### File di sistema da copiare

Dal vault originale, copia questi file e adattali:

| File | Dove | Cosa adattare |
|------|------|---------------|
| `CLAUDE.md` | root vault | Sezione "Identità", "Contesto di [USER]", aree principali |
| `VAULT-INDEX.md` | root vault | Azzera contatori, rimuovi domain block — ricomincia vuoto |
| `Reference/adrf-calibration.md` | /Reference/ | Opzionale: mantieni pesi default, calibra nel tempo |
| `Reference/ricerca-fonti-prompts.md` | /Reference/ | Nessuna modifica necessaria |

### Configurazione CLAUDE.md

I campi che devi personalizzare:

```markdown
## Identità
[Descrivi il ruolo dell'agente per il tuo vault]

## Contesto di [TuoNome]
[Tuo ruolo professionale, progetti attivi, stack tecnico, obiettivo principale]

Aree principali: [le tue aree di conoscenza]
```

### Prima sessione

Dopo aver copiato i file e aperto il vault in Obsidian:

1. Apri Claude Code CLI nella cartella del vault: `claude`
2. Digita `status` — verifica che l'agente legga il vault correttamente
3. Digita `audit` — controlla lo stato iniziale (atteso: solo warning su note mancanti)
4. Crea la prima nota: `salva [un concetto che conosci bene su un tuo topic]`
5. Verifica che la nota sia in /Inbox con frontmatter completo
6. Digita `log` — verifica che il learning-log sia stato aggiornato
```

- [ ] **Step 9: Aggiungi sezione 8 — Fonti e riferimenti**

```markdown
## 8. Fonti e riferimenti

Le scelte di design del sistema derivano da teoria consolidata. Qui le fonti primarie con il collegamento diretto alla loro implementazione.

| Autore / Opera | Principio estratto | Implementazione | Vault ref |
|----------------|-------------------|-----------------|-----------|
| **Tiago Forte** — *Building a Second Brain* (2022) | Sistema CODE (Capture, Organize, Distill, Express). Inbox come zona di cattura senza attrito. | Struttura /Inbox → /Topics. Comandi `salva` + workflow di sessione. | `→ vault: pipeline-ricerca-fonti` |
| **Sönke Ahrens** — *How to Take Smart Notes* (2017) | Zettelkasten: nota atomica (un concetto), slip-box connesso, emergenza delle idee dalle connessioni | Note in /Topics = note atomiche. Wikilink obbligatori. MOC emergenti. | `→ vault: obsidian-moc-strategy` |
| **Richard Feynman** — Feynman Technique | La comprensione reale si testa spiegando il concetto in modo semplice. Se inceppi, hai trovato il gap. | Fase 4 consolidamento. Comando `flash` genera card che richiedono spiegazione. | `→ vault: learning-science-cards` |
| **Hermann Ebbinghaus** — *Über das Gedächtnis* (1885) | Curva dell'oblio: senza ripetizione distribuita, la memoria decade in modo prevedibile e misurabile. | Comando `review` + sistema flashcard in /Flashcards. | `→ vault: learning-science-cards` |
| **Roediger & Karpicke** — *Science* (2006) | Testing Effect: recuperare informazioni rafforza la memoria più della semplice rilettura (effetto misurabile). | Comando `review`: genera domande, non mostra risposte finché non hai risposto. | `→ vault: learning-science-cards` |
| **Josh Kaufman** — *The First 20 Hours* (2013) | Le prime 20 ore sono sufficienti per competenza funzionale se ci si concentra sul 20% critico del dominio. | Gap Detection (Fase 2) come filtro sistematico. Regola 20% nel CLAUDE.md. | `→ vault: 20-ore-competenza` |
| **Information Retrieval** (metodologia accademica) | Authority, Depth, Relevance, Freshness come dimensioni indipendenti della qualità di una fonte. | Formula ADRF con pesi calibrati per dominio. Comando `score`. | `→ vault: adrf-calibration` |

---

*Sistema progettato da [USER]. Per domande o collaborazioni: user@example.com*
```

- [ ] **Step 10: Verifica il file creato**

Rileggi il file e controlla:
- 8 sezioni H2 presenti e complete
- Nessun placeholder "TBD" o sezione incompleta
- La sezione Setup è autosufficiente (funziona senza accesso al vault originale)
- I wikilink sono in formato testo `→ vault: nome-nota` (non wikilink cliccabili)
- La tabella ADRF nella sezione 5 ha tutti i 4 parametri con spiegazione

```bash
grep -c "^## " "/Users/[USERNAME]/Desktop/Second Brain/docs/SECOND-BRAIN-SYSTEM.md"
```

Expected: `8`

---

## Task 3: Aggiorna learning-log.md

**File:**
- Modify: `/Users/[USERNAME]/Desktop/Second Brain/Log/learning-log.md`

- [ ] **Step 1: Aggiungi voce sessione in fondo alla tabella**

Trova l'ultima riga della tabella nel learning-log e aggiungi:

```markdown
| 2026-05-08 | second-brain-documentation | Documentazione sistema Second Brain: vault note quick-reference (/Reference/second-brain-system-guide.md) + README esterno narrativo (/docs/SECOND-BRAIN-SYSTEM.md) con filosofia, comandi, Research Engine, Self-Heal, setup replica | Architettura [USER] |
```

- [ ] **Step 2: Verifica**

```bash
tail -3 "/Users/[USERNAME]/Desktop/Second Brain/Log/learning-log.md"
```

Expected: l'ultima riga contiene `second-brain-documentation`.

---

## Task 4: Aggiorna VAULT-INDEX.md

**File:**
- Modify: `/Users/[USERNAME]/Desktop/Second Brain/VAULT-INDEX.md`

- [ ] **Step 1: Aggiorna header contatori (riga 11)**

Trova la riga:
```
*Aggiornato: 2026-05-08 — Topics: 166 | Reference: 47 | Flashcards: 10 | Inbox: 3 | MOC: 22*
```

Sostituisci con (Reference passa da 47 a 48, header H2 da 47 a 48):
```
*Aggiornato: 2026-05-08 — Topics: 166 | Reference: 48 | Flashcards: 10 | Inbox: 3 | MOC: 22*
```

- [ ] **Step 2: Aggiorna sezione Reference — header e tabella learning (riga ~139)**

`second-brain-system-guide.md` è in `/Reference/`, domain `learning`. Aggiorna:

Trova:
```
## Reference `47 note`

| Domain | Conteggio | Note chiave |
|--------|-----------|-------------|
| `ai` | 18 | AI Landscape 2026, Claude Power Stack, SaaS Architecture sources |
| `tech` | 9 | Mapbox, Framer Motion, Stack verdetto [CLIENT-PROJECT] |
| `example` | 8 | your-use-case funzionalità complete, Research Trio plan, your-marketplace brief |
| `business` | 5 | Strategia Dirompente checklist, SaaS sources |
| `design` | 3 | Hospitality sites, Scroll storytelling, Adobe Express |
| `learning` | 2 | Dopamina sources, Second Brain README |
| `personal` | 1 | Corn Snake sources |
```

Sostituisci con:
```
## Reference `48 note`

| Domain | Conteggio | Note chiave |
|--------|-----------|-------------|
| `ai` | 18 | AI Landscape 2026, Claude Power Stack, SaaS Architecture sources |
| `tech` | 9 | Mapbox, Framer Motion, Stack verdetto [CLIENT-PROJECT] |
| `example` | 8 | your-use-case funzionalità complete, Research Trio plan, your-marketplace brief |
| `business` | 5 | Strategia Dirompente checklist, SaaS sources |
| `design` | 3 | Hospitality sites, Scroll storytelling, Adobe Express |
| `learning` | 3 | Dopamina sources, Second Brain README, **second-brain-system-guide** (guida operativa sistema) |
| `personal` | 1 | Corn Snake sources |
```

- [ ] **Step 3: Verifica**

```bash
grep -n "second-brain-system-guide" "/Users/[USERNAME]/Desktop/Second Brain/VAULT-INDEX.md"
```

Expected: una riga trovata nella tabella Reference > learning.
