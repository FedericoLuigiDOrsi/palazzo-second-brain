---
title: "NotebookLM — Guida operativa loading + Q1"
date: 2026-05-09
status: in-progress
domain: ai
topic: "notebooklm-workflow-operativo"
tags: [ai, notebooklm, workflow, research, guida-operativa]
source: "Sintesi CLAUDE.md modalità RESEARCH + notebooklm-mcp-commands.md"
aliases: ["Guida NotebookLM", "Loading NotebookLM", "Q1 NotebookLM"]
related: ["[[notebooklm-mcp-commands]]", "[[your-research-prompts-2026-05-09]]", "[[adrf-calibration]]"]
flashcards: false
---

# NotebookLM — Guida operativa loading + Q1

> Procedura ripetibile per portare i risultati di un prompt Perplexity (URL già scorati) in un notebook NotebookLM e ottenere la prima sintesi (Q1 Fondamenti). Riusabile per ogni prompt research.
>
> **Caso d'esempio applicato**: Prompt 9 — Wellbeing clinico. Sostituisci `[TOPIC]` e i path con quelli del prompt che stai processando.

---

## Pre-flight check (1 min)

Prima di aprire NotebookLM verifica che esista:

- `Reference/research/[topic-slug]/raw-urls.md` con sezione **TENERE** popolata
- Numero di URL ≤ 30 (free tier cap). Se >30, prendi top 30 per score ADRF
- Account collegato: `user@example.com`

Per il caso Prompt 9: `Reference/research/wellbeing-clinico/raw-urls.md` — 10 URL pronti, sotto cap.

---

## Step 1 — Crea il notebook (2 min)

Due strade equivalenti. Scegli in base a contesto.

### Via A — UI manuale (consigliata se è la prima volta)

1. Apri https://notebooklm.google.com
2. Click "Create new" → "+ New notebook"
3. Nome: `[TOPIC]` — usa lo stesso slug del raw-urls (es. `Wellbeing Clinico`)
4. Lascia aperto, vai allo Step 2

### Via B — CLI nlm (più veloce su run successivi)

Da terminale:

```bash
nlm create notebook "Wellbeing Clinico"
```

Output: notebook ID — annotalo.

> Se errore 401/403 → cookie scaduta, esegui `nlm login` e ripeti.

---

## Step 2 — Carica le fonti (5 min)

### Via A — UI: bulk paste

1. Nel notebook click "Add" → "Website" (o "URL")
2. Apri `Reference/research/[topic-slug]/raw-urls.md` in Obsidian
3. **Copia solo gli URL della sezione TENERE**, uno alla volta o in bulk se UI lo permette
4. Per il caso Prompt 9, ecco il blocco copiabile (10 URL puliti, no titoli):

```
https://jonathanshedler.substack.com/
https://americanpsychoanalyst.substack.com/
https://substack.com/@alanmichaelkarbelnigphd
https://traumajournal.substack.com/
https://familymeetingnotes.substack.com/
https://somatictherapy.substack.com/
https://becomingreal.substack.com/
https://darylchow.substack.com/
https://psychologybestpractice.substack.com/
https://www.juliasamuel.substack.com/
```

5. Aspetta che NotebookLM finisca di processare (icona check su ogni fonte)

### Via B — CLI batch

```bash
nlm add source <notebook_id> --url "https://jonathanshedler.substack.com/"
nlm add source <notebook_id> --url "https://americanpsychoanalyst.substack.com/"
# ...ripeti per ogni URL
```

Più veloce con un loop bash sul file. Ma manuale + UI è più affidabile finché non automatizzi.

---

## Step 3 — Lancia Q1 Fondamenti (3 min)

Nel notebook, sezione "Chat" o "Ask", incolla questo prompt **già calibrato sul profilo [USER]**:

````
VAULT CONTEXT:
I have surface familiarity with mainstream wellbeing/mindfulness content
and have already filtered out Andrew Huberman, Jordan Peterson, pop-
psychology Instagram. Already considering Adam Mastroianni and Oliver
Burkeman.
Known: Big Five Neuroticism HIGH (Anxiety 15, Depression 14, Vulnerability
13, Immoderation 17), ECR-12 Dismissive-Avoidant lieve with deactivation,
HEXACO Social Self-esteem 3.80 (low), Schwartz Security #8 (low). Profile:
high-functioning solo founder with wide emotional range and externalized
self-regulation systems.

Write a structured synthesis on **clinical-grade wellbeing for high-functioning
adults with deactivation pattern and wide emotional range**, drawing only
from the loaded sources. Cover:

