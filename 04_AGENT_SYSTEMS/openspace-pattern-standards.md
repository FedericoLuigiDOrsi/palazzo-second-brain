---
title: "OpenSpace Pattern Standards — Adozione senza install"
date: 2026-05-09
status: consolidated
domain: ai
subtopic: agenti
topic: "openspace-standards"
tags: [ai/agenti, openspace, standards, skill-system, claude-code]
source: "Sintesi tesi PIVOT — /Reference/research/openspace/"
related: ["[[openspace]]", "[[claude-glossario-2026]]", "[[OpenClaw — Map of Content]]"]
flashcards: false
---

# OpenSpace Pattern Standards

> Tre pattern di OpenSpace adottabili nello stack di [USER] **senza installare il framework**. Implementabili in Claude Code + vault Obsidian. Costo zero, valore immediato.
>
> Riferimento decisione: [[tesi-preliminare-2026-05-09]] (PIVOT).

---

## Pattern 1 — Lineage versioning manuale di skill

### Principio

Ogni volta che modifichi sostanzialmente una skill (Claude Code o vault MOC complessa), traccia il lineage come fa OpenSpace: parent, generation, change summary, tipo evoluzione.

Senza questo, dopo 6 mesi non ricordi *perché* una skill è diventata quella che è — e non puoi tornare indietro a una versione precedente con cognizione.

### Convenzione frontmatter

Aggiungi questi campi al frontmatter YAML di SKILL.md (o nota vault) quando crei una variante o modifica strutturale:

```yaml
lineage:
  origin: imported | captured | derived | fixed
  generation: 0   # 0 per nuove, parent.generation + 1 per FIX/DERIVED
  parent_skill: "[[skill-precedente]]"   # vuoto per origin: imported|captured
  change_summary: "Riparato format URL your-marketplace dopo cambio API ott 2026"
  evolved_at: 2026-05-09
  evolved_by: human   # human | claude-opus-4.7 | claude-sonnet-4.6
```

### Tre modalità (mappate da OpenSpace)

| Tipo | Quando | Effetto su file |
|------|--------|-----------------|
| **fix** | Riparazione di una skill rotta (API cambiata, comando deprecato) | Stesso filename, frontmatter aggiornato, change_summary obbligatorio |
| **derived** | Specializzazione o composizione (es. `monitor-your-marketplace-cappotti` da `monitor-your-marketplace-base`) | Nuovo filename, parent_skill obbligatorio |
| **captured** | Pattern nuovo estratto da una sessione riuscita (vedi Pattern 2) | Nuovo filename, parent_skill vuoto, origin=captured |

### Dove vive la cronologia versioni

Per skill Claude Code (`~/.claude/skills/<skill-name>/`):
- File principale: `SKILL.md` (versione corrente)
- Cronologia: in coda al file, sezione `## Changelog`:

```markdown
## Changelog

- **2026-05-09 — fix (gen 2)** — Format URL your-marketplace (path da `/items/` a `/catalog/items/`). Trigger: 5 fail consecutivi.
- **2026-04-12 — derived (gen 1)** — Da `monitor-marketplace-base`. Aggiunto filtering per categoria.
- **2026-03-01 — imported (gen 0)** — Skill iniziale.
```

Per note vault complesse (es. workflow), stesso pattern in coda alla nota.

### Anti-pattern

❌ Cambiare una skill senza aggiornare frontmatter o changelog
❌ Forzare `lineage` su skill banali (one-liner di setup) — solo se la skill ha logica reale
❌ Mantenere "versioni storiche" duplicate come file separati senza un parent dichiarato

---

## Pattern 2 — Skill custom `extract-skill-from-session`

### Principio

Il pattern *CAPTURED* di OpenSpace: dopo una sessione riuscita su un task non triviale, cattura il pattern come SKILL.md riusabile. Senza questo, ogni volta che fai lo stesso tipo di task ripeti il prompting da zero.

In OpenSpace lo fa l'Analyzer LLM in autonomia. Da noi lo fa [USER] via skill custom invocata a fine sessione.

### Spec skill (template SKILL.md da creare in `~/.claude/skills/extract-skill-from-session/`)

