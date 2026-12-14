---
title: "SaaS — Provisioning Script: guida implementativa"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, automazione, nuovo]
source: "Studio gap MOC your-use-case SaaS — sessione 2026-05-05"
source_url: ""
aliases: ["provisioning script", "onboarding automation", "tenant setup script"]
related: ["[[saas-infrastructure-as-code]]", "[[saas-stripe-customer-portal]]", "[[saas-tenancy-models]]", "[[marketplace-saas-architecture]]"]
flashcards: false
---

# SaaS — Provisioning Script: guida implementativa

## Concetto

Il provisioning script è il codice che crea automaticamente l'ambiente di un nuovo tenant al momento dell'acquisto. È la differenza tra "onboarding in 45 minuti di operazioni manuali" e "onboarding in 60 secondi, zero intervento umano". Va scritto **prima** di onboardare il secondo cliente, non dopo.

## Principi fondamentali

**Idempotenza:** lo script deve poter girare due volte sullo stesso `stripe_customer_id` senza creare duplicati. Se qualcosa fallisce a metà e il webhook viene retried da Stripe, non deve creare un secondo ambiente.

**Atomicità:** se uno step fallisce (es. Airtable API down), lo script non lascia un tenant "a metà". O completa tutto, o annota il fallimento e il webhook Stripe può riprovare.

**Separazione trigger → provisioning:** il webhook risponde a Stripe in <5s. Il provisioning pesante (che può durare 10-30s) gira in un job BullMQ separato — non blocca mai il webhook.

## Architettura del flow

```
Stripe → webhook invoice.paid
  └─ Handler: verifica firma, estrae customer_id, risponde 200 a Stripe (<1s)
       └─ Enqueue: provisioningQueue.add('provision_tenant', { stripe_customer_id })

BullMQ Worker (asincrono):
  1. Idempotency check — esiste già in Config Table?
  2. Crea Airtable base da template
  3. Crea prefisso R2 / cartella storage
  4. Scrive Config Table (status: "provisioning")
  5. Crea credenziale n8n per questo tenant
  6. Aggiorna Config Table (status: "active")
  7. Invia email di benvenuto
```

## Implementazione Node.js

### Webhook handler (leggero, risponde in <1s)

```typescript
// POST /api/webhooks/stripe
export async function stripeWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature']!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'invoice.paid':
      const invoice = event.data.object as Stripe.Invoice;
      if (invoice.billing_reason === 'subscription_create') {
        // Solo al primo pagamento, non ai rinnovi mensili
        await provisioningQueue.add('provision_tenant', {
          stripe_customer_id: invoice.customer as string,
          plan: getPlanFromInvoice(invoice),
          email: invoice.customer_email,
        }, { attempts: 3, backoff: { type: 'exponential', delay: 5000 } });
      }
      break;

    case 'customer.subscription.deleted':
      await teardownQueue.add('teardown_tenant', {
        stripe_customer_id: event.data.object.customer as string,
      });
      break;
  }

  res.status(204).send();
}
```

### Worker di provisioning

```typescript
const provisioningWorker = new Worker('provisioning', async (job) => {
  const { stripe_customer_id, plan, email } = job.data;

  // 1. IDEMPOTENCY CHECK
  const existing = await db.query(
    'SELECT id FROM tenant_config WHERE stripe_customer_id = $1',
    [stripe_customer_id]
  );
  if (existing.rows.length > 0) {
    console.log(`Tenant già esiste per ${stripe_customer_id}, skip`);
    return;  // Idempotente: se esiste già, non fare nulla
  }

  const tenantId = crypto.randomUUID();

  // 2. CREA AIRTABLE BASE (da template)
  const airtableBase = await createAirtableBase(tenantId);
  // Funzione: duplica TEMPLATE_BASE_ID con nome "your-use-case — {tenantId}"

  // 3. CREA PREFISSO R2
  await r2Client.putObject({
    Bucket: 'example-saas',
    Key: `tenants/${tenantId}/.keep`,  // File placeholder per creare il prefisso
    Body: '',
  });

  // 4. SCRIVI CONFIG TABLE (status: provisioning — non ancora attivo)
  await db.query(`
    INSERT INTO tenant_config
      (id, stripe_customer_id, airtable_base_id, r2_prefix, plan, status, created_at)
    VALUES ($1, $2, $3, $4, $5, 'provisioning', now())
  `, [tenantId, stripe_customer_id, airtableBase.id, `tenants/${tenantId}/`, plan]);

  // 5. CREA CREDENZIALE N8N
  await createN8nCredential(tenantId, airtableBase.apiKey);

  // 6. ATTIVA TENANT
  await db.query(
    "UPDATE tenant_config SET status = 'active' WHERE id = $1",
    [tenantId]
  );

  // 7. EMAIL DI BENVENUTO
  await resend.emails.send({
    from: 'noreply@example.io',
    to: email,
    subject: 'Il tuo your-use-case SaaS è pronto',
    html: `<p>Accedi alla dashboard: <a href="https://app.example.io/${tenantId}">Apri</a></p>`
  });

}, { connection: redis, attempts: 3 });

// Gestione errori — se fallisce dopo step 4, il tenant è in "provisioning"
// → admin può vederlo e triggerare il retry manualmente
provisioningWorker.on('failed', async (job, err) => {
  console.error(`Provisioning fallito per ${job?.data.stripe_customer_id}:`, err);
  await sendAdminAlert(`Provisioning fallito: ${job?.data.stripe_customer_id} — ${err.message}`);
});
```

