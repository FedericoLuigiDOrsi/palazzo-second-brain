---
title: "SaaS — Legal & Compliance: GDPR, ToS, DPA"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: legal
topic: "SaaS building"
tags: [saas/legal, business, gdpr, nuovo]
source: "Marco Ferrante — gap detection pillar mancanti"
source_url: ""
aliases: ["saas legal", "GDPR saas", "DPA saas", "termini di servizio saas", "privacy policy saas"]
related: ["[[marketplace-saas-architecture]]", "[[saas-pricing-retention]]", "[[saas-tenancy-models]]"]
flashcards: false
---

# SaaS — Legal & Compliance: GDPR, ToS, DPA

## Concetto

Quando vendi un SaaS B2B in Europa, sei contemporaneamente **data controller** (per i dati del tuo account cliente) e **data processor** (per i dati che il cliente ti affida — i suoi SKU, foto, listing). Questa distinzione determina quali obblighi legali hai e verso chi. Non è un problema da rimandare al quinto cliente: dal primo cliente pagante sei già soggetto al GDPR.

## Perché è importante

Un cliente B2B che smette di pagare ha il diritto legale di chiederti la cancellazione di tutti i suoi dati (GDPR Art. 17 — diritto all'oblio). Se non hai un processo documentato, sei esposto. Inoltre, i clienti B2B semi-professionali spesso chiedono un DPA prima di firmare — senza, perdi deal.

## Come si applica

### Documenti minimi obbligatori prima del primo cliente pagante

**1. Privacy Policy** (pubblica, visibile sul sito)
- Chi sei, cosa raccogli, perché, per quanto tempo
- Quali terze parti accedono ai dati (Stripe, Airtable, Gemini, Cloudflare R2)
- Come esercitare i diritti GDPR (email dedicata: privacy@yourdomain.com)
- **Tool:** Iubenda o Termly generano una base in 30 minuti — personalizza poi per your-use-case

**2. Termini di Servizio** (contratto con il cliente)
Clausole non negoziabili per un SaaS B2B:
- Definizione del servizio e dei piani
- Limitazione di responsabilità (il servizio può avere downtime — il cliente non può rivalersi per danni indiretti)
- Acceptable use policy (il cliente non può usare la piattaforma per contenuto illegale)
- Procedure di cancellazione e cosa succede ai dati dopo
- Legge applicabile e foro competente (es. Tribunale di Milano)

**3. Data Processing Agreement (DPA)**
Documento separato dal ToS. Serve quando processi dati *per conto* del cliente.
- Chi è controller e chi è processor
- Categorie di dati processati (foto SKU, dati inventory, listing text)
- Misure di sicurezza adottate (Supabase RLS, cifratura at rest, R2)
- Sub-processor (Gemini/Google, Cloudflare, Airtable, Stripe)
- Tempi di risposta a richieste di accesso/cancellazione (max 30 giorni per legge)
- **Nota your-use-case:** i dati SKU tipicamente non includono dati personali di terzi — ma se il cliente carica foto con persone riconoscibili, cambia il quadro

### Processo Art. 17 — diritto all'oblio

Quando un cliente cancella:
```
1. Stripe webhook customer.subscription.deleted
   → soft delete: tenant_config.status = "cancelled"
   
2. Email automatica al cliente:
   "Il tuo account è stato cancellato. I tuoi dati saranno rimossi definitivamente entro 30 giorni."

3. Job BullMQ schedulato a +30 giorni (grace period):
   → delete R2 prefix tenants/{tenant_id}/
   → archive Airtable base (non eliminare subito — rischio errore operativo)
   → delete credenziali n8n
   → purge cache Redis
   → log: "tenant_id eliminato definitivamente il {data}"

4. Conferma email al cliente (automatica dal job):
   "I tuoi dati sono stati eliminati definitivamente."
```

### Dati che your-use-case SaaS processa — inventario

| Dato | Categoria | Retention target |
|---|---|---|
| Email + nome cliente | Dati account (controller) | Fino a cancellazione + 30gg |
| Foto SKU | Dati business cliente (processor) | Fino a cancellazione + 30gg |
| Listing text, titoli, descrizioni | Dati business cliente (processor) | Fino a cancellazione + 30gg |
| Log pipeline (job ID, status, timestamp) | Log tecnici (controller) | 90 giorni rolling |
| Dati billing (carta, fatture) | Gestiti da Stripe — non toccare | Delegato a Stripe |

### Fatturazione elettronica per clienti italiani

Se i clienti sono P.IVA italiane (il target ICP lo è), ogni fattura deve essere emessa in formato XML e trasmessa al Sistema di Interscambio (SDI). Stripe non lo fa automaticamente.

**Soluzione pratica:** usa un intermediario di fatturazione elettronica compatibile con Stripe:
- **Fatture in Cloud** (integrazione Stripe nativa)
- **Aruba Sign** o **Danea**
- In alternativa, emetti fatture manuali mensili finché il volume non giustifica l'automazione

**IVA:** se il cliente è B2B italiano con P.IVA → reverse charge se applicabile. Se consumer o straniero → regole diverse. Verifica con un commercialista prima di andare live.

## Strumenti consigliati

| Esigenza | Tool | Costo |
|---|---|---|
| Privacy Policy + Cookie Policy | Iubenda | €27/anno |
| ToS template base | Termly o LegalZoom | €50-100 una tantum |
| DPA template | GDPR.eu (free template) | Free |
| Fatturazione elettronica | Fatture in Cloud | €8/mese |

**Regola pratica:** non serve un avvocato per pubblicare la prima versione. Serve un avvocato per personalizzare quando hai i primi 10 clienti paganti e inizia a essere rilevante economicamente.

## Connected to
[[marketplace-saas-architecture]] | [[saas-tenancy-models]] | [[saas-infrastructure-as-code]] | [[saas-pricing-retention]]

## Flashcard
Q: Qual è la differenza tra data controller e data processor e come si applica a your-use-case SaaS?
A: {{Controller = chi decide perché e come processare i dati (your-use-case per i propri dati di account). Processor = chi processa dati per conto di qualcun altro (your-use-case quando gestisce foto SKU e listing del cliente B2B). Come processor devi avere un DPA firmato col cliente e rispettare i suoi diritti GDPR entro 30 giorni.}}

Q: Cosa deve fare your-use-case quando un cliente B2B invoca il diritto all'oblio (GDPR Art. 17)?
A: {{Soft delete immediato → grace period 30 giorni → job automatico che elimina R2, Airtable base, credenziali n8n, cache Redis → email conferma al cliente. Max 30 giorni dalla richiesta per legge. Mai cancellare immediatamente senza grace period — rischio errore operativo irreversibile.}}