```markdown
---
name: extract-skill-from-session
description: Use at the end of a successful task session to extract a reusable SKILL.md draft from the conversation. Activate when user types "extract-skill", "cattura skill", or after completing a non-trivial repeatable workflow. Reads the conversation, identifies the reusable pattern (steps, tools, decision points, edge cases), produces a SKILL.md draft in /Inbox/proposed-skills/. Does not install — the draft requires human review before promotion to ~/.claude/skills/.
---

# extract-skill-from-session

## Quando attivare

- Hai completato un task non triviale (≥5 step)
- Sospetti che lo rifarai (workflow ricorrente, non one-shot esplorativo)
- L'utente lo invoca esplicitamente: "extract-skill", "cattura skill"

NON attivare per:
- Conversazioni di brainstorming senza output operativo
- Task esplorativi one-shot ("dimmi cosa fa questa repo")
- Sessioni di debugging puro senza pattern riusabile

## Workflow

### Step 1 — Identifica il pattern

Rileggi mentalmente la sessione e isola:
- **Trigger**: cosa ha fatto partire il task? (input utente, evento, condizione)
- **Steps**: sequenza di azioni che hanno funzionato (max 7-9 step)
- **Tools usati**: quali Bash/MCP/Read/Write/Edit sono stati indispensabili
- **Decision points**: dove serviva un branch (if/else operativo)
- **Edge cases incontrati**: cose andate male e come risolte
- **Output finale**: cosa ha confermato che il task era completo

### Step 2 — Genera draft SKILL.md

Crea `/Users/[USERNAME]/Desktop/Second Brain/Inbox/proposed-skills/YYYY-MM-DD_<slug>.md`:

\```yaml
---
name: <slug>
description: <max 200 chars, include trigger keywords espliciti>
proposed_at: YYYY-MM-DD
captured_from: <task description in 1 frase>
status: draft
lineage:
  origin: captured
  generation: 0
  parent_skill: ""
  change_summary: "Capture iniziale da sessione YYYY-MM-DD"
---

# <Skill name>

## Quando attivare
[trigger espliciti, anti-trigger]

## Workflow
[step 1, 2, 3 — concreti, eseguibili]

## Tools necessari
[lista]

## Edge cases
[cose viste, cosa fare]

## Output atteso
[criterio di completamento]
\```

### Step 3 — Notifica utente

Output in chat:
\```
✅ Draft skill catturata
📄 /Inbox/proposed-skills/YYYY-MM-DD_<slug>.md
🎯 Review manuale → se approvi, copio in ~/.claude/skills/<slug>/SKILL.md
\```

NON installare automaticamente. Solo proporre il draft.

## Regole assolute

- ❌ Mai scrivere direttamente in ~/.claude/skills/ — solo /Inbox/proposed-skills/
- ❌ Mai catturare conversazioni con secrets (API key, credenziali)
- ❌ Mai catturare se la sessione è fallita o incerta sul successo
- ✅ Sempre includere trigger keywords nel description (per discovery futura)
- ✅ Sempre lineage origin=captured con generation=0
- ✅ Sempre slug-friendly nome file
```

### Note implementative

- La skill vive in `~/.claude/skills/extract-skill-from-session/SKILL.md` — [USER] la crea quando vuole attivarla
- I draft vivono in `/Inbox/proposed-skills/` — cartella nuova nel vault, da creare al primo uso
- Promozione manuale: dopo review, `cp /Inbox/proposed-skills/<slug>.md ~/.claude/skills/<slug>/SKILL.md` + edit di rifinitura

---

## Pattern 3 — Quality metrics tracking manuale

### Principio

OpenSpace traccia automaticamente `applied_rate`, `completion_rate`, `fallback_rate` per ogni skill (vedi `types.py:380-398`) e usa la degradazione come trigger di evoluzione. Da noi: tracking manuale, cadenza settimanale, su 5-10 skill chiave.

Senza questo, "questa skill funziona bene" è un'opinione. Con questo, è un dato.

### Cosa tracciare

