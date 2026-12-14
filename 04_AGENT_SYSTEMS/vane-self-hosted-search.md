---
title: "Vane — AI Answering Engine Self-Hosted"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: mcp
topic: "self-hosted search e RAG"
tags: [ai/mcp, vane, self-hosted, rag, da-approfondire]
source: "GitHub ItzCrazyKns/Vane (README + docs/API/SEARCH.md), v1.12.2 aprile 2026"
source_url: "https://github.com/ItzCrazyKns/Vane"
aliases: ["Vane", "Perplexica", "Perplexica rebrand", "Vane AI"]
related: ["[[pipeline-ricerca-fonti]]", "[[n8n]]", "[[claude-deep-research-workflows]]", "[[mcp-model-context-protocol]]", "[[AI — Map of Content]]"]
flashcards: false
---

# Vane — AI Answering Engine Self-Hosted

## Concetto

Vane è un *answering engine* in stile Perplexity ma self-hosted: prende una query, interroga il web via SearxNG (metasearch open-source), passa i risultati in un LLM con embedding per il riranking, e restituisce risposta sintetizzata + fonti. È il rebrand del progetto Perplexica (stesso autore, stessa codebase). 34.2k stars, MIT, sviluppo attivo. Oltre alla ricerca web supporta upload di documenti (PDF, testo, immagini) per fare RAG locale — funzione stile NotebookLM su file caricati dall'utente.

## Perché è importante

Per il mio sistema attuale, Vane potenzialmente sostituisce due tool a pagamento o con limiti: Perplexity (costo per query Sonar API) e NotebookLM (cap a 30 fonti per notebook nel free tier). In più, espone un endpoint HTTP che rende possibile chiamarlo da n8n come motore di retrieval interno — utile per workflow your-use-case che oggi dipendono da API esterne.

## Come si applica

Il punto di applicazione concreto è il [[pipeline-ricerca-fonti|workflow ADRF]]: oggi i prompt Perplexity producono lista di link → score → handoff NotebookLM. Vane si infilerebbe come step alternativo a entrambi i tool, mantenendo il framework di scoring ma cambiando motore. Da testare se la qualità di sintesi regge sui topic di nicchia your-use-case (archive fashion, military, workwear) dove l'indice proprietario di Perplexity ha un vantaggio reale.

## Architettura

**Stack**: Next.js + TypeScript per UI e backend, Drizzle ORM per persistenza, Tailwind per styling, Docker per deploy. SearxNG bundled di default nell'immagine `latest`, oppure esterno con immagine `slim-latest`.

**Data flow**:
```
Query utente
  → SearxNG (web search multi-engine: Google, Bing, DuckDuckGo, Reddit, ArXiv, ecc.)
  → Embedding del contenuto recuperato
  → Riranking per similarity rispetto alla query
  → LLM di sintesi (Ollama / OpenAI / Claude / Gemini / Groq)
  → Risposta + citazioni
```

**Search modes**: Speed / Balanced / Quality. La differenza interna non è documentata ma l'effetto pratico è: Speed = meno fonti recuperate, sintesi rapida. Quality = più fonti, deeper retrieval, latenza maggiore. Da verificare empiricamente quanto cambi davvero.

**Document upload (RAG locale)**: caricamento PDF/testo/immagini direttamente via UI, nessun limite documentato sulla taglia file. La sintesi avviene fondendo contesto documentale + risultati web (se la modalità search lo prevede).

## API per integrazione n8n

Due endpoint pubblici, entrambi su `localhost:3000`:

- `GET /api/providers` → lista provider attivi e modelli disponibili (chat + embedding)
- `POST /api/search` → query con body JSON che specifica modello, embedding, sources (`web`, `academic`, `discussions`), optimizationMode, e opzionale streaming via SSE

Questo significa che da [[n8n]] basta un nodo HTTP Request per consumare Vane. Pattern: webhook trigger → HTTP Request a `/api/search` → Airtable/Notion. Nessuna autenticazione nativa al momento (in roadmap) — quindi se esposto su VPS richiede reverse proxy con auth, oppure restare su rete privata.

## Deploy options

**A. Mac locale (Docker Desktop)** — `docker run -d -p 3000:3000 -v vane-data:/home/vane/data itzcrazykns1337/vane:latest`. Adatto per uso personale singolo, ma consuma RAM se gira anche Ollama in parallelo.

**B. VPS esistente** (`203.0.113.10`, già usato per n8n) — stesso comando Docker, accesso da qualunque dispositivo. Richiede però reverse proxy + auth basic o auth0 per non lasciare un endpoint aperto, e costo RAM aggiuntivo se l'LLM è locale.

