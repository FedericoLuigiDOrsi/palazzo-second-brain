---
title: "Figma Make"
date: 2026-04-28
status: consolidated
domain: ai
subtopic: landscape
topic: "ai-tool"
tags: [ai/landscape, design]
source: "Claude Design MOC + sintesi"
source_url: ""
aliases: ["Figma Make", "Figma AI"]
related: ["[[claude-design]]", "[[google-stitch]]", "[[Claude Design — Map of Content]]"]
flashcards: false
---

## Concetto

Figma Make è la funzionalità AI code-generation integrata direttamente in Figma — converte design Figma in codice React/HTML/CSS funzionante tramite AI. Il flusso è pixel-first (si parte dal design visuale in Figma) al contrario di Claude Design e Stitch che sono code-first. Figma Make analizza layer, componenti, e auto-layout del file Figma e genera codice corrispondente.

## Confronto con Claude Design

| Aspetto | Figma Make | Claude Design |
|---------|-----------|--------------|
| Punto di partenza | File Figma (pixel-first) | Prompt testuale (code-first) |
| Output | React/HTML dal design | Artifact eseguibile nel canvas |
| Fedeltà al design | Alta (parte dai layer esistenti) | Media (interpreta l'intenzione) |
| Workflow | Design → Code | Prompt → Prototipo → Handoff |
| Target | Designer con workflow Figma esistente | Team senza file Figma |
| Iterazione | Lenta (modifica in Figma, rigenera) | Rapida (modifica prompt, rigenera) |

## Quando ha senso

Figma Make ha senso quando: (a) esiste già un design system dettagliato in Figma, (b) il team è design-led con Figma come source of truth, (c) la fedeltà pixel-perfect al design è prioritaria rispetto alla velocità.

## Limitazione

Figma Make produce codice che rispecchia esattamente il design — inclusi i suoi difetti. Un design Figma con spacing inconsistente genera codice con spacing inconsistente. Claude Design invece interpreta l'intenzione e può migliorarla. Per prototyping rapido senza design system consolidato, Claude Design vince.

## Rilevanza per your-use-case

Nessun file Figma consolidato in your-use-case → Figma Make non è rilevante nel workflow attuale. Claude Design + Claude Code rimane lo stack principale.

## Connected to

[[claude-design]] | [[google-stitch]] | [[Claude Design — Map of Content]]
