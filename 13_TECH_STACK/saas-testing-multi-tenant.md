---
title: "SaaS — Testing Multi-tenant: Isolamento e Sicurezza"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, testing, nuovo]
source: "Marco Ferrante — gap detection pillar mancanti"
source_url: ""
aliases: ["saas testing", "test isolamento tenant", "RLS test", "multi-tenant security test"]
related: ["[[saas-rls-postgres]]", "[[saas-tenancy-models]]", "[[saas-message-queues]]", "[[marketplace-saas-architecture]]"]
flashcards: false
---

# SaaS — Testing Multi-tenant: Isolamento e Sicurezza

## Concetto

Il testing multi-tenant non è testare che il sistema funziona — è testare che il sistema **non si rompa nel modo sbagliato**: che un bug in un tenant non esponga o contagi un altro. Un test suite che verifica solo che le feature funzionano è necessario ma non sufficiente. Quello che può distruggere la reputazione è un data leak tra tenant — e quel tipo di bug non viene mai trovato dai test funzionali standard.

## Perché è importante

Il costo di un data leak tra tenant in un SaaS B2B non è solo tecnico — è legale (GDPR breach notification entro 72 ore), reputazionale (clienti che parlano tra loro), e commerciale (churn immediato di tutti i clienti). Verificare l'isolamento prima di onboardare il secondo cliente è l'unico modo per dormire di notte.

## Come si applica

### Test 1 — RLS isolation (SQL, obbligatorio prima di Fase 2)

Eseguire direttamente su Supabase SQL editor con due tenant distinti:

```sql
-- SETUP: crea due tenant di test
INSERT INTO tenant_config (tenant_id, plan, status) VALUES
  ('aaaaaaaa-0000-0000-0000-000000000001', 'starter', 'active'),
  ('bbbbbbbb-0000-0000-0000-000000000002', 'growth', 'active');

-- Inserisci dati per tenant A
SET app.tenant_id = 'aaaaaaaa-0000-0000-0000-000000000001';
INSERT INTO products (tenant_id, sku, title) VALUES
  (current_setting('app.tenant_id')::uuid, 'DT-TEST-001', 'Giacca test tenant A');

-- ✅ TEST 1: Tenant A vede solo i propri dati
SET app.tenant_id = 'aaaaaaaa-0000-0000-0000-000000000001';
SELECT count(*) FROM products;
-- Deve restituire: 1

-- ✅ TEST 2: Tenant B non vede i dati di Tenant A
SET app.tenant_id = 'bbbbbbbb-0000-0000-0000-000000000002';
SELECT count(*) FROM products;
-- Deve restituire: 0

-- ✅ TEST 3: Tenant B non può scrivere con tenant_id di A
SET app.tenant_id = 'bbbbbbbb-0000-0000-0000-000000000002';
INSERT INTO products (tenant_id, sku, title) VALUES
  ('aaaaaaaa-0000-0000-0000-000000000001', 'HACK-001', 'Tentativo data injection');
-- Deve fallire: ERROR: new row violates row-level security policy

-- CLEANUP
DELETE FROM products WHERE sku LIKE 'DT-TEST%';
DELETE FROM tenant_config WHERE tenant_id IN (
  'aaaaaaaa-0000-0000-0000-000000000001'::uuid,
  'bbbbbbbb-0000-0000-0000-000000000002'::uuid
);
```

**Se uno di questi test fallisce, non onboardare il secondo cliente.**

### Test 2 — Queue isolation (BullMQ, prima di Fase 2)

Verifica che i job di tenant A non interferiscano con tenant B:

```typescript
// test/queue-isolation.test.ts
import { describe, it, expect } from 'vitest';

describe('Queue tenant isolation', () => {
  it('job di tenant A non contamina output di tenant B', async () => {
    // Enqueue job per tenant A e B quasi simultaneamente
    await queue.add('process_sku', { tenant_id: 'tenant-A', sku_id: 'SKU-001' });
    await queue.add('process_sku', { tenant_id: 'tenant-B', sku_id: 'SKU-002' });
    
    // Aspetta completamento
    await waitForJobs(2);
    
    // Verifica che ogni job abbia aggiornato solo il proprio tenant
    const resultA = await getJobResult('tenant-A', 'SKU-001');
    const resultB = await getJobResult('tenant-B', 'SKU-002');
    
    expect(resultA.tenant_id).toBe('tenant-A');
    expect(resultB.tenant_id).toBe('tenant-B');
    // Nessun cross-contamination
  });

  it('quota di tenant A non consuma quota di tenant B', async () => {
    const quotaBefore = await getQuota('tenant-B');
    
    // Processa 50 SKU per tenant A
    for (let i = 0; i < 50; i++) {
      await queue.add('process_sku', { tenant_id: 'tenant-A', sku_id: `SKU-${i}` });
    }
    await waitForJobs(50);
    
    const quotaAfter = await getQuota('tenant-B');
    expect(quotaAfter.used).toBe(quotaBefore.used); // Quota B invariata
  });
});
```

