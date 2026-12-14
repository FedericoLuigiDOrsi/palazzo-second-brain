---
title: "Flashcard: Visual & 3D Agent Workspaces 2026"
date: 2026-05-09
status: new
domain: ai
subtopic: agenti
topic: "visual agent workspace"
tags: [ai/agenti, flashcards, pixel-art, generative-agents, mcp]
source: "Reference/visual-agent-workspaces-2026"
flashcards: true
related: ["[[visual-agent-workspaces-2026]]"]
---

# Flashcard: Visual & 3D Agent Workspaces 2026

> 8 card derivate dal NotebookLM Q4 + Reference review. Citation Habbo corretta rispetto al draft originale.

---

## Card 1 — Architettura Generative Agents
**Q:** Quali sono i 3 componenti dell'architettura Generative Agents di Park et al. (Stanford 2023) e cosa accade in ablation se ne togli uno?
**A:** {{Observation, Planning, Reflection. Senza Reflection gli agenti non sintetizzano i ricordi (no long-term planning). Senza Planning i comportamenti diventano puramente reattivi. Senza Observation niente situated awareness. Tutti e 3 contribuiscono criticamente alla credibilità.}}
**Difficoltà:** Intermedia

---

## Card 2 — Scaling delle simulazioni
**Q:** Come scalano e cosa studiano Smallville, Project Sid, OASIS?
**A:** {{Smallville = 25 agenti per credibilità individuale e small-group emergence (Valentine's Day party). Project Sid = 30→500 agenti Minecraft per civiltà, leggi votate, propagazione religioni (Pastafarianesimo). OASIS = 1M agenti per dinamiche social media (polarizzazione, viral spread). Sono problemi di ricerca diversi, non scaling lineare.}}
**Difficoltà:** Avanzata

---

## Card 3 — Bridge tecnico claude-office
**Q:** Come fanno claude-office, AgentOffice e simili a collegare Claude Code agli avatar pixel-art?
**A:** {{Agiscono come osservatori silenziosi: leggono i file di log JSONL (transcript) generati da Claude Code in tempo reale, usandoli come trigger per aggiornare stato e animazioni degli sprite frontend. Non modificano Claude Code, lo "guardano" via WebSocket bridge.}}
**Difficoltà:** Intermedia

---

## Card 4 — Pattern Habbo MCP
**Q:** Come il pattern Habbo Emulator MCP (Tijmen de Jong) trasforma MCP nel ponte tra agenti AI e mondo virtuale?
**A:** {{L'MCP server `habbo-mcp` (Node.js/TypeScript) comunica con l'emulatore Arcturus tramite RCON e gestisce dati su MariaDB. Espone tool MCP standard (deploy_bot, talk_bot) chiamabili da qualsiasi client compatibile (Claude Code, Cursor, Zed). Il mondo virtuale Habbo diventa interfaccia universale.}}
**Difficoltà:** Avanzata

---

## Card 5 — Spatial UI vs list UI
**Q:** Cosa indica la UX research sul confronto tra interfacce spaziali e liste per coding agent?
**A:** {{Le UI a lista restano standard ma le mappe spaziali riducono il carico cognitivo permettendo monitoring "a colpo d'occhio" del workload. Il valore funzionale emerge sopra le 3-5 sessioni parallele — sotto, è solo intrattenimento. Avatar naturali sfruttano social-cognitive processes innati.}}
**Difficoltà:** Base

---

## Card 6 — Emergence sociale verificata
**Q:** Quali fenomeni di emergence sono stati documentati in Smallville e Project Sid?
**A:** {{Smallville: agenti hanno coordinato autonomamente un Valentine's Day party da single seed (un agente vuole organizzarlo) → diffusione inviti, formazione coppie, arrivo coordinato in 2 giorni simulati. Project Sid: propagazione di Pastafarianesimo, voto democratico per modificare leggi sulla tassazione, identità culturali distinte per village.}}
**Difficoltà:** Base

---

## Card 7 — Differenza 25 vs 1M agenti
**Q:** Perché la differenza tra 25 agenti (Smallville) e 1 milione (OASIS) cambia radicalmente il limite di scaling?
**A:** {{Con 25 si studia credibilità individuale e relazioni 1:1 in sandbox controllato. Con 1M (OASIS) l'attenzione si sposta su polarizzazione di gruppo e propagazione virale dell'informazione su scala "comparabile a piattaforme reali". Sono problemi di ricerca diversi — non basta moltiplicare, cambia il framework di analisi.}}
**Difficoltà:** Avanzata

---

## Card 8 — Novelty trap
**Q:** Qual è il rischio di "novelty trap" nella visualizzazione 3D/pixel-art del coding work?
**A:** {{La visualizzazione RPG diventa solo estetica se non risolve il problema pratico di scalare oltre 3 terminal tab paralleli. Sotto questa soglia aggiunge solo overhead. Aggravanti: uncanny valley se avatar troppo realistici, computer-use cap (12-22% success WebArena), step inutili tipo "camminare virtualmente per un comando keystroke".}}
**Difficoltà:** Intermedia
