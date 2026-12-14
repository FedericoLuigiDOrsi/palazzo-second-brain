---
title: "Studio: Perplexity AI / Sonar — Prompting Best Practices 2026"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "perplexity-prompting"
tags: [ai/prompting, perplexity, sonar, ricerca]
source: "Perplexity docs ufficiali + NotebookLM (8 fonti)"
related: ["[[pipeline-ricerca-fonti]]", "[[claude-prompting]]", "[[AI — Map of Content]]"]
flashcards: false
---

# Studio: Perplexity AI / Sonar — Prompting Best Practices 2026
---

## Gap Detection

✅ **Già nel vault:**
- [[pipeline-ricerca-fonti]] — pipeline ricerca vault (usa Perplexity come tool ma non spiega come promptarlo)
- CLAUDE.md → sezione `ricerca [topic]` genera prompt Perplexity multi-livello

⚠️ **Da approfondire:**
- Il vault genera prompt Perplexity ma non ha documentato le best practices sottostanti
- La regola "no few-shot" e "no URL request" non sono documentate — rischio di usare pattern sbagliati

🆕 **Genuinamente nuovo:**
- Architettura Sonar: prompt = guardrail per il motore di ricerca
- Focus Modes dettagliati (Academic, Social, Video, Writing, Math)
- Pro Search vs Deep Research: quando usare quale
- Sonar API: system prompt vs user message hanno ruoli diversi
- Regola critica: NON chiedere URL nel prompt (vengono allucinati)
- Regola critica: NON usare few-shot con Perplexity (confused search)
- Anti-hallucination instructions specifiche
- Parametri API vs prompt instructions (sempre meglio i params)

## Note vault correlate

