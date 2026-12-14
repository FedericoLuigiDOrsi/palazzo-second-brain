---
name: extract-skill-from-session
description: Use at the end of a successful task session to extract a reusable SKILL.md draft from the conversation. Triggers on user commands "extract-skill", "cattura skill", "salva pattern", or proactively after completing any non-trivial repeatable workflow (≥5 steps, likely-to-recur task type, used 1+ external tools). Reads the conversation, identifies the reusable pattern (trigger, steps, tools, decision points, edge cases, completion criterion), produces a SKILL.md draft in <vault-root>/Inbox/proposed-skills/. Does NOT install the skill — drafts require human review before manual promotion to ~/.claude/skills/. Implements the CAPTURED pattern from OpenSpace standards (see /Reference/openspace-pattern-standards.md).
---

# extract-skill-from-session

## Quando attivare

**Trigger espliciti** (utente lo chiede):
- "extract-skill"
- "cattura skill"
- "salva pattern"
- "estrai skill da questa sessione"

**Trigger proattivi** (proponi tu, non eseguire senza conferma):
- Sessione completata con successo, ≥5 step operativi
- Task type plausibilmente ricorrente (workflow, non one-shot esplorativo)
- Sono stati usati 1+ tool esterni (Bash, MCP, Read, Write, Edit, Web)
- L'utente ha espresso soddisfazione esplicita ("perfetto", "esattamente quello che volevo")

**NON attivare per:**
- Conversazioni di brainstorming senza output operativo concreto
- Task esplorativi one-shot ("dimmi cosa fa questa repo")
- Sessioni di debug puro senza pattern strutturato emergente
- Task fallito o completato con incertezza
- Sessione con secrets esposti (API key, credenziali, env vars sensibili)

## Workflow

### Step 1 — Decisione attivazione

Se trigger esplicito: procedi.
Se trigger proattivo: proponi una frase secca all'utente:
> "Questa sessione mi sembra cattura-degna (workflow X step, tool Y, ricorrente). Estraggo draft skill in `/Inbox/proposed-skills/`? [sì/no]"

Mai procedere senza conferma in modalità proattiva.

### Step 2 — Identifica i 6 elementi del pattern

Rileggi mentalmente la sessione e isola:

1. **Trigger** — cosa ha fatto partire il task? (input utente specifico, evento, condizione esterna)
2. **Steps** — sequenza azioni che hanno funzionato (max 7-9 step, riformulati come istruzioni eseguibili future)
3. **Tools** — quali tool sono stati indispensabili (Bash, Read, Write, Edit, Grep, MCP specifici, agent dispatch)
4. **Decision points** — dove serviva un branch (if/else operativo, condizioni di scelta)
5. **Edge cases** — cose andate male e come risolte (preziosi: questi sono il valore reale del capture)
6. **Completion criterion** — cosa ha confermato che il task era completo (file scritto, test passato, output verificato)

### Step 3 — Genera draft SKILL.md

Filename: `<vault-root>/Inbox/proposed-skills/YYYY-MM-DD_<slug>.md`

Slug rules:
- Solo minuscolo, kebab-case
- Verb-first quando possibile (`extract-`, `validate-`, `monitor-`, `setup-`)
- Max 50 caratteri
- Dominio prefix se chiaro (es. `vault-`, `claude-`, `project-`)

Template draft:

```yaml
---
name: extract-skill-from-session
description: <max 200 chars. STRUTTURA: [Use when X] [does Y] [does NOT Z]. Includi keyword trigger esplicite.>
proposed_at: YYYY-MM-DD
captured_from: <task description in 1 frase, max 150 char>
status: draft
review_required: true
lineage:
  origin: captured
  generation: 0
  parent_skill: ""
  change_summary: "Capture iniziale da sessione YYYY-MM-DD"
---

# <Skill name leggibile>

## Quando attivare

**Trigger espliciti**: [comando utente, keyword]
**Trigger proattivi**: [condizioni osservabili]
**NON attivare per**: [anti-trigger espliciti]

## Workflow

### Step 1 — [titolo azione]
[istruzioni eseguibili, riferimenti a path concreti se applicabili]

### Step 2 — [...]
[...]

## Tools necessari
- Tool A: [perché serve]
- Tool B: [perché serve]

## Decision points
- Se X → Y
- Se A → B

## Edge cases osservati
- **Caso 1**: [descrizione] → [come gestito nella sessione originale]

## Completion criterion
[cosa conferma che la skill ha portato a termine il task]

## Anti-pattern
- [cosa NON fare, lezione dalla sessione]

## Note implementative
[se ci sono dipendenze setup, ENV vars, prerequisiti]
```

