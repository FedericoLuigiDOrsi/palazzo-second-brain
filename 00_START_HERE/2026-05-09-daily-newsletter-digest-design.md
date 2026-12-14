---
title: "Daily Newsletter Digest — Design Spec"
date: 2026-05-09
status: draft
domain: ai
topic: "second-brain ingestion pipeline"
tags: [spec, second-brain, automation, newsletter]
related: ["[[CLAUDE]]", "[[VAULT-INDEX]]", "[[Reference/notebooklm-mcp-commands]]"]
---

# Daily Newsletter Digest — Design Spec

## 1. Obiettivo

Alimentare quotidianamente il Second Brain con contenuti di newsletter Substack curate, applicando la logica di gap detection già definita in `CLAUDE.md`. Output: un digest giornaliero in `/Inbox/` che evidenzia solo ciò che è genuinamente nuovo rispetto al vault, più un archivio raw permanente delle newsletter in `/Reference/newsletters/`.

**Non-obiettivi:**
- Non è un aggregatore RSS generico (no UI, no lettura inline).
- Non sostituisce la pipeline `research`/`ricerca` (che resta on-demand su topic specifici).
- Non gestisce email newsletter o fonti non-Substack (evoluzione futura).

## 2. Decisioni di brainstorming

| Domanda | Decisione | Motivazione |
|---|---|---|
| Input | Substack RSS | Ogni publication espone `URL/feed`, pull pulito senza scraping/email. |
| Output shape | Ibrido 2-layer (raw archive + digest) | Il digest serve la lettura rapida; il raw archive è il materiale grezzo recuperabile quando torni su un topic. |
| Gap detection | A livello di digest aggregato | Visione olistica della giornata, vede pattern cross-newsletter, costo token contenuto (1 sola call). |
| Runtime | Claude Code skill + launchd | Vault-native, riusa logica esistente, nessun setup esterno. |
| Trigger | launchd 07:00 + state-based ("since last run") | Non perde nulla anche se il Mac è spento. |
| Giorni vuoti | Skip creazione nota digest, log entry only | No Inbox-noise. |

## 3. Architettura

```
launchd (07:00 + at-boot)
    │
    └─> claude -p "/daily-newsletter-digest"   [headless mode]
            │
            ├─ Bash: python3 fetch.py
            │       ├─ legge feeds.yaml + .state.json
            │       ├─ feedparser pull (timeout 10s/feed)
            │       ├─ scrive raw in /Reference/newsletters/<slug>/<YYYY-MM-DD>.md
            │       └─ stdout JSON: {posts: [...], stats: {...}}
            │
            ├─ Read: VAULT-INDEX.md + MOC dei domini coinvolti
            │
            ├─ Claude API call: gap detection + sintesi (1 call)
            │
            ├─ Write: /Inbox/<YYYY-MM-DD>-daily-digest.md
            │
            ├─ Edit: .state.json (aggiorna last_run per feed processati)
            │
            └─ Edit: /Log/learning-log.md (entry: "Digest YYYY-MM-DD: N post · M new")
```

## 4. Componenti

### 4.1 `feeds.yaml`
Path: `/Reference/newsletters/feeds.yaml` — config user-editable.

```yaml
feeds:
  - name: "Latent Space"
    slug: latent-space
    url: "https://www.latent.space/feed"
    domain: ai
    priority: high
  - name: "Lenny's Newsletter"
    slug: lennys
    url: "https://www.lennysnewsletter.com/feed"
    domain: business
    priority: medium
defaults:
  max_posts_per_feed_per_run: 3
  fetch_timeout_seconds: 10
  archive_full_text: true
```

Campi:
- `slug`: usato per directory path e wikilink (kebab-case, unico).
- `domain`: uno tra i domini definiti in `CLAUDE.md` (ai, business, example, learning, personal).
- `priority`: high|medium|low — passato a Claude come hint per il digest (high in cima).
- `max_posts_per_feed_per_run`: paracadute anti-burst se un feed pubblica molto.

### 4.2 `.state.json`
Path: `/Reference/newsletters/.state.json` — gestito da `fetch.py`, mai a mano.

```json
{
  "https://www.latent.space/feed": "2026-05-08T07:00:00Z",
  "https://www.lennysnewsletter.com/feed": "2026-05-08T07:00:00Z"
}
```

Inizializzato vuoto al primo run → al primo run prende solo l'ultimo post per feed (evita flood di backfill).

### 4.3 `fetch.py`
Path: `/Reference/newsletters/fetch.py` — script Python standalone, invocabile da Claude Code via Bash.

