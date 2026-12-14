---
title: "SaaS B2B — Day-1 Cheatsheet (scaffolding pratico)"
date: 2026-05-07
status: in-progress
domain: saas
subtopic: ops
topic: "SaaS building"
tags: [saas/ops, scaffolding, multi-tenancy]
source: "NotebookLM — sessione 2026-05-07"
source_url: ""
aliases: ["day-1 cheatsheet saas", "scaffolding saas multi-tenant", "primo commit saas"]
related: ["[[saas-decision-framework-pre-code]]", "[[saas-tenancy-models]]", "[[saas-tech-stack]]"]
flashcards: false
---

# SaaS B2B — Day-1 Cheatsheet

## Concetto

Il "Day-1" non è il giorno in cui scrivi il primo `console.log`. È il giorno in cui imponi la struttura che reggerà la crescita da 10 a 10.000 clienti senza refactoring distruttivi. Questa cheatsheet definisce esattamente cosa deve esistere prima di iniziare a sviluppare feature.

## 1. Struttura monorepo (primo commit)

```
my-saas/
  apps/
    marketing/        # sito pubblico SEO-friendly (tuosaas.com)
    protected/        # workspace tenant (acme.tuosaas.com)
    admin/            # backoffice interno (gestione tenant, billing)
  packages/
    db/               # schema Drizzle/Prisma + migrazioni + RLS policy
    auth/             # logica session, helper Clerk
    ui/               # design system (shadcn/ui)
    config/           # ESLint, TypeScript, Tailwind condivisi
  infra/
    terraform/        # provisioning cloud (Vercel, Neon, Stripe webhook)
    scripts/          # CLI per creare tenant, migrazioni, seed
  docs/
    vision.md
    decisions/        # ADR-0001..ADR-0007
    architecture/     # diagrammi C4, flow request
  .github/workflows/  # CI/CD (test, lint, build, deploy)
  turbo.json
  pnpm-workspace.yaml
```

**Regola:** mai mescolare la logica del marketing con la logica dell'app protetta nello stesso `next` config.

## 2. Le 5 tabelle minime del database

