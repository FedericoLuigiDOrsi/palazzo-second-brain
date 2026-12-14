---
title: "SaaS — RLS Postgres: implementazione pratica"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, database, nuovo]
source: "Studio gap MOC your-use-case SaaS — sessione 2026-05-05"
source_url: ""
aliases: ["RLS", "Row Level Security", "postgres multi-tenant security", "supabase RLS"]
related: ["[[saas-tenancy-models]]", "[[marketplace-saas-architecture]]", "[[saas-infrastructure-as-code]]"]
flashcards: false
---

# SaaS — RLS Postgres: implementazione pratica

## Concetto

Row Level Security (RLS) è un meccanismo Postgres che aggiunge una clausola `WHERE` automatica e invisibile a ogni query su una tabella. La logica di accesso vive nel database — non nel codice applicativo. Questo significa che anche se un bug nel backend dimentica di filtrare per `tenant_id`, il database non restituirà mai dati di un altro tenant.

**Analogia:** è come se ogni riga del database avesse una serratura, e la chiave viene controllata automaticamente prima di ogni lettura o scrittura — senza che il codice lo chieda esplicitamente.

## Implementazione step by step

### Step 1 — Schema base con tenant_id

```sql
CREATE TABLE products (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id   uuid NOT NULL,  -- mai nullable
  sku         text NOT NULL,
  title       text,
  status      text DEFAULT 'RAW_WAITING',
  created_at  timestamptz DEFAULT now()
);

-- Indice OBBLIGATORIO su tenant_id
-- Senza questo, ogni policy check fa sequential scan
CREATE INDEX idx_products_tenant_id ON products(tenant_id);
```

### Step 2 — Abilitare RLS sulla tabella

```sql
-- RLS disabilitato di default, va abilitato esplicitamente per ogni tabella
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- ⚠️ FORCE anche per il table owner (superuser bypassa RLS di default)
ALTER TABLE products FORCE ROW LEVEL SECURITY;
```

### Step 3 — Le policy

**Pattern A — Postgres standard (session variable):**
```sql
-- Il backend imposta la variabile per ogni connessione:
-- SET app.tenant_id = 'uuid-del-tenant';

CREATE POLICY tenant_isolation ON products
  FOR ALL
  USING (tenant_id = current_setting('app.tenant_id')::uuid)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::uuid);
```

**Pattern B — Supabase con JWT claim (più pulito per SaaS):**
```sql
-- Il JWT contiene: { "org_id": "uuid-del-tenant" }
-- Supabase Auth lo espone via auth.jwt()

CREATE POLICY tenant_isolation ON products
  FOR ALL
  USING (tenant_id = (auth.jwt() ->> 'org_id')::uuid)
  WITH CHECK (tenant_id = (auth.jwt() ->> 'org_id')::uuid);
```

**Perché `WITH CHECK` è obbligatorio:**
- `USING` protegge letture (SELECT, UPDATE, DELETE) — filtra le righe visibili
- `WITH CHECK` protegge scritture (INSERT, UPDATE) — impedisce di scrivere con `tenant_id` di un altro
- Senza `WITH CHECK`, un utente potrebbe inserire righe con `tenant_id = uuid-di-altri`

### Step 4 — Policy per ruoli diversi

```sql
-- Operatori del tenant: solo i propri dati
CREATE POLICY tenant_operator ON products
  FOR ALL
  TO authenticated
  USING (tenant_id = (auth.jwt() ->> 'org_id')::uuid)
  WITH CHECK (tenant_id = (auth.jwt() ->> 'org_id')::uuid);

-- Admin your-use-case: accesso a tutto (per supporto/debug)
CREATE POLICY admin_bypass ON products
  FOR ALL
  TO service_role  -- Supabase service_role bypassa RLS automaticamente
  USING (true);
```

### Step 5 — Come il backend inietta il tenant_id