Per ogni skill chiave (max 10 nel vault, scelte in base all'uso):

| Metrica | Definizione | Come misurare |
|---------|-------------|---------------|
| **selected** | Quante volte hai invocato la skill | Conteggio mentale o nel log sessione |
| **applied** | Quante volte la skill ha effettivamente prodotto azione utile | Conteggio post-sessione |
| **completed** | Quante volte ha portato il task a completamento senza intervento manuale | Conteggio post-sessione |
| **fallback** | Quante volte sei dovuto intervenire a mano per finire il task | Conteggio post-sessione |

### Dove vive il tracking

Sezione dedicata in `/Log/learning-log.md` da appendere settimanalmente:

```markdown
## 2026-05-09 — Skill metrics weekly

| Skill | selected | applied | completed | fallback | applied_rate | completion_rate |
|-------|----------|---------|-----------|----------|--------------|-----------------|
| second-brain-file-manager | 12 | 12 | 11 | 1 | 100% | 92% |
| palazzo-skill | 5 | 5 | 4 | 1 | 100% | 80% |
| extract-skill-from-session | 2 | 1 | 1 | 1 | 50% | 50% |

**Insight:** extract-skill-from-session ha applied_rate basso (50%) — capire perché non si attiva quando dovrebbe. Candidata FIX al description.
```

### Soglie di azione

| Pattern osservato | Azione |
|-------------------|--------|
| `applied_rate < 60%` su 5+ selezioni | Candidata **FIX** al description (skill non si attiva quando dovrebbe) |
| `completion_rate < 70%` con `applied_rate > 90%` | Candidata **FIX** al workflow (skill si attiva ma fallisce) |
| `fallback_rate > 30%` | Candidata **DERIVED** (skill troppo generica, serve specializzazione) |
| Skill non selezionata in 4 settimane | Candidata archiviazione (non eliminazione — sposta in `/Reference/skills-archived/`) |

### Cadenza

- **Per-sessione**: nota mentale di applied/completed/fallback (non serve tracking real-time)
- **Settimanale (domenica sera)**: 5 minuti per riempire la tabella in learning-log
- **Mensile**: review delle skill sopra soglia → decidere FIX/DERIVED/archive

---

## Implementation roadmap

### Step 1 — oggi
- [x] Standards doc creato (questo file)

### Step 2 — questa settimana
- [ ] [USER] crea `~/.claude/skills/extract-skill-from-session/SKILL.md` con il template Pattern 2
- [ ] Crea cartella `/Inbox/proposed-skills/` nel vault
- [ ] Test: invoca `extract-skill` a fine prossima sessione operativa non banale, valida draft

### Step 3 — entro 2 settimane
- [ ] Identifica le 5-10 skill chiave da trackare per Pattern 3
- [ ] Prima entry weekly metrics nel learning-log
- [ ] Aggiungi `lineage:` ai 3 skill che hai modificato di più (test Pattern 1)

### Step 4 — review a 4 settimane (2026-06-06)
- Pattern 1 utile? Continui ad aggiornare lineage o lo skippi sempre?
- Pattern 2 ha generato draft di valore? Quanti promossi a skill reali?
- Pattern 3 ha rivelato skill da fixare? O è overhead inutile?

Se 2 su 3 pattern non producono valore in 4 settimane: stop, archivia il file. Se almeno 1 funziona: tienilo, butta gli altri.

---

## Findings deep dive (post-ispezione layer non coperti)

Vedi `/Reference/research/openspace/intelligence/04-layer-non-coperti.md` per dettagli completi. Sintesi delle implicazioni sui 3 pattern:

### Implicazioni operative

1. **Costo evolution misurato**: ~2000-2500 token overhead per task con analyzer + evolver attivi (~15% vs task standard). → Conferma scelta di NON installare il loop autonomo. Il Pattern 1 (lineage manuale) costa zero token.

2. **Claim "−46% token" NON misurabile dal codice del benchmark**: il headline metric del README non è replicabile. → Rinforza disciplina di misurare valore Pattern 1/2/3 sui workflow reali di [USER], non su claim esterni.

3. **Recording cattura secrets nello stdout** (no filtering): conferma scelta di NON usare OpenSpace come runtime. Il Pattern 2 (extract-skill-from-session) opera sulla conversazione Claude Code, non su un recording esterno — niente leakage automatico.

4. **Prompt template Analyzer/Evolver riusabili**: ~1500 token Analyzer + 1100 Evolver-FIX/DERIVED + 900 Evolver-CAPTURED. Riusabili come template per skill future. **Possibile Pattern 4 futuro**: estrarre i template OpenSpace come riferimento canonico per costruire skill custom di self-evaluation. Non urgente.

### Update implementation roadmap

Step 4 review (2026-06-06) aggiunge una domanda:
- **Pattern 4 candidato?** Se Pattern 1+2+3 funzionano e [USER] vuole spingere oltre, valutare estrazione dei prompt template OpenSpace per costruire una skill `evolve-existing-skill` (FIX/DERIVED manuale guidato da template). Non prima.

## Connected to

[[openspace]] | [[tesi-preliminare-2026-05-09]] | [[04-layer-non-coperti]] | [[claude-glossario-2026]] | [[OpenClaw — Map of Content]]
