---
title: "Second Brain — Setup per il Team"
date: 2026-05-08
status: consolidated
domain: learning
topic: "handoff team"
tags: [handoff, team, second-brain, setup]
---

# Second Brain — Guida Setup per il Team

Questo pacchetto ti permette di creare il **tuo Second Brain personale** identico a quello di [USER], eseguito da Claude Code in locale sul tuo Mac. Ogni membro del team ha il proprio vault — niente condivisione di file, ognuno alimenta il suo.

## Cosa stai installando

Due componenti:

1. **Vault Obsidian** — cartella sul tuo disco con struttura standard (`/Inbox`, `/Topics`, `/Reference`, `/Flashcards`, `/MOC`, `/Log`).
2. **Agent Second Brain** — due file di istruzioni che dicono a Claude Code come gestire il vault:
   - `CLAUDE.md` nella root del vault → identità, modalità di lavoro, comandi
   - `SKILL.md` in `~/.claude/skills/second-brain-file-manager/` → workflow operativi (creazione note, MOC, flashcard)

## Prerequisiti

- macOS o Linux (su Windows funziona ma i path vanno adattati)
- **Claude Code** installato — se non ce l'hai: `npm install -g @anthropic-ai/claude-code` poi `claude` per autenticare
- **Obsidian** installato (gratis, [obsidian.md](https://obsidian.md))

## Setup in 5 step

### Step 1 — Crea il vault

Scegli una posizione (consigliato: Desktop o iCloud Drive). Crea la cartella e la struttura:

```bash
mkdir -p ~/Desktop/SecondBrain/{Inbox,Topics,Reference,Flashcards,MOC,Log,_templates}
touch ~/Desktop/SecondBrain/Log/learning-log.md
```

Apri Obsidian → "Open folder as vault" → seleziona `~/Desktop/SecondBrain`.

### Step 2 — Installa la skill `second-brain-file-manager`

Copia la skill nella cartella skills globali di Claude Code:

```bash
mkdir -p ~/.claude/skills/second-brain-file-manager
cp skills/second-brain-file-manager/SKILL.md ~/.claude/skills/second-brain-file-manager/SKILL.md
```

(Il file `SKILL.md` è in questo pacchetto, dentro `skills/second-brain-file-manager/`.)

### Step 3 — Personalizza il CLAUDE.md

Apri `CLAUDE.template.md` (in questo pacchetto), sostituisci tutti i placeholder `{{...}}` con i tuoi dati:

- `{{NOME_COGNOME}}` → il tuo nome
- `{{RUOLO}}` → es. "operations your-use-case", "designer your-use-case", "founder XYZ"
- `{{PROGETTI_ATTIVI}}` → progetti su cui stai lavorando
- `{{STACK_TECNICO}}` → tool che usi
- `{{AREE_INTERESSE}}` → aree di apprendimento prioritarie
- `{{VAULT_PATH}}` → percorso assoluto del tuo vault (es. `~/Desktop/SecondBrain`)

Salva il file personalizzato come `CLAUDE.md` (senza `.template`) nella **root del tuo vault**:

```bash
cp CLAUDE.template.md ~/Desktop/SecondBrain/CLAUDE.md
# poi modifica con il tuo editor
```

### Step 4 — Verifica setup

Apri il terminale, vai nel tuo vault, lancia Claude Code:

```bash
cd ~/Desktop/SecondBrain
claude
```

Al primo messaggio digita: `status`

Se tutto funziona, l'agent risponde con il conteggio note per cartella e si presenta come "Second Brain attivo".

### Step 5 — Prima nota di test

Prova:

```
salva: oggi ho imparato che il principio di Pareto si applica anche all'apprendimento — il 20% dei concetti spiega l'80% del valore di un argomento.
```

L'agent deve:
1. Cercare se esiste già una nota su Pareto
2. Creare un file in `/Inbox/` con frontmatter completo
3. Aggiornare `/Log/learning-log.md`
4. Proporti se generare una flashcard

Se vedi questo flusso → setup completato.

---

## Come si usa quotidianamente

### I comandi che userai più spesso

| Comando | Quando |
|---------|--------|
| `salva [contenuto]` | Hai imparato qualcosa di nuovo, vuoi catturarlo |
| `cerca [parola]` | Vuoi sapere se hai già una nota su un tema |
| `gap [argomento]` | Vuoi capire cosa ti manca su un tema |
| `moc [argomento]` | Hai 5+ note su un tema, vuoi un indice navigabile |
| `flash [nota]` | Vuoi generare flashcard da una nota |
| `review` | Active recall sulle note recenti |
| `status` | Vedi stato del vault |
| `log` | Ultime 10 voci del learning-log |
| `ricerca [topic]` | Genera prompt Perplexity per costruire dataset di fonti |
| `score [link]` | Filtra una lista di link con scoring ADRF |

### Le 4 modalità

L'agent lavora in 4 modalità che si attivano da solo a seconda del contesto:

- **CHAT** (default) — conversi liberamente, fai domande, esplori connessioni
- **STUDIO** — porti nuovo materiale (YouTube, PDF, articolo) → l'agent fa Gap Detection (cosa è nuovo vs cosa hai già) → salva solo il 20% genuinamente nuovo
- **RICERCA FONTI** — `ricerca [topic]` → genera prompt Perplexity → tu porti i link → `score [link]` filtra → dataset pronto per NotebookLM
- **REVIEW** — `review` → active recall e spaced repetition

### Le 7 regole d'oro

1. **Cerca prima di salvare** — se esiste già, appendi alla nota esistente
2. **Regola del 20%** — salva solo ciò che è genuinamente nuovo
3. **Wikilink obbligatori** — ogni nota linka almeno un'altra correlata
4. **Aggiorna il log** — ogni sessione registrata in `/Log/learning-log.md`
5. **Inbox → Topics** — `/Inbox` è temporaneo, sposta in `/Topics` dopo elaborazione
6. **Collega al lavoro reale** — quando possibile, collega ai progetti su cui lavori
7. **Mai inventare** — se non c'è nel vault, l'agent deve dirlo

---

## Frontmatter standard (riferimento veloce)

Ogni nota ha questa testata YAML:

```yaml
---
title: "Titolo nota"
date: YYYY-MM-DD
status: new | in-progress | consolidated
domain: business | ai | learning | example | personal
topic: "argomento principale"
tags: [tag1, tag2, tag3]      # max 5, minuscolo, almeno 1 di dominio
source: "origine (YouTube, libro, articolo)"
source_url: "URL se disponibile"
related: ["[[Nota1]]", "[[Nota2]]"]
flashcards: true | false
---
```

---

## Convenzioni naming file

- `/Inbox/YYYY-MM-DD_argomento-slug.md` — note temporanee, data nel nome
- `/Topics/argomento-slug.md` — conoscenza permanente, no data nel nome
- `/MOC/argomento-MOC.md` — Map of Content
- `/Flashcards/argomento-cards.md` — flashcard cloze
- `/Reference/[fonte]-[topic].md` — sintesi da fonti esterne

---

## Problemi comuni

**L'agent non riconosce i comandi `salva`, `cerca`, etc.**
→ Verifica che `CLAUDE.md` sia nella root del vault e che tu abbia lanciato Claude Code dalla cartella del vault.

**La skill `second-brain-file-manager` non si attiva**
→ Verifica `ls ~/.claude/skills/second-brain-file-manager/SKILL.md`. Se manca, ripeti Step 2.

**L'agent crea duplicati**
→ Bug di workflow: prima di salvare l'agent deve cercare. Ricordaglielo: "prima cerca se esiste".

**Vault path sbagliato nel CLAUDE.md**
→ Riapri `CLAUDE.md`, correggi il path in `{{VAULT_PATH}}`.

---

## Filosofia del sistema

Non stai costruendo un archivio. Stai costruendo un **secondo cervello** che:

- Ti fa imparare il **20% genuinamente nuovo**, non il 100% di tutto
- Ti **costringe a connettere** concetti nuovi con quelli esistenti (wikilink)
- Ti permette di **recuperare** quando serve (cerca, MOC, dataview)
- Ti tiene **onesto**: se l'agent non trova qualcosa, te lo dice

L'obiettivo non è il volume di note. È **profondità + recuperabilità + applicazione** ai progetti reali.

---

## File in questo pacchetto

```
team-handoff/
├── README.md                              ← questo file
├── CLAUDE.template.md                     ← da personalizzare e copiare nel tuo vault
└── skills/
    └── second-brain-file-manager/
        └── SKILL.md                       ← da copiare in ~/.claude/skills/
```