**Pattern Supabase (raccomandato):**
```typescript
// Nel middleware, dopo verifica JWT:
const supabase = createClient(url, key, {
  global: {
    headers: { Authorization: `Bearer ${userJwt}` }  // JWT con org_id
  }
});
// Tutte le query di questo client rispettano RLS automaticamente
const { data } = await supabase.from('products').select('*');
// Restituisce SOLO i prodotti del tenant del JWT — zero codice extra
```

**Pattern Postgres standard:**
```typescript
// Prima di ogni query, imposta la sessione
await db.query(`SET app.tenant_id = '${tenantId}'`);
// Poi esegui le query normalmente
const products = await db.query('SELECT * FROM products');
```

## Trappole comuni

**1. Dimenticare FORCE ROW LEVEL SECURITY**
Il superuser Postgres (e il role owner della tabella) bypassano RLS per default. Con Supabase, il `service_role` bypassa RLS — non usarlo mai nelle webapp cliente, solo nei worker di sistema.

**2. Policy senza index → performance distrutta**
Ogni row che Postgres valuta per la policy richiede un lookup su `tenant_id`. Senza indice → sequential scan → con 100.000 righe e 50 tenant = 50 scansioni complete per ogni query. L'indice su `tenant_id` è prerequisito, non ottimizzazione.

**3. Tabelle dimenticatè**
RLS va abilitato su **ogni** tabella che contiene dati tenant. Log tables, join tables, tutto. Se dimentichi una tabella → data leakage.

**4. N+1 con RLS**
Alcune ORM (Prisma) fanno query separate per ogni relazione. Con RLS attivo, ogni query separata deve passare il check. Usa `include` e `join` per ridurre il numero di round-trip.

## Come testare che RLS funziona

```sql
-- Imposta il contesto di un tenant specifico
SET app.tenant_id = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';

-- Questa query deve restituire SOLO i prodotti di quel tenant
SELECT count(*) FROM products;

-- Cambia tenant
SET app.tenant_id = 'ffffffff-gggg-hhhh-iiii-jjjjjjjjjjjj';

-- Deve restituire UN NUMERO DIVERSO (solo i prodotti di questo tenant)
SELECT count(*) FROM products;

-- Testa che non puoi inserire con tenant_id sbagliato
INSERT INTO products (tenant_id, sku) VALUES ('uuid-di-altro-tenant', 'TEST');
-- Deve fallire con ERROR: new row violates row-level security policy
```

## Come si applica a your-use-case SaaS

**Oggi (Fase 1-3):** Airtable base per tenant — no RLS necessario. L'isolamento è strutturale.

**Fase 5 (migrazione a Supabase):** ogni tabella INVENTARIO, LOG_PIPELINE, CONTABILITA avrà `tenant_id`. Il pattern da usare sarà **Supabase JWT con custom claim `org_id`** — il backend (n8n worker) usa `service_role` per scritture, il frontend (Control Tower) usa il JWT del cliente per letture.

**Gate di implementazione:** quando aggiungere un nuovo cliente richiede >30 minuti → trigger per la migrazione. La RLS si scrive in 1h per 5 tabelle; la migrazione dei dati richiede più tempo.

## Connected to
[[saas-tenancy-models]] | [[marketplace-saas-architecture]] | [[saas-infrastructure-as-code]]

## Flashcard
Q: Cosa fa `WITH CHECK` in una policy RLS e perché è obbligatorio oltre a `USING`?
A: {{`USING` filtra le righe nelle letture (SELECT/UPDATE/DELETE — cosa puoi vedere). `WITH CHECK` valida le scritture (INSERT/UPDATE — cosa puoi scrivere). Senza `WITH CHECK`, un utente può inserire righe con `tenant_id` di un altro tenant — RLS protegge solo in lettura, non in scrittura.}}

Q: Perché `FORCE ROW LEVEL SECURITY` è necessario oltre a `ENABLE ROW LEVEL SECURITY`?
A: {{`ENABLE` attiva RLS per gli utenti normali. Il table owner e il superuser la bypassano per default. `FORCE` rimuove questo bypass anche per il proprietario — in Supabase, il `service_role` bypassa RLS, quindi va usato solo nei worker di sistema, mai nel client del frontend.}}