**C. Hybrid (Vane su VPS + LLM cloud)** — Vane fa retrieval e RAG, ma chiama Claude/Groq via API per sintesi. RAM bassa, qualità alta, costo per query proporzionale al modello scelto.

## Applicabilità — analisi onesta

**Use case A — sostituire Perplexity per ridurre costi**

Se uso Vane in modalità full-local (Ollama Llama3 70B), elimino il costo per query ma perdo l'indice Perplexity. Su topic mainstream la qualità è accettabile, su archive fashion/niche peggiora visibilmente perché SearxNG aggrega motori generalisti senza signal proprietario. **Verdict provvisorio**: ha senso solo per query *esplorative ad alto volume* dove sto bruciando soldi su Perplexity per output mediocre. Per ricerche premium (decisioni di sourcing, validazione mercato), Perplexity Sonar resta superiore.

**Use case B — superare il limite 30 fonti NotebookLM**

Qui il match è molto più diretto. Carico PDF / report / pagine web di interesse, faccio query mirate sul corpus locale. Niente limiti di numero fonti, niente quote giornaliere. **Trade-off**: la qualità di sintesi di NotebookLM (Gemini Pro 2.x) resta superiore a Llama3 70B locale o Mixtral. Ma per esplorazione su corpus grande (es. 100+ articoli su trend del resale), la quantità di contesto vince.

**Use case E — capire lo strumento**

Scopo legittimo. Il modo più rapido è `docker run` locale, fare 5 query reali sul mio dominio, e decidere. Niente VPS, niente integrazione n8n in prima battuta — costo del test è 30 min e lo posso uccidere con `docker rm`.

## Confronto con il sistema attuale

|                   | Perplexity Sonar | NotebookLM | Vane local | Vane + Claude API |
|-------------------|------------------|------------|------------|-------------------|
| Costo per query   | medio-alto       | gratis (cap 30) | zero  | basso             |
| Qualità sintesi   | alta             | molto alta | media      | alta              |
| Privacy           | bassa            | bassa      | massima    | parziale          |
| Limite fonti      | nessuno          | 30/notebook | nessuno   | nessuno           |
| Integrazione n8n  | sì (API)         | via MCP CLI | sì (API)  | sì (API)          |
| Tempo setup       | zero             | zero       | 30 min     | 30 min + key      |

## Open questions (da testare prima di adottare)

1. Qual è la differenza misurabile fra Speed/Balanced/Quality mode su una query reale del mio dominio?
2. Su un PDF di 200 pagine, quanto è accurato il retrieval rispetto a NotebookLM?
3. La modalità slim (SearxNG esterno) permette di puntare a un'istanza SearxNG pubblica affidabile, o serve self-hostarla? Quanto costa in setup?
4. Quanto consuma in RAM Vane + Ollama 70B in parallelo sul mio Mac?
5. L'endpoint `/api/search` regge chiamate concorrenti da n8n batch (es. 50 query in parallelo) o si serializza?

## Decisione di applicabilità

**Non integrare nel sistema oggi.** Tre motivi:

1. Il flusso ADRF + NotebookLM funziona già — sostituirlo senza un benchmark è cambio per cambio.
2. Le 5 open question sopra sono critiche e nessuna è risolvibile leggendo docs: vanno testate sul mio caso d'uso reale.
3. La roadmap Vane (auth, custom agents) sblocca scenari che oggi non sono possibili — meglio rivalutare quando arrivano.

**Test minimo proposto** (quando avrò 2h libere): `docker run` locale, 3 query reali (1 archive fashion, 1 n8n technical, 1 vault-internal con PDF caricato), confronto diretto output vs Perplexity + NotebookLM su stesse query. Output: nota con scoring quale-a-quale-e-perché. Solo se Vane batte almeno uno dei due su almeno uno scenario, vale la pena di un secondo round (deploy VPS + integrazione n8n).

## Connected to

[[pipeline-ricerca-fonti]] — il workflow ADRF dove Vane si infilerebbe come motore alternativo
[[n8n]] — l'orchestratore che consumerebbe l'API Vane via HTTP Request
[[claude-deep-research-workflows]] — approccio alternativo (Claude Code + sub-agents) che risolve un problema simile senza nuova infra
[[mcp-model-context-protocol]] — il modo "ufficiale" di esporre tool a Claude, alternativa concettuale a un endpoint REST come quello di Vane