1. **Core mechanism** — what these clinicians say is actually happening
   when emotional range is suppressed via deactivation. Mechanism level,
   not symptom level.
2. **Distinguishing markers** — how a clinician differentiates "high-
   functioning with hidden range" from "well-regulated". What signals
   they look for.
3. **Practice-level interventions** — what these voices propose as
   concrete work (somatic, psychodynamic, IFS), with the caveat of what
   they say does NOT work.
4. **Failure modes** — what these clinicians flag as common traps
   (intellectualizing, premature insight, performance of vulnerability).
5. **Open disagreements** — where the loaded sources contradict each
   other. Map the disagreement, don't synthesize it away.

Format: prose sections, 400-600 words each. Cite source name inline.
Skip introductory psychology — assume practitioner-level baseline on
attachment, deactivation, somatic processing.
Flag low-confidence claims explicitly.
````

Premi invio. NotebookLM impiega ~30-90 sec.

---

## Step 4 — Cosa fare con l'output (10 min)

L'output di Q1 va salvato come reference, **non come knowledge**. La knowledge si forma quando lo riscrivi nei tuoi atom.

### 4a. Archivia raw

Salva l'output in:
```
Reference/research/[topic-slug]/notebooklm-outputs/q1-fondamenti.md
```

Frontmatter standard. Tag `research`, `notebooklm-output`.

Per il caso Prompt 9: `Reference/research/wellbeing-clinico/notebooklm-outputs/q1-fondamenti.md`.

### 4b. Estrai 3-5 insight genuinamente nuovi

Apri l'output, leggilo, e identifica **solo ciò che non era già negli atom identity**. Filtro standard del 20%.

Per il caso Prompt 9, i candidati di insight nuovi probabili (da verificare leggendo l'output):
- Meccanismo specifico della deactivation in adulti high-functioning (vs adolescenti, vs trauma severo)
- Differenza concreta fra "well-regulated" e "high-functioning suppressed" — segnali clinici osservabili
- Le 2-3 trappole più ricorrenti (probabilmente: intellectualizing, premature insight, performance vulnerability)

### 4c. Atterra negli atom

Aggiorna **solo gli atom pertinenti**, niente più:
- Insight su meccanismo deactivation → `Topics/personal/identity/you-shadow.md` sezione "Vulnerabilità mascherate"
- Insight su pratiche concrete → `Topics/personal/identity/you-gender-bias.md` sezione "Pratiche concrete"
- Voci pilastro → `Reference/you-substack-curation.md` cat K

### 4d. Decidi se serve Q2/Q3/Q4

Q1 è sempre. Le altre dipendono:
- **Q2 Applicazione pratica** → se Q1 ha lasciato "ok ma operativamente cosa cambia per me?" senza risposta
- **Q3 Confronto** → se hai 2+ tradizioni che si contraddicono (qui sì: psicodinamica vs SE vs IFS)
- **Q4 Flashcard** → sempre, ma può aspettare 24h post-Q1 (consolidamento)

Per il caso Prompt 9: Q3 confronto è alto-leverage perché ci sono 3 tradizioni cliniche distinte.

---

## Step 5 — Chiudi il loop (2 min)

1. Aggiorna `Log/learning-log.md` con riga:
   ```
   | 2026-05-09 | research | Wellbeing clinico Q1 fondamenti | NotebookLM 10 fonti |
   ```
2. Aggiorna `Reference/research/[topic-slug]/raw-urls.md` sezione "Next step" → spunta Q1 fatto, indica data
3. Se hai aggiunto candidati feed → aggiornali in `Reference/newsletters/feeds.yaml` con `trial_start: 2026-05-09`

---

## Riferimenti

- Comandi `nlm` CLI completi → `Reference/notebooklm-mcp-commands.md`
- Pesi ADRF per dominio → `Reference/adrf-calibration.md`
- Prompt research originali → `Reference/you-research-prompts-2026-05-09.md`
- Pattern Q1-Q4 → `CLAUDE.md` modalità RESEARCH

## Tempi tipo (totale ~25 min)

| Step | Tempo |
|------|-------|
| Pre-flight + crea notebook | 3 min |
| Carica 10 fonti | 5 min |
| Q1 lancia + attesa | 3 min |
| Output → archivio + atom update | 12 min |
| Chiusura loop | 2 min |

Sotto questo, è scopiazzatura passiva. Sopra (>45 min) è rumore — fermati e finisci dopo.

## Connected to

[[notebooklm-mcp-commands]] | [[your-research-prompts-2026-05-09]] | [[adrf-calibration]] | [[ricerca-fonti-prompts]]