## Gestione degli errori e retry

**Step 1-3** (Airtable, R2): se falliscono, il tenant non è in Config Table → nessun problema, il retry ri-esegue dall'inizio (idempotency check passa, si crea da zero).

**Step 4-6** (Config Table scritta): se fallisce il step 5 o 6, il tenant è in stato `"provisioning"` indefinitamente. Il retry crea un secondo Airtable base (viola l'idempotenza a questo punto).

**Soluzione:** step 4 scrive anche `airtable_base_id` — il retry al punto 1 trova il record esistente (status: "provisioning") e **riprende dallo step mancante** invece di ripartire da zero:

```typescript
// Idempotency check avanzato
const existing = await db.query(
  'SELECT id, status, airtable_base_id FROM tenant_config WHERE stripe_customer_id = $1',
  [stripe_customer_id]
);

if (existing.rows[0]?.status === 'active') return;  // Già completato

if (existing.rows[0]?.status === 'provisioning') {
  // Riprendi dalla credenziale n8n in avanti (Airtable base già creata)
  const { id: tenantId, airtable_base_id } = existing.rows[0];
  await createN8nCredential(tenantId, await getAirtableApiKey(airtable_base_id));
  await db.query("UPDATE tenant_config SET status = 'active' WHERE id = $1", [tenantId]);
  return;
}
// Altrimenti: inizia da zero
```

## Dashboard admin per monitoring provisioning

Una vista operativa minima in Control Tower che mostra i tenant in stato `"provisioning"` da più di 5 minuti — con pulsante "Retry":

```
Tenant          | Status          | Da quando  | Azione
----------------|-----------------|------------|----------
stripe_cus_ABC  | provisioning    | 12 min     | [Retry]
stripe_cus_XYZ  | active          | 2 giorni   | ✅
```

## Teardown (cancellazione)

```typescript
const teardownWorker = new Worker('teardown', async (job) => {
  const { stripe_customer_id } = job.data;

  // Step 1: soft delete immediato (blocca accesso)
  await db.query(
    "UPDATE tenant_config SET status = 'cancelled', cancelled_at = now() WHERE stripe_customer_id = $1",
    [stripe_customer_id]
  );

  // Step 2: schedula cleanup dati tra 30 giorni (GDPR grace period)
  await cleanupQueue.add('hard_delete_tenant', { stripe_customer_id }, {
    delay: 30 * 24 * 60 * 60 * 1000  // 30 giorni
  });
});
```

Il cleanup a 30 giorni: elimina Airtable base, svuota prefisso R2, rimuove credenziale n8n, cancella dalla Config Table.

## Sequenza di implementazione (Fase 2 your-use-case SaaS)

```
Settimana 1:
[ ] Crea tabella tenant_config in Supabase/Postgres
[ ] Scrivi e testa l'idempotency check
[ ] Implementa la creazione Airtable base da template via API
[ ] Implementa creazione prefisso R2

Settimana 2:
[ ] Webhook Stripe + queue BullMQ
[ ] Credenziale n8n via API
[ ] Email onboarding con Resend
[ ] Vista admin "provisioning monitor"

Test end-to-end:
[ ] Stripe CLI: stripe trigger invoice.paid
[ ] Verifica Airtable base creata
[ ] Verifica R2 prefisso creato
[ ] Verifica email ricevuta
[ ] Doppio trigger: verifica idempotenza (secondo trigger non crea duplicati)
```

## Connected to
[[saas-infrastructure-as-code]] | [[saas-stripe-customer-portal]] | [[saas-tenancy-models]] | [[saas-message-queues]]

## Flashcard
Q: Cos'è l'idempotenza in un provisioning script e perché è non-negoziabile?
A: {{Idempotenza = lo script può girare N volte sullo stesso input senza effetti collaterali diversi dalla prima esecuzione. È non-negoziabile perché Stripe può retryare lo stesso webhook più volte (network failure, timeout). Senza idempotenza, ogni retry crea un secondo ambiente per lo stesso cliente → duplicati → chaos operativo.}}
