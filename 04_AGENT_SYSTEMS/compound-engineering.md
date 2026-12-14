---
title: "Compound Engineering"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: claude
topic: "claude workflow"
tags: [ai/claude, workflow, engineering]
source: "Every — compound-engineering-plugin"
source_url: "https://github.com/EveryInc/compound-engineering-plugin"
related: ["[[claude-orchestratore-stack]]", "[[claude-multi-agent-patterns]]", "[[claude-spec-driven-workflow]]", "[[claude-delega-framework-5-layer]]"]
flashcards: false
---

## Concetto

**Ogni unità di lavoro deve rendere la prossima più facile, non più difficile.**

Sviluppo tradizionale = accumulo di debito tecnico. Ogni feature aggiunge complessità. Ogni bugfix lascia conoscenza locale che qualcuno dovrà riscoprire dopo. Il codebase cresce, il contesto è più difficile da tenere a mente, il prossimo cambio è più lento.

Compound Engineering inverte la curva: **80% pianificazione e review, 20% esecuzione**. Una buona brainstorm rende il piano più nitido. Un buon piano rende l'esecuzione più piccola. Una buona review cattura il pattern, non solo il bug. Una buona "compound note" significa che il prossimo agente non riapprende la stessa lezione da zero.

Non è cerimonia — è leverage.

## La metafora dell'interesse composto

Pensa al lavoro di engineering come a un investimento. Nel modo tradizionale, ogni feature è un costo che decade nel tempo (debito tecnico). Nel compound engineering, ogni feature genera **interesse**: la conoscenza estratta serve la prossima feature, che ne genera altra ancora.

Dopo 10 feature in modalità tradizionale: 10 unità di valore + N unità di debito.
Dopo 10 feature in modalità compound: 10 + 9 + 8 + ... unità di valore (la conoscenza si compone).

## Il loop completo

```
strategy → ideate → brainstorm → plan → work → review → compound → (ricomincia con contesto migliore)
```

| Fase | Comando | Cosa fa |
|---|---|---|
| Strategia | `/ce-strategy` | Crea/mantiene `STRATEGY.md` (problema target, approccio, persona, metriche). Letta come grounding da ideate/brainstorm/plan |
| Idee grandi | `/ce-ideate` | Genera + critica idee. Output: ranked ideation, non requirements |
| Requisiti | `/ce-brainstorm` | Q&A interattivo per arrivare a un requirements doc *right-sized* |
| Piano | `/ce-plan` | Trasforma requisiti in implementation plan dettagliato |
| Esecuzione | `/ce-work` | Esegue il piano con worktrees + task tracking |
| Debug | `/ce-debug` | Riproduce sistematicamente il failure, traccia root cause, fixa |
| Review | `/ce-code-review` | Multi-agent code review prima del merge |
| Compound | `/ce-compound` | Documenta i learning per rendere il futuro più facile |
| Pulse | `/ce-product-pulse` | Report periodico (24h/7d) su uso, performance, errori, follow-up |

Ogni ciclo compone: brainstorm affinano i piani futuri, review catturano più issue, pattern si documentano.

## Differenza vs il tuo stack attuale

| | Stack attuale (`claude-orchestratore-stack`) | Compound Engineering |
|---|---|---|
| Filosofia | "Context engineering è la skill #1" | "Ogni unità rende la prossima più facile" |
| Plan Mode | Sempre, prima del codice | Brainstorm + Plan come fasi separate (più rigorose) |
| Verification | Stop hook che gira test | `/ce-code-review` multi-agent |
| Memoria team | CLAUDE.md + skill `palazzo-skill` | `STRATEGY.md` + compound notes per ciclo |
| Anti-pattern | Multi-agent prematuro | "Ceremony senza leverage" |

**Sovrapposizioni**: entrambi enfatizzano disciplina, planning prima del codice, skill come standard di team. Compound aggiunge il **loop esplicito** + il momento `/ce-compound` (cattura learning sistematica).

## Come si applica a te

**your-use-case webapp QC** — candidato naturale:
- `/ce-strategy` per `STRATEGY.md` del modulo (problema: review CSV efficiente, persona: tu, metrica: tempo per riga validata)
- `/ce-brainstorm` quando aggiungi una nuova review tool (your-marketplace, your-auction-site, futuro DOTB)
- `/ce-compound` dopo ogni bug significativo per catturare il pattern, non solo il fix

**Vault Second Brain** — meno fit (non è codice), ma il concetto di "compound notes" si sovrappone con la tua learning-log: ogni voce dovrebbe rendere la prossima sessione più facile.

**SaaS futuro** — fit altissimo: il loop compound è pensato per chi vuole iterare velocemente con disciplina, esattamente quello che ti serve nel pre-launch.

## Anti-pattern da evitare

1. **Cerimonia senza leverage**: fare brainstorm/plan/review per ogni micro-task. La regola 80/20 si applica a *unità significative*, non a "rinomina questa funzione".
2. **Compound notes che nessuno legge**: se il `/ce-compound` produce documenti che restano nel vuoto, è teatro. Il valore è solo quando vengono riletti dal *prossimo* ciclo.
3. **Strategy doc che diventa monumento**: `STRATEGY.md` deve essere *vivo*, aggiornato al cambiare del problema. Se è statico, è teatro.

## Install

```text
/plugin marketplace add EveryInc/compound-engineering-plugin
/plugin install compound-engineering
```

Poi in qualsiasi progetto: `/ce-setup` per bootstrap.

## Lettura di approfondimento

- [Compound engineering: how Every codes with agents](https://every.to/chain-of-thought/compound-engineering-how-every-codes-with-agents)
- [The story behind compounding engineering](https://every.to/source-code/my-ai-had-already-fixed-the-code-before-i-saw-it)

## Connected to

[[claude-orchestratore-stack]] | [[claude-multi-agent-patterns]] | [[claude-spec-driven-workflow]] | [[claude-delega-framework-5-layer]] | [[awesome-claude-code]]

## Flashcard

Q: Cos'è il principio fondamentale del Compound Engineering?
A: {{Ogni unità di lavoro deve rendere la prossima più facile, non più difficile. 80% pianificazione + review, 20% esecuzione. La conoscenza si compone come interesse: una buona brainstorm rende il piano più nitido, un buon piano rende l'esecuzione più piccola, una buona review cattura il pattern non solo il bug.}}

Q: Qual è il loop completo dei 9 comandi `/ce-*`?
A: {{strategy → ideate → brainstorm → plan → work → debug → code-review → compound → product-pulse. Strategy è upstream del loop (anchor durevole). Ideate è opzionale per big-picture ideation. Compound chiude il loop documentando i learning per il prossimo ciclo.}}

Q: Quando NON usare Compound Engineering?
A: {{Per task piccoli/banali (rename funzione, fix typo). La regola 80/20 si applica a unità significative. Anti-pattern principali: cerimonia senza leverage, compound notes che nessuno rilegge, STRATEGY.md statico che diventa monumento invece di documento vivo.}}
