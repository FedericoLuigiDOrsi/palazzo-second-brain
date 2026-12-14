---
title: "NotebookLM Reports — SaaS Repo Setup Multi-tenant B2B (7 report)"
date: 2026-05-07
status: consolidated
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, tech, reference, notebooklm]
source: "NotebookLM — 34 fonti scorate ADRF (round 1 + round 2)"
source_url: ""
aliases: ["notebooklm saas repo setup", "saas multi-tenant b2b reports"]
related: ["[[saas-tenancy-models]]", "[[saas-tech-stack]]", "[[saas-glossario]]", "[[saas-identity-providers-b2b]]", "[[saas-decision-framework-pre-code]]", "[[saas-day1-cheatsheet]]", "[[saas-architecture-notebooklm-reports]]"]
flashcards: false
---

# NotebookLM Reports — SaaS Repo Setup Multi-tenant B2B

> 7 report tecnici prodotti da NotebookLM sul dataset di 34 fonti curate (sessione 2026-05-07). I concetti genuinamente nuovi sono stati estratti in `/Topics/saas-*`. Questo file è l'indice navigabile.

## Dataset di partenza
- 34 fonti tenute (8 round 1 + 26 round 2), score ADRF ≥ 6.5
- Lista completa: vedi `[[saas-repo-setup-sources]]` (se salvato) o sezione 6 sotto

## Indice dei 7 report

| # | Report | Estratto in nota Topics |
|---|---|---|
| 1 | Briefing iniziale (cosa è un SaaS multi-tenant B2B, 3 grandi decisioni, stack 2026, 3 errori fatali) | concetti distribuiti su tutte le note saas-* |
| 2 | Glossario operativo (20+ termini con analogie) | `[[saas-glossario]]` |
| 3 | Pattern di tenancy (Silo/Pool/Bridge/Mixed/Cell-based) | `[[saas-tenancy-models]]` aggiornata |
| 4 | Identity provider comparison (Clerk/Auth0/Supabase/Better Auth) | `[[saas-identity-providers-b2b]]` |
| 5 | Boilerplate comparison (next-forge, makerkit, vercel/platforms, t3-turbo) | `[[saas-tech-stack]]` aggiornata |
| 6 | Decision framework pre-code (7 decisioni ordinate) | `[[saas-decision-framework-pre-code]]` |
| 7 | Day-1 cheatsheet (scaffolding, 5 tabelle, 3 RLS, 4 servizi, 3 doc) | `[[saas-day1-cheatsheet]]` |

---

## Estratti chiave (quick reference)

### Tenancy patterns evolution
- Vocabolario AWS canonico: **Silo / Pool / Bridge** — non solo per il DB, ma per *ogni risorsa* (compute, storage, queue, auth)
- **Cell-based architecture** = evoluzione moderna del Silo per scala globale: tenant raggruppati in unità infrastrutturali indipendenti per minimizzare il *Blast Radius*
- **Modello Mixed/Tiered** è il pattern dominante nel B2B reale: Pool per SMB/free, Silo per Enterprise come *upsell premium*

### Identity B2B — la differenziazione chiave
- **Clerk Verified Domains**: associazione automatica utente → org tramite dominio email (UX onboarding superiore)
- **Auth0 Identifier First**: identifica il tenant prima della password per supportare configurazioni IdP per-organizzazione
- **Supabase**: l'unico provider con isolamento *forzato a livello DB* (RLS) invece che a livello applicativo (JWT trust)
- **Better Auth**: emergente, T3-stack friendly, zero vendor lock-in

### Repo structure — i 4 boilerplate top-tier 2026
1. **next-forge** (Vercel/Bleasel) — Clerk + Neon + Bun + Drizzle + Arcjet — 5/5 production
2. **makerkit** — Next.js 16 + Supabase RLS + Stripe + next-intl — 5/5 production
3. **vercel/platforms** — pattern subdomain routing canonico
4. **create-t3-turbo** — full-stack web + mobile (Expo) con Better Auth

### Concetti strategici emersi
- **Blast Radius**: raggio d'impatto di un guasto. Ogni decisione architettonica va valutata per quanti tenant tocca un eventuale fail
- **Noisy Neighbor**: tenant che satura risorse condivise. Mitigazione: rate limiting, quote, monitoring tenant-aware
- **ReBAC** (Relationship-Based Access Control): evoluzione di RBAC per applicazioni collaborative — modella permessi via grafo di relazioni (Zanzibar/OpenFGA)
- **Database Branching** (Neon): permette di promuovere un tenant da Pool a Silo senza riscrivere il codice applicativo
- **Backend Code Leakage**: rischio specifico dei monorepo — il pacchetto api dev'essere production-dependency per il server, dev-dependency per i client

---

## Le 3 grandi decisioni (sintesi briefing)

1. **Modello di isolamento dati** — Pool / Silo / Hybrid (Hybrid = gold standard 2026)
2. **Strategia di autorizzazione** — RBAC sufficiente fino a 200 clienti, ReBAC per scenari collaborativi complessi
3. **Tenant Resolution** — subdomain via Edge Middleware è lo standard B2B 2026

## I 3 errori fatali (sintesi briefing)

1. **Data Leakage** — fiducia distrutta in modo permanente; mitigato da RLS come fail-safe
2. **Noisy Neighbor** — quote + monitoring tenant-aware
3. **Onboarding manuale** — automazione totale è prerequisito di scalabilità

---

## Stack di default 2026 (sintesi)

| Componente | Tech |
|---|---|
| Framework | Next.js 16 + React 19 + Turborepo |
| Database | PostgreSQL + RLS |
| ORM | Drizzle o Prisma |
| Auth | Clerk o Auth0 (Organizations) |
| Hosting | Vercel + Neon/Supabase |
| Email | Resend |
| Security | Arcjet (rate limit/WAF) + Sentry (observability) |
| Billing | Stripe |

---

## Source dataset (34 link, score ADRF ≥ 6.5)

Vedi liste dettagliate in conversazione 2026-05-07. Cluster:
- **Cloud authority**: AWS SaaS Lens, Azure Multitenant docs (4 fonti)
- **Vercel/Next.js**: next-forge, vercel/platforms, vercel/docs/multi-tenant (8 fonti)
- **Identity B2B**: Clerk, Auth0, WorkOS, Supabase, Logto (8 fonti)
- **Monorepo & boilerplate**: Turborepo, t3-turbo, makerkit, subdomain-isolated (6 fonti)
- **Pattern & community**: Reddit r/nextjs, Zenn, Dev.to, Turso (8 fonti)

## Connected to
[[saas-tenancy-models]] | [[saas-tech-stack]] | [[saas-glossario]] | [[saas-identity-providers-b2b]] | [[saas-decision-framework-pre-code]] | [[saas-day1-cheatsheet]] | [[saas-architecture-notebooklm-reports]]
