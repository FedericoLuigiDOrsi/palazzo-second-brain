---
title: "Claude Code — Spec-Driven Workflow (7 step)"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, workflow, nuovo]
source: "Claude Code Engineering Playbook (NotebookLM webinar)"
source_url: ""
aliases: ["spec driven workflow claude", "workflow task to merge claude", "7 step claude"]
related: ["[[claude-delega-framework-5-layer]]", "[[claude-orchestratore-stack]]", "[[claude-multi-agent-patterns]]", "[[claude-red-flags-anti-pattern]]"]
flashcards: false
---

# Claude Code — Spec-Driven Workflow (7 step)

## Concetto

Workflow rigido per portare un task da "input umano" a "merge in main" con Claude Code. La regola è: **mai saltare al codice**. Pianificazione e esecuzione sono separate per mantenere il contesto pulito e per attivare i **gate di review** nei momenti giusti.

Il workflow ha 7 step e 3 gate (2 umani + 1 macchina). Salti uno step → debiti tecnici garantiti a 4-6 settimane.

## Perché è importante

L'errore tipico del builder con Claude è: prompt → Claude scrive codice → "sembra funzionare" → merge. Funziona per task L1-L2 (vedi [[claude-delega-framework-5-layer]]). Fallisce sistematicamente per L3+ (feature complete) per 3 ragioni:
1. Senza piano, Claude **inventa architettura** al volo
2. Senza TDD esplicito, **i test non esistono**
3. Senza review, le **allucinazioni architetturali** finiscono in main

Lo Spec-Driven Workflow è il "TDD del prompting": disciplina che sembra rallentare ma raddoppia la velocità reale a 3 mesi.

## Come si applica

### I 7 step

```
1. Input Task
       ↓
2. Plan Mode  ──→ [GATE UMANO: approvare piano]
       ↓
3. Implementation
       ↓
4. TDD
       ↓
5. Verification ──→ [GATE MACCHINA: zero warning]
       ↓
6. Code Review
       ↓
7. Merge ──→ [GATE UMANO: approvazione PR]
```

### Step 1 — Input Task
Direttiva chiara dall'umano. Non "fai X", ma "X dato lo stato Y, considerando vincolo Z, output atteso W". Più la direttiva è precisa, meno deriva di contesto avrai dopo.

### Step 2 — Plan Mode
Comando tipico: `/opsx:propose` (skill custom) o `Plan Mode` nativo.
- Claude **esplora** il codebase con grep/glob/read
- Scrive un `tasks.md` con sequenza di step
- **Non modifica nessun file** — solo lettura
- **GATE UMANO**: tu leggi il piano e approvi/correggi prima di proseguire

### Step 3 — Implementation
Esecuzione **atomica** del piano approvato. Per task L3+ con molti sotto-task indipendenti, **dispatcha sub-agent in parallelo** (vedi [[claude-multi-agent-patterns]]).

### Step 4 — TDD
Test-driven. Se Claude implementa senza scrivere test → **rifiuta**. Hook post-edit configurato per forzare l'esecuzione dei test locali (vedi [[claude-red-flags-anti-pattern]]).

### Step 5 — Verification
Esecuzione completa della suite di test + build checker.
- **GATE MACCHINA**: zero warning. Non "warning accettabile" — zero. Le `any` di TypeScript, gli unused imports, le permission mancanti devono bloccare.

### Step 6 — Code Review
Revisione del codice **contro i requisiti iniziali** (step 1). Domanda: il codice fa quello che il task chiedeva, o Claude ha "aggiunto valore" non richiesto?

### Step 7 — Merge
**GATE UMANO**: tech lead supervisiona la PR finale. La responsabilità del codice mergiato è **dell'umano, non dell'AI**. Vedi anche il principio in [[claude-red-flags-anti-pattern]].

## Per your-use-case SaaS

Quando passi dal layer prototipo (pipeline interna) al layer SaaS commerciale, lo Spec-Driven Workflow diventa **non negoziabile**:
- Pipeline interna: puoi essere veloce, fallire, riprovare. Costo basso.
- SaaS B2B: ogni bug in produzione costa cliente + reputazione. Il workflow rigido salva il prodotto.

Setup minimo per attivarlo subito:
1. Skill custom `/opsx:propose` per Plan Mode strutturato
2. Hook `PostToolUse` su Edit/Write che forza `npm test` o equivalente
3. PR template che chiede esplicito: "il piano in tasks.md è stato approvato? sì/no"
4. CI checker che blocca PR con warning

## Connected to
[[claude-delega-framework-5-layer]] | [[claude-orchestratore-stack]] | [[claude-multi-agent-patterns]] | [[claude-red-flags-anti-pattern]] | [[claude-skill-libraries-2026]]

## Flashcard
Q: Quali sono i 3 gate dello Spec-Driven Workflow di Claude Code?
A: {{1) **Gate umano** dopo Plan Mode (approvare piano prima di Implementation). 2) **Gate macchina** dopo Verification (zero warning, suite test passa). 3) **Gate umano** prima del Merge (tech lead approva PR — responsabilità del codice è dell'umano).}}

Q: Perché il Plan Mode esiste come step separato dall'Implementation?
A: {{Per separare pianificazione da esecuzione e mantenere il contesto pulito. Senza piano esplicito approvato, Claude inventa architettura al volo durante l'implementazione → debiti tecnici a 4-6 settimane. Plan Mode legge solo, non modifica file: previene spreco di token su decisioni sbagliate.}}

Q: A quale layer di delega lo Spec-Driven Workflow diventa non negoziabile?
A: {{**Layer 3+** del [[claude-delega-framework-5-layer]] — feature complete con review checkpoint. Per L1-L2 (task atomici, workflow ripetibili) può essere semplificato. Per L3 in produzione, saltare uno step garantisce bug architetturali.}}
