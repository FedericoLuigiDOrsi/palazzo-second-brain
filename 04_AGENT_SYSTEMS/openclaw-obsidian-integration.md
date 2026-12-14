---
title: "OpenClaw + Obsidian — Integrazione"
date: 2026-05-05
status: consolidated
domain: ai
subtopic: claude
topic: "OpenClaw"
tags: [ai/claude, agent, obsidian, openclaw]
source: "NotebookLM (31 fonti) + skill obsidian ufficiale"
source_url: "https://github.com/openclaw/openclaw/blob/main/skills/obsidian/SKILL.md"
aliases: ["openclaw obsidian", "obsidian co-working", "agent vault"]
related: ["[[openclaw]]", "[[openclaw-skill-system]]", "[[obsidian-architettura-vault]]", "[[obsidian-workflow-operations]]", "[[Obsidian — Map of Content]]"]
flashcards: false
---

## Concetto

Un vault Obsidian è solo una cartella di file Markdown. OpenClaw può leggerla, scriverla, riorganizzarla — diventando un **collaboratore attivo del Second Brain**, non un consultore esterno. La skill ufficiale usa il binario `obsidian-cli` per garantire che le operazioni rispettino l'integrità del database (in particolare i wikilink bidirezionali).

## Due approcci di integrazione

### Approccio A — Skill ufficiale (`obsidian-cli`)
L'agente vive separato. La skill rileva il vault attivo leggendo `~/Library/Application Support/obsidian/obsidian.json` (su macOS), poi opera tramite CLI:

```bash
obsidian-cli search <query>           # cerca per titolo
obsidian-cli search-content <query>   # cerca nel contenuto
obsidian-cli create <path> --content  # crea nota nuova
obsidian-cli move <old> <new>         # rinomina + aggiorna wikilink
```

Pro: separazione chiara, no rischio sync. Contro: you vede modifiche solo dopo refresh.

### Approccio B — Co-Working System (più potente)
Il **workspace dell'agente è il vault stesso**. `~/.openclaw/workspace/` viene fatto coincidere col vault Obsidian (o sincronizzato via Obsidian Sync). [USER] e l'agente vedono/modificano gli stessi file in tempo reale.

Pro: collaborazione live, agent può leggere subito quello che scrivi. Contro: rischi di conflitto se non gestiti.

**Per il Second Brain di [USER], B è la mossa interessante** — OpenClaw scrive in `/Inbox/` quando [USER] salva via WhatsApp/Telegram, e [USER] lavora la nota da Obsidian come al solito.

## Cosa può fare la skill ufficiale

### Lettura
- Cerca per titolo: `obsidian-cli search`
- Cerca nel contenuto (full-text): `obsidian-cli search-content` → restituisce snippet + righe
- Legge note giornaliere, task list, file di brand/preferenze

### Scrittura
- Crea note nuove: `obsidian-cli create`
- Modifica note esistenti via append/edit diretto sui `.md`
- Elimina note in autonomia

### Gestione link (la killer feature)
- `obsidian-cli move` rinomina/sposta un file **e aggiorna automaticamente tutti i wikilink** sparsi nel vault
- Sincronizzazione bidirezionale garantita

## Rischi specifici (e come mitigarli)

### 1. Corruzione `.obsidian/`
**Mai far toccare la cartella nascosta** `.obsidian/` (configurazioni, plugin, workspace). L'agente potrebbe corrompere lo stato dell'app.
**Fix:** denylist nella skill, esclusione esplicita.

### 2. Cartelle nascoste (`.qualcosa/`)
L'URI handler di Obsidian rifiuta di aprire note in cartelle nascoste. L'agente potrebbe scrivere file che non vedi mai.
**Fix:** policy "no leading dot in folder names" nelle istruzioni della skill.

### 3. File non-Markdown e plugin sync
Obsidian Sync **di default non sincronizza** file `.sh`, `.json`, `.html` generati dall'agente. Risultato: l'agente scrive su Mac e tu su iPad non vedi nulla.
**Fix:** Settings → Sync → attivare *"Sync all other types"* + plugin community per file non-supportati.

### 4. Conflitti di sync time-window
Se l'utente lavora da iPad e l'agente da Mac, l'agente potrebbe scrivere su versione vecchia → conflitto irrisolvibile.
**Fix:** aspettare la spunta verde di sync **prima** di mandare nuova richiesta all'agente. Non sovrapporre azioni.

### 5. Cron job non-deterministici
Tipico esempio: "rolla i task non completati al giorno successivo." Se l'agente è giù, dimentica. Se gira due volte, duplica.
**Fix:** queste automazioni vanno su **n8n con stato esplicito**, non su LLM agent. Vedi [[openclaw-vs-mcp-vs-n8n]].

### 6. Context overload
"Cerca approfondimenti in tutti i miei file" → l'agente carica tonnellate di rumore irrilevante e perde focus.
**Fix:** chiedere su **scope ristretto** (cartelle specifiche, tag specifici, range temporali). Vedi anche [[obsidian-link-tag-folder-strategy]].

## Pattern d'uso ideale per [USER]

```
TRIGGER: "salva [contenuto]" via Telegram
  ↓
OpenClaw skill obsidian:
  1. obsidian-cli search → verifica duplicati
  2. obsidian-cli create in /Inbox/ con frontmatter standard
  3. Aggiorna learning-log via append
  4. Risponde su Telegram: "Salvato in Inbox/2026-05-05_<topic>.md"
  ↓
DOMANI sulla scrivania:
  [USER] apre Obsidian → la nota è già lì → la lavora come al solito
```

Sostanzialmente OpenClaw diventa il **"second-brain-file-manager" sempre attivo**, accessibile da chat, mentre [USER] è in giro.

## Limiti rispetto al sistema attuale

| Funzione | Skill OpenClaw | Skill `second-brain-file-manager` (attuale) |
|----------|----------------|---------------------------------------------|
| Ricerca duplicati | ✅ via `search-content` | ✅ via grep |
| Creazione nota | ✅ con wikilink update | ✅ con regole vault custom |
| Frontmatter standard | ⚠️ dipende dalla skill custom | ✅ enforced rigorosamente |
| Aggiorna learning-log | ⚠️ da configurare | ✅ enforced |
| Chiede conferma su categorizzazione incerta | ❌ tendenzialmente decide | ✅ → Inbox + chiedi conferma |
| Accesso mobile | ✅ via WhatsApp/Telegram | ❌ solo desktop Claude Code |

**Strategia ibrida sensata**: portare le **regole** della skill `second-brain-file-manager` dentro un `SKILL.md` di OpenClaw → estendi le stesse regole alla mobilità.

## Connected to

[[openclaw]] | [[openclaw-skill-system]] | [[obsidian-architettura-vault]] | [[obsidian-workflow-operations]] | [[Obsidian — Map of Content]]
