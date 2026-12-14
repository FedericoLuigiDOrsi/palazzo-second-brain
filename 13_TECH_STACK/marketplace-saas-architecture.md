---
title: your-use-case SaaS — Architettura e Fasi di Sviluppo
date: 2026-05-05
status: in-progress
domain: example
topic: example-system
subtopic: saas
tags:
  - example/saas
  - saas
  - architettura
  - roadmap
source: Analisi architetturale Davide Vitali — sessione 2026-05-05
source_url: ""
aliases:
  - example saas
  - example commercializzazione
  - example layer
related:
  - "[[marketplace-roadmap-tecnica]]"
  - "[[marketplace-infra-costs]]"
  - "[[saas-strategia-lancio]]"
  - "[[saas-tech-stack]]"
  - "[[saas-pricing-retention]]"
flashcards: false
---

# your-use-case SaaS — Architettura e Fasi di Sviluppo

> **Contesto:** your-use-case è attualmente un sistema di automazione AI single-tenant per un singolo operatore. Questo documento mappa i 10 layer necessari per trasformarlo in un prodotto SaaS commercializzabile — sicuro, efficiente e scalabile a più clienti.

---

## Stato attuale vs target

| Dimensione | Oggi | Target SaaS |
|---|---|---|
| Clienti | 1 (your-use-case interno) | N clienti isolati |
| Auth | Nessuna | Clerk + Organizations |
| Billing | Nessuno | Stripe hybrid |
| Storage | Google Drive single-tenant | R2 o Supabase per-tenant |
| AI API | APIyi free tier (2 RPM) | Gemini API diretta |
| Monitoring | Telegram + SystemLog Airtable | Sentry + uptime + dashboard cliente |
| Secrets | config/API_KEYS.md | Variabili d'ambiente cifrate |
| n8n config | Hardcoded (base ID, credenziali) | Parametrizzato per tenant |

---

## I 10 Layer — Analisi per your-use-case

---

### Layer 1 — Data Layer
**Stack attuale:** Airtable, singola base `appXXXXXXXXXXXXXX`, single-tenant.

**Problema:** Airtable non supporta multi-tenancy nativa. Ogni cliente richiederebbe una base separata, il che non scala oltre ~20 clienti.

**Opzioni:**
- **A — Airtable per-client base** (semplice, adatto a fase early): una base per cliente, gestito manualmente. Limite: operativo fino a ~20 clienti
- **B — PostgreSQL/Supabase con RLS** (scalabile): ogni record ha `tenant_id`, Row Level Security garantisce l'isolamento. Richiede migrazione completa del data model

**Decisione consigliata:** partire con Opzione A per i primi clienti, pianificare migrazione a Supabase quando si supera la soglia di gestibilità.

---

### Layer 2 — Business Logic / Processing Layer
**Stack attuale:** n8n self-hosted, 27 workflow, VPS `203.0.113.10`.

**Problema critico:** ogni workflow ha valori hardcoded:
- Airtable base ID: `appXXXXXXXXXXXXXX`
- Credenziali: `CREDENTIAL_ID_1`, `CREDENTIAL_ID_2`
- Drive path: `/your-use-case/Products/{SKU}/`

Per aggiungere un secondo cliente → duplicazione manuale di tutti i 27 workflow + sostituzione di ogni riferimento. Non scalabile.

**Soluzione:** introdurre una **Config Table** in Airtable (o database) con una riga per tenant:

```
tenant_id | airtable_base_id | drive_root_folder | ai_api_key | plan | status
```

Ogni workflow riceve `tenant_id` come input e risolve dinamicamente tutti i riferimenti dalla Config Table. Il pipeline non cambia — cambia la configurazione.

---

### Layer 3 — AI Layer
**Stack attuale:** Gemini 2.0 Flash via APIyi proxy, **free tier 2 RPM**.

**Problema critico:** 2 richieste/minuto = il sistema non può servire più di un cliente contemporaneamente. Con un secondo cliente attivo in parallelo → rate limit → pipeline bloccata.

**Soluzione:**
- Passare a Gemini API diretta con chiave proprietaria (Google AI Studio, piani a pagamento)
- Tracciare consumo token per `tenant_id` → base per billing usage-based
- **Stima costi/revenue per SKU:** costo AI ~€0.01-0.05/SKU → pricing cliente €0.50-2.00/SKU → margine sano

---

### Layer 4 — Storage Layer
**Stack attuale:** Google Drive, struttura `/your-use-case/Products/{SKU}/`. Staging foto via imgbb (TTL 24h).

**Problema:** Drive non è progettato per multi-tenancy programmatica. OAuth separato o service account per-cartella è complesso e costoso.