Responsabilità:
1. Leggere `feeds.yaml` + `.state.json`.
2. Per ogni feed: `feedparser.parse(url)`, filtrare entries con `published > last_run`, applicare `max_posts_per_feed_per_run`.
3. Per ogni post: scrivere file raw in `/Reference/newsletters/<slug>/<YYYY-MM-DD>-<post-slug>.md` con frontmatter standard + testo completo. `<post-slug>` derivato da `entry.title` → lowercase, non-alphanumerici sostituiti con `-`, troncato a 60 char.
4. Restituire JSON su stdout: `{posts: [{slug, title, source, domain, url, raw_path, summary_excerpt}], stats: {total: N, by_feed: {...}, errors: [...]}}`.
5. Flag `--dry-run`: stampa cosa farebbe senza scrivere file e senza aggiornare state.

Dipendenze: `feedparser`, `pyyaml` (`pip install feedparser pyyaml`).

Lo state viene aggiornato **dopo** che il digest è scritto con successo (vedi 4.5), non da `fetch.py` direttamente — così un crash a metà non perde post.

### 4.4 Skill `daily-newsletter-digest`
Path: `~/.claude/skills/daily-newsletter-digest/SKILL.md`.

Trigger: invocazione esplicita `/daily-newsletter-digest` (da launchd in headless mode, o manualmente).

Flusso:
1. **Bash**: `python3 /Users/[USERNAME]/Desktop/Second\ Brain/Reference/newsletters/fetch.py` → cattura JSON output.
2. Se `posts: []` → log entry "no new content YYYY-MM-DD" in `/Log/learning-log.md` ed esci.
3. **Read**: `VAULT-INDEX.md` + i MOC dei domini presenti nei post (es. se domain=ai, leggi `MOC/AI — Map of Content.md`). Se il MOC del dominio non esiste, fallback a solo `VAULT-INDEX.md` (no-op silenzioso, non blocca).
4. **Prompt Claude** (vedi 4.6 per template): produrre digest markdown.
5. **Write**: `/Inbox/<YYYY-MM-DD>-daily-digest.md`.
6. **Edit**: aggiorna `.state.json` con i timestamp dei post processati con successo.
7. **Edit**: append entry in `/Log/learning-log.md`.

### 4.5 Output digest
Path: `/Inbox/<YYYY-MM-DD>-daily-digest.md`.

Template:
```markdown
---
title: "Daily Digest YYYY-MM-DD"
date: YYYY-MM-DD
status: new
domain: multi
topic: "newsletter digest"
tags: [digest, newsletter, da-leggere]
source: "Substack feeds"
related: ["[[VAULT-INDEX]]"]
flashcards: false
---

# 📰 Daily Digest — YYYY-MM-DD

> N post da M newsletter | X NEW · Y KNOWN · Z DEEPEN

## ✅ Genuinamente nuovo (X)

### [Concetto sintetico] — *Source*
[2-3 frasi che spiegano il gap rilevato — cosa c'è di nuovo rispetto al vault]
→ raw: [[Reference/newsletters/<slug>/<filename>]]
→ collegamento vault: [[Topics/<nota-correlata>]] (manca/integra questo aspetto)

## ⚠️ Da approfondire (Y)
...

## ✅ Già nel vault — saltati (Z)
- *Source*: "titolo" — già coperto in [[NotaX]]
...

## 📂 Archive raw del giorno
- [[Reference/newsletters/<slug1>/<filename>]]
- [[Reference/newsletters/<slug2>/<filename>]]
```

### 4.6 Prompt template (gap + sintesi)
Singola call API, struttura:

```
Sei il Second Brain Agent di [USER]. Ricevi N post pubblicati oggi
da newsletter Substack. Per ognuno devi decidere se è:
- NEW: introduce concetti non presenti nel vault
- KNOWN: copre solo cose già note (referenzia la nota esistente)
- DEEPEN: tocca un'area presente ma non consolidata

Vault snapshot:
[VAULT-INDEX.md content]

MOC rilevanti:
[MOC content per domini presenti]

Post di oggi:
[JSON dei post da fetch.py]

Output: solo il body markdown del digest (senza frontmatter), seguendo
ESATTAMENTE la struttura template fornita. Per ogni NEW/DEEPEN includi
wikilink alla nota raw e alla nota vault correlata (se esiste).
```

Modello: `claude-sonnet-4-6` (default Claude Code). Temperature default.

### 4.7 launchd plist
Path: `~/Library/LaunchAgents/com.example.newsletter-digest.plist`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.example.newsletter-digest</string>
    <key>ProgramArguments</key>
    <array>
        <string>/bin/zsh</string>
        <string>-lc</string>
        <string>cd "/Users/[USERNAME]/Desktop/Second Brain" && /usr/local/bin/claude -p "/daily-newsletter-digest" >> /Users/[USERNAME]/Desktop/Second\ Brain/Log/.newsletter-digest.log 2>&1</string>
    </array>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key><integer>7</integer>
        <key>Minute</key><integer>0</integer>
    </dict>
    <key>RunAtLoad</key>
    <true/>
