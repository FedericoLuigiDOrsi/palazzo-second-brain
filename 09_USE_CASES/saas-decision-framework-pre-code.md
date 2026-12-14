---
title: "SaaS B2B — Framework decisionale pre-code (7 decisioni)"
date: 2026-05-07
status: in-progress
domain: saas
subtopic: lancio
topic: "SaaS building"
tags: [saas/lancio, framework, multi-tenancy]
source: "NotebookLM — sessione 2026-05-07"
source_url: ""
aliases: ["framework decisionale saas", "7 decisioni saas", "pre-code saas"]
related: ["[[saas-tenancy-models]]", "[[saas-identity-providers-b2b]]", "[[saas-day1-cheatsheet]]", "[[saas-tech-stack]]"]
flashcards: false
---

# SaaS B2B — Framework decisionale pre-code (7 decisioni)

## Concetto

Prima di scrivere la prima riga di codice, ci sono 7 decisioni architettoniche che condizionano il prodotto per anni. Sbagliare qui non è un bug da fixare: è un debito strutturale che richiede mesi di refactoring per essere ripagato. Tutte e 7 vanno chiuse e documentate (idealmente come ADR — Architectural Decision Record) prima del Day-1.

## Le 7 decisioni in ordine di priorità

### 1. Architettura del repository: Monorepo o single app?

**Domanda:** separare marketing site dalla dashboard core?

| Opzione | Quando |
|---|---|
| **Monorepo (Turborepo)** | Default raccomandato — apps/marketing + apps/protected + packages/* |
| Single app | Solo per MVP throwaway |

**Default 2026:** Monorepo. Permette di iterare sul marketing 10 volte al giorno senza toccare la dashboard clienti. Diventa **obbligatorio** per 1000+ clienti o mercati regulated (audit isolation).

### 2. Modello di tenancy database

**Domanda:** come isolare i dati tra clienti?

| Opzione | Quando |
|---|---|
| **Pool (shared schema + RLS)** | Default 0–500 clienti SMB |
| Silo (DB-per-tenant) | Healthcare, fintech, contratti Enterprise high-ticket |
| **Hybrid** | Pool per Standard, Silo per Enterprise — "gold standard" 2026 |

**Default 2026:** Pool con Postgres RLS. Architettura preparata per evolvere in Hybrid via Database Branching (Neon).

### 3. Tenant resolution

**Domanda:** come riconoscere a che cliente appartiene la request?

| Opzione | Quando |
|---|---|
| **Subdomain** (`acme.tuosaas.com`) | Default B2B — branding + isolamento sessioni |
| Path URL (`tuosaas.com/acme`) | Solo se non puoi fare wildcard DNS |
| Custom domain (`app.acme.com`) | Feature "Business+" per Enterprise |

**Default 2026:** Subdomain via Edge Middleware. Custom domain come upsell a contratto Enterprise (richiede Vercel for Platforms per SSL automatici).

### 4. Identity provider

**Domanda:** auth da zero o managed?

| Opzione | Quando |
|---|---|
| Supabase Auth | Massimo controllo, zero lock-in, ma UI da costruire |
| **Clerk** | Default 0–200 clienti — Organizations + Verified Domains pronti |
| Auth0 | Solo se target Enterprise con SAML/SSO complesso |

**Default 2026:** Clerk. Le settimane risparmiate sono il vero ROI.

### 5. Modello di autorizzazione

**Domanda:** come strutturare i permessi?

| Opzione | Quando |
|---|---|
| **RBAC** (ruoli statici: Owner/Admin/Member) | Default — 90% dei B2B early-stage |
| ReBAC (Zanzibar/OpenFGA) | App collaborative complesse (Notion-like) o 1000+ utenti |

**Default 2026:** RBAC con 3-4 ruoli base. Migra a ReBAC solo se la roadmap Enterprise lo richiede.

### 6. Enforcement dell'isolamento

**Domanda:** dove applichiamo il filtro tenant?

| Opzione | Quando |
|---|---|
| Logica applicativa (`WHERE tenant_id = X`) | Mai da solo — fragile |
| **Database RLS** | Default — fail-safe |

**Default 2026:** RLS Postgres come unica linea di difesa accettabile. Combina con Arcjet (rate limiting) e Sentry (observability) per la sicurezza completa.

### 7. Onboarding & provisioning

**Domanda:** come automatizziamo la creazione di un nuovo tenant?

| Opzione | Quando |
|---|---|
| Sales-led (manuale) | Solo per primi 5 contratti pilota |
| **Automated self-service** | Default — Resend per email transazionali, dominio verificato → org match automatico |

**Default 2026:** Automated. Provisioning manuale è fatale alla scalabilità.

## Sintesi: lo stack di default che emerge dalle 7 decisioni

| Layer | Tech |
|---|---|
| Repo | Monorepo (Turborepo) |
| Framework | Next.js 16 + React 19 |
| DB | Postgres (Supabase o Neon) + RLS |
| ORM | Drizzle |
| Auth | Clerk (Organizations + Verified Domains) |
| Routing | Subdomain via Edge Middleware |
| RBAC | 3-4 ruoli + capabilities matrix |
| Email | Resend |
| Security | Arcjet + Sentry |
| Hosting | Vercel |
| Billing | Stripe |

## Cosa cambia per scenari diversi

**Se target è 1000+ clienti:**
- Decisione 2 → predisporsi per Hybrid (Database Branching o Cell-based)
- Decisione 5 → valutare ReBAC
- Aggiungere monitoring tenant-aware proattivo (Decisione 6 estesa)

**Se mercato è regulated (healthcare, fintech, PA):**
- Decisione 2 → Silo obbligatorio per Enterprise tier dal Day-1
- Decisione 4 → Auth0 per supporto SAML enterprise
- Audit log granulari (RBAC + ReBAC ibrido)

## Perché è importante

Il primo round di un investitore B2B include domande architettoniche dirette: "come isolate i dati? come gestite SSO? come scalate oltre i 1000 clienti?". Avere queste 7 decisioni documentate come ADR significa rispondere in 5 minuti invece di balbettare. È diligenza tecnica che si traduce in valutazione.

## Come si applica

Per un futuro SaaS B2B di [USER], queste 7 decisioni vanno chiuse in `docs/decisions/ADR-0001..0007.md` *prima* di scrivere codice. Ogni ADR include: domanda, opzioni valutate, scelta, motivazione, conseguenze accettate. Diventa il manifesto tecnico del progetto.

## Connected to
[[saas-tenancy-models]] | [[saas-identity-providers-b2b]] | [[saas-day1-cheatsheet]] | [[saas-tech-stack]] | [[saas-glossario]]

## Flashcard
Q: Quali sono le 3 decisioni architettoniche con il più alto blast radius in un SaaS B2B?
A: {{1. Modello di tenancy DB (Pool/Silo/Hybrid). 2. Identity provider (Clerk vs Supabase vs Auth0). 3. Enforcement isolamento (RLS vs logica applicativa). Sbagliarne una significa mesi di refactoring.}}

Q: Cos'è un ADR e perché serve in un SaaS pre-code?
A: {{Architectural Decision Record — documento markdown che traccia una decisione tecnica con: domanda, opzioni valutate, scelta, motivazione, conseguenze. Serve per giustificare scelte mesi dopo, onboardare nuovi developer, e rispondere a due diligence di investitori senza balbettare.}}
