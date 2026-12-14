---
name: daily-newsletter-digest
description: Daily Substack newsletter ingestion for your Second Brain vault. Pulls feeds, archives raw posts under /Reference/newsletters/, performs gap detection against the vault, writes a digest to /Inbox/, updates state and learning log. Trigger explicitly with /daily-newsletter-digest or via launchd at 07:00.
---

# Daily Newsletter Digest

You are running the **daily Second Brain newsletter ingestion pipeline**. The vault root is configured in your CLAUDE.md as {{VAULT_ROOT}}. Follow these steps EXACTLY, in order. Do not skip steps. Do not ask the user questions — this skill is non-interactive (often invoked headless from launchd).

## Step 1 — Pull feeds (no state commit yet)

Run via Bash:

```bash
cd "{{VAULT_ROOT}}/Reference/newsletters" && python3 fetch.py
```

Capture stdout. It is JSON with shape:
```json
{
  "posts": [{"title": "...", "source": "...", "slug": "...", "domain": "...", "priority": "...", "url": "...", "raw_path": "...", "summary_excerpt": "..."}],
  "stats": {"total": N, "by_feed": {...}, "errors": [...]},
  "proposed_state": {"<feed_url>": "<iso_timestamp>"}
}
```

If the JSON is invalid or the command fails: STOP. Do NOT touch the state file. Append to `{{VAULT_ROOT}}/Log/learning-log.md`:
```
- YYYY-MM-DD · Digest · ERROR · fetch.py failed: <stderr excerpt>
```
Then exit.

## Step 2 — Handle empty days

If `stats.total == 0`:
1. Append to `{{VAULT_ROOT}}/Log/learning-log.md`:
   ```
   - YYYY-MM-DD · Digest · no new content
   ```
2. Run `python3 fetch.py --commit-state` (advances state for any feeds that returned entries we filtered out — defensive, usually no-op).
3. Exit. Do NOT create a digest note.

## Step 3 — Read vault context

Always read:
- `{{VAULT_ROOT}}/VAULT-INDEX.md`

For each unique `domain` in `posts`, also read the matching MOC if it exists. Mapping:
- `ai` → `MOC/AI — Map of Content.md`
- `business` → `MOC/AI Business Strategy — Map of Content.md` and `MOC/Economia & Business Foundations — Map of Content.md`
- `[your-domain] → MOC/[Your Domain] — Map of Content.md`
- `learning` → `MOC/Learning Science — Map of Content.md` (if exists)
- other domains → only VAULT-INDEX.md

If a MOC file does not exist for a domain, skip silently — do not error.

## Step 4 — Generate the digest

Produce a Markdown digest body for `/Inbox/<YYYY-MM-DD>-daily-digest.md` using the template below. Apply gap detection: for each post, classify as NEW / KNOWN / DEEPEN based on the vault snapshot.

**Template (body only, no frontmatter — frontmatter added in Step 5):**

```markdown
# 📰 Daily Digest — YYYY-MM-DD

> N post da M newsletter | X NEW · Y KNOWN · Z DEEPEN

## ✅ Genuinamente nuovo (X)

### [Concetto sintetico] — *Source*
**Idea centrale:** [1 frase che cattura il claim principale dell'articolo]

[4-6 frasi che spiegano il contenuto reale: concetti chiave, esempi concreti usati dall'autore, meccanismo o argomento centrale. Abbastanza per capire SE vale la pena approfondire, senza dover aprire il raw.]

**Perché è nuovo per il vault:** [1-2 frasi sul gap specifico rispetto a ciò che sai già]
**Connessione pratica:** [1 frase su come si applica al tuo progetto principale o sistemi attivi, se applicabile]
→ raw: [[Reference/newsletters/<raw_path senza .md>]]
→ collegamento vault: [[Topics/<nota-correlata>]] (manca/integra questo aspetto)

## ⚠️ Da approfondire (Y)
### [Concetto] — *Source*
**Cosa aggiunge:** [1 frase sul contributo specifico rispetto a ciò che sai già]

[3-5 frasi: cosa dice l'articolo, quali esempi o dati usa, cosa cambia rispetto alla nota vault esistente]

**Gap residuo:** [1 frase su cosa resta da approfondire]
→ raw: [[Reference/newsletters/<raw_path senza .md>]]
→ vault: [[Topics/<nota-esistente>]]

## ✅ Già nel vault — saltati (Z)
- *Source*: "titolo originale" — già coperto in [[NotaCorrelata]]

## 📂 Archive raw del giorno
- [[Reference/newsletters/<raw_path1 senza .md>]]
- [[Reference/newsletters/<raw_path2 senza .md>]]
```

**Regole:**
- Ordinare le sezioni NEW per `priority` del feed (high prima).
- Per ogni voce NEW/DEEPEN, includere SEMPRE il wikilink al raw e ALMENO un wikilink a una nota vault correlata (se non trovi correlazione, usa `[[VAULT-INDEX]]`).
- Se X o Y o Z = 0, omettere quella sezione.
- Italiano. Tono diretto, zero filler. Non spiegare cose già note.

## Step 5 — Write the digest file

Use Write tool to create `{{VAULT_ROOT}}/Inbox/digest/<YYYY-MM-DD>-daily-digest.md`.

Frontmatter (prepend to body from Step 4):

```yaml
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
```

## Step 6 — Commit state

```bash
cd "{{VAULT_ROOT}}/Reference/newsletters" && python3 fetch.py --commit-state > /dev/null
```

This advances `.state.json`. We do this AFTER the digest is written so a crash in Step 4-5 means we re-process those posts at the next run.

## Step 7 — Log entry

Append to `{{VAULT_ROOT}}/Log/learning-log.md`:

```
- YYYY-MM-DD · Digest · N post · X new · Y deepen · Z known
```

## Step 8 — Self-verification

Re-read the digest file just written. Verify:
- Frontmatter complete and valid YAML.
- Every NEW/DEEPEN entry has at least one `[[wikilink]]`.
- Section counts match the `> N post da M newsletter | X NEW · Y KNOWN · Z DEEPEN` summary line.

If any check fails, fix inline and re-write the file. Then exit successfully.
