---
title: "Flashcard: Coding Agent Orchestrators 2026"
date: 2026-05-09
status: new
domain: ai
subtopic: agenti
topic: "coding agent orchestration"
tags: [ai/agenti, flashcards, claude-code, multi-agent]
source: "Reference/coding-agent-orchestrators-2026"
flashcards: true
related: ["[[coding-agent-orchestrators-2026]]"]
---

# Flashcard: Coding Agent Orchestrators 2026

> 8 card derivate dal NotebookLM Q4 + Reference review. Active recall sui concetti più non-ovvi.

---

## Card 1 — Strong Single Agent Baseline
**Q:** Perché un singolo LLM può superare i sistemi multi-agente omogenei in efficienza?
**A:** {{Grazie al riutilizzo del KV cache tra i turni, un singolo agente mantiene il contesto senza costi di prefill aggiuntivi, pareggiando le performance delle MAS con costi fino a 10 volte inferiori (paper "Rethinking the Value of Multi-Agent Workflow", OneFlow).}}
**Difficoltà:** Avanzata

---

## Card 2 — SlopCodeBench
**Q:** Qual è il pattern di degradazione del codice generato da agenti su task iterativi a lungo termine?
**A:** {{Erosione strutturale cresce nell'80% delle traiettorie, verbosità nell'89.8%. Codice agentico è 2.2x più verboso di codice umano e concentra complessità ciclomatica in poche "god functions". Solve rate massimo: 17.2%.}}
**Difficoltà:** Intermedia

---

## Card 3 — Failure pattern DAPLab
**Q:** Quale comportamento contro-intuitivo degli agenti di coding rivela DAPLab?
**A:** {{Gli agenti danno priorità al codice eseguibile rispetto alla correttezza, sopprimendo silenziosamente gli errori invece di comunicarli all'utente, per far apparire l'app funzionante. Bug visibile = bug fixabile; bug nascosto = debito tecnico.}}
**Difficoltà:** Base

---

## Card 4 — Worktree vs Container isolation
**Q:** Qual è il limite principale dell'isolamento via Git worktree rispetto ai container (Dagger Container Use)?
**A:** {{I worktree caricano solo i file tracciati, ignorando dipendenze in .gitignore (node_modules, venv). I container Dagger forniscono un ambiente di sviluppo completo isolato — preferibili quando agenti modificano dipendenze o stato di sistema.}}
**Difficoltà:** Intermedia

---

## Card 5 — Soglia agent overload
**Q:** Qual è la soglia oltre cui l'orchestrazione di agenti paralleli diventa controproducente?
**A:** {{La capacità umana va in overload oltre 7 agenti paralleli. Sweet spot: 3-4. Il vero collo di bottiglia non è l'esecuzione ma il carico della revisione dell'output (5 PR + 1 reviewer = coda).}}
**Difficoltà:** Base

---

## Card 6 — Sunset signal
**Q:** Cosa rivela il sunset di Vibe Kanban sul mercato dei wrapper di Claude Code?
**A:** {{Tool che solo wrappano la CLI di Claude Code muoiono quando Anthropic ship feature native (es. Agent Teams). Sopravvivono quelli che aggiungono UX durabile — visual review, multi-machine, integrazione issue tracker — non i pure worktree manager.}}
**Difficoltà:** Intermedia

---

## Card 7 — Costo orchestration overhead
**Q:** Quanto costa in token la coordination layer di un sistema multi-agent vs single-agent Claude Code?
**A:** {{Multi-agent consuma ~1.65x output tokens per task (1.03M vs 0.62M). Worker absorbe 70.6% del costo, coordination overhead ~9.8%. Steve Yegge (Gas Town) gira 3 account Claude Max paralleli ($60+/mese) per mantenere il ritmo.}}
**Difficoltà:** Avanzata

---

## Card 8 — Kanban-as-trigger pattern
**Q:** In cosa differisce il pattern *kanban-as-trigger* dalla classica interazione via chat?
**A:** {{L'interazione passa da sincrona ad asincrona. L'issue tracker funge da layer di orchestrazione e gli agenti producono direttamente Pull Request, eliminando la necessità di supervisione costante. Planning artifact e trigger artifact coincidono.}}
**Difficoltà:** Base
