---
title: "Studio: Claude — Prompting Best Practices 2026"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "claude-prompting"
tags: [ai/prompting, claude, anthropic]
source: "Anthropic docs ufficiali + NotebookLM (15 fonti)"
related: ["[[claude-glossario-2026]]", "[[claude-spec-driven-workflow]]", "[[claude-delega-framework-5-layer]]", "[[AI — Map of Content]]"]
flashcards: false
---

# Studio: Claude — Prompting Best Practices 2026
---

## Gap Detection

✅ **Già nel vault:**
- [[claude-glossario-2026]] — vocabolario: Tool Use, Extended Thinking, Plan Mode, Skill (definizioni)
- [[claude-spec-driven-workflow]] — 7 step workflow per Claude Code
- [[claude-delega-framework-5-layer]] — framework delega L1-L5
- [[claude-multi-agent-patterns]] — pattern orchestrazione agenti

⚠️ **Da approfondire:**
- Extended Thinking: il vault ha la definizione ma non le tecniche di prompting specifiche
- Il vault conosce il concetto di "Tool Use" ma non come promptarlo efficacemente

🆕 **Genuinamente nuovo:**
- Adaptive Thinking — completamente assente dal vault (è la sostituzione di Extended Thinking manuale su Opus 4.7/Sonnet 4.6)
- XML tags — techniche specifiche (nesting, best practices, quando usarli)
- Few-shot/multishot — tecniche concrete (3-5 esempi, struttura `<examples>`)
- Prompt caching — gerarchia Tools→System→Messages, quando si rompe, costi esatti
- Model selection con pricing aggiornato (Opus 4.7 / Sonnet 4.6 / Haiku 4.5)
- Long context prompting — regola "data in cima, query in fondo" (+30% performance)
- Self-check pattern — "Before you finish, verify your answer against [criteria]"

## Note vault correlate

[[claude-glossario-2026]] | [[claude-spec-driven-workflow]] | [[claude-delega-framework-5-layer]] | [[claude-multi-agent-patterns]] | [[compound-engineering]]

---

## Fonti trovate

### Tenere (score ≥ 6.5) — tutte documentazione ufficiale Anthropic

1. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices — Score: 9.75
2. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview — Score: 9.45
3. https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought — Score: 9.75
4. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/chain-prompts — Score: 9.75
5. https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags — Score: 9.75
6. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/system-prompts — Score: 9.75
7. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/multishot-prompting — Score: 9.75
8. https://platform.claude.com/docs/en/build-with-claude/extended-thinking — Score: 9.75
9. https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking — Score: 9.75
10. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/extended-thinking-tips — Score: 9.75
11. https://platform.claude.com/docs/en/about-claude/models/overview — Score: 9.20
12. https://platform.claude.com/docs/en/build-with-claude/prompt-caching — Score: 9.45
13. https://platform.claude.com/docs/en/build-with-claude/context-windows — Score: 9.45
14. https://claude.com/blog/lessons-from-building-claude-code-prompt-caching-is-everything — Score: 9.20
15. https://claude.com/resources/tutorials/choosing-the-right-claude-model — Score: 9.20

### Scartate
- https://medium.com/@sanjeevpatel3007/best-claude-prompts-in-2026 — Score: 5.95 — bassa autorità
- https://beginnersinai.org/claude-extended-thinking-guide/ — Score: 6.40 — superficiale vs docs ufficiali

---

## Report

### Principi fondamentali

**Il golden rule di Anthropic:**
> *"Mostra il tuo prompt a un collega con poco contesto sul task e chiedi di seguirlo. Se sarebbe confuso, Claude lo sarà altrettanto."*

Claude risponde bene a istruzioni chiare ed esplicite. Non inferisce comportamenti "above and beyond" — va richiesto esplicitamente. Dire COSA fare (istruzioni positive) funziona meglio di dire cosa non fare.

---

### 1. Role Prompting (System Prompt)

Assegnare un ruolo nel system prompt focalizza comportamento e tono. **Una sola frase fa la differenza.**

