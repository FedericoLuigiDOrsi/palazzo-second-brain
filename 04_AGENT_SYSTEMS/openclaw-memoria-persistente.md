---
title: "OpenClaw — Memoria Persistente"
date: 2026-05-05
status: consolidated
domain: ai
subtopic: claude
topic: "OpenClaw"
tags: [ai/claude, agent, memoria, openclaw]
source: "NotebookLM (31 fonti) + mem0.ai blog"
source_url: "https://mem0.ai/blog/adding-persistent-memory-to-local-ai-agents-with-mem0-openclaw-and-ollama"
aliases: ["openclaw memoria", "mem0 qdrant openclaw", "smart memory manager"]
related: ["[[openclaw]]", "[[openclaw-architettura]]", "[[mcp-model-context-protocol]]"]
flashcards: false
---

## Concetto

La memoria persistente di OpenClaw separa **contenuto** da **finestra di contesto**. I fatti rilevanti dell'utente (preferenze, vincoli, stile, decisioni) vivono in un database vettoriale fuori dal context window, e vengono iniettati nel prompt **solo quando semanticamente rilevanti** alla richiesta corrente. Questo elimina il problema del "ieri ti ho detto pytest, oggi usi unittest, ripartiamo da zero".

## Lo stack

| Strato | Tecnologia | Ruolo |
|--------|-----------|-------|
| Logica memoria | **Mem0 OSS** | Estrae fatti, decide cosa salvare/scartare |
| Database vettoriale | **Qdrant** o **sqlite-vec** | Storage persistente embeddings |
| Embeddings | **nomic-embed-text** (768 dim) | Vettorizza i fatti |
| LLM execution | **Ollama** (locale) o cloud | Genera + filtra |
| Storage Markdown | `MEMORY.md` + `memory/YYYY-MM-DD.md` | Fatti long-term human-readable |

OpenClaw self-hosted usa di default **sqlite-vec** in `~/.openclaw/memory/.sqlite` (zero infrastructure). Setup avanzati usano **Qdrant** per scaling.

## L'imbuto della memoria (SmartMemoryManager)

Senza filtro, il database si intasa di rumore ("Che ore sono?", "Cosa fa enumerate()?"). Soluzione: classificatore LLM leggero che separa basso/alto valore long-term.

```
INPUT GREZZO (messaggi conversazione)
        ↓
SmartMemoryManager (classifier LLM)
        ↓
   ┌────┴────┐
   ↓         ↓
SCARTA    CONSERVA
"enumerate()?"   "FastAPI service Nebula"
(valore basso)   (valore alto)
                  ↓
          Estrazione fatto
          Bypass <think> tag
          (se modello locale)
                  ↓
          nomic-embed-text → vettore
                  ↓
          Qdrant / sqlite-vec
          (storage permanente)
```

## Ricerca ibrida

Quando l'agente riceve una richiesta, il retrieval combina:
- **Similarità semantica vettoriale** → trova fatti con significato vicino
- **BM25 keyword matching** → cattura match esatti (nomi propri, termini tecnici)

I top-k vengono iniettati nel prompt prima dell'esecuzione skill. Niente flooding del context window.

## Ciclo di attivazione cognitiva

Esempio: utente scrive su Telegram "Crea `utils.py` con un retry decorator".

```
1. INTENT ROUTING
   OpenClaw classifica intento: write_code

2. RICERCA SEMANTICA
   Mem0 → Qdrant: "preferenze coding utente?"
   Restituisce: "Usa sempre type hints + pytest. Niente unittest."

3. INIEZIONE CONTESTO
   Fatti recuperati → injected nel system prompt

4. GENERAZIONE ISOLATA
   LLM scrive codice rispettando preferenze storiche
   utils.py viene creato nel Workspace
```

L'LLM non "ricorda" — ricorda il sistema di memoria che gli iniettatempre il contesto giusto al momento giusto.

## Fix critico — il problema `<think>` dei modelli locali

Modelli come Qwen3 avvolgono il ragionamento interno in tag `<think>...</think>`. Se il parser JSON non li intercetta, rompe l'estrazione strutturata e contamina il database con catene di ragionamento.
**Fix:** intercettare le chiamate API per **disabilitare la modalità think** durante l'estrazione di dati strutturati per la memoria.

## Lezioni apprese in produzione

| Errore | Fix |
|--------|-----|
| Burn $$ caricando 50k+ token di log a ogni riavvio | Caricamento selettivo + rotazione log ogni 7 giorni + distillazione long-term |
| Database vettoriale intasato di domande temporanee | SmartMemoryManager classifier prima del salvataggio |
| Catene `<think>` salvate come fatti | Bypass prefisso `<think>` nei modelli locali |

## Perché conta per [USER]

Per il [[obsidian-architettura-vault]]: la memoria di OpenClaw può integrarsi col vault. I fatti di alto valore (preferenze coding, regole your-use-case, stile scrittura) possono vivere sia in Markdown del vault sia indicizzati semanticamente. Stesso paradigma del Second Brain, automatizzato.

Per [[marketplace-prompt-engineering]]: il SmartMemoryManager è la soluzione concettuale al problema del "agente che riparte da zero" — applicabile anche a workflow n8n persistenti su Airtable.

## Connected to

[[openclaw]] | [[openclaw-architettura]] | [[mcp-model-context-protocol]]