### Step 4 — Output utente

Output secco in chat:
```
✅ Draft skill catturata
📄 /Inbox/proposed-skills/YYYY-MM-DD_<slug>.md
🎯 Review manuale richiesta. Per promuovere:
   mkdir -p ~/.claude/skills/<slug>
   cp /Inbox/proposed-skills/YYYY-MM-DD_<slug>.md ~/.claude/skills/<slug>/SKILL.md
   # poi edit di rifinitura
```

### Step 5 — Logging

Appendi al `/Log/learning-log.md`:
```
| YYYY-MM-DD | skill-capture | <slug> | sessione [task description] |
```

## Tools necessari

- **Read** — leggere il vault per evitare duplicati con skill esistenti in `~/.claude/skills/`
- **Bash** — `mkdir`, `ls` per check struttura cartelle
- **Write** — scrivere il draft in /Inbox/proposed-skills/
- **Edit** — appendere al learning-log

## Decision points

| Condizione | Azione |
|------------|--------|
| Slug esiste già in `~/.claude/skills/` | NON sovrascrivere. Suggerisci `<slug>-v2` o aggiorna lineage indicando `parent_skill: "[[<slug>]]"` e `origin: derived` |
| Sessione contiene secrets in plain text | STOP. Avvisa utente, non scrivere il draft |
| Pattern troppo specifico (one-shot) | STOP. Avvisa utente che non vale la pena catturare |
| Pattern già coperto da skill esistente | Suggerisci di evolvere la skill esistente (FIX/DERIVED) invece di creare nuova capture |

## Edge cases

- **Sessione molto lunga (>30 turn)**: focalizzati sul "main thread" dell'output finale. Ignora deviazioni e debug intermedio.
- **Sessione multi-task**: chiedi quale task catturare. Non catturare più skill in un unico draft.
- **Comandi user-specific**: generalizza i path (es. `/Users/<username>/Desktop/My Vault/...` → `<vault-root>/...`) ma mantieni i path assoluti dove sono parte essenziale del workflow.

## Completion criterion

- File `/Inbox/proposed-skills/YYYY-MM-DD_<slug>.md` esiste e contiene tutti i 6 elementi del pattern
- Frontmatter ha `status: draft` e `review_required: true`
- Learning-log aggiornato con entry capture
- Output chat mostra path + comando di promozione

## Anti-pattern

- ❌ Mai scrivere direttamente in `~/.claude/skills/` — solo in `/Inbox/proposed-skills/`
- ❌ Mai catturare automaticamente in modalità proattiva senza conferma utente
- ❌ Mai catturare conversazioni con secrets esposti (API key, credenziali, output sensibili)
- ❌ Mai catturare se la sessione è fallita o incerta sul successo
- ❌ Mai includere copy esatto di prompt utente (rischio personal info) — riformula in pattern generico
- ❌ Mai duplicare una skill esistente senza dichiarare lineage `parent_skill`

## Note implementative

- Cartella draft: `<vault-root>/Inbox/proposed-skills/` — già esistente
- Standards di riferimento: `<vault-root>/Reference/openspace-pattern-standards.md` Pattern 2
- Learning-log: `<vault-root>/Log/learning-log.md`
- Convenzione lineage: vedi standards Pattern 1 (`origin`, `generation`, `parent_skill`, `change_summary`, `evolved_at`, `evolved_by`)

## Review process post-cattura

Dopo la cattura, l'utente decide manualmente:

1. **Promuovi as-is**: skill è pulita, copia in `~/.claude/skills/<slug>/SKILL.md`
2. **Promuovi con edit**: skill ha base buona ma serve raffinamento → edit nel draft, poi copia
3. **Scarta**: pattern non vale → cancella draft, nessuna azione
4. **Trasforma in FIX/DERIVED di skill esistente**: skill esiste già simile → aggiorna l'esistente con lineage incrementato invece di crearne una nuova

Il draft resta in `/Inbox/proposed-skills/` finché non promosso o scartato. Cleanup mensile: archiviare draft >30 giorni non promossi in `/Reference/proposed-skills-archive/`.
