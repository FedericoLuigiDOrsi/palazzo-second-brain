---
title: "SaaS — Stripe Customer Portal: flow completo"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: ops
topic: "SaaS building"
tags: [saas/ops, billing, nuovo]
source: "Studio gap MOC your-use-case SaaS — sessione 2026-05-05"
source_url: ""
aliases: ["Stripe portal", "customer portal", "billing portal", "self-service billing"]
related: ["[[marketplace-saas-architecture]]", "[[saas-tech-stack]]", "[[saas-success-metrics]]"]
flashcards: false
---

# SaaS — Stripe Customer Portal: flow completo

## Concetto

Il Stripe Customer Portal è un'interfaccia hosted da Stripe che permette ai clienti di gestire autonomamente la loro subscription — senza che tu scriva una riga di UI per il billing. Il cliente riceve un URL temporaneo, ci apre una pagina Stripe-branded, fa le sue modifiche, e torna all'app.

**Cosa vede e fa il cliente nel portal:**
- Vede il piano attivo e la data di rinnovo
- Aggiorna il metodo di pagamento (carta, SEPA)
- Scarica le fatture in PDF
- Fa upgrade o downgrade di piano
- Cancella l'abbonamento (con eventuale immediata o end-of-period)
- Vede lo storico pagamenti

**Cosa NON fa il portal da solo:**
- Non provvisiona o de-provvisiona le feature del tuo prodotto — quello è compito dei webhook
- Non sa nulla della tua logica di business — comunica solo tramite eventi Stripe

## Setup (una sola volta via Dashboard)

Nel Stripe Dashboard → Billing → Customer Portal → Configurazione:

1. **Prodotti e prezzi da mostrare** — seleziona quali piani possono essere scelti dall'upgrade/downgrade
2. **Cancellazione** — immediata o end-of-period, con o senza retention flow ("sei sicuro?")
3. **Invoice history** — quante fatture mostrare (default 12 mesi)
4. **Return URL** — dove rimandare il cliente dopo che chiude il portal (es. `https://app.example.io/dashboard`)
5. **Branding** — logo e colori del brand (il portal è white-label)

Questa configurazione vale per tutti i clienti — non si personalizza per tenant.

## Come generare il link per il cliente

```typescript
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// API endpoint: GET /api/billing/portal
export async function getBillingPortalUrl(req: Request) {
  const tenantId = getTenantFromJwt(req);

  // Recupera il Stripe customer ID dalla Config Table
  const { stripe_customer_id } = await db.query(
    'SELECT stripe_customer_id FROM tenant_config WHERE id = $1',
    [tenantId]
  );

  // Crea una sessione temporanea (URL valido per 5 minuti)
  const session = await stripe.billingPortal.sessions.create({
    customer: stripe_customer_id,
    return_url: `https://app.example.io/dashboard`,
  });

  return { url: session.url };
}
```

**Il link non è permanente** — ogni volta che il cliente clicca "Gestisci abbonamento", chiami questa API e ottieni un URL fresco. Non salvare in cache: il link scade in 5 minuti.

## Flow UX completo dal punto di vista cliente

```
1. Cliente apre il dashboard your-use-case SaaS
2. Clicca "Gestisci abbonamento"
3. Frontend chiama GET /api/billing/portal
4. Backend chiama stripe.billingPortal.sessions.create()
5. Backend restituisce { url: "https://billing.stripe.com/session/..." }
6. Frontend fa redirect a quell'URL (o lo apre in nuova tab)

--- Il cliente è ora su Stripe ---
7. Vede il suo piano: "Starter — €30/mese — rinnova il 15 giugno"
8. Sceglie "Cambia piano" → seleziona Pro (€90/mese) → conferma
9. Stripe processa il cambio (proration automatica)
10. Stripe invia webhook: customer.subscription.updated
11. Il cliente clicca "Torna all'app" → redirect al return_url
--- Il cliente è di nuovo su your-use-case ---

12. Il webhook aggiorna il piano in Config Table e sblocca le feature Pro
```

## Gestire i webhook del portal

Il portal genera questi eventi che il backend deve gestire:

```typescript
switch (event.type) {
  // Upgrade o downgrade piano
  case 'customer.subscription.updated':
    const newPlan = getPlanFromPriceId(event.data.object.items.data[0].price.id);
    await updateTenantPlan(tenantId, newPlan);
    break;

  // Cancellazione
  case 'customer.subscription.deleted':
    await softDeleteTenant(tenantId);
    await scheduleTeardownJob(tenantId, delay: '30d');
    break;

  // Pagamento fallito (carta scaduta)
  case 'invoice.payment_failed':
    await sendPaymentFailedEmail(tenantEmail);
    await setTenantStatus(tenantId, 'past_due');
    break;

  // Pagamento recuperato dopo fallimento
  case 'invoice.paid':
    await setTenantStatus(tenantId, 'active');
    break;
}
```

## Proration — come Stripe gestisce i cambi piano

Se il cliente cambia piano a metà ciclo, Stripe calcola automaticamente la differenza (proration):

- **Upgrade Starter → Pro** a metà mese: addebita solo la differenza per i giorni rimanenti
- **Downgrade Pro → Starter**: accredita la differenza come credito sulla prossima fattura (non rimborsa)

Comportamento configurabile: si può disabilitare la proration e fare il cambio alla prossima scadenza (meno confuso per l'utente, ma meno corretto economicamente).

## Cosa configurare prima del lancio

```
[ ] Creare la configurazione portal nel Stripe Dashboard
[ ] Mappare ogni price_id Stripe al piano your-use-case (Starter/Pro/Scale)
[ ] Implementare GET /api/billing/portal endpoint
[ ] Gestire tutti i webhook rilevanti (subscription.updated, deleted, invoice.paid/failed)
[ ] Testare con Stripe CLI in locale: stripe trigger customer.subscription.updated
[ ] Aggiungere "Gestisci abbonamento" alla dashboard cliente (link al portal)
[ ] Aggiungere email automatica per payment_failed (prima che il piano scada)
```

## Come si applica a your-use-case SaaS

Il Customer Portal elimina interamente il bisogno di UI custom per il billing — zero frontend da scrivere per upgrade/downgrade/cancellazione. L'unico lavoro è:
1. Un endpoint API per generare il link
2. I webhook per aggiornare Config Table e sbloccare/bloccare feature

**Nota operativa:** il self-service porta anche cancellazioni più facili. Bilanciare con un retention flow nella configurazione del portal ("Sei sicuro? Perderai X SKU processati") e con email proattive prima della cancellazione.

## Connected to
[[marketplace-saas-architecture]] | [[saas-tech-stack]] | [[saas-infrastructure-as-code]] | [[saas-success-metrics]]

## Flashcard
Q: Perché il link al Customer Portal Stripe si genera ogni volta e non si salva in cache?
A: {{Il link (billing portal session) scade dopo 5 minuti. Non è un URL permanente — è una sessione temporanea autenticata. Ogni clic su "Gestisci abbonamento" chiama l'API Stripe per un link fresco. Salvarlo in cache porterebbe il cliente su un link scaduto.}}

Q: Il Customer Portal gestisce automaticamente le feature del SaaS dopo un upgrade?
A: {{No. Il portal gestisce solo il lato Stripe (pagamento, piano). Le feature del prodotto si sbloccano/bloccano tramite i webhook: `customer.subscription.updated` → aggiorna Config Table → il backend espone le feature corrette. Il portal e il prodotto comunicano solo via eventi, non direttamente.}}
