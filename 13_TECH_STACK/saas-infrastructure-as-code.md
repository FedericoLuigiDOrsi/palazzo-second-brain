---
title: "SaaS — Infrastructure as Code e Onboarding Automation"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, automazione, nuovo]
source: "Second Brain — Gap Detection sessione 2026-05-05"
source_url: ""
aliases: ["IaC", "infrastructure as code", "provisioning automatico", "onboarding automation saas"]
related: ["[[marketplace-saas-architecture]]", "[[saas-tenancy-models]]", "[[saas-message-queues]]"]
flashcards: false
---

# SaaS — Infrastructure as Code e Onboarding Automation

## Concetto

Infrastructure as Code (IaC) è il principio che tutto ciò che si crea manualmente (database, bucket storage, credenziali, configurazioni) deve essere riproducibile tramite codice. In un SaaS, questo si traduce in: quando si onboarda un nuovo cliente, tutto l'ambiente viene creato automaticamente da uno script, non da un umano che clicca su interfacce.

**Senza IaC:** aggiungere un cliente = 45 minuti di operazioni manuali (crea Airtable base, imposta cartella Drive/R2, crea credenziali n8n, scrivi config table, manda email). Non scala oltre 5-10 clienti.

**Con IaC:** `POST /api/onboarding { plan: "growth", email: "cliente@email.com" }` → tutto il resto è automatico in <60 secondi.

## Tool principali

| Tool | Scope | Curva apprendimento |
|---|---|---|
| **Terraform** | Infra cloud generale (AWS, GCP, Cloudflare) | Alta |
| **Pulumi** | Come Terraform ma scritto in TypeScript/Python | Media |
| **Script custom Node.js** | Per API proprietarie (Airtable, n8n, Stripe) | Bassa |
| **GitHub Actions** | CI/CD — deploy automatico dei workflow | Bassa |

Per your-use-case, Terraform/Pulumi sono overkill nella fase attuale. Uno script Node.js che chiama le API è sufficiente.

## Quale evento Stripe usare come trigger

Le note iniziali citavano `checkout.session.completed` — è corretto per il trigger immediato, ma per **confermare l'attivazione effettiva** della subscription è meglio `invoice.paid`:

| Evento | Quando scatta | Affidabile per attivazione? |
|---|---|---|
| `checkout.session.completed` | Subito dopo checkout | ⚠️ Subscription può essere `incomplete` (pagamento async, 3DS) |
| `invoice.paid` | Solo dopo pagamento confermato | ✅ Stato definitivo, attivazione sicura |
| `customer.subscription.updated` | A ogni cambio piano | ✅ Per upgrade/downgrade |
| `customer.subscription.deleted` | Cancellazione | ✅ Per teardown |

**Pattern raccomandato:** ascoltare entrambi `checkout.session.completed` (per pre-provisioning) e `invoice.paid` (per attivazione finale). Il primo crea la riga Config Table con `status: "pending"`, il secondo la promuove a `status: "active"`.

## Il Provisioning Script per your-use-case

Quando un cliente completa il checkout Stripe e arriva `invoice.paid`, parte questo flow:

```typescript
async function provisionTenant(stripeCustomerId: string, plan: Plan) {
  const tenantId = generateUUID();
  
  // 1. Crea Airtable base da template
  const airtableBase = await airtable.duplicateBase(TEMPLATE_BASE_ID, {
    name: `your-use-case — ${clientName}`
  });
  
  // 2. Crea cartella R2 per storage foto
  await r2.createPrefix(`tenants/${tenantId}/products/`);
  
  // 3. Registra Config Table
  await configTable.insert({
    tenant_id: tenantId,
    airtable_base_id: airtableBase.id,
    r2_prefix: `tenants/${tenantId}/`,
    plan: plan,
    status: "active",
    stripe_customer_id: stripeCustomerId,
  });
  
  // 4. Crea credenziali n8n per questo tenant
  await n8nApi.createCredential({
    name: `Airtable — ${tenantId}`,
    type: "airtableTokenApi",
    data: { token: airtableBase.apiKey }
  });
  
  // 5. Email di benvenuto con link alla dashboard
  await resend.send({
    to: clientEmail,
    subject: "Il tuo your-use-case è pronto",
    template: "onboarding",
    data: { dashboard_url: `https://app.example.io/${tenantId}` }
  });
  
  return { tenantId, dashboardUrl };
}
```

## Il Teardown Script — soft delete + cleanup deferito

Quando arriva `customer.subscription.deleted`, **mai cancellare dati immediatamente**. Pattern corretto:

**Step 1 — Soft delete (sincrono nel webhook, <100ms):**
```typescript
async function handleSubscriptionDeleted(event) {
  const customerId = event.data.object.customer;
  await db.update("tenant_config", {
    status: "cancelled",
    cancelled_at: new Date()
  }, { stripe_customer_id: customerId });
  // Le RLS policy escludono automaticamente questo tenant da tutte le query
}
```

**Step 2 — Cleanup deferito (job BullMQ, dopo grace period):**
```typescript
// Schedulato a +30 giorni
await cleanupQueue.add('tenant_teardown', { tenant_id }, {
  delay: 30 * 24 * 60 * 60 * 1000  // 30 giorni
});
```

Il job di cleanup esegue: archive dati su cold storage, elimina credenziali n8n, purge cache Redis, cancella foto da R2. Tutto **fuori dal webhook** — il webhook deve rispondere a Stripe in <5s o viene retried.

**Regola:** il webhook fa solo il flag `status="cancelled"`. Tutto il resto è deferito a un job — non bloccante, retryable, monitorabile.

## CI/CD per i workflow n8n

I workflow n8n sono già in Git. Manca il deploy automatico. Setup minimo:

```yaml
# .github/workflows/deploy-n8n.yml
on:
  push:
    branches: [main]
    paths: ['workflows/**']

jobs:
  deploy:
    steps:
      - uses: actions/checkout@v4
      - name: Deploy workflows to n8n
        run: |
          for file in workflows/*.json; do
            curl -X PUT "$N8N_URL/api/v1/workflows/$(jq -r .id $file)" \
              -H "X-N8N-API-KEY: $N8N_API_KEY" \
              -d @$file
          done
```

Ogni `git push main` aggiorna automaticamente i workflow in produzione — senza accesso manuale all'interfaccia n8n.

## Come si applica a your-use-case

**Fase 1 (adesso):** nessun IaC necessario — c'è un solo tenant.  
**Fase 2 (multi-tenancy):** il provisioning script è il primo artefatto da costruire. Senza di esso, aggiungere il secondo cliente richiede le stesse 45 minuti del primo.  
**Gate:** costruire lo script *prima* di onboardare il secondo cliente, non dopo.

## Perché è importante

Ogni operazione manuale nell'onboarding è un bug latente. Un passo dimenticato (credenziale n8n mancante, prefisso R2 sbagliato) causa un cliente che "non funziona" fin dal giorno 1 — il momento peggiore per l'esperienza. Lo script è anche documentazione: mostra esattamente quali risorse esistono per ogni tenant.

## Connected to
[[marketplace-saas-architecture]] | [[saas-tenancy-models]] | [[saas-message-queues]] | [[saas-architecture-notebooklm-reports]]

## Flashcard
Q: Qual è il trigger ideale per il provisioning automatico di un nuovo tenant your-use-case e cosa deve creare?
A: {{Trigger: webhook Stripe `checkout.session.completed`. Crea automaticamente: Airtable base da template, prefisso R2, riga Config Table, credenziale n8n, email onboarding con URL dashboard. Tutto in <60 secondi, zero operazioni manuali.}}