**Soluzione:** migrazione a **Cloudflare R2** o **Supabase Storage**:
- Path nativa per tenant: `/tenants/{tenant_id}/products/{SKU}/`
- S3-compatibile → nessun cambio nel codice, solo endpoint
- Costo: ~€0.015/GB (ordini di grandezza più economico di Drive a parità di volume)
- **Nota:** imgbb con TTL 24h è un rischio in pipeline lente. Con R2, il file staging diventa permanente e recuperabile in caso di retry

---

### Layer 5 — Presentation / Frontend Layer
**Stack attuale:** 6 webapp standalone HTML/JS su Vercel, nessuna autenticazione.

**Problema critico:** chiavi Airtable esposte nel codice frontend. URL accessibili a chiunque. Nessun isolamento tra clienti.

**Soluzione:**
- Auth gate su ogni webapp (Clerk component, 30 min di setup)
- API backend intermedio: le webapp chiamano un backend che detiene le chiavi — mai il frontend direttamente
- Dashboard unificata per cliente al posto di 6 app separate (riduce manutenzione)

---

### Layer 6 — Authentication / Identity Layer ⚠️ PREREQUISITO DI TUTTO
**Stack attuale:** non esiste. Security-by-obscurity (URL non pubblicato).

**Questo è il gate. Senza questo layer non si può vendere a nessuno.**

**Stack consigliato: Clerk**
- Setup Organizations nativo: ogni cliente = una Organization
- Ruoli built-in: `admin` (founder cliente), `operator` (es. Sabrina del cliente)
- Inviti via email, switch account, MFA opzionale
- JWT firmato su ogni richiesta → il backend verifica il tenant e restituisce solo i dati di quell'organizzazione

**Alternativa se si vuole zero vendor lock-in:** Better Auth (ex Auth.js) + Drizzle + Postgres. Più complesso da configurare, controllo totale dei dati.

---

### Layer 7 — Billing Layer ⚠️ SENZA QUESTO NON È UN SAAS
**Stack attuale:** non esiste.

**Stack consigliato: Stripe Billing**

**Modello pricing consigliato — Hybrid:**

| Piano | Struttura | Target |
|---|---|---|
| Starter | €X/mese fino a 100 SKU | Reseller piccoli |
| Growth | €Y/mese fino a 500 SKU | Reseller medi |
| Pro | €Z/mese + €W per SKU oltre soglia | Operatori ad alto volume |

**Perché hybrid:** la subscription flat dà prevedibilità al cliente. Il surplus usage cattura il valore per i clienti grandi senza penalizzare quelli piccoli.

**Componenti Stripe obbligatori:**
- `checkout.session.completed` → attivazione account
- `customer.subscription.updated` → upgrade/downgrade piano
- `invoice.paid` → conferma pagamento mensile
- Customer Portal → il cliente gestisce carta e cancellazione in self-service

---

### Layer 8 — Monitoring / Observability Layer
**Stack attuale:** SystemLog in Airtable + Telegram bot. Funziona per un operatore, non per un SaaS.

**Problema:** i failure sono prevalentemente silenziosi (boolean string trap, credenziale sbagliata, timeout APIyi). Un cliente pagante non può scoprire da solo che la pipeline si è bloccata.

**Stack consigliato:**
- **Sentry**: error tracking con stack trace per webapp e workflow HTTP errors
- **BetterStack** (o UptimeRobot): alert se n8n non risponde
- **Dashboard cliente**: stato coda in tempo reale (SKU in processing, in errore, ultimo export)
- **Alert proattivi per tenant**: "3 item bloccati in AI_ERROR da 2 ore" → email al cliente automatica

---

### Layer 9 — Security Layer
**Stack attuale:** API keys in `config/API_KEYS.md` (escluso da git). Nessuna rotazione. Webapp senza auth.

**Checklist minima per commercializzazione:**
- [ ] Secrets: variabili d'ambiente ovunque, mai in file .md
- [ ] No credentials nel frontend: le webapp chiamano un backend intermediario
- [ ] API key rotation: procedura schedulata per Airtable, Gemini, Packlink
- [ ] Audit log: ogni azione operatore tracciata (chi ha approvato quale SKU, quando)
- [ ] GDPR: se i clienti hanno foto con persone → privacy policy + DPA + consenso obbligatori

---

### Layer 10 — Infrastructure / DevOps Layer
**Stack attuale:** singolo VPS, deployment manuale, nessuna ridondanza.

**Problema:** se il VPS va offline, tutti i clienti si fermano. Con un solo cliente è accettabile. Con 10 clienti paganti è un SLA breach.

