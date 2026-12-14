---
title: "Studio: ChatGPT / OpenAI — Prompting Best Practices 2026"
date: 2026-05-11
status: in-progress
domain: ai
subtopic: prompting
topic: "chatgpt-prompting"
tags: [ai/prompting, openai, chatgpt]
source: "OpenAI docs ufficiali + NotebookLM (10 fonti)"
related: ["[[claude-prompting]]", "[[AI — Map of Content]]", "[[ai-modello-app-harness]]"]
flashcards: false
---

# Studio: ChatGPT / OpenAI — Prompting Best Practices 2026
---

## Gap Detection

✅ **Già nel vault:**
- [[ai-modello-app-harness]] — framework Modello/App/Harness da Ethan Mollick (landscape AI)

🆕 **Genuinamente nuovo (tutto):**
- Differenza GPT vs o-series: architettura, prompting, use case
- `reasoning_effort` parameter per o3/o4-mini
- Structured Outputs vs JSON mode (perché SO è superiore)
- Model selection guide con pricing aggiornato
- Pattern "planner + executor" con o-series + GPT insieme
- Developer messages vs system messages per o-series

## Note vault correlate

[[ai-modello-app-harness]] | [[claude-prompting]] | [[AI — Map of Content]]

---

## Fonti trovate

### Tenere (score ≥ 6.5)
1. https://platform.openai.com/docs/guides/prompt-engineering — Score: 9.75 | OpenAI ufficiale
2. https://developers.openai.com/api/docs/guides/reasoning-best-practices — Score: 9.75 | OpenAI ufficiale
3. https://platform.openai.com/docs/guides/structured-outputs — Score: 9.75 | OpenAI ufficiale
4. https://developers.openai.com/api/docs/models — Score: 9.20 | OpenAI ufficiale
5. https://cookbook.openai.com/examples/partners/model_selection_guide/model_selection_guide — Score: 9.45 | OpenAI Cookbook
6. https://community.openai.com/t/learn-when-to-use-o1-and-o3-mini-and-how-they-compare-to-gpt-4o/1120084 — Score: 7.80
7. https://openai.com/index/introducing-o3-and-o4-mini/ — Score: 9.20 | OpenAI ufficiale
8. https://openai.com/index/gpt-4-1/ — Score: 9.20 | OpenAI ufficiale
9. https://www.datastudios.org/post/all-chatgpt-models-in-2025-complete-report-on-gpt-4o-o3-o4-mini-4-1-and-their-real-capabilities — Score: 7.80

---

## Report

### Il concetto fondamentale: due famiglie, non uno stack lineare

OpenAI ha **due famiglie distinte** di modelli con filosofie di design opposte:

**GPT models (workhorses) = esecutori**
- Ottimizzati per velocità e istruzioni dirette
- Eccellono in task ben definiti, conversazione, multimodalità
- Richiedono istruzioni dettagliate + esempi + ruoli
- GPT-4o: multimodalità real-time (voce, visione)
- GPT-4.1: 1M token context, coding, instruction following preciso

**o-series models (planners) = pianificatori**
- Pensano internamente prima di rispondere (Chain-of-Thought interno)
- Eccellono in task ambigui, complessi, multi-step
- Richiedono prompt semplici e diretti
- o3: ragionamento profondo, tool-augmented, agente autonomo
- o4-mini: ragionamento veloce ed economico, high-volume

**Pattern archetipo per workflow complessi:**
```
o-series → "planner" (analizza problema, costruisce piano, assegna task)
GPT → "executor" (esegue ciascun step con velocità e precisione)
```

---

### Model Selection Guide (pricing aprile 2025)

