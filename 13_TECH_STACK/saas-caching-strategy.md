---
title: "SaaS — Caching Strategy: Edge Cache e Application Cache"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, performance, nuovo]
source: "Second Brain — Gap Detection sessione 2026-05-05"
source_url: ""
aliases: ["caching", "redis cache", "cdn cache", "edge cache", "upstash"]
related: ["[[marketplace-saas-architecture]]", "[[saas-rate-limiting]]", "[[saas-tenancy-models]]"]
flashcards: false
---

# SaaS — Caching Strategy: Edge Cache e Application Cache

## Concetto

La cache è una copia temporanea di un dato costoso da calcolare o recuperare, salvata in un posto più veloce. In un SaaS multi-tenant, la cache riduce i costi API, abbassa la latenza percepita e protegge il database da picchi di traffico.

Due livelli distinti:
1. **Edge cache (CDN)** — per contenuto statico e semi-statico (immagini, HTML)
2. **Application cache (Redis)** — per dati strutturati che cambiano raramente ma vengono letti spesso

## Edge Cache — Cloudflare / Vercel CDN

Ogni immagine prodotto generata dall'AI (sfondo rimosso, presentata) non deve essere rigenereata ogni volta che un cliente apre la dashboard. Va servita dal CDN più vicino geograficamente.

**Pattern con Cloudflare R2 + CDN:**
```
URL immagine: https://cdn.example.io/tenants/{tenantId}/products/{SKU}/ai_processed.jpg

Prima richiesta:
  Client → CDN (MISS) → R2 → file → CDN salva in cache → Client

Richieste successive (fino a TTL):
  Client → CDN (HIT) → file istantaneo, R2 non viene contattato
```

Cache TTL per immagini prodotto: 30 giorni (le immagini AI non cambiano dopo approvazione QC).  
Cache invalidation: quando un operatore fa "Rigenera AI" → `purge_cache(tenantId, SKU)`.

## Application Cache — Redis / Upstash

Dati strutturati che cambiano raramente ma vengono letti su ogni job:

### Config Tenant (hot path)
Ogni job n8n che parte legge la Config Table per sapere quale Airtable base usare, quale prefisso R2, qual è il piano del cliente. Con 500 job/giorno per 10 clienti = 5.000 letture/giorno alla Config Table.

Con cache Redis:
```typescript
async function getTenantConfig(tenantId: string) {
  const cached = await redis.get(`config:${tenantId}`);
  if (cached) return JSON.parse(cached);
  
  const config = await db.query("SELECT * FROM tenant_config WHERE id = $1", [tenantId]);
  await redis.setex(`config:${tenantId}`, 3600, JSON.stringify(config)); // TTL 1h
  return config;
}
```

**Invalidazione:** quando il piano cambia (Stripe webhook) o quando si aggiorna la config → `redis.del(`config:${tenantId}`)`.

### Piano e quota (hot path per rate limiting)
Il contatore quota mensile per tenant vive in Redis, non nel DB. Redis è atomico e in-memory: incremento e check quota avvengono in <1ms, senza rischio di race condition.

```typescript
const key = `quota:${tenantId}:${currentMonth()}`;
const count = await redis.incr(key);
await redis.expire(key, 35 * 24 * 60 * 60); // TTL 35 giorni (copre fine mese)

if (count > plan.limit) throw new QuotaExceededError();
```

## Cosa NON cachare

- **Dati prodotto** (status, campi editabili) — cambiano frequentemente, la cache sarebbe stale subito
- **Dati di billing** — sempre freschi dal DB/Stripe
- **Dati di auth** — JWT già gestito da Clerk, non replicare

## Come si applica a your-use-case

**Fase 2 (multi-tenancy):**
- Upstash Redis (serverless, pay-per-use) per config tenant e quota counter
- Cloudflare R2 con CDN per tutte le immagini AI processate

**Stima risparmio:**
- 5.000 letture/giorno Config Table → quasi zero se in cache (Redis: ~€0.001 vs Airtable API call quota)
- Immagini CDN: TTFB da 800ms (R2 direct) a <50ms (CDN hit) → dashboard percepita 10x più veloce

## Perché è importante

In un SaaS, il costo operativo scala con i clienti. Senza cache, ogni nuovo cliente aggiunge N chiamate DB/API al giorno. Con cache, il margine per cliente migliora all'aumentare del volume — è uno dei pochi effetti di scala positivi nell'infrastruttura.

## Connected to
[[marketplace-saas-architecture]] | [[saas-rate-limiting]] | [[saas-tenancy-models]]

## Flashcard
Q: Perché il contatore quota mensile per tenant vive in Redis e non nel database?
A: {{Redis è atomico e in-memory: incr e check quota avvengono in <1ms senza race condition. Il DB avrebbe latenza 10-100x superiore e rischio di double-increment sotto carico parallelo. Redis è l'unico posto dove un'operazione read-modify-write è garantita atomica senza lock espliciti.}}
