---
title: "SaaS — Tech Stack e Infrastruttura"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, startup, nuovo]
source: "NotebookLM — Guida Definitiva ai Boilerplate SaaS Next.js"
source_url: ""
aliases: ["saas stack", "saas boilerplate", "saas infrastruttura"]
related: ["[[saas-strategia-lancio]]"]
flashcards: false
---

## Concetto

La scelta del boilerplate SaaS non è estetica — è una decisione strategica che determina il Total Cost of Ownership e i colli di bottiglia futuri. Un boilerplate sbagliato non rallenta il Day 1, rallenta il Day 180 quando devi re-architettare tutto per scalare.

## Perché è importante

Ogni boilerplate fa scelte opinionated su auth, ORM e billing. Cambiare auth da Clerk a Auth.js a prodotto avviato è mesi di lavoro. Meglio capire le trade-off prima.

## Come si applica

Per your-use-case o qualsiasi progetto SaaS: scegli il boilerplate in base al target reale (indie maker vs enterprise), non alla popolarità. Per un progetto bootstrap veloce, ixartz o wasp-lang sono le scelte più complete.

---

## Concetti non ovvi

### Comparazione boilerplate — verdetto rapido
| Boilerplate | Auth | ORM/DB | Billing | Target |
|---|---|---|---|---|
| **ixartz SaaS Boilerplate** | Clerk | Drizzle/Postgres | Stripe | Production + Indie ✅ |
| **Open SaaS (Wasp)** | Wasp Auth | Prisma/Postgres | Stripe, Lemon Squeezy | Startup & AI-Ready ✅ |
| **Saasfly** | Clerk | Drizzle/Postgres | Stripe | Enterprise |
| **T3 SaaS Starter** | Auth.js | Prisma/PlanetScale | Stripe | Indie Maker |

**ixartz** è il più completo per deployment professionale immediato: include Sentry, Pino.js per logging strutturato, Vitest + Playwright per testing — elementi spesso trascurati.
**Wasp** è l'unico vero framework (con DSL proprio), non una collezione di librerie. Riduce drasticamente il codice boilerplate da scrivere.

### Supabase RLS vs Prisma/Drizzle — la scelta reale
- **Supabase**: usa Row Level Security (RLS) direttamente in Postgres. Centralizza la logica di accesso nel DB. Veloce da avviare, difficile da mantenere se le policy diventano affollate
- **Drizzle**: standard per architetture edge-ready. Footprint ridotto, compatibile Edge Runtime. `PGlite` per sviluppo locale offline senza latenza di connessione remota

**Nota critica**: se usi Edge runtime, le migrazioni automatiche via `src/libs/DB.ts` non sono supportate. Esegui manualmente `drizzle-kit push` prima del deployment in produzione.

### Auth — quando scegliere cosa
- **Clerk**: massima velocità e DX. Componenti UI pre-costruiti per organizzazioni e switch profili. Per startup veloci
- **Better Auth** (ex Auth.js, ora confluito): controllo totale del database, zero vendor lock-in, adapter multipli (Prisma, Drizzle, Kysely). Per chi vuole indipendenza
- **Auth0**: mercato Enterprise. SAML/OIDC per SSO aziendale, verifica domini, MFA obbligatorio per organizzazione

### Stripe — setup minimo non negoziabile
1. **Webhook obbligatori**: `checkout.session.completed`, `customer.subscription.updated`, `invoice.paid`
2. **Stripe CLI**: non è un accessorio — è l'unico modo per testare webhook in locale senza bug rilevabili solo in produzione
3. **Regola delle 23 ore**: dopo la creazione di un abbonamento `incomplete`, l'utente ha 23 ore per completare il primo pagamento. Dopo → `incomplete_expired` → devi creare una nuova subscription
4. **`payment_behavior: 'default_incomplete'`**: gestisce in sicurezza flussi asincroni e 3DS. Attiva l'abbonamento solo dopo conferma effettiva del pagamento

### Multi-tenancy — Organization come unità primaria
L'oggetto Organization è l'entità che possiede i dati, non l'utente singolo.
I record vengono isolati tramite Organization ID univoci. La logica di abbonamento si applica all'intera organizzazione, non al singolo account.
Per RBAC granulare e inviti con scadenza custom → richiede sviluppo custom. I boilerplate non lo includono out-of-the-box.

### Checklist Go-Live obbligatoria
- Rimuovi route di esempio (`/instruments`, `/todo`) — aumentano la superficie d'attacco
- Abilita RLS su ogni tabella Supabase
- Valida tutte le env con **T3 Env** all'avvio del server (previene silent crash in produzione)
- Configura Sentry per tracking errori
- Passa a domini email verificati (Resend o SendGrid) prima del lancio

---

## ⬆️ Update 2026-05-07 — Boilerplate top-tier 2026

I boilerplate elencati nella tabella sopra restano validi, ma il panorama 2026 ha consolidato 4 reference repo che dominano per produttività. Aggiunti per completezza:

| Boilerplate | Maintainer | Stack | Tenancy | Production |
|---|---|---|---|---|
| **next-forge** | Vercel/Hayden Bleasel | Clerk, Neon, Bun, Drizzle, **Arcjet** (security), Sentry, Stripe, shadcn | Pool (shared schema) | 5/5 |
| **makerkit** | Makerkit | Next.js 16/React 19, Supabase Auth + RLS, Stripe, next-intl, Baselime | Multi-tenant teams/orgs | 5/5 |
| **vercel/platforms** | Vercel | NextAuth/Clerk, Postgres, Prisma, Stripe | Subdomain-based middleware | 4/5 |
| **subdomain-isolated-turborepo** | steve-piece | Next.js 16, Supabase + RLS, Stripe, shadcn | Subdomain isolation + RLS | 4/5 |

**Reference repo consigliato per studio architetturale 2026:**

- **Se stack Supabase/RLS** → studia [makerkit](https://makerkit.dev) — RLS forzata a livello DB, next-intl per i18n, gestione team nativa
- **Se stack Clerk/Neon** → studia [next-forge](https://next-forge.com) — Arcjet integrato, observability completa con Sentry+BetterStack, monorepo Turborepo modulare

**Insight strategico:** non clonare un boilerplate per usarlo as-is. Studiane il **middleware di tenant resolution** e le **policy RLS** — quei pattern sono il vero valore. Il resto è personalizzabile.

### Confronto rapido: quale scegliere?

| Caso | Scelta |
|---|---|
| 0–200 clienti SMB, velocità massima | next-forge |
| Dati sensibili, RLS forzata DB-side | makerkit |
| Solo subdomain routing + Vercel | vercel/platforms |
| Multi-piattaforma (web + mobile Expo) | create-t3-turbo |

## Connected to
[[saas-strategia-lancio]] | [[saas-tenancy-models]] | [[saas-identity-providers-b2b]] | [[saas-decision-framework-pre-code]] | [[saas-day1-cheatsheet]] | [[saas-repo-setup-notebooklm-reports]]

## Flashcard
Q: Qual è la regola delle 23 ore in Stripe Billing e cosa succede se si supera?
A: {{Dopo la creazione di un abbonamento con stato `incomplete`, l'utente ha 23 ore per completare il primo pagamento. Se torna dopo → stato `incomplete_expired` → devi creare una nuova subscription da zero.}}

Q: Quando scegliere Clerk vs Better Auth vs Auth0 in un SaaS B2B?
A: {{Clerk = velocità e DX, per startup. Better Auth = controllo dati e zero vendor lock-in, per chi vuole indipendenza. Auth0 = enterprise con SSO SAML/OIDC, per compliance aziendale.}}
