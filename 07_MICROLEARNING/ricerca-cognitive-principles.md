---
title: "Principi Cognitivi — Research Prompt System"
date: 2026-05-08
status: consolidated
domain: learning
topic: "research methodology"
tags: [learning, ai, research, cognitive-science, workflow]
source: "Second Brain Agent — Design Session 2026-05-08"
source_url: ""
related: ["[[ricerca-fonti-prompts]]", "[[pipeline-ricerca-fonti]]", "[[spaced-repetition-science]]"]
flashcards: false
---

# Principi Cognitivi — Research Prompt System

Documento companion per `ricerca-fonti-prompts.md`. Spiega *perché* il sistema è costruito così — utile per modificarlo o estenderlo nel tempo. Non è un documento operativo.

---

## Perché due livelli

Il Fast Layer (A/B/C/D) è organizzato per **tipo di fonte** (GitHub, Reddit, YouTube, Paper). È efficiente per costruire dataset da portare in NotebookLM, ma non risolve il problema dei report ripetitivi: Perplexity non sa cosa hai già studiato e parte da zero ogni volta.

Il Synthesis Layer (E/F/G) è organizzato per **obiettivo cognitivo**. Ogni prompt fa una cosa precisa — non "dove cercare" ma "cosa imparare". Il vault injection aggiunge il contesto del livello noto, forzando Perplexity a partire da dove sei arrivato.

I due livelli coesistono: fast quando vuoi il dataset, synthesis quando vuoi profondità o sintesi diretta.

---

## Fast Layer — logica design

A/B/C/D rimangono invariati per due motivi:
1. Funzionano bene per il loro scopo (retrieval multi-segnale per NotebookLM)
2. Aggiungere vault injection ai prompt URL-only non porta valore: il valore del context è nella sintesi, non nel retrieval grezzo

---

## Synthesis Layer — principi applicati

### Prompt E — Metacognitive framing + Elaborative interrogation

**Metacognitive framing**: il prompt chiede esplicitamente a Perplexity di dichiarare cosa non sa ("flag low-confidence claims") e di non coprire il già noto (VAULT CONTEXT). Questo riduce il rumore da informazioni già consolidate e sposta l'attenzione sui bordi incerti della conoscenza — dove l'apprendimento è più denso.

**Elaborative interrogation**: invece di chiedere "cos'è X", il prompt forza risposte a "perché X funziona", "cosa cambia il risultato", "cosa lo rompe". Questa struttura attiva elaborazione più profonda nel lettore (Dunlosky et al., 2013) e produce output più informativi da Perplexity perché la domanda è più vincolata.

La struttura in 5 sezioni (mechanism, variables, failure, current state, open questions) non è arbitraria: mappa i 5 tipi di conoscenza che rendono un concetto realmente utilizzabile in pratica.

### Prompt F — Desirable Difficulties + Contrastive retrieval

**Desirable difficulties** (Bjork, 1994): le condizioni che rallentano l'acquisizione apparente migliorano la ritenzione reale. Applicato ai prompt: cercare attivamente failure cases e critiche pratiche è più faticoso che cercare spiegazioni standard, ma produce conoscenza più robusta. Chi sa solo come funziona X è fragile; chi sa anche quando X fallisce è operativo.

**Contrastive retrieval**: il prompt chiede esplicitamente fonti che contraddicono o limitano il consenso. Questo combatte il bias di conferma nella ricerca (cerchiamo naturalmente fonti che confermano ciò che già crediamo) e produce un dataset più bilanciato per NotebookLM.

### Prompt G — Transfer-appropriate processing

**Transfer-appropriate processing** (Morris et al., 1977): la conoscenza acquisita in un contesto specifico è più facilmente trasferibile a situazioni simili a quel contesto. Applicato: chiedere fonti sull'applicazione di X *in* your-use-case/n8n/SaaS produce output direttamente utilizzabili, non conoscenza astratta da tradurre manualmente.

Il `[CONTEXT]` auto-fill riduce l'attrito: l'agente riconosce automaticamente il dominio operativo dal topic e non richiede input manuale.

---

## Vault Injection Engine — logica di level classification

Il level classification usa 4 livelli, non booleano (so / non so), perché il livello di conoscenza determina il tipo di injection ottimale:

| Level | Injection strategy | Perché |
|---|---|---|
| `no prior knowledge` | Solo "Focus beyond: [topic]" | Non c'è base da ancorare — Perplexity parte da zero come sempre |
| `surface familiarity` | "I have surface familiarity. Known: [X]. Focus beyond: [X]." | Ancora il contesto base, evita ridondanze minori |
| `working knowledge` | Come sopra + concetti più specifici da gap | Il livello è sufficiente per escludere fondamentali |
| `solid understanding` | Come sopra + "Skip introductory material. Assume practitioner-level baseline." | Istruzione esplicita a saltare tutto il 101 |

La soglia `≥ 3 wikilink` per `solid understanding` è un proxy di consolidamento: una nota con molti collegamenti è stata integrata nel sistema di conoscenza, non solo salvata.

---

## Come calibrare i template nel tempo

I template E/F/G sono punti di partenza, non regole fisse. Segnali che indicano una calibrazione:

- **E restituisce ancora troppo noto**: aumenta la specificità del VAULT CONTEXT (più concetti in "Known", gap più precisi)
- **F restituisce troppo poco** (poche fonti critiche): topic probabilmente giovane o ben consolidato — considera di usare B (Community) invece
- **G non trova fonti specifiche per [CONTEXT]**: il contesto è troppo di nicchia — allarga a un contesto adiacente (es. da "your-use-case" a "vintage resale" a "secondhand e-commerce")
- **Level classification errata**: aggiorna manualmente lo `status` e i wikilink della nota nel vault prima di rigenerare

Per aggiornare i pesi ADRF: usa il comando `calibrate` nel Second Brain Agent.

---

## Connected to

[[ricerca-fonti-prompts]] | [[pipeline-ricerca-fonti]] | [[spaced-repetition-science]] | [[claude-deep-research-workflows]]
