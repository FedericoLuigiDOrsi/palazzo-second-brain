---
title: "SaaS — Modelli di Tenancy a Confronto"
date: 2026-05-05
status: consolidated
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, database, multi-tenancy]
source: "Second Brain — Gap Detection sessione 2026-05-05 + NotebookLM 2026-05-07"
source_url: ""
aliases: ["tenancy models", "multi-tenancy patterns", "database isolation saas", "silo pool bridge"]
related: ["[[marketplace-saas-architecture]]", "[[saas-tech-stack]]", "[[saas-glossario]]", "[[saas-decision-framework-pre-code]]", "[[saas-day1-cheatsheet]]"]
flashcards: false
---

# SaaS — Modelli di Tenancy a Confronto

## Concetto

Esistono 3 architetture per isolare i dati tra clienti diversi in un SaaS. La scelta dipende dal trade-off tra costo operativo, isolamento dei dati e complessità. Non esiste la scelta giusta in assoluto — esiste quella giusta per la fase in cui sei.

## I 3 Pattern

### 1. Shared DB, Shared Schema (tenant_id su ogni tabella)
Tutti i clienti condividono lo stesso database e le stesse tabelle. Ogni record ha una colonna `tenant_id`. L'isolamento è garantito da query con `WHERE tenant_id = X` o via Row Level Security (RLS) in Postgres.

```sql
-- Pattern Postgres standard (variabile di sessione)
CREATE POLICY tenant_isolation ON products
  USING (tenant_id = current_setting('app.tenant_id')::uuid);

-- Pattern Supabase con JWT claim (più pulito)
CREATE POLICY "Isolate tenant data" ON projects
  FOR ALL
  USING (tenant_id = auth.jwt()->>'org_id')
  WITH CHECK (tenant_id = auth.jwt()->>'org_id');
```

**⚠️ Due regole non negoziabili:**
1. **Index mandatorio su `tenant_id`** — senza, ogni RLS check fa sequential scan dell'intera tabella → performance distrutte sotto carico
2. **`WITH CHECK` su INSERT/UPDATE** — impedisce a un utente di scrivere record con `tenant_id` di un altro (RLS senza CHECK protegge solo le letture)

**Pro:** un solo DB da gestire, costo infrastruttura minimo, aggiornamenti schema semplici (una sola migrazione). Scala fino a 10.000+ tenant.  
**Contro:** un bug nella policy RLS espone i dati di tutti. Noisy neighbor se un tenant ha volume anomalo.  
**Adatto a:** fase early, <100 clienti o B2C ad alta scala (10k+), dati non ultra-sensibili.

---

### 2. Shared DB, Schema Separato
Un solo database PostgreSQL, ma ogni tenant ha il proprio schema (namespace). Le tabelle si chiamano `tenant_abc.products`, `tenant_xyz.products`.

```sql
CREATE SCHEMA tenant_a;
CREATE SCHEMA tenant_b;

-- All'inizio della sessione applicativa per il tenant A
SET search_path TO tenant_a;
SELECT * FROM projects;  -- legge da tenant_a.projects automaticamente
```

**Pro:** isolamento logico forte, nessun `tenant_id` nelle query (routing nello schema), backup selettivo facile, possibili customizzazioni di schema per cliente Enterprise.  
**Contro:** le migrazioni devono girare su **ogni** schema separatamente — overhead operativo **+30%** rispetto a shared schema. 500 tenant = 500 migrazioni per ogni release. Richiede tooling come **Flyway** o **Liquibase** per orchestrare.  
**Adatto a:** 500-1000 tenant con qualche customizzazione richiesta da clienti Enterprise, ma senza requisiti di data residency stringenti.

---

### 3. DB Separato per Tenant
Ogni cliente ha il proprio database (o base Airtable, come your-use-case oggi). Isolamento completo — un cliente non può mai vedere i dati di un altro, nemmeno per bug.

**Pro:** massimo isolamento (100%), zero noisy neighbor, SLA per-tenant indipendenti, backup/restore granulare, piena compliance GDPR/HIPAA/data residency.  
**Contro:** **costo 3-5x superiore** a shared schema. Non scala operativamente oltre ~20-30 clienti senza automazione del provisioning (Kubernetes StatefulSets, RDS, Elastic Pools). Metriche cross-tenant difficili. Ogni release richiede migrazione su ogni DB.  
**Adatto a:** healthcare (HIPAA), fintech, PA — settori dove la compliance non è negoziabile. Oppure SaaS B2B "high-ticket" con pochi clienti Enterprise ad alto valore.

---

### 4. Pattern Tiered (Ibrido) — la scelta pragmatica

In realtà la maggior parte dei SaaS maturi usa un approccio **misto**:
- **Shared schema + RLS** per i piani Standard/Free → massima efficienza costi
- **Database-per-tenant** dedicato solo per i clienti Enterprise → compliance e SLA dedicati

Permette di avere il meglio dei due mondi: margini sani sui piccoli clienti, compliance e isolamento per i grandi clienti che lo pagano.

---

## Decision Framework — i 4 vettori

Per scegliere il pattern, valuta in ordine:

1. **Compliance / Data Residency**: se HIPAA, GDPR strict, PA → **Database-per-tenant** è obbligatorio. Game over.
2. **Costi vs Isolamento**: se margini stretti e nessun obbligo legale → **Shared Schema**. Se servono entrambi → **Separate Schemas** (compromesso).
3. **Customizzazione**: se i clienti Enterprise richiedono tabelle custom → **Separate Schemas** o **Database-per-tenant**. Lo Shared Schema non lo supporta.
4. **Numero di tenant**: 10.000+ tenant medio-piccoli → **Shared Schema**. <50 grandi clienti B2B → **Database-per-tenant** è sostenibile.

---

## Come si applica a your-use-case

**Fase attuale:** DB separato per tenant (Airtable base per cliente) — adatto fino a ~20 clienti.  
**Migrazione target:** quando si supera la soglia di gestibilità → Supabase con shared schema + RLS per `tenant_id`. Ogni record in Postgres avrà `tenant_id uuid NOT NULL`, RLS policy attivata su tutte le tabelle, `tenant_id` iniettato dal backend via `SET app.tenant_id` prima di ogni query.  
**Gate di migrazione:** quando aggiungere un nuovo cliente richiede >30 minuti di operazioni manuali.

## Perché è importante

Scegliere il modello sbagliato in anticipo significa riscrivere il data layer quando si scala. Sceglierlo troppo tardi (DB separato tenuto troppo a lungo) significa pagare costi operativi crescenti e avere 30 Airtable base da aggiornare ogni volta che cambia il data model.

---

## ⬆️ Update 2026-05-07 — il vocabolario AWS Silo/Pool/Bridge

I 3 pattern descritti sopra ragionano su **dove vivono i bytes** (DB). Il vocabolario canonico AWS SaaS Lens ragiona su una dimensione diversa: **cosa è condiviso e cosa è dedicato per ogni risorsa**, non solo per il DB.

### Silo / Pool / Bridge applicato a ogni risorsa

Una risorsa qualsiasi (DB, compute, queue, storage, auth) può stare in 3 stati:

- **SILO** — risorsa dedicata per tenant (max isolamento, costo lineare)
- **POOL** — risorsa condivisa tra tutti i tenant (max efficienza, isolamento logico)
- **BRIDGE** — parzialmente condivisa, partizionamento interno (es. schema-per-tenant, namespace K8s)

### Un SaaS reale è un mix per risorsa

Esempio realistico per B2B early-stage:

| Risorsa | Pattern | Perché |
|---|---|---|
| Database business | Pool (shared schema + RLS) | Costo, semplicità migrazioni |
| Auth (Clerk Org) | Bridge (1 tenant = 1 Clerk Org) | Logica B2B nativa nell'identity |
| Storage file | Bridge (1 bucket, prefix per tenant) | S3 prefix = isolamento logico |
| Coda async | Pool (1 coda, tenant_id nel payload) | Throughput aggregato |
| Compute (Next.js) | Pool (single deployment + middleware) | Default early-stage |

Questo è il **Mixed Model** — il pattern Tiered che la sezione 4 sopra anticipa.

### Cell-based architecture (livello pro)

Evoluzione di Silo/Bridge per scala globale: invece di 1 deployment per N tenant, fai *cell* = unità self-contained di N tenant (es. 500 tenant per cell). Quando una cell si riempie, ne deployi un'altra.

**Vantaggi:**
- Blast Radius limitato a 1 cell (un guasto non propaga agli altri)
- Compliance regionale facile (cell EU vs cell US per data residency)
- SLA per-cell indipendenti

**Svantaggi:**
- Estrema complessità di orchestrazione (Kubernetes + Terraform)
- Routing applicativo che mappa `tenant_id → cell_id`

**Quando serve:** 10.000+ tenant, scala globale, settori regulated multi-regione. Per [USER]/your-use-case è troppo presto, ma è importante saperlo perché **influenza come progetti la repo Day-1**: se prevedi cell-based futuro, `apps/api` deve già accettare `CELL_ID` come env var.

### Distinzione critica: Data Isolation vs Deployment Unit

I tutorial confondono i due. AWS/Azure li separano:

- **Data isolation** = chi può leggere quale riga (problema RLS)
- **Deployment unit** = quanti stack separati di compute/infra deploy-i (problema operations & blast radius)

Esempio: due tenant possono avere **dati siloed** (DB separati) ma girare sullo **stesso deployment unit** (stesso cluster, stessa pipeline CI/CD). Oppure il contrario: shared DB pool + deployment regionali separati per data residency.

**Perché ti riguarda subito:** il deployment unit determina CI/CD, observability, blast radius. La data isolation determina solo le query.

---

## Connected to
[[marketplace-saas-architecture]] | [[saas-tech-stack]] | [[saas-infrastructure-as-code]] | [[saas-architecture-notebooklm-reports]] | [[saas-glossario]] | [[saas-decision-framework-pre-code]] | [[saas-day1-cheatsheet]] | [[saas-repo-setup-notebooklm-reports]]

## Flashcard
Q: Quali sono i 3 pattern di tenancy in un SaaS e quale usa your-use-case oggi?
A: {{1. Shared DB + shared schema (tenant_id + RLS) — massima scalabilità. 2. Shared DB + schema separato — isolamento logico forte. 3. DB separato per tenant — massimo isolamento, non scala oltre ~20 clienti. your-use-case usa oggi il pattern 3 (Airtable base per cliente).}}