**Per la commercializzazione:**
- Backup database giornaliero automatico (non solo snapshot VPS settimanale)
- SLA documentato nel contratto cliente prima di vendere (99.5%? 99.9%?)
- CI/CD per i workflow n8n: già in Git — manca solo il processo di deploy automatico
- Scalabilità: VPS regge fino a ~20-30 clienti medi. Oltre → valutare n8n Cloud

---

## Fasi di Sviluppo — Sequenza

```
FASE 1 — Sicurezza minima
Durata stimata: 2-4 settimane
Obiettivo: poter mostrare il sistema a potenziali clienti senza rischi

├─ [ ] Auth: Clerk con Organizations su tutte le webapp
├─ [ ] Secrets: variabili d'ambiente ovunque, rimozione config/API_KEYS.md
├─ [ ] Storage path: percorsi separati per tenant (anche in Drive)
└─ [ ] API backend: intermediario tra webapp e Airtable (zero chiavi nel frontend)

──────────────────────────────────────────────
GATE: validazione di mercato prima di procedere
→ Almeno 3 potenziali clienti che confermano interesse con deposito
──────────────────────────────────────────────

FASE 2 — Multi-tenancy
Durata stimata: 4-8 settimane
Obiettivo: poter onboardare un secondo cliente senza duplicare tutto manualmente

├─ [ ] Config Table per tenant (base ID, drive path, API key, piano)
├─ [ ] Parametrizzazione workflow n8n: tenant_id come input dinamico
├─ [ ] Dashboard cliente separata per Organization (Clerk context)
└─ [ ] Gemini API diretta (non più APIyi free tier)

FASE 3 — Billing
Durata stimata: 2-4 settimane
Obiettivo: poter addebitare i clienti in modo automatico

├─ [ ] Stripe Billing: piani subscription + usage tracking
├─ [ ] Webhook: checkout.session.completed, subscription.updated, invoice.paid
├─ [ ] Customer Portal: self-service per il cliente
└─ [ ] Usage tracking per tenant: conteggio SKU processati/mese

FASE 4 — Observability
Durata stimata: 1-2 settimane
Obiettivo: i clienti vedono lo stato del loro sistema, non chiamano Fè per sapere se funziona

├─ [ ] Sentry error tracking
├─ [ ] Uptime monitor con alert
├─ [ ] Dashboard status per tenant (coda, errori, ultimo export)
└─ [ ] Alert proattivi email per tenant (pipeline bloccata → email automatica)

FASE 5 — Scala infrastruttura
Durata stimata: quando serve (>20 clienti)
Obiettivo: il sistema regge la crescita senza interventi manuali

├─ [ ] Valutare n8n Cloud vs self-hosted potenziato
├─ [ ] Migrazione storage a Cloudflare R2
├─ [ ] SLA contrattuale documentato
└─ [ ] Valutare migrazione Airtable → Supabase se la gestione base-per-cliente diventa insostenibile
```

---

## Errori critici da non fare

**Non costruire Fase 2 prima di validare il mercato.**
La multi-tenancy richiede 4-8 settimane di sviluppo. Se fatta prima di avere clienti confermati, è debito tecnico anticipato su un'ipotesi non verificata.

**Non esporre mai chiavi API nel frontend.**
Le webapp attuali lo fanno. Prima di mostrare il sistema a chiunque, questo va fixato (Fase 1).

**Non usare APIyi free tier con più di un cliente.**
2 RPM è il soffitto. Con due clienti attivi in parallelo → rate limit immediato → pipeline bloccata → churn.

---

## Stima costi infrastruttura SaaS (10 clienti)

| Componente | Costo attuale | Costo SaaS 10 clienti |
|---|---|---|
| VPS | €10-30/mese | €30-60/mese (upgrade RAM) |
| Airtable | €20-40/mese | €100-200/mese (10 workspace) |
| Gemini API diretta | €0 (free tier) | €20-80/mese (volume reale) |
| Clerk | €0 | €25/mese (piano base) |
| Stripe | €0 | €0 + 1.5% transazioni |
| Cloudflare R2 | €0 | €5-20/mese |
| Sentry | €0 | €0-26/mese |
| **Totale stimato** | **~€50-140/mese** | **~€180-400/mese** |

Con pricing a €150-300/mese per cliente → 10 clienti = €1.500-3.000/mese → margine operativo ~80%.

---

## Connected to
[[marketplace-roadmap-tecnica]] | [[marketplace-infra-costs]] | [[saas-strategia-lancio]] | [[saas-tech-stack]] | [[saas-pricing-retention]] | [[saas-validazione]]

## Layer infrastrutturali avanzati (gap detection 2026-05-05)
[[saas-tenancy-models]] | [[saas-message-queues]] | [[saas-rate-limiting]] | [[saas-observability]] | [[saas-infrastructure-as-code]] | [[saas-caching-strategy]]