### Test 3 — Rate limit isolation (Redis)

```typescript
it('rate limit di tenant A non impatta tenant B', async () => {
  // Esaurisci il rate limit di tenant A (10 req/minuto)
  for (let i = 0; i < 11; i++) {
    await ratelimit.limit('tenant-A');
  }
  
  // Tenant B deve passare normalmente
  const { success } = await ratelimit.limit('tenant-B');
  expect(success).toBe(true);
});
```

### Test 4 — API authorization (smoke test, prima di ogni deploy)

Verifica che le API backend rifiutino richieste cross-tenant:

```typescript
describe('API authorization', () => {
  it('tenant A non può leggere dati di tenant B via API', async () => {
    const tokenA = await getJwtToken('user-tenant-A');
    
    // Tenta di accedere a una risorsa di tenant B
    const response = await fetch('/api/products?tenant_id=tenant-B', {
      headers: { Authorization: `Bearer ${tokenA}` }
    });
    
    expect(response.status).toBe(403); // Forbidden, non 200 o 404
  });
  
  it('service_role non è accessibile dal frontend', async () => {
    // Verifica che le route frontend usino il JWT utente, non service_role
    const frontendClient = createClient(url, PUBLIC_ANON_KEY); // Non service key
    const { data, error } = await frontendClient.from('tenant_config').select('*');
    
    // RLS deve bloccare tutto senza tenant_id nel JWT
    expect(data).toBeNull();
    expect(error).not.toBeNull();
  });
});
```

### Test 5 — Storage isolation (R2/Supabase Storage)

```typescript
it('tenant A non può accedere ai file di tenant B', async () => {
  // Tenta di leggere path di tenant B con credenziali di tenant A
  const response = await fetch(
    `https://cdn.example.io/tenants/tenant-B/products/SKU-001/photo.jpg`,
    { headers: { Authorization: `Bearer ${tokenA}` } }
  );
  
  expect(response.status).toBe(403);
});
```

### Checklist pre-go-live multi-tenant

```
Prima di onboardare il SECONDO cliente:
[ ] Test RLS isolation (tutti e 3 i casi) → pass
[ ] Test queue isolation → pass
[ ] Test rate limit isolation → pass
[ ] Test API authorization → pass
[ ] Test storage isolation → pass
[ ] Verifica che FORCE ROW LEVEL SECURITY sia attivo su tutte le tabelle
[ ] Verifica che service_role NON sia usato nelle webapp frontend
[ ] Verifica che ogni tabella con dati tenant abbia l'indice su tenant_id

Prima di ogni deploy in produzione:
[ ] Smoke test RLS (almeno Test 1 del SQL)
[ ] Smoke test API authorization
[ ] Verifica che le migrazioni schema siano state applicate a tutti gli ambienti
```

### Load test — quando serve

Non serve per i primi 5-10 clienti. Diventa necessario quando superi 20 clienti attivi o quando un singolo cliente ha picchi di >100 job/ora.

**Tool:** k6 (open source) o Artillery.
**Scenario minimo:** 5 tenant simultanei che mandano 20 job ciascuno → verifica che la coda regga, che i retry funzionino, che la latenza per ogni tenant sia accettabile.

## Connected to
[[saas-rls-postgres]] | [[saas-tenancy-models]] | [[saas-message-queues]] | [[saas-rate-limiting]] | [[marketplace-saas-architecture]]

## Flashcard
Q: Quali sono i 3 test SQL obbligatori per verificare l'isolamento RLS prima di onboardare un secondo cliente?
A: {{1. Tenant A vede SOLO i propri record (count corretto). 2. Tenant B vede ZERO record di Tenant A. 3. Tenant B NON PUÒ inserire record con tenant_id di A — deve fallire con RLS violation. Se uno dei tre fallisce, non onboardare.}}

Q: Perché un test suite funzionale standard non è sufficiente per un SaaS multi-tenant?
A: {{I test funzionali verificano che le feature funzionino per un singolo utente. Non verificano che i dati di un tenant non siano visibili a un altro in caso di bug nella policy RLS, nella logica di routing della coda, o nella gestione del JWT. Il data leak tra tenant non produce un errore — produce un silenzioso accesso non autorizzato.}}
