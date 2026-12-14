---
title: "SaaS B2B — Identity Providers a confronto"
date: 2026-05-07
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, auth, identity, multi-tenancy]
source: "NotebookLM — sessione 2026-05-07"
source_url: ""
aliases: ["identity providers", "auth b2b saas", "clerk vs auth0 vs supabase"]
related: ["[[saas-tenancy-models]]", "[[saas-tech-stack]]", "[[saas-decision-framework-pre-code]]"]
flashcards: false
---

# SaaS B2B — Identity Providers a confronto

## Concetto

In B2B l'identità non è "chi è questo utente" ma "in quale organizzazione opera questo utente, e con che ruolo". La scelta dell'identity provider è la decisione tecnica con il più alto impatto sulla velocità di go-to-market: costruirsi inviti, ruoli, SSO da zero richiede mesi di lavoro che non differenziano il prodotto.

## Tabella comparativa

| Provider | Organization nativo | Inviti | RBAC | SSO/SAML | Postgres RLS | DX | Lock-in | Target |
|---|---|---|---|---|---|---|---|---|
| **Clerk** | Sì (B2B Toolkit) | UI + API | Sì | Sì (Enterprise tier) | App-level via JWT claim | Alta — UI inclusi | Medio | Startup / SMB |
| **Auth0** | Sì (Organizations) | API-driven | Sì | Eccellente | App-level via JWT claim | Bassa — API heavy | Alto | Enterprise |
| **Supabase** | No (schema custom) | API manuale | Logica DB | Sì (SAML) | **Nativa, hardened** | Media — UI da costruire | Basso | Indie / SMB |
| **Better Auth** | Sì (via Drizzle) | API-driven | Sì | In crescita | App + DB | Alta — T3 friendly | Minimo | Developer-first |

## I differenziatori chiave

**Clerk Verified Domains** — Associa automaticamente un nuovo utente all'organizzazione corretta basandosi sul dominio email verificato (`@azienda.com`). È la feature che rende l'onboarding B2B *frictionless*. Se la tua azienda registra il dominio `acme.com`, ogni utente che si iscrive con `@acme.com` viene routato automaticamente in Acme.

**Auth0 Identifier First** — Identifica il tenant *prima* di chiedere la password, per supportare configurazioni di SSO diverse per organizzazione. Critico per Enterprise con SSO aziendale.

**Supabase RLS Hardened** — È l'unico provider che forza l'isolamento *a livello di database*, non a livello di applicazione. Gli altri si fidano del JWT — Supabase fa eseguire la policy a Postgres. Vantaggio: più sicuro by-design. Svantaggio: devi costruirti tutta la UI (membership, inviti, switch org).

**Better Auth (emergente)** — Open-source, T3-stack friendly, zero vendor lock-in. Vincente se vuoi controllo totale e il tuo team è già su Drizzle.

## Le due scelte realistiche per un B2B 0→200 clienti

### Scelta default: Clerk
Vincente per il 90% dei casi: `<OrganizationSwitcher />`, inviti, ruoli e UI di gestione team già pronti. Settimane di sviluppo risparmiate. Costo: ~$25/mese fino a 10k MAU + $1/mese per organizzazione attiva oltre soglia.

### Scelta alternativa: Supabase Auth (con Makerkit)
Vincente se gestisci dati altamente sensibili (fintech, healthcare) e vuoi RLS forzato a livello DB. Più lavoro iniziale, ma zero vendor lock-in e una sola fattura.

## Modello B2B vs B2C — non confonderli

Errore mortale: usare *user metadata* per gestire i permessi (pattern B2C) in un'app B2B.

- **B2C**: l'utente è il cittadino di prima classe. Ruoli e permessi sono attributi dell'utente.
- **B2B**: l'**organization** è il cittadino di prima classe. L'utente ha ruoli *dentro* un'organizzazione. Lo stesso utente può essere `admin` in Acme e `viewer` in Beta.

Clerk Organizations, Auth0 Organizations e Supabase con tabelle `memberships` modellano correttamente il B2B. User metadata semplici no.

## Onboarding flow ottimale (Clerk + Verified Domains)

1. Utente Marco si registra con `marco@acme.com`
2. Clerk verifica il dominio `acme.com` → matcha l'organization Acme registrata
3. Marco viene aggiunto automaticamente come `member` di Acme
4. Marco arriva alla dashboard `acme.tuosaas.com` senza ulteriori click

Senza Verified Domains: Marco riceve un'email di invito da inserire manualmente, oppure crea una nuova org isolata e si perde il contesto aziendale.

## Perché è importante

Un B2B early-stage muore se passa 3 mesi a costruire la dashboard di gestione team. Con Clerk fai live in 1 settimana e investi i 3 mesi sul prodotto. Quando arrivi a 100+ clienti hai ricavi per giustificare un eventuale switch verso una soluzione self-hosted, se necessario.

## Come si applica

Per un futuro SaaS B2B di [USER] (target 50-300 clienti italiani SMB) → **Clerk** è la scelta default. Le Verified Domains da sole giustificano il costo. L'unico motivo razionale per partire con Supabase Auth è se il prodotto deve gestire dati regulated dal Day-1.

## Connected to
[[saas-tenancy-models]] | [[saas-tech-stack]] | [[saas-decision-framework-pre-code]] | [[saas-glossario]]

## Flashcard
Q: Cosa sono le Verified Domains di Clerk e perché sono importanti per un B2B?
A: {{Sono la feature che associa automaticamente un nuovo utente all'organizzazione giusta basandosi sul dominio email verificato. Eliminano la frizione di onboarding (inviti manuali) ed evitano che gli utenti creino organizzazioni isolate per errore.}}

Q: Differenza B2C vs B2B nel modello dati di auth?
A: {{B2C: l'utente è l'entità primaria, ruoli/permessi sono attributi dell'utente. B2B: l'organization è l'entità primaria, l'utente ha ruoli dentro un'organizzazione e può avere ruoli diversi in organizzazioni diverse.}}

Q: Perché Supabase RLS è "hardened" rispetto a Clerk/Auth0?
A: {{Supabase forza l'isolamento dei dati a livello di database (Postgres esegue la policy). Clerk/Auth0 si fidano del JWT a livello applicativo — se il backend ha un bug, il dato può sfuggire. Supabase fa Postgres rifiutare la query a monte.}}
