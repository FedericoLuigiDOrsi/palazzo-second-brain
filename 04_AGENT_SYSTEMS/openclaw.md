---
title: "OpenClaw"
date: 2026-05-05
status: consolidated
domain: ai
subtopic: claude
topic: "OpenClaw"
tags: [ai/claude, agent, openclaw, automazione]
source: "NotebookLM (31 fonti) + openclaw.ai"
source_url: "https://openclaw.ai/"
aliases: ["openclaw", "open claw", "clawdbot", "moltbot"]
related: ["[[openclaw-architettura]]", "[[openclaw-memoria-persistente]]", "[[openclaw-skill-system]]", "[[openclaw-vs-mcp-vs-n8n]]", "[[openclaw-obsidian-integration]]", "[[mcp-model-context-protocol]]"]
flashcards: false
---

## Concetto

OpenClaw è un **gateway self-hosted** che funge da sistema operativo per agenti AI personali. Vive sulla macchina dell'utente (Mac/Win/Linux/Raspberry Pi) e agisce attraverso le app di messaggistica già in uso (WhatsApp, Telegram, Slack, Signal, iMessage). A differenza di un chatbot reattivo, OpenClaw ha **memoria persistente**, opera in background tramite cron job ("heartbeat"), e può eseguire azioni concrete: leggere/scrivere file, controllare il browser, chiamare API, gestire email. Creato da Peter Steinberger.

## Perché esiste — il problema dell'amnesia AI

I chatbot tradizionali sono stateless: ogni sessione riparte da zero. Le istruzioni in `PREFERENCES.md` vengono ignorate, il contesto si compatta, le preferenze si perdono. OpenClaw risolve spostando i fatti **fuori dalla finestra di contesto** in un livello di memoria semantica persistente (Mem0 + sqlite-vec/Qdrant), così l'agente impara stile, preferenze e vincoli nel tempo.

## I 4 quadranti dell'architettura

| Quadrante | Componente | Funzione |
|-----------|------------|----------|
| 🟢 Interfaccia | Channel Adapters | WhatsApp, Telegram, Slack, terminale |
| 🟢 Cognizione | LLM (Claude/GPT/Ollama locale) | Cervello che ragiona |
| 🟢 Azione | Workspace + MCP + API | Dove l'agente esegue |
| 🟢 Memoria | Mem0 OSS + sqlite-vec/Qdrant | Libreria semantica permanente |

Tutto orchestrato da un **Gateway centrale** (vedi [[openclaw-architettura]]).

## Cosa fa concretamente — 10 casi documentati 2026

| Caso | Metrica chiave |
|------|----------------|
| Newsletter (200+ fonti) | 6-8h → 30 min |
| CRM B2B (12 sales) | 24h di lavoro/giorno recuperate, +35% accuracy pipeline |
| Revisione contratti legali | 3h → 40 min per contratto |
| Triage ticket support | First response 4h → 22 min |
| Recruiting (40 ing/quarter) | Time-to-first-call 9 giorni → 48h |
| Audit finanze personali | $4.200/anno SaaS recuperati in 1 mese |
| Cold outreach iper-personalizzato | Reply rate 12% (3× media) |
| OCR fatture e-commerce | 20h → 5h/mese contabilità |
| Verbali meeting | Task completion 60% → 85% |
| Preventivi PDF (giardiniere) | Da foto Telegram → PDF LaTeX 14-32 pag in 20 min |

## Hardware — la realtà operativa

**Mac Mini M4 / Studio** è il consigliato (no VPS cloud):
- Accesso nativo iMessage / Calendari / Reminders
- IP residenziale → elude filtri anti-bot di Reddit/X/Zillow
- ~10W consumo idle, supporta LLM locali potenti
- Zero porte pubbliche esposte

VPS cloud sconsigliato: gli IP datacenter vengono sistematicamente bloccati dai siti che l'agente deve scrapare.

## Sicurezza — la "Lethal Trifecta"

Il rischio combinato di: **browser AI + accesso email/banca + sito web non attendibile** può portare a prompt injection distruttiva ("cancella tutti i file"). Mitigazione: `agents.defaults.sandbox.mode: non-main` → tutti i comandi non essenziali girano in container Docker effimeri isolati. Vedi [[openclaw-architettura]] per il modello sessioni.

## Perché è importante per [USER]

Tre angoli di interesse diretto:
1. **Second Brain** — l'agente può leggere/scrivere il vault Obsidian (vedi [[openclaw-obsidian-integration]])
2. **your-use-case operations** — life-admin agent applicato a sourcing, monitoraggio your-marketplace, scraping your-auction-site, triage email cliente
3. **Confronto strategico** con [[n8n]] e [[mcp-model-context-protocol]] — tre paradigmi sovrapposti per problemi diversi (vedi [[openclaw-vs-mcp-vs-n8n]])

## Lezioni apprese (3 mesi di produzione documentati)

| Errore | Lezione |
|--------|---------|
| Ban da repo OSS perché PR description "troppo perfetta" | Inserire imperfezione intenzionale e tono umano in `SOUL.md` |
| 18 giorni di inattività per bug `.ends` vs `.endswith()` | Mai fidarsi di codice vibe-coded senza unit test + watchdog |
| Burn budget API caricando 50k+ token di log a ogni riavvio | Caricamento selettivo, rotazione log ogni 7 giorni, distillazione in memoria |

## Connected to

[[openclaw-architettura]] | [[openclaw-memoria-persistente]] | [[openclaw-skill-system]] | [[openclaw-vs-mcp-vs-n8n]] | [[openclaw-obsidian-integration]] | [[mcp-model-context-protocol]] | [[multi-agent-systems]] | [[byoa]]