```
# Nel system prompt:
"Sei un analista senior di e-commerce specializzato in resale fashion. 
Il tuo compito è analizzare i dati di vendita e identificare pattern di 
pricing ottimale per capi vintage su your-marketplace."
```

**Best practice system prompt:**
- Contenuto stabile (istruzioni globali, definizioni tool) → all'inizio → si caching
- Contenuto dinamico (conversazione, contesto sessione) → alla fine
- NON mettere timestamp nel system prompt statico → rompe il cache

---

### 2. XML Tags — quando e come

Claude è addestrato su prompt strutturati con XML. I tag riducono l'ambiguità quando il prompt mescola istruzioni, contesto, esempi e input variabili.

**Tags più utili:**

| Tag | Uso |
|-----|-----|
| `<instructions>` | Istruzioni operative |
| `<context>` | Background, informazioni di contesto |
| `<input>` | Variabile dinamica (testo da analizzare, ecc.) |
| `<examples>` + `<example>` | Wrapper esempi few-shot |
| `<thinking>` | Far ragionare Claude prima della risposta (fallback senza adaptive thinking) |
| `<answer>` | Separare ragionamento da risposta finale |
| `<document>` | Wrapper per documenti multipli |

**Esempio strutturato:**
```xml
<instructions>
Analizza il seguente capo vintage e scrivi una descrizione per your-marketplace.
Usa solo dettagli osservabili. Evita: "perfetto", "iconic", "sostenibile".
</instructions>

<context>
Il profilo è "example". Background: muro europeo editoriale.
</context>

<input>
MA-1 bomber Schott, nylon ripstop, colore olive faded, taglia L, condizioni 8/10.
Zip frontale rossa, toppa militare sul braccio, interno arancio originale.
</input>
```

**Nesting:** usa tag gerarchici per documenti multipli:
```xml
<documents>
  <document index="1">
    <source>scheda-prodotto-airtable</source>
    <document_content>...</document_content>
  </document>
  <document index="2">
    <source>storico-vendite-your-marketplace</source>
    <document_content>...</document_content>
  </document>
</documents>
```

---

### 3. Few-shot / Multishot Prompting

Gli esempi sono il modo più affidabile per guidare formato, tono e struttura dell'output.

**Regole:**
- Include **3-5 esempi** per risultati ottimali (puoi chiedere a Claude di valutare o generarne altri)
- Esempi **rilevanti**: mirror del tuo use case reale
- Esempi **diversificati**: coprono edge case, non creano pattern non voluti
- Esempi **strutturati**: wrappati in `<examples>` / `<example>` per distinguerli dalle istruzioni

```xml
<examples>
  <example>
    <input>Levi's 501 denim, 1990s, indigo, taglia 32/34</input>
    <output>Levi's 501 — denim selvedge anni '90. Indigo naturale con fading frontale omogeneo. 
    Bottoni originali Levi's, loop belt intatto, cimosa laterale visibile. 
    Taglia 32/34. Condizioni eccellenti per età. Vintage autentico, non replica.</output>
  </example>
  <example>
    <input>Nike Windrunner anni '80, nylon, colore rosso/bianco, taglia M</input>
    <output>Nike Windrunner — nylon tecnico anni '80. Colorway rosso/bianco con swoosh 
    in rilievo sul petto. Zip a tutto corpo, cappuccio ripiegabile nel collo. 
    Taglia M (fit anni '80 — scende come una L moderna). Condizioni 7/10: 
    piccola sbiadatura sulla spalla sinistra, altrimenti integra.</output>
  </example>
</examples>
```

---

### 4. Chain of Thought — modalità 2026

**Attenzione: la gestione è cambiata con i modelli 4.x.**

**Adaptive Thinking (default raccomandato — Opus 4.7, Opus 4.6, Sonnet 4.6):**
Claude decide autonomamente quando e quanto ragionare in base alla complessità della richiesta. Non si imposta un `budget_tokens` — si imposta un `effort`:

| Effort | Comportamento |
|--------|--------------|
| `max` | Pensa sempre, senza limiti — possibile overthinking |
| `xhigh` | Migliore per coding e task agentici |
| `high` (default) | Bilancia intelligenza e token — quasi sempre pensa |
| `medium` | Pensa meno — buono per task cost-sensitive |
| `low` | Minimizza pensiero — solo per task semplici e latency-critical |

```python
# API call con adaptive thinking
response = client.messages.create(
    model="claude-opus-4-7",
    thinking={"type": "adaptive"},
    betas=["interleaved-thinking-2025-05-14"],
    effort="xhigh",  # per coding/agentic
    messages=[...]
)
```

**Extended Thinking manuale (deprecato su Opus 4.6/Sonnet 4.6, NON supportato su Opus 4.7):**
```python
# Ancora funzionante su modelli precedenti (Sonnet 4.5, Opus 4.5):
thinking={"type": "enabled", "budget_tokens": 10000}
```

**Fallback senza thinking API (prompt-based CoT):**
```
"Analizza il seguente problema. Prima di rispondere, usa i tag <thinking> per 
delineare i passaggi logici. Fornisci la risposta finale nei tag <answer>."
```

**Tip: few-shot + thinking.** Inserire `<thinking>` tag negli esempi few-shot mostra a Claude il pattern di ragionamento che deve replicare nei suoi extended thinking blocks.

**Auto-verifica:** aggiungere alla fine del prompt:
```
"Before you finish, verify your answer against [criteria specifici]."
```
Cattura errori in modo affidabile, specialmente per coding e matematica.

**Istruzioni generali > passi prescrittivi:** `"think thoroughly"` produce spesso reasoning migliore di uno step-by-step scritto a mano.

---

### 5. Prompt Caching — come funziona e quando si rompe

Il caching è prefisso-matching: l'API caches tutto dall'inizio della request fino al breakpoint `cache_control`. **Stessa logica dei prefix tree.**

**Gerarchia:** `tools → system → messages`
Modificare un livello invalida quel livello e tutti quelli successivi.

**Struttura ottimale per sessioni lunghe (es. n8n + Claude):**
```
1. Tool definitions — statici (cache globale)
2. System prompt stabile — mai modificare a runtime (cache globale)
3. Documenti/contesto di sessione (cache sessione)
4. Messaggi conversazione (dinamici — non cachati)
```

**Cosa rompe il cache:**
- Aggiungere/rimuovere/modificare tool definitions → invalida tutto
- Mettere un timestamp nel system prompt statico
- Cambiare l'ordine dei tool in modo non deterministico
- Passare da adaptive thinking a disabled/enabled → rompe cache messaggi (non system)

**Cosa NON fare:** modificare il system prompt per aggiornare stato (es. "ora sei in plan mode"). Usare invece un messaggio nella conversazione.

**Costi:**
- Cache write (5 min TTL): +25% del prezzo base input
- Cache write (1 ora TTL): +100% del prezzo base input
- Cache read: **10% del prezzo base input** (risparmio enorme a volume)

**Quando vale il caching:**
- Prompt con molti esempi few-shot (20+ esempi con cache sono possibili)
- System prompt lungo con istruzioni dettagliate
- Documenti grandi ripetuti su più chiamate
- Conversazioni multi-turn lunghe (coding assistant, agent loops)

*Dal blog Claude Code: "We alert on cache breaks and treat them as incidents. A few percentage points of cache miss rate can dramatically affect cost and latency."*

---

### 6. Model Selection (maggio 2026)

| Modello | ID API | Input $/MTok | Output $/MTok | Context | Meglio per |
|---------|--------|-------------|--------------|---------|-----------|
| **Haiku 4.5** | `claude-haiku-4-5-20251001` | $1 | $5 | 200k | Task semplici, fast, high-volume |
| **Sonnet 4.6** | `claude-sonnet-4-6` | $3 | $15 | 1M | Default per quasi tutto |
| **Opus 4.7** | `claude-opus-4-7` | $5 | $25 | 1M | Task complessi, agentic, coding avanzato |