[[pipeline-ricerca-fonti]] | [[claude-prompting]] | [[AI — Map of Content]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. https://docs.perplexity.ai/docs/agent-api/prompt-guide — Score: 9.75 | Perplexity ufficiale
2. https://docs.perplexity.ai/docs/sonar/quickstart — Score: 9.20 | Perplexity ufficiale
3. https://www.perplexity.ai/hub/blog/introducing-the-sonar-pro-api — Score: 9.20 | Perplexity ufficiale
4. https://www.datastudios.org/post/perplexity-ai-prompting-techniques-modes-operators-and-practical-strategies — Score: 8.10
5. https://promnest.com/blog/perplexity-agent-api-prompting-guide/ — Score: 7.50
6. https://natesnewsletter.substack.com/p/unlocking-perplexitys-power-proven — Score: 7.80 | Substack con 40+ prompt testati
7. https://learnprompting.org/blog/guide-perplexity — Score: 7.50
8. https://aiclicks.io/blog/how-to-use-perplexity-ai-like-a-pro — Score: 7.20

---

## Report

### Cos'è Perplexity — capire l'architettura prima di promptare

Perplexity non è un LLM. È un **answer engine** che combina:
1. Motore di ricerca web real-time
2. LLM per sintesi e risposta
3. Sistema di citazioni automatico

La differenza fondamentale con Claude/ChatGPT: **il prompt agisce come guardrail per il motore di ricerca**, non come istruzione diretta a un modello con conoscenza statica. Senza istruzioni chiare, il modello potrebbe cercare fonti irrilevanti o non citare correttamente.

Questo cambia radicalmente come si deve promptare.

---

### Focus Modes — quale usare quando

| Mode | Cosa cerca | Usalo per |
|------|-----------|-----------|
| **Web** (default) | Tutto internet | Query generali, trend, spiegazioni |
| **Academic** | Database accademici, peer-reviewed | Literature review, evidenze scientifiche |
| **Social** | Reddit, forum, social media | Sentiment, opinioni, community insight |
| **Video** | YouTube (riassunti + timestamp) | Tutorial, spiegazioni video |
| **Writing** | Nessuna ricerca web — solo LLM | Content creation, coding, brainstorming |
| **Math** | Wolfram Alpha | Calcoli, analisi dati |

**Mapping rapido per use case your-use-case/research:**
- Dati mercato, trend resale → Web
- Studi su consumer behavior, psicologia → Academic
- Opinioni community su capi/brand → Social
- How-to tecnici (n8n, API) → Web o Video
- Generare copy/testo → Writing (disattiva ricerca, risponde solo da modello)

---

### Pro Search vs Deep Research

**Pro Search:**
- Sintetizza da più fonti di alta qualità
- Ideale per: analisi comparative, decisioni con trade-off, domande con "best", "compare", "why"
- Produce risposta strutturata con fonti
- Uso: un ciclo di ricerca rapido

**Deep Research (Research Mode):**
- "Heavy lifting" — conduce ricerca approfondita autonomamente
- Produce report strutturati e brief lunghi
- Seleziona i modelli migliori automaticamente (non puoi scegliere manualmente)
- Uso: literature review, analisi di mercato completa, ricerca multi-source

**Regola:** se la domanda ha "best", "compare", "strategy", o "why" → Pro Search. Per analisi profonda e strutturata → Deep Research.

---

### Best practices per il prompting

**1. Sii specifico con contesto aggiuntivo**

Perplexity è un motore di ricerca — +2-3 parole di contesto cambiano drammaticamente i risultati:

```
❌ "Tell me about climate models"
✅ "Explain recent advances in climate prediction models for urban planning in the past year"

❌ "mercato vintage"
✅ "trend domanda vintage MA-1 bomber your-marketplace Italia Q1 2026"
```

**2. Specifica la qualità delle fonti richiesta**

Per output che contano (client work, strategia, pubblicazione):
```
"Use only reputable sources (official docs, major publications, primary research). 
Avoid SEO blogs. Show sources for key points."
```

**3. Anti-hallucination instructions esplicite**

Includi sempre per ricerche critiche:
```
"If you cannot find reliable information on this specific point, say so explicitly 
instead of guessing. Do not fabricate sources or statistics."

"Se non trovi dati certi su questo punto, indica esplicitamente 
'Non ho trovato informazioni affidabili su X' invece di ipotizzare."
```

**4. Usa follow-up nella stessa thread**

Perplexity mantiene il contesto della conversazione. Invece di riscrivere:
```
Q1: "Spiega il principio SOLID."
Q2: "Approfondisci la 'S'."  → mantiene contesto, dà risposta specifica
Q3: "Confronta con DRY principle." → ancora in contesto
Q4: "Quale claim è più incerto? Perché?"
Q5: "Quali sono le 3 fonti più forti? Riassumile."
```

---

### Regole critiche — cosa NON fare (specifico Perplexity)

**❌ MAI chiedere URL nel prompt**

Il componente di generazione del linguaggio **non vede le URL reali** della ricerca web. Se chiedi "dimmi le URL delle fonti", il modello le allucinererà basandosi su pattern statistici.

```
❌ "Fornisci le URL delle fonti che hai usato."
✅ [Le URL accurate si trovano SOLO nel campo `search_results` dell'API 
   o nelle citazioni interattive dell'interfaccia — aprile sempre 2-3 citazioni manualmente]
```

**❌ MAI usare few-shot prompting**

Con i modelli search-based, fornire esempi nel prompt **confonde il sistema** — inizia a cercare gli esempi stessi invece del tuo quesito reale:

```
❌ "Ecco un esempio di buon riassunto su vaccini: [esempio]. 
   Ora fai lo stesso per i vaccini mRNA."
✅ "Summarize current research on mRNA vaccine technology."
```

**❌ NON usare operatori nel prompt per controllare la ricerca**

Usa i parametri API, non il testo del prompt:
```
❌ Nel prompt: "Search only on WHO.int for mpox reports."
✅ Nell'API: search_domain_filter = ["who.int"]
```
I parametri API vengono processati direttamente dal motore di ricerca → risultati garantiti. Le istruzioni nel prompt non controllano affidabilmente il motore.

---

### Sonar API — come strutturare i prompt

Architettura API Perplexity:
- **`instructions` (system prompt)**: stile, tono, lingua, regole di comportamento. **La ricerca web NON legge il system prompt** — solo il modello LLM lo vede.
- **`input` (user message)**: la query che attiva la ricerca web real-time.

```python
# Esempio Sonar API
response = client.chat.completions.create(
    model="sonar-pro",
    messages=[
        {
            "role": "system",
            "content": """Sei un analista di mercato per il resale fashion vintage.
Usa solo fonti finanziarie e di settore (your-marketplace, Grailed, Rebag, report di settore).
Non citare blog SEO. Rispondi in italiano.
Se non trovi dati affidabili, dillo esplicitamente."""
        },
        {
            "role": "user",
            "content": "Qual è il trend di domanda per MA-1 bomber vintage in Europa nel 2026?"
        }
    ]
)
```

**Per JSON output strutturato:**
```python
system_prompt = """Sei un estrattore di dati di mercato.
Ritorna SOLO un JSON con questa struttura:
{
    "trend": "crescente|stabile|decrescente",
    "price_range_eur": {"min": X, "max": Y},
    "key_markets": ["...", "..."],
    "confidence": "alta|media|bassa"
}
Nessun testo aggiuntivo fuori dal JSON."""
```

**Parametri API chiave (da usare invece di prompt instructions):**

| Parametro | Valori | Uso |
|-----------|--------|-----|
| `search_domain_filter` | `["who.int", "your-marketplace.fr"]` | Limitare a domini specifici |
| `search_context_size` | `"low"` / `"high"` | Low = query semplici; High = ricerca profonda |
| `search_recency_filter` | `"month"` / `"year"` | Filtrare per data |

---

### Prompt templates testati per ricerca

**Research comparison:**
```
Compare [A] vs [B] for [use case]. 
Include pricing, target market, positioning, key differentiators.
Cite source for each claim. Flag anything uncertain.
```

**Literature review (Academic mode):**
```
In Academic focus: find 8-12 academic publications from the last 5 years on [topic].
Summarize key points, methods, and limitations.
Prioritize peer-reviewed journals. 
Output: citation + findings + caveats.
```

**Market intelligence (Pro Search):**
```
Analizza il mercato [segmento] in [paese/regione] nel [anno].
Include: dimensione mercato, principali attori, trend crescita, pricing benchmark.
Usa solo fonti primarie (report settore, dati ufficiali, pubblicazioni specializzate).
Indica esplicitamente dove i dati sono stimati vs verificati.
```

**Competitor intelligence:**
```
Per [brand/prodotto]: trova pricing corrente, posizionamento, 
target market, canali di distribuzione, e differenziatori chiave.
Fonte per ogni claim. Flag incertezze.
```

---

### Applicabilità al workflow [USER]

**Research pipeline vault** (comando `ricerca [topic]`):
- Il vault genera prompt Perplexity ma non usa i principi di questa nota
- Gap: i prompt generati usano few-shot examples → potrebbero confondere Sonar
- Fix: rimuovere gli esempi dai prompt generati, usare solo descrizione del task

**ADRF scoring** (step 4 pipeline ricerca):
- Perplexity non fornisce URL reali nel testo → le URL raw che usa il vault come input per scoring potrebbero essere allucinazte se estratte dalla risposta testuale
- Fix: usare le citazioni interattive dell'interfaccia Perplexity, non le URL nel corpo del testo

**Sonar API in n8n** (potenziale):
- Integrare Sonar API come step di ricerca web in workflow n8n invece di web search manuale
- Use case: gap detection automatica su nuovi trend vintage/resale
- Pricing: Sonar Pro API, da verificare su sonar.perplexity.ai

---

## Sezione ricerca — materiale da incollare

> *incolla qui prompt testati su Perplexity, esempi di output con/senza best practices, note su Sonar API pricing*

---

## Next actions

- [ ] Aggiornare CLAUDE.md `ricerca [topic]`: rimuovere few-shot examples dai prompt generati
- [ ] Testare ricerca con Academic focus per studi su resale psychology / consumer behavior
- [ ] Valutare Sonar API in n8n per gap detection automatica su trend resale
- [ ] Creare nota Topic: `Topics/ai/prompting/perplexity-prompting.md`
- [ ] Aggiornare [[pipeline-ricerca-fonti]]: aggiungere sezione "best practices Perplexity" con regole critiche
