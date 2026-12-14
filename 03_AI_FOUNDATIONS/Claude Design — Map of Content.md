---
title: "Claude Design — Map of Content"
date: 2026-04-28
status: new
domain: ai
subtopic: claude
topic: "Claude Design"
tags: [ai/claude, design, claude, anthropic, moc]
related: ["[[AI — Map of Content]]", "[[claude-design]]", "[[web-animation-design-tools]]"]
---

# MOC: Claude Design
*Ultimo aggiornamento: 2026-04-28*

---

## Nota principale

- [[claude-design]] — Nota completa: architettura, workflow, output, competitor, limiti, bug, pro-tip, casi d'uso reali

---

## Mappa dei contenuti interni

### Cos'è e come funziona
- Lanciato il 17 aprile 2026 da Anthropic Labs — modello Claude Opus 4.7
- Approccio **code-first** (non pixel-first): genera HTML/CSS/React, non specifiche visive
- Gli output si chiamano **Artifacts** — oggetti vivi eseguibili nel canvas
- Personalità **"refreshingly blunt"** — contesta scelte estetiche deboli
- → [[claude-design#Concetto]]

### Interfaccia e workflow
- Layout doppio pannello: Chat (sinistra) + Canvas interattivo (destra)
- **5 step**: Onboarding → Prima bozza (45-90s) → Iterazione → Collaborazione → Export
- 4 strumenti di iterazione: Chat globale, Inline comments, Custom sliders (zero token), Modifica diretta testo
- **Versioning**: salva checkpoint + esplora direzione alternativa
- → [[claude-design#Workflow dettagliato (5 step)]]

### Design System Ingestion
- Ingestione da: GitHub (codebase), Figma, documentazione brand, file XLSX/CSV
- ⚠️ Monorepo: collegare solo `/src/styles` o `/src/components` — interi repo causano timeout
- **Pro-tip**: chiedere "Cosa hai estratto dal mio design system?" prima di generare
- → [[claude-design#Ingestione Design System]]

### Output e casi d'uso
- Prototipi interattivi, Slide/Pitch Deck, Landing page, Dashboard B2B, Video animati (HTML)
- **7 casi documentati** + 1 fallimento (HUD fantascientifici)
- Dashboard popolate con dati reali da XLSX/CSV — no Lorem Ipsum
- ❌ Non fa: vettoriale, generazione immagini AI, fotoritocco, MP4 nativo
- → [[claude-design#Tipologie di output]] | [[claude-design#Casi d'uso reali (esempi documentati)]]

### Pipeline ecosistema Anthropic
- `Claude Design → [Handoff via MCP] → Claude Code → Codebase produzione`
- Handoff step: `Share` → `Hand off to Claude Code` → terminale VS Code/Cursor
- → [[claude-design#Pipeline Design → Code (ecosistema Anthropic)]]

### Competitor e posizionamento
| Tool | Quando usarlo |
|------|--------------|
| **Claude Design** | Zero → prima bozza, fondatori/dev, code-first |
| **Figma** | Design system maturi, pixel-perfect, team designer |
| **Figma Make** | Già in Figma, workflow consolidati |
| **v0** | Componenti React specifici per produzione |
| **Lovable** | App full-stack con backend/database |
| **Google Stitch** | Enterprise, Open Standards, Google Cloud |
| **Canva** | Marketing, grafiche social, fotoritocco |

- → [[claude-design#Posizionamento vs competitor]]

### Limiti e bug noti
- Budget **Pro**: esauribile in 2 ore | **Max**: 30-60 min con design system complessi
- 14 slide = **32%** del limite Pro settimanale
- **Raccomandazione piano**: Max/Team per uso professionale. Pro solo per mockup occasionali
- Bug: Split-fork (invalid token), Monorepo timeout, Inline spariscono, Full View obbligatorio, Drift tipografia Anima
- Pixel-perfect: **80-90%** (non totale)
- → [[claude-design#Limiti e criticità]]

### Strategia token
- Opus 4.7 → struttura iniziale e ragionamento complesso
- Sonnet → micro-iterazioni e correzioni testo
- Gratis: slider laterali, modifica diretta testo
- → [[claude-design#Workflow dettagliato (5 step)]]

### Round-trip professionale (AI Orchestrator)
1. **Exploration** (Claude Design) — V1 da prompt in 45-90s
2. **Refinement** (Figma via Anima) — export HTML → import Figma. Stima: 15-20 min per correggere typography drift
3. **Production** (Claude Code via MCP) — codice nel repository Git

**Skill chiave 2026**: il **Taste** — sapere *quando* usare Claude e *quando* Figma. Non si delega, richiede giudizio.

---

## Fonti

- [[claude-design-sources]] — 24 fonti filtrate con scoring ADRF, organizzate per NotebookLM

---

## Connessioni con altri topic

- [[AI — Map of Content]] — ecosistema AI più ampio
- [[web-animation-design-tools]] — librerie frontend correlate (Framer Motion, shadcn/ui, Swiper.js)
- °MCP-Model-Context-Protocol — protocollo usato nell'handoff Claude Design → Claude Code

---

## Da approfondire

- [[mcp-model-context-protocol]] — protocollo Anthropic per connettere LLM a tool esterni
- [[claude-code]] — CLI agente AI, destinatario dell'handoff da Claude Design
- [[google-stitch]] — competitor Google, pixel-first, Material Design 3, ecosistema Firebase
- [[figma-make]] — competitor Figma, parte da file Figma, alta fedeltà ma lenta iterazione

---

## Segnale strategico

**Jenny Wen (Anthropic leadership)** suggerisce ai designer di evolversi verso PM o Ingegneri. Claude Design non è pensato per il designer classico — è pensato per permettere a figure non tecniche di generare boilerplate visuale. Chi non sa orchestrare la pipeline rischia di diventare "AI Hand-holder" invece di AI Orchestrator.
