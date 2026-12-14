---
title: "SaaS — Rate Limiting per Tenant"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, billing, nuovo]
source: "Second Brain — Gap Detection sessione 2026-05-05"
source_url: ""
aliases: ["rate limit", "quota per tenant", "usage enforcement", "token bucket"]
related: ["[[marketplace-saas-architecture]]", "[[saas-message-queues]]", "[[saas-tech-stack]]"]
flashcards: false
---

# SaaS — Rate Limiting per Tenant

## Concetto

Il rate limiting in un SaaS non è solo bloccare chi abusa del sistema — è come enforci i limiti di piano. Un cliente Starter a €50/mese non può consumare risorse da cliente Pro a €300/mese. Il rate limit è il meccanismo che rende reale la differenza tra piani.

Due livelli distinti:
1. **Quota mensile** (es. 100 SKU/mese per Starter) — enforcement basato su contatore
2. **Rate limit real-time** (es. max 10 job/minuto) — enforcement basato su sliding window

## Pattern: Token Bucket

Ogni tenant ha un "secchio" con N token. Ogni job consuma 1 token. I token si ricaricano nel tempo (es. 100 al mese, o 10 al minuto).

```
Starter:  100 token/mese  → esauriti → blocco con messaggio upgrade
Growth:   500 token/mese  → esauriti → overage billing
Pro:      2000 token/mese → esauriti → overage billing
```

**Implementazione con Upstash Redis:**
```typescript
import { Ratelimit } from "@upstash/ratelimit";

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "1 m"), // 10 req/minuto
  prefix: `tenant:${tenantId}`, // isolamento per tenant
});

const { success, remaining } = await ratelimit.limit(tenantId);
if (!success) throw new Error("QUOTA_EXCEEDED");
```

## Pattern: Usage Gate (quota mensile)

Prima di accettare un job, il backend controlla il contatore mensile:

```typescript
async function checkQuota(tenantId: string) {
  const usage = await db.query(
    "SELECT sku_count FROM monthly_usage WHERE tenant_id = $1 AND month = $2",
    [tenantId, currentMonth()]
  );
  const plan = await getPlan(tenantId); // { limit: 100, overage: false }
  
  if (usage.sku_count >= plan.limit && !plan.overage) {
    throw new QuotaExceededError("Starter limit reached. Upgrade to continue.");
  }
}
```

## Cosa restituire al cliente quando supera la quota

Mai un errore 500 generico. Il cliente deve sapere esattamente cosa sta succedendo:

```json
{
  "error": "QUOTA_EXCEEDED",
  "message": "Hai raggiunto il limite di 100 SKU/mese del piano Starter.",
  "usage": { "current": 100, "limit": 100 },
  "upgrade_url": "https://app.example.io/billing/upgrade"
}
```

L'header `Retry-After` con la data di reset del mese è buona pratica.

## Come si applica a your-use-case

**Senza rate limit:** un cliente con molti SKU consuma tutta la capacità Gemini → gli altri clienti si rallentano o bloccano.

**Implementazione minima per fase 2:**
1. Tabella `monthly_usage(tenant_id, month, sku_count)` in Supabase/Airtable Config
2. Ogni job incrementa `sku_count` per quel tenant
3. Prima di processare: check `sku_count >= plan.limit`
4. Se superato: blocca il job, notifica cliente via email con link upgrade
5. Fine mese: reset contatore (Stripe `invoice.paid` webhook è il trigger)

## Perché è importante

Senza enforcement della quota, il pricing model è teorico. Un cliente Starter che processa 500 SKU/mese al prezzo di 100 SKU sta distruggendo il margine. Il rate limit è l'infrastruttura che rende il pricing reale.

## Connected to
[[marketplace-saas-architecture]] | [[saas-message-queues]] | [[saas-tech-stack]]

## Flashcard
Q: Qual è la differenza tra quota mensile e rate limit real-time in un SaaS?
A: {{Quota mensile = contatore totale per il periodo (es. 100 SKU/mese) — enforcement su totale cumulativo. Rate limit real-time = sliding window nel tempo (es. 10 job/minuto) — enforcement sulla velocità. Un cliente può non aver esaurito la quota mensile ma essere throttled nel minuto corrente.}}
