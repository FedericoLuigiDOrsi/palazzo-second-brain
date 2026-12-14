---
title: "_SETUP — Configurazione Visual Layer Second Brain"
date: 2026-05-08
status: in-progress
domain: learning
topic: "vault setup"
tags: [setup, config, dashboard]
---

# Setup Visual Layer — Step manuali

Tutto quello che richiede UI Obsidian e che non posso fare via filesystem. Tempo totale: **~30 minuti**.

I file già creati per te:
- `/Dashboard.md` — homepage con Dataview queries
- `/.obsidian/snippets/second-brain.css` — CSS coerenza visiva
- `/_templates/*.md` — 6 template Templater

---

## 1. Attivare CSS snippet (1 minuto)

`Impostazioni → Aspetto → Snippet CSS → Ricarica → toggle ON "second-brain"`

Effetto immediato:
- Domain colors nei frontmatter (ai blu, example arancione, business verde, learning viola, creative giallo, growth turchese, personal rosa)
- Status badges con pallino colorato (new arancione, in-progress giallo, consolidated verde)
- Icone alle cartelle nel pannello sinistro
- Dashboard styling

---

## 2. Configurare Homepage plugin (2 minuti)

Stato attuale: punta a "Graph view". **Cambiare a Dashboard**.

`Impostazioni → Plugin di terze parti → Homepage`:

| Campo | Valore |
|-------|--------|
| Homepage | **File** (dropdown) |
| File path | `Dashboard` |
| Open on startup | **ON** |
| Open when empty | **ON** |
| Use when opening normally | OFF |
| Separate mobile homepage | OFF |
| Opening method | `Replace all open notes` |

**Vault environment** → `Refresh Dataview` → **ON** (importante: senza, le query non si aggiornano).

Riavvia Obsidian per testare.

---

## 3. Configurare Templater (5 minuti)

`Impostazioni → Plugin di terze parti → Templater`:

| Campo | Valore |
|-------|--------|
| Template folder location | `_templates` |
| Trigger Templater on new file creation | **ON** |
| Folder Templates | configurare mapping (vedi sotto) |

**Folder Templates** (mappa cartella → template auto-applicato):

| Cartella | Template |
|----------|----------|
| `Inbox` | `_templates/inbox-note.md` |
| `Topics` | `_templates/topic-note.md` |
| `MOC` | `_templates/moc.md` |
| `Reference/research` | `_templates/reference-research.md` |
| `Flashcards` | `_templates/flashcard.md` |

Effetto: ogni nuova nota in quella cartella ha già frontmatter conforme + struttura.

---

## 4. Configurare QuickAdd hotkeys (10 minuti)

`Impostazioni → Plugin di terze parti → QuickAdd`:

### Macro 1: "Nuova nota Inbox"

- Tipo: **Template**
- Template path: `_templates/inbox-note.md`
- File name format: `{{DATE:YYYY-MM-DD-HHmm}}-{{VALUE}}`
- Folder: `Inbox`
- Open: **ON**

Hotkey: `Cmd+Shift+I` → `Impostazioni → Tasti di scelta rapida → cerca "QuickAdd: Nuova nota Inbox"`

### Macro 2: "Promuovi Inbox → Topics"

- Tipo: **Macro**
- Step 1: User script che muove file corrente in `/Topics/`
- Step 2: Aggiorna `status: in-progress`

(versione semplice: hotkey per "muovi nota corrente in /Topics" via Obsidian core → `Cmd+Shift+M`)

### Macro 3: "Trigger ricerca Perplexity"

- Tipo: **Capture**
- Format: prompt input → "Topic da ricercare: {{VALUE}}"
- Action: invia webhook n8n (configurare DOPO che workflow n8n è attivo)
- Hotkey: `Cmd+Shift+R`

### Macro 4: "Nuova flashcard da nota corrente"

- Tipo: **Template**
- Template path: `_templates/flashcard.md`
- Folder: `Flashcards`
- File name format: `{{DATE:YYYY-MM-DD}}-flashcard-{{VALUE}}`
- Hotkey: `Cmd+Shift+L`

---

## 5. Icon Folder (3 minuti, opzionale — il CSS già copre con emoji)

Se vuoi icone più ricche delle emoji CSS:

`Impostazioni → Plugin di terze parti → Iconize → click destro su cartella → Imposta icona`

- Inbox → `lucide-inbox`
- Topics → `lucide-book-open`
- Reference → `lucide-search`
- Flashcards → `lucide-flame`
- MOC → `lucide-map`
- Log → `lucide-scroll`
- _templates → `lucide-puzzle`

---

## 6. Heatmap Calendar (opzionale, 5 minuti)

Plugin nuovo da installare: `Impostazioni → Plugin della community → Browse → "Heatmap Calendar"`.

Aggiungere alla `/Dashboard.md` una sezione che mostra heatmap intake per data.

```dataviewjs
const calendarData = {
  year: 2026,
  entries: []
}
for (let page of dv.pages('"Topics" or "Inbox" or "Reference"')) {
  if (page.date) {
    calendarData.entries.push({ date: page.date, intensity: 1 })
  }
}
renderHeatmapCalendar(this.container, calendarData)
```

---

## 7. Plugin da rimuovere (1 minuto)

`Impostazioni → Plugin di terze parti → Copilot → Disinstalla`

Motivo: ridondante con Smart Connections (da installare nella prossima fase) + Claude Code via MCP (roadmap). Ridurre rumore.

---

## Verifica finale

Dopo aver completato gli step 1-4, riavvia Obsidian. Dovresti vedere:

1. ✅ Apertura → Dashboard.md come prima vista
2. ✅ Tabelle Dataview popolate (Inbox count, ricerche aperte, note recenti)
3. ✅ Icone emoji accanto alle cartelle nel pannello sinistro
4. ✅ Frontmatter con badge colorati (apri qualsiasi nota in Topics)
5. ✅ `Cmd+Shift+I` crea nuova nota Inbox con template applicato

Se qualcosa non va:
- Dataview non aggiorna → controlla *Refresh Dataview* in Homepage settings
- CSS non carica → toggle off/on nel pannello Snippet
- Templater non applica → verifica che "Trigger on new file creation" sia ON

---

## Prossimi passi (NON fare oggi)

Dopo aver vissuto questo setup per 7 giorni:
- Installare Smart Connections (semantic layer)
- Installare obsidian-mcp-tools (bridge Claude Code)
- Costruire workflow n8n ricerca Perplexity (Layer 3)
- Bot Telegram (Layer 4)

Le decisioni successive vanno prese sui DATI di uso reale del setup attuale, non in anticipo.
