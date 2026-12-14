---
title: "Google Stitch"
date: 2026-04-28
status: consolidated
domain: ai
subtopic: landscape
topic: "ai-tool"
tags: [ai/landscape, design]
source: "Claude Design MOC + sintesi"
source_url: ""
aliases: ["Google Stitch", "Stitch Google"]
related: ["[[claude-design]]", "[[figma-make]]", "[[Claude Design — Map of Content]]"]
flashcards: false
---

## Concetto

Google Stitch è lo strumento AI code-first di Google per la generazione di interfacce UI — il competitor enterprise diretto di Claude Design. Lanciato nel 2025, genera componenti React/Flutter da descrizioni testuali o mockup, con integrazione nativa nell'ecosistema Google (Workspace, Firebase, Material Design 3). A differenza di Claude Design che usa Artifacts eseguibili nel canvas, Stitch genera componenti esportabili direttamente nel progetto.

## Confronto con Claude Design

| Aspetto | Claude Design | Google Stitch |
|---------|--------------|--------------|
| Modello base | Claude Opus 4.7 | Gemini Ultra |
| Output | Artifact eseguibile (HTML/CSS/React) | Componenti React/Flutter esportabili |
| Design system | Agnostico | Material Design 3 integrato |
| Target | Designer, PM, non-tecnici | Developer Google ecosystem |
| Personalità | "Refreshingly blunt" | Corporate, collaborativo |
| Integrazione | Claude Code → Vercel | Firebase → Google Cloud |

## Vantaggio Stitch

Per progetti enterprise già nell'ecosistema Google (Firebase, GCP), Stitch riduce il friction dell'adozione. Material Design 3 out-of-the-box è uno standard riconosciuto. Il design system "semantic" di Stitch (DESIGN.md files) può essere referenziato direttamente da agenti AI.

## Limitazione per your-use-case

your-use-case usa Vercel + Claude Code — non Firebase. Il costo di switch a Stitch supererebbe il beneficio. Claude Design + Claude Code rimane lo stack naturale per il workflow attuale.

## Connected to

[[claude-design]] | [[figma-make]] | [[Claude Design — Map of Content]]