| Tabella | Funzione |
|---|---|
| **tenants** | Entità radice (l'azienda cliente). Contiene `id`, `slug` (subdomain), `name`, `plan`. |
| **users** | Identità globale (l'utente come persona). Trasversale ai tenant. |
| **memberships** | Junction table — collega `user_id` ↔ `tenant_id` con `role`. È qui che vive il B2B. |
| **roles** | Ruoli definiti per tenant (Owner, Admin, Member, Viewer). |
| **permissions** | Capabilities atomiche (es. `projects:create`). Mappate ai ruoli. |

```sql
-- Solo l'essenziale, schema minimo
CREATE TABLE tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  plan text DEFAULT 'free',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE memberships (
  user_id uuid NOT NULL,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  role text NOT NULL,
  PRIMARY KEY (user_id, tenant_id)
);

-- Index obbligatorio su ogni tabella business
CREATE INDEX idx_memberships_tenant ON memberships(tenant_id);
```

## 3. Le 3 RLS policy minime

Ogni tabella business deve avere `tenant_id` + queste 3 policy:

```sql
-- 1. Lettura: solo righe del proprio tenant
CREATE POLICY "select_own_tenant" ON projects
  FOR SELECT
  USING (tenant_id = (auth.jwt()->>'org_id')::uuid);

-- 2. Scrittura: solo se appartieni al tenant + hai capability
CREATE POLICY "insert_own_tenant" ON projects
  FOR INSERT
  WITH CHECK (tenant_id = (auth.jwt()->>'org_id')::uuid);

-- 3. Update/Delete: stesso check
CREATE POLICY "modify_own_tenant" ON projects
  FOR UPDATE USING (tenant_id = (auth.jwt()->>'org_id')::uuid)
  WITH CHECK (tenant_id = (auth.jwt()->>'org_id')::uuid);
```

**⚠️ Non negoziabile:** index su `tenant_id` su *ogni* tabella, altrimenti RLS distrugge le performance via sequential scan.

## 4. I 4 servizi esterni da provisionare

Provisioning prima del primo deploy:

| Servizio | Ruolo | Tier iniziale |
|---|---|---|
| **Auth** (Clerk) | Identity + Organizations + Verified Domains | Free fino a 10k MAU |
| **Database managed** (Neon o Supabase) | Postgres + RLS + branching | Free tier sufficiente |
| **Hosting** (Vercel) | Deploy + Edge Middleware + custom domains | Hobby/Pro |
| **Billing** (Stripe) | Subscriptions + webhook + per-tenant quotas | Pay-per-use |

**Opzionali ma raccomandati al Day-1:**
- **Resend** — email transazionali (inviti, magic link)
- **Arcjet** — rate limiting + bot protection
- **Sentry** — error tracking con tag `tenant_id`

## 5. I 3 documenti markdown obbligatori

In `docs/`:

### `vision.md`
Cosa il SaaS *fa* e cosa *non fa*. Il target B2B specifico. Le 3 promesse al cliente. Senza questo, il "feature creep" arriva al primo cliente Enterprise.

### `decisions/ADR-0001-tenancy.md`
Decisione formale sul modello Pool/Silo/Hybrid. Motivazione. Conseguenze accettate.
*Template ADR:*
```markdown
# Status
Accepted

# Context
[il problema, i vincoli]

# Decision
[cosa abbiamo scelto]

# Consequences
[trade-off accettati, costi futuri]
```
Replicare per le 7 decisioni del framework pre-code.

### `rbac-model.md`
**Capabilities Matrix** — tabella ruoli × permessi. Non hardcodare ruoli nel codice: usa capabilities granulari (es. `invoice:edit`).

```
                    | Owner | Admin | Member | Viewer
projects:create     |   ✓   |   ✓   |   ✓    |   ✗
projects:delete     |   ✓   |   ✓   |   ✗    |   ✗
billing:manage      |   ✓   |   ✗   |   ✗    |   ✗
team:invite         |   ✓   |   ✓   |   ✗    |   ✗
```

## Sequenza ottimale di setup (1-2 giorni)

1. **Crea repo monorepo** con Turborepo + pnpm workspaces
2. **Provisiona i 4 servizi esterni** (account + API key)
3. **Scrivi i 3 documenti** in `docs/`
4. **Setup `packages/db`** con schema Drizzle + le 5 tabelle + RLS
5. **Setup `packages/auth`** con Clerk + integration Postgres (third-party JWT)
6. **`apps/protected`** vuoto ma con middleware tenant resolution funzionante
7. **CI/CD GitHub Actions** che gira test + build su PR
8. **Deploy su Vercel** con domain wildcard `*.tuosaas.com`

A questo punto puoi creare il primo tenant via script CLI e accedere a `acme.tuosaas.com` con utente di test. Il prodotto vero non c'è ancora — ma le fondamenta sì.

## Perché è importante

Aggiungere multi-tenancy a un SaaS già live = riscrivere il data layer. Costo realistico: 3-6 mesi di sviluppo durante i quali non puoi spedire feature nuove. Farlo al Day-1 = 1-2 giorni di setup. Il rapporto è 1:50.

## Come si applica

Quando partirai a costruire il prossimo SaaS, questa cheatsheet è il template di partenza. Più realisticamente: clona `next-forge` o `makerkit` (che già implementano il 90% di questa struttura) e personalizza. Risparmi 1 settimana di setup.

## Connected to
[[saas-decision-framework-pre-code]] | [[saas-tenancy-models]] | [[saas-tech-stack]] | [[saas-identity-providers-b2b]] | [[saas-glossario]]

## Flashcard
Q: Quali sono le 5 tabelle minime di un SaaS B2B multi-tenant?
A: {{tenants (l'azienda), users (l'utente globale), memberships (junction user↔tenant + role), roles (ruoli per tenant), permissions (capabilities atomiche). Memberships è il cuore: in B2B lo stesso utente può avere ruoli diversi in tenant diversi.}}

Q: Perché un index su tenant_id è "non negoziabile" con RLS?
A: {{Senza index, ogni RLS policy check fa un sequential scan dell'intera tabella. Con 100k righe e 50 query/secondo, le performance crollano. L'index su tenant_id rende le query O(log n) invece di O(n).}}

Q: Cos'è una Capabilities Matrix e perché si preferisce a hardcodare i ruoli?
A: {{Tabella ruoli × permessi atomici (es. invoice:edit). Permette di modificare i permessi senza toccare il codice — basta cambiare la matrice. Hardcodare "if role === 'admin'" rende impossibile vendere ruoli custom Enterprise senza refactoring.}}