</dict>
</plist>
```

Caricamento: `launchctl load ~/Library/LaunchAgents/com.example.newsletter-digest.plist`.

`RunAtLoad=true` + state-based logic = catch-up automatico se il Mac era spento.

## 5. Data flow & edge cases

### 5.1 Path nominale
```
07:00 → launchd fires
     → fetch.py: 8 post da 5 feed
     → raw files scritti in /Reference/newsletters/<slug>/
     → Claude legge VAULT-INDEX + MOC AI + MOC Business
     → produce digest: 3 NEW, 4 KNOWN, 1 DEEPEN
     → /Inbox/2026-05-09-daily-digest.md scritta
     → .state.json aggiornato
     → learning-log.md: "2026-05-09 · Digest · 8 post · 3 new"
```

### 5.2 Edge cases
| Caso | Comportamento |
|---|---|
| 0 post nuovi | Skip digest. Log: "no new content YYYY-MM-DD". |
| Feed irraggiungibile (timeout, 404) | Skip quel feed, prosegui con gli altri. Log warning. State non aggiornato per quel feed → retry al run successivo. |
| Mac spento al 07:00 | `RunAtLoad=true` → eseguito al boot. Logica state-based recupera tutti i post dall'ultimo run. |
| Backfill al primo run (state vuoto) | Prendere solo l'ultimo post per feed (evitare flood iniziale). |
| Stesso post pubblicato 2 volte (rare, edit Substack) | Dedup via `entry.id` o `entry.link` durante fetch. |
| Claude API fail durante sintesi | Non aggiornare state, non scrivere digest. Log error. Retry al run successivo. |
| Raw file già esistente (re-run stesso giorno) | Overwrite (idempotente). |
| `feeds.yaml` malformato | fetch.py fallisce con errore chiaro su stderr, niente file scritti, state intatto. |

## 6. Testing

### 6.1 Test manuali (pre-deploy)
1. `python3 fetch.py --dry-run` con 1 feed → verifica parsing + JSON output.
2. `python3 fetch.py` con 1 feed → verifica scrittura raw files.
3. `claude -p "/daily-newsletter-digest"` manuale → verifica path completo end-to-end.
4. Simulazione "0 post" (state aggiornato a now) → verifica skip + log entry.
5. Simulazione "feed broken" (URL invalido in feeds.yaml) → verifica resilienza.

### 6.2 Validazione output
- Frontmatter del digest conforme a `CLAUDE.md` standard.
- Tutti i wikilink risolvono (no link rotti).
- Almeno 1 wikilink per ogni voce NEW/DEEPEN (regola vault).
- Note raw archive in `/Reference/newsletters/` con frontmatter completo.

### 6.3 Rollout
1. Avvio con 1-2 feed Substack solidi (es. Latent Space, Lenny's).
2. Run manuale per 3-5 giorni consecutivi → verifica qualità output e gap detection.
3. Solo dopo: caricamento launchd e crescita progressiva del feeds.yaml.

## 7. Dipendenze

- `feedparser` (Python pip)
- `pyyaml` (Python pip)
- Claude Code CLI installato in PATH (verifica con `which claude`)
- macOS launchd (nativo)
- Skill `second-brain-file-manager` esistente (riusata indirettamente per pattern frontmatter, ma non chiamata direttamente da questo skill — l'orchestrazione è autonoma)

Nessuna dipendenza n8n, Docker, servizi cloud aggiuntivi.

## 8. Evoluzioni future (out of scope)

- Gap detection a livello di singola nota (passaggio B → C della Q3 brainstorming).
- Push del digest via Telegram bot o email mattutina.
- Auto-promozione `/Inbox` → `/Topics` per i NEW dopo X giorni.
- Trigger su NotebookLM MCP quando un topic è citato da 3+ newsletter (segnale forte → auto-create notebook).
- Estensione ad altre fonti: email newsletter (IMAP), YouTube channel feeds, Pocket.
- UI di review/approvazione dei NEW prima della scrittura definitiva in Inbox.

## 9. File da creare/modificare

**Nuovi:**
- `/Reference/newsletters/feeds.yaml`
- `/Reference/newsletters/fetch.py`
- `/Reference/newsletters/.state.json` (creato al primo run)
- `~/.claude/skills/daily-newsletter-digest/SKILL.md`
- `~/Library/LaunchAgents/com.example.newsletter-digest.plist`
- `/Reference/newsletters/<slug>/` (directories per ogni feed, create al primo run)

**Modifiche:**
- `.gitignore` → aggiungere `Reference/newsletters/.state.json` e `Log/.newsletter-digest.log`.

**Riferimenti aggiornabili (non obbligatorio):**
- `CLAUDE.md` → aggiungere sezione "Daily Digest" sotto "Modalità di interazione" o "Comandi disponibili".