**Regola pratica:**
1. **Inizia con Sonnet 4.6** — copre il 90% dei task
2. **Passa a Haiku 4.5** — task ripetitivi, classificazione, estrazione semplice, lookup
3. **Riserva Opus 4.7** — quando Sonnet fatica, migrazioni codice massive, ricerca profonda, agent autonomi long-horizon

**Haiku 4.5 use case corretti:**
- Estrarre informazioni specifiche da testo
- Categorizzazione semplice
- Riassunti brevi
- Risposte istantanee senza ragionamento complesso

**Sonnet 4.6 use case:**
- Coding (debugging, refactoring, nuova feature)
- Scrittura e content creation
- Analisi di media complessità
- Multi-step workflows
- Customer support

**Opus 4.7 use case:**
- Analisi documenti lunghi e complessi (legali, scientifici)
- Deep research
- Coding agentico avanzato (migrazioni, architettura)
- Task dove Sonnet ha fallito più volte

---

### 7. Long Context Prompting (>20k token)

**Regola critica:** **dati in cima, istruzioni e query in fondo.**

Nei test Anthropic, mettere query alla fine con input lungo migliora la performance fino al **+30%**.

```
[Documento 1 — wrappato in <document> tags]
[Documento 2 — wrappato in <document> tags]
[...]
[Istruzioni operative]
[Query specifica]
```

**Struttura per documenti multipli:**
```xml
<documents>
  <document index="1">
    <source>feedback-clienti-your-marketplace.csv</source>
    <document_content>...</document_content>
  </document>
  <document index="2">
    <source>storico-vendite-Q1-2026.json</source>
    <document_content>...</document_content>
  </document>
</documents>

<instructions>
Analizza i documenti sopra e identifica i top 5 pattern di conversion rate 
per categoria di capo. Formato output: tabella markdown.
</instructions>
```

---

### 8. Output Format Control

**Regola:** dì a Claude cosa FARE, non cosa evitare.

```
❌ "Do not use markdown in your response"
✅ "Your response should be composed of smoothly flowing prose paragraphs."

❌ "Don't be too verbose"
✅ "Respond in maximum 3 bullet points, each under 15 words."
```

**XML format indicators per output:**
```
"Scrivi la risposta in <smoothly_flowing_prose_paragraphs> tags."
```

**Matching prompt style → output style:** se vuoi output senza markdown, scrivi il prompt senza markdown. Il modello tende a mirrorrare lo stile di input.

---

### Applicabilità ai sistemi your-use-case

**W3 / W7 (n8n + Claude):**
- Il system prompt è stabile → candidato perfetto per **prompt caching** (riduce costi a ogni chiamata n8n)
- Le variabili (dati prodotto da Airtable) vanno in `<input>` tags → dinamiche, non cachate
- Usare `<examples>` strutturati per 3-5 listing your-marketplace top come few-shot → migliora qualità copy

**Claude Code / Skills:**
- Role prompting già in atto via CLAUDE.md
- Adaptive thinking già attivo nel contesto Claude Code
- XML tags: le SKILL.md più efficaci usano già struttura simile

**Gap operativo**: nessuna delle call API Claude in n8n (W7 copy generation) usa prompt caching. Stimare risparmio potenziale su volume mensile.

---

## Sezione ricerca — materiale da incollare

> *incolla qui esempi di prompt con XML tags testati, output comparativi, note su caching*

---

## Next actions

- [ ] Implementare prompt caching su W7 in n8n: misurare % di cache hit
- [ ] Riscrivere prompt W7 step 1 (vision) e step 2 (copy) con XML tags strutturati
- [ ] Creare nota Topic: `Topics/ai/prompting/claude-prompting.md`
- [ ] Aggiornare [[claude-glossario-2026]]: aggiungere sezione Adaptive Thinking con effort levels
- [ ] Testare few-shot con 20+ esempi listing top your-marketplace nel prompt W7 (con caching)
- [ ] Smistare in `Topics/ai/prompting/` dopo validazione
