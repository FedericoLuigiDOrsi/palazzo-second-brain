# Setup Guide — Workflow Ricerca v1 (Tavily + apiyi)

Step-by-step per attivare il workflow nei prossimi 25 minuti.

---

## Architettura

```
[Webhook] → [Tavily x4] → [Aggregate] → [BGE Reranker] → [Apply Top 20]
                                ↓
       [Haiku ADRF Scoring] ← [apiyi proxy]
                                ↓
       [Sonnet Synthesis] ← [apiyi proxy]
                                ↓
                         [Assemble + Respond]
```

3 servizi esterni:
- **Tavily** — search engine (free tier 1000/mese)
- **apiyi** — proxy unificato per Sonnet, Haiku, BGE Reranker

---

## Prerequisiti

- Account n8n (hai già: `n8n.example.com`)
- API key Tavily (free tier)
- API key apiyi (già attiva, hai la doc)

---

## Step 1 — Genera API key Tavily (5 min)

1. Vai su [tavily.com](https://tavily.com/) → **Get Started**
2. Registrati con Google o email
3. Dashboard → copia API key (`tvly-XXXXX`)

**Costo**: free tier 1000 search/mese. Con 5 ricerche/giorno × 4 query = 600 query/mese → **zero costo primo mese**.

---

## Step 2 — Recupera API key apiyi (1 min)

Dovresti già averla. Se no, nel dashboard apiyi.com → API Keys.
La key inizia con `sk-` (formato OpenAI-compatible).

---

## Step 3 — Configura Tavily come Variable in n8n (2 min)

Tavily passa la key nel **body** della request, quindi serve come Variable, non Credential.

1. n8n Sidebar → **Settings** → **Variables**
2. Click **+ New Variable**
3. Configura:
   - Key: `TAVILY_API_KEY`
   - Value: `tvly-XXXXXXXXXXXXXX` (senza prefisso Bearer)
4. **Save**

⚠️ Se la sezione **Variables** non esiste nella tua versione n8n, dimmelo e modifico il workflow per hardcodare la key (alternativa più semplice).

---

## Step 4 — Configura apiyi come Credential in n8n (3 min)

apiyi usa header `Authorization: Bearer sk-XXX` (formato OpenAI standard), quindi va come Credential.

1. n8n Sidebar → **Credentials** → **+ Add credential**
2. Tipo: **Header Auth**
3. Configura:
   - **Credential Name**: `apiyi API`
   - **Header Name**: `Authorization`
   - **Header Value**: `Bearer sk-XXXXXXXXX` (la tua key apiyi, con prefisso `Bearer ` davanti)
4. **Save**

Questa stessa credential è usata da 3 nodi del workflow: BGE Reranker, Haiku ADRF Scoring, Sonnet Synthesis.

---

## Step 5 — Importa workflow in n8n (3 min)

1. Apri `n8n.example.com`
2. Sidebar → Workflows → **`+`** (top right) → **Import from file**
3. Carica `workflow-ricerca-v1.json` (in `/docs/n8n/` del vault)
4. Si apre il workflow. Vedrai **errori sui 3 nodi apiyi** perché le credentials non sono ancora linkate. Normale.

---

## Step 6 — Linka credentials ai 3 nodi apiyi (2 min)

Per ognuno dei 3 nodi: **BGE Reranker**, **Haiku ADRF Scoring**, **Sonnet Synthesis**:

1. Click sul nodo
2. Campo **Credential to connect with** → seleziona `apiyi API` (quella creata in Step 4)
3. Save (con `Cmd+S` o autosave)

Puoi farlo in 30 secondi: stessa credential per tutti e 3.

---

## Step 7 — Attiva workflow + ottieni webhook URL (1 min)

1. Toggle in alto a destra: **Inactive → Active**
2. Click sul nodo **Webhook Trigger** → copia il **Production URL**
   - Formato: `https://n8n.example.com/webhook/research`

---

## Step 8 — Test con cURL (2 min)

Apri Terminale Mac:

```bash
curl -X POST https://n8n.example.com/webhook/research \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "vintage resale pricing dynamics",
    "focus": "marketplace your-marketplace Grailed sell-through"
  }'
```

Aspetta 2-3 minuti. Output atteso:

```json
{
  "topic": "vintage resale pricing dynamics",
  "slug": "vintage-resale-pricing-dynamics",
  "stats": {
    "total": 18,
    "kept": 11,
    "dropped": 7,
    "cost": 0.054,
    "duration_sec": 132
  },
  "sources_md": "---\ntitle: \"Fonti — vintage...\"\n...",
  "synthesis_md": "---\ntitle: \"Sintesi — vintage...\"\n..."
}
```

---

## Step 9 — Trigger da Obsidian (Templater button)

Crea nota `/Reference/research/_TRIGGER.md`:

```markdown
# 🔍 Trigger Ricerca

<%*
const topic = await tp.system.prompt("Topic da ricercare");
if (!topic) return;
const focus = await tp.system.prompt("Focus specifico (opzionale, invio per saltare)") || "";

new Notice(`🔍 Ricerca avviata: ${topic}`);

try {
  const response = await fetch("https://n8n.example.com/webhook/research", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, focus })
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();

  const folder = `Reference/research/${data.slug}`;
  await app.vault.createFolder(folder).catch(() => {});
  await app.vault.create(`${folder}/sources.md`, data.sources_md);
  await app.vault.create(`${folder}/synthesis.md`, data.synthesis_md);

  new Notice(`✓ ${data.stats.kept}/${data.stats.total} fonti · $${data.stats.cost} · ${data.stats.duration_sec}s`);

  const file = app.vault.getAbstractFileByPath(`${folder}/synthesis.md`);
  if (file) await app.workspace.getLeaf().openFile(file);
} catch (err) {
  new Notice(`✗ Errore ricerca: ${err.message}`);
}
%>
```

---

## Verifica finale

✅ Tavily Variable creata
✅ apiyi Credential creata e linkata ai 3 nodi
✅ Workflow importato e attivo
✅ cURL test → JSON valido
✅ Templater button funziona

---

## Troubleshooting

| Errore | Causa | Fix |
|--------|-------|-----|
| `401` su Tavily | API key sbagliata | Ricontrolla `$vars.TAVILY_API_KEY` |
| `401` su apiyi | Bearer key sbagliata | Header value deve essere `Bearer sk-XXX`, non solo `sk-XXX` |
| `Bad Request` Tavily | body malformato | `include_domains` deve essere array valido |
| `404` su BGE Reranker | endpoint apiyi diverso | Verifica con apiyi se rerank è su `/v1/rerank` o altro path |
| `Parse Scoring` fallisce | Haiku output non JSON | Apri Executions → guarda raw output Haiku → aumenta `max_tokens` a 8192 |
| Reranker output strano | formato risposta diverso | Vedi parsing in nodo "Apply Rerank" — supporta sia `results[]` che `data[]` |
| `synthesis_md` vuoto | Sonnet timeout | Aumenta timeout nodo a 120000ms |

---

## Calibrazioni dopo i primi 5-10 test

1. **Soglia kept**: se tieni troppo (>15) alza da 6.5 a 7.0. Se scarti troppo (<5) abbassa a 6.0
2. **Top N reranker**: se BGE è troppo aggressivo (perdi fonti buone) alza `top_n` da 20 a 30 nel nodo BGE Reranker
3. **Sonnet length**: se sintesi prolissa, riduci range nel prompt a 800-1200 parole
4. **Modelli alternativi cheap mode**:
   - Sonnet → `kimi-k2-0905` o `kimi-k2.6` (saving 5-8x)
   - Haiku → `deepseek-v3.2` o `gpt-5-mini` (cheap)
5. **Modelli premium thinking** se serve qualità top:
   - Sonnet → `claude-sonnet-4-6-thinking` (extended reasoning)

---

## Dove cambiare modello

Ogni nodo HTTP apiyi ha il modello in body. Per switchare modello, basta modificare la stringa `model`:

- Nodo **Haiku ADRF Scoring** → riga `"model": "claude-haiku-4-5-20251001"`
- Nodo **Sonnet Synthesis** → riga `"model": "claude-sonnet-4-6"`

Test su 1 topic noto prima di committare il cambio modello in produzione.