| Modello | Context | Input $/MTok | Output $/MTok | Best for |
|---------|---------|-------------|--------------|---------|
| **GPT-4.1** | 1M | $2.00 | $8.00 | Long-doc analytics, coding, instruction following |
| **GPT-4.1 mini** | 1M | $0.40 | $1.60 | Production agents, balanced cost/performance |
| **GPT-4.1 nano** | 1M | $0.10 | $0.40 | High-throughput, cost-sensitive |
| **GPT-4o** | 128K | $5.00 | $15.00 | Real-time voce/visione, multimodalità |
| **GPT-4o mini** | 128K | $0.15 | $0.60 | Vision tasks, rapid analytics |
| **o3** | 200K | $10.00 | $40.00 | Deep reasoning, high-stakes, multi-step |
| **o4-mini** | 200K | $1.10 | $4.40 | Ragionamento veloce, alto volume |

**Regola operativa:**
1. **Default → GPT-4.1**: instruction following superiore, 1M context, economico
2. **High-volume semplice → GPT-4.1 nano o mini**: risparmio massimo
3. **Ragionamento complesso → o4-mini**: "good enough reasoning" a costo basso
4. **Alta posta in gioco → o3**: quando l'errore è costoso
5. **Multimodalità real-time → GPT-4o**: voce, visione in real-time

**Nota su GPT-4.1 vs GPT-4o**: 4.1 batte 4o su instruction following e coding. 4o batte 4.1 su voce e multimodalità. 4.1 è la scelta default per la maggior parte dei task testuali.

---

### Prompting GPT models (4o, 4.1)

**Struttura prompt ottimale:**
```
[Istruzioni prima] → [Contesto secondo]
```
Il modello legge top-to-bottom: informazioni critiche vanno in cima.

**Delimitatori:** usa `###`, `"""`, o XML tags per separare sezioni
```
### Istruzioni ###
Sei un esperto di resale fashion vintage...

### Dati prodotto ###
{product_data}

### Output richiesto ###
Scrivi description your-marketplace in italiano, max 100 parole.
```

**Role assigning:**
```
"Sei un copywriter esperto per marketplace fashion. Scrivi listing 
per capi vintage destinati a un pubblico fashion-forward 25-40 anni."
```

**Few-shot (1-5 esempi):**
- Zero-shot prima — aggiungi esempi solo se output non soddisfacente
- 1-2 esempi per formato matching semplice
- 3-5 esempi per trasformazioni complesse
- Diminishing returns oltre 5 esempi

**Chain-of-Thought (GPT models solo):**
```
"Analizza il problema passo dopo passo prima di rispondere."
"Pensa ad alta voce attraverso la tua logica."
```

**Self-critique pattern:**
```
"Prima di finalizzare, valuta la tua risposta rispetto a [criteri]. 
Correggi se necessario."
```
Costo: +20-30% token. Vale per task ad alta accuratezza.

---

### Prompting o-series (o3, o4-mini) — regole diverse

**La differenza più importante:** i modelli o-series hanno il CoT **interno**. Aggiungere "pensa passo dopo passo" è inutile o dannoso.

**Regole per o-series:**
1. **Prompt semplici e diretti** — meno è meglio
2. **NON aggiungere** istruzioni di ragionamento step-by-step
3. **Zero-shot prima** — few-shot solo se strettamente necessario
4. **"Developer messages"** invece di "system messages" nell'API (da o1-2024-12-17)
5. **Specifica il goal finale** concretamente — lascia che il modello trovi la strada
6. **Markdown disabilitato** di default — aggiungi "Formatting re-enabled" nel developer message se lo vuoi

**reasoning_effort parameter:**
```python
# API call con reasoning effort
response = client.responses.create(
    model="o3",
    reasoning={"effort": "high"},  # low / medium / high
    input=[{"role": "user", "content": "Analizza questa architettura..."}]
)
```

| Effort | Uso | Costo aggiuntivo |
|--------|-----|-----------------|
| `low` | Task veloci, meno complessi | Minimo |
| `medium` | Bilanciamento accuratezza/velocità | Medio |
| `high` | Massimo sforzo — problemi critici | Alto (più token reasoning) |

**Nota:** effort più alto consuma più token di ragionamento (stessa pricing base, ma più token utilizzati).

