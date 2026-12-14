---
title: "SaaS B2B — Glossario operativo"
date: 2026-05-07
status: consolidated
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, glossario, multi-tenancy]
source: "NotebookLM — sessione 2026-05-07 (34 fonti)"
source_url: ""
aliases: ["glossario saas", "termini multi-tenant", "vocabolario saas b2b"]
related: ["[[saas-tenancy-models]]", "[[saas-decision-framework-pre-code]]", "[[saas-identity-providers-b2b]]"]
flashcards: false
---

# SaaS B2B — Glossario operativo

## Concetto

I termini chiave del mondo SaaS multi-tenant non sono jargon ingegneristico: sono leve di business. Conoscere il vocabolario preciso permette di parlare con sviluppatori senior senza che ti vendano fumo, e di capire perché certe decisioni architettoniche valgono milioni di euro.

## I pilastri del modello multi-tenant

**Multi-tenancy** — Un'unica istanza software serve più clienti indipendenti condividendo l'infrastruttura. *Analogia: hotel di lusso, hall condivisa ma suite private.*

**Tenant** — L'unità che rappresenta un singolo cliente (un'azienda) nel sistema. È l'entità su cui calcoli billing, monitoring, policy.

**Organization** — Entità gerarchica B2B, tipicamente coincide con il tenant. Espone *self-service admin*: l'azienda gestisce autonomamente i propri utenti, ruoli, SSO. *Analogia: multinazionale (org) con filiali autonome.*

**Tenant Resolution** — Il processo che identifica "di chi è questa request" prima ancora di toccare il database. Avviene nel middleware leggendo subdomain, header, o JWT claim. *Analogia: smistamento postale automatizzato.*

## Strategie di isolamento dati

**Silo** — Database fisicamente dedicato per ogni tenant. Massimo isolamento, costi alti. È il modello da vendere come *upsell premium* per clienti Enterprise/regulated. *Analogia: villa unifamiliare.*

**Pool** — Database condiviso, schema condiviso, isolamento via `tenant_id` + RLS. Massima efficienza costi, ottimo per SMB. *Analogia: armadio condiviso con scaffali etichettati.*

**Bridge** — Modello ibrido: stesso database, schemi separati per tenant. Compromesso tra isolamento e costo. *Analogia: hotel con stanze blindate ma edificio condiviso.*

**Cell-based architecture** — Tenant raggruppati in "celle" infrastrutturali indipendenti. Quando una cella si riempie, ne crei un'altra. Limite del *Blast Radius*. *Analogia: sottomarino con compartimenti stagni.* Pattern per scala 10.000+ tenant.

**RLS (Row-Level Security)** — Policy nel database PostgreSQL che filtra automaticamente le righe per tenant. Anche se uno sviluppatore dimentica una `WHERE`, RLS impedisce data leak. *Analogia: occhiali polarizzati su uno schermo condiviso.*

## Identity & accesso

**JWT (JSON Web Token)** — Token firmato che trasporta identità e claim senza interrogare il DB ad ogni request. *Analogia: badge aziendale con accessi codificati.*

**Custom Claim** — Attributo personalizzato dentro il JWT (es. `org_id`, `role`). Permette al backend di filtrare i dati senza lookup aggiuntivi.

**RBAC (Role-Based)** — Permessi via ruoli predefiniti (Admin, Member, Viewer). Sufficiente per il 90% dei B2B SMB.

**ABAC (Attribute-Based)** — Permessi via attributi dinamici (es. dipartimento, ora, dispositivo).

**ReBAC (Relationship-Based)** — Permessi via grafo di relazioni utente-risorsa (stile Google Zanzibar / OpenFGA). Indispensabile per applicazioni collaborative complesse (Notion, Figma).

**Service Role** — Chiave ad alto privilegio che **bypassa RLS**. Solo per operazioni server-side amministrative (webhook, cron, provisioning). Mai esporla al browser.

## Routing & infrastruttura

**Subdomain Routing** — Tenant identificato dal subdomain (`acme.tuosaas.com`). Standard B2B per branding e isolamento sessioni.

**Middleware** — Strato logico che intercetta ogni request prima della business logic per iniettare il contesto tenant. *Analogia: filtro di sicurezza all'ingresso di una banca.*

**Connection Pooling** — Riuso centralizzato delle connection al DB. Critico in ambienti serverless (Vercel) dove ogni invocation potrebbe aprire una connection nuova.

**Verified Domains** — Feature Clerk: associa automaticamente un nuovo utente all'org giusta basandosi sul dominio email (`@azienda.com`). UX onboarding superiore.

## Concetti operativi

**Blast Radius** — Raggio d'impatto di un guasto. Quanti tenant vengono toccati se qualcosa esplode. Ogni decisione architettonica va valutata in termini di blast radius.

**Noisy Neighbor** — Tenant che consuma risorse condivise in modo anomalo, degradando le performance degli altri. Mitigazione: rate limiting, quote, monitoring per-tenant.

**Tenant Provisioning** — Il processo automatico di creare un nuovo tenant: record DB, ruoli default, dominio, eventuale schema/DB dedicato. Se richiede intervento manuale, il SaaS non scala.

**Backend Code Leakage** — Rischio specifico dei monorepo: codice server (con segreti) che finisce nel bundle client. Si previene con corretta configurazione delle dependencies (production vs dev).

**Deployment Unit** — Unità minima di infrastruttura replicabile. Permette scaling orizzontale e disaster recovery.

**Database Branching** — Feature di Neon: cloni di database isolati on-demand. Permette di promuovere un tenant da Pool a Silo senza riscrivere codice.

## Monorepo

**Monorepo** — Strategia di repository unica con più app e librerie orchestrate da Turborepo/Nx. *Analogia: libreria centrale aziendale con manuali condivisi.*

## Perché è importante

Quando uno sviluppatore senior parla di "siloare l'Enterprise tier per ridurre il blast radius via cell-based" — adesso sai esattamente cosa ti sta proponendo, e puoi valutare se è giustificato per il tuo stadio di business o se sta over-engineering.

## Connected to
[[saas-tenancy-models]] | [[saas-decision-framework-pre-code]] | [[saas-identity-providers-b2b]] | [[saas-day1-cheatsheet]] | [[saas-tech-stack]]

## Flashcard
Q: Differenza tra Silo, Pool e Bridge?
A: {{Silo = DB dedicato per tenant (max isolamento, max costo). Pool = DB condiviso con tenant_id + RLS (max efficienza). Bridge = stesso DB ma schemi separati per tenant (compromesso).}}

Q: Cos'è il Blast Radius e perché orienta le decisioni architettoniche?
A: {{Il raggio d'impatto di un guasto: quanti tenant restano colpiti se qualcosa esplode. Architetture cell-based o silo riducono il blast radius pagando costi infrastrutturali maggiori.}}

Q: Perché RLS è considerato un fail-safe?
A: {{Sposta l'isolamento dei dati dall'applicazione al database. Anche se lo sviluppatore dimentica una clausola WHERE, Postgres impedisce di leggere dati di altri tenant — è l'ultima linea di difesa.}}
