---
title: "SaaS Foundations — Map of Content"
date: 2026-05-07
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, moc, saas, business]
aliases: ["MOC SaaS", "SaaS principles MOC", "SaaS B2B MOC"]
related: ["[[your-use-case SaaS — Map of Content]]", "[[your-use-case System — Map of Content]]", "[[AI Business Strategy — Map of Content]]"]
---

# MOC: SaaS Foundations
*Indice orizzontale dei principi SaaS B2B — separato da [[your-use-case SaaS — Map of Content]] che è product-specific.*
*Ultimo aggiornamento: 2026-05-07*

## Strategia & Business
- [[saas-validazione]] — come capire se l'idea regge prima di scrivere codice (signal ladder, deposit gate)
- [[saas-strategia-lancio]] — modelli di lancio (stair-step, niche-first), sequenza go-to-market
- [[saas-acquisizione-clienti]] — playbook primi 50 clienti, canali high-touch
- [[saas-pricing-retention]] — value metric, packaging, leve anti-churn
- [[saas-success-metrics]] — MRR, churn, LTV, CAC: cosa misurare e quando
- [[saas-day1-cheatsheet]] — cheatsheet di scaffolding pratico per il primo commit
- [[saas-decision-framework-pre-code]] — 7 decisioni da prendere prima della prima riga di codice

## Architettura & Tech Stack
- [[saas-tech-stack]] — boilerplate Next.js, scelte di stack consigliate
- [[saas-tenancy-models]] — silo / pool / bridge: come isolare i tenant
- [[saas-glossario]] — vocabolario operativo SaaS B2B multi-tenant
- [[saas-identity-providers-b2b]] — Clerk vs Auth0 vs Supabase per auth B2B

## Data & Security
- [[saas-rls-postgres]] — Row Level Security: implementazione pratica multi-tenant
- [[saas-testing-multi-tenant]] — test di isolamento tra tenant, sicurezza RLS
- [[saas-legal-compliance]] — GDPR, ToS, DPA: adempimenti minimi

## Infrastruttura & Operations
- [[saas-infrastructure-as-code]] — IaC e onboarding automation
- [[saas-provisioning-script]] — script di provisioning tenant: guida implementativa
- [[saas-caching-strategy]] — edge cache + application cache (Upstash, CDN)
- [[saas-message-queues]] — code, BullMQ, event-driven per disaccoppiare flussi
- [[saas-rate-limiting]] — quote per tenant, token bucket
- [[saas-observability]] — logs, traces, metrics: stack OpenTelemetry
- [[saas-cicd-n8n]] — CI/CD per workflow n8n via GitHub Actions

## Billing & Customer
- [[saas-stripe-customer-portal]] — flow completo Stripe Customer Portal
- [[saas-support-customer-success]] — SLA, help desk, customer success early-stage
- [[saas-data-migration-onboarding]] — migrazione inventory e onboarding operativo cliente

## Da approfondire
- `[ ]` Feature flags & gradual rollout multi-tenant — leva operativa per ridurre rischio rilascio
- `[ ]` Backup, disaster recovery e RPO/RTO per multi-tenant
- `[ ]` Metering & usage-based billing avanzato (Stripe meters, OpenMeter)
- `[ ]` SOC2 / ISO 27001 — quando iniziare a prepararsi

## Connessioni con altri topic
- [[your-use-case SaaS — Map of Content]] — applicazione di questi principi al prodotto your-use-case
- [[your-use-case System — Map of Content]] — sistemi operativi che alimentano il SaaS
- [[AI Business Strategy — Map of Content]] — leve strategiche AI applicabili al SaaS
- [[Economia & Business Foundations — Map of Content]] — unit economics e finanza alla base delle metriche SaaS