**Vincoli espliciti funzionano bene con o-series:**
```
"Proponi una soluzione con budget sotto €500."
"Usa solo dati del dataset fornito — non fare assunzioni esterne."
```

---

### Structured Outputs vs JSON mode

**Gerarchia di affidabilità:**
```
Structured Outputs > JSON mode > prompt instructions per JSON
```

**JSON mode**: garantisce JSON valido ma NON aderenza allo schema. Il modello può:
- Omettere campi che hai dichiarato required
- Inventare chiavi che non hai richiesto
- Restituire tipo sbagliato (stringa dove aspetti numero)

**Structured Outputs**: garantisce schema adherence completa. Usa sempre SO quando disponibile.

**Disponibilità**: GPT-4o e modelli successivi. Modelli precedenti (gpt-4-turbo) → solo JSON mode.

**Validazione numerica nel prompt** (per JSON mode fallback):
```
"Se price è sotto 0 o sopra 999.99, ritorna null per price."
"Ratings devono essere tra 1 e 5. Se il valore estratto è fuori range, 
clampalo a 1 (se < 1) o 5 (se > 5)."
```

---

### Prompt Caching (OpenAI)

Stessa logica di Claude: **statico in cima, dinamico in fondo**.

```
[STATICO — System instructions, format specs, esempi]
[STATICO — Background context raramente modificato]
[VARIABILE — Request specifica dell'utente]
[VARIABILE — Contesto dinamico per questa request]
```

**Differenza vs Claude:** OpenAI usa prompt caching automatico (senza markup espliciti come `cache_control`). La posizione nel prompt determina l'efficacia — non la configurazione manuale.

---

### Pattern di prompting avanzati (con costo/latenza)

| Pattern | Quando usarlo | Token impact | Latency |
|---------|--------------|-------------|---------|
| **Self-Critique** | Alta accuratezza richiesta | +20-30% | +15-25% |
| **Chain-of-Thought** | Logica complessa (GPT models) | +40-80% | +30-50% |
| **Structured Outputs** | Output JSON/schema | +5-10% | +5-10% |
| **Zero-Token Memory** | Contesto in DB esterno | -70-90% | -5-10% |
| **Skeleton-Fill-In** | Template da completare | -10-20% | -5-15% |
| **Role-Playing** | Task specializzati | +5-15% | neutro |
| **Tool-Calling Reflex** | Incertezza fattuale | +10-30% | +20-40% |

---

### Applicabilità your-use-case / Sistemi n8n

**W7 Copy Generation (attuale: Gemini/NB Pro):**
- GPT-4.1 è alternativa valida per step 2 (copy generation) — instruction following superiore a GPT-4o
- Costo: $2.00/MTok input vs ~$3.50/MTok NB Pro → risparmio ~40%
- Structured Outputs utile per garantire schema `Description_V2` corretto

**Workflow ibrido o3 + GPT per your-use-case:**
- o3/o4-mini come "planner": analizza il capo, decide categoria, drop cluster, cultural references
- GPT-4.1 come "executor": genera il copy secondo le istruzioni del planner
- Potenzialmente migliore del singolo modello per task complessi

**Classificazione semantica W7 step 1:**
- o4-mini (reasoning effort: medium) per classificazione semantica complessa
- GPT-4.1 mini per extraction semplice da dati Airtable
- Risparmio significativo vs sempre GPT-4o

---

## Sezione ricerca — materiale da incollare

> *incolla qui esempi di prompt testati, output comparativi GPT-4.1 vs NB Pro, note su Structured Outputs per W7*

---

## Next actions

- [ ] Testare GPT-4.1 su prompt W7 step 2 (copy generation) → confronto output vs NB Pro
- [ ] Implementare Structured Outputs su W7 per garantire schema `Description_V2`
- [ ] Testare workflow ibrido: o4-mini (planner) + GPT-4.1 mini (executor) per W7
- [ ] Creare nota Topic: `Topics/ai/prompting/chatgpt-prompting.md`
- [ ] Aggiornare [[ai-modello-app-harness]]: aggiungere sezione GPT vs o-series
