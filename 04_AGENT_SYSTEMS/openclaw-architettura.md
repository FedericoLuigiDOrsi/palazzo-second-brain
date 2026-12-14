---
title: "OpenClaw — Architettura"
date: 2026-05-05
status: consolidated
domain: ai
subtopic: claude
topic: "OpenClaw"
tags: [ai/claude, agent, openclaw, architettura]
source: "NotebookLM (31 fonti)"
source_url: "https://docs.openclaw.ai"
aliases: ["openclaw architettura", "openclaw gateway", "openclaw hub-and-spoke"]
related: ["[[openclaw]]", "[[openclaw-memoria-persistente]]", "[[openclaw-skill-system]]", "[[mcp-model-context-protocol]]"]
flashcards: false
---

## Concetto

OpenClaw usa un'architettura **hub-and-spoke event-driven** che separa nettamente il livello di interfaccia (ingresso messaggi) dal motore di esecuzione (l'agente). Il **Gateway** è il piano di controllo centrale e l'unica fonte di verità — riceve da N canali di messaggistica, instrada per sessione, gestisce policy e log. Tutto il flusso è validato tramite schemi JSON sui frame WebSocket.

## I 6 componenti

### 1. Channel Adapters
Livello di contatto con WhatsApp/Telegram/Slack/iMessage/terminale.
Responsabilità: ricevere messaggi, autenticazione, parsing in formato unificato, controllo allowlist o codici di pairing, formattazione output rispettando i limiti della singola app.

### 2. Gateway + Message Router
Cuore del sistema. Riceve da Channel Adapters, instrada a sessione+agente corretti, valida frame WebSocket via JSON schema, mantiene il log degli eventi.

### 3. Sessions (security boundaries)
Ogni sessione è un **perimetro di sicurezza isolato** con permessi propri:
- `main` → operatore proprietario (privilegi pieni sul host)
- `dm` / `group` → utenti esterni (sandbox Docker forzato)

Anti-corruzione stato: comandi di una sessione vengono prelevati da una **Command Queue** ed elaborati **uno alla volta**. I dati di sessione sono log append-only su disco, compattati periodicamente.

### 4. Memoria persistente
Doppio strato:
- **Markdown** per fatti long-term (`MEMORY.md`, `memory/YYYY-MM-DD.md`)
- **SQLite locale** in `~/.openclaw/memory/.sqlite` con estensione `sqlite-vec` per ricerca vettoriale

Ricerca **ibrida**: similarità semantica vettoriale + BM25 keyword matching. Inietta solo fatti rilevanti nel prompt (no context overload). Dettaglio in [[openclaw-memoria-persistente]].

### 5. Agent Runtime
Ambiente di elaborazione che dialoga con l'LLM (Claude/GPT/Gemini/locale via Ollama).
Esegue il **Context Assembly**:
- cronologia recente sessione
- regole da file istruzione (`AGENTS.md`, `SOUL.md`)
- fatti dalla memoria persistente
- elenco compatto skill disponibili (XML, no contenuto)

### 6. Skills & Tools
Le skill sono **moduli prompt** (cartelle con `SKILL.md` + YAML metadata). Vedi [[openclaw-skill-system]].

## Flusso end-to-end (loop ReAct)

```
1. INGESTION
   WhatsApp message → Channel Adapter → normalizza

2. ACCESS CONTROL & ROUTING
   Gateway verifica permessi → coda della Sessione corretta

3. CONTEXT ASSEMBLY
   Agent Runtime costruisce prompt:
   - history sessione + AGENTS.md/SOUL.md
   - query memoria persistente
   - lista skill disponibili (XML compatto)

4. MODELLO + STRUMENTI (loop ReAct)
   - LLM ragiona → emette tool call
   - Agent Runtime intercetta → esegue (host o sandbox Docker)
   - risultato rientra nel contesto → LLM decide step successivo
   - loop fino a completamento

5. DELIVERY + SAVE
   Gateway → Channel Adapter → user
   Stato salvato su log della sessione (append-only)
```

## Sandbox Docker (Lethal Trifecta defense)

La combinazione **browser AI + accesso email/banca + sito non attendibile** apre a prompt injection distruttiva (es: pagina malevola che istruisce "cancella tutti i file"). Difesa:
- Default: `agents.defaults.sandbox.mode: non-main`
- Tutti i comandi delle sessioni `dm`/`group` girano in container Docker effimero
- Permessi limitati: agente legge/scrive solo nel Workspace isolato
- `Deny: browser, gateway` se tenta di accedere a file critici dell'host

Solo la sessione `main` (proprietario) ha accesso diretto al filesystem host.

## Perché conta vs MCP nativo

MCP è un protocollo. OpenClaw è uno **strato di orchestrazione sopra MCP** che aggiunge: sessioni come security boundaries, command queue per evitare corruzione stato concorrente, memoria persistente cross-sessione, channel adapters multi-messaging. MCP risolve il "come parlare ai tool", OpenClaw risolve il "come ospitare un agente persistente che usa quei tool". Confronto in [[openclaw-vs-mcp-vs-n8n]].

## Connected to

[[openclaw]] | [[openclaw-memoria-persistente]] | [[openclaw-skill-system]] | [[mcp-model-context-protocol]]
