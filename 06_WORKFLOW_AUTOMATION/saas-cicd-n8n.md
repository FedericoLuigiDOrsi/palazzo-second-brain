---
title: "SaaS — CI/CD per workflow n8n via GitHub Actions"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, automazione, n8n, nuovo]
source: "Studio gap MOC your-use-case SaaS — sessione 2026-05-05"
source_url: ""
aliases: ["CI/CD n8n", "deploy n8n automatico", "github actions n8n", "n8n api deploy"]
related: ["[[marketplace-saas-architecture]]", "[[saas-infrastructure-as-code]]", "[[your-use-case System — Map of Content]]"]
flashcards: false
---

# SaaS — CI/CD per workflow n8n via GitHub Actions

## Concetto

I workflow n8n di your-use-case sono già in Git come file JSON. Il problema è che il deploy in produzione è manuale: bisogna aprire l'interfaccia n8n, importare il file, verificare che non siano cambiati riferimenti. Con CI/CD, ogni `git push main` aggiorna automaticamente i workflow in produzione via API REST di n8n.

**Obiettivo:** zero accesso manuale all'interfaccia n8n per aggiornare un workflow.

## Come funziona l'API n8n

n8n espone un'API REST per la gestione dei workflow. Endpoints chiave:

```
GET  /api/v1/workflows          → lista tutti i workflow
GET  /api/v1/workflows/{id}     → leggi un workflow specifico
PUT  /api/v1/workflows/{id}     → aggiorna un workflow esistente
POST /api/v1/workflows          → crea un nuovo workflow
POST /api/v1/workflows/{id}/activate   → attiva
POST /api/v1/workflows/{id}/deactivate → disattiva
```

Autenticazione: `X-N8N-API-KEY: {api_key}` nell'header.

L'API key si genera in n8n → Settings → API → Create API key.

## Il GitHub Actions workflow

```yaml
# .github/workflows/deploy-n8n.yml
name: Deploy n8n Workflows

on:
  push:
    branches: [main]
    paths: ['workflows/**']  # Triggera SOLO se cambiano file in /workflows/

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Deploy workflows to n8n
        env:
          N8N_URL: ${{ secrets.N8N_URL }}          # es. http://203.0.113.10:5678
          N8N_API_KEY: ${{ secrets.N8N_API_KEY }}  # dalla n8n Settings
        run: |
          for file in workflows/*.json; do
            WORKFLOW_ID=$(jq -r '.id' "$file")
            
            # Controlla se il workflow esiste già
            STATUS=$(curl -s -o /dev/null -w "%{http_code}" \
              -H "X-N8N-API-KEY: $N8N_API_KEY" \
              "$N8N_URL/api/v1/workflows/$WORKFLOW_ID")
            
            if [ "$STATUS" = "200" ]; then
              # Aggiorna workflow esistente
              curl -s -X PUT "$N8N_URL/api/v1/workflows/$WORKFLOW_ID" \
                -H "X-N8N-API-KEY: $N8N_API_KEY" \
                -H "Content-Type: application/json" \
                -d @"$file"
              echo "Updated: $file (ID: $WORKFLOW_ID)"
            else
              # Crea nuovo workflow
              curl -s -X POST "$N8N_URL/api/v1/workflows" \
                -H "X-N8N-API-KEY: $N8N_API_KEY" \
                -H "Content-Type: application/json" \
                -d @"$file"
              echo "Created: $file"
            fi
          done
```

## Setup in 5 passi

**1. Genera l'API key in n8n**
```
n8n UI → Settings → API → "Create API Key" → copia il valore
```

**2. Aggiungi i secrets a GitHub**
```
Repository Settings → Secrets and variables → Actions → New repository secret
N8N_URL     = http://203.0.113.10:5678
N8N_API_KEY = il-valore-copiato
```

**3. Verifica che ogni JSON di workflow abbia l'ID corretto**
```bash
# In ogni workflow JSON deve esserci:
{ "id": "workflow-uuid-esistente-in-n8n", "name": "W3 AI Processor", ... }
```
Se l'ID non corrisponde a quello in produzione, il PUT fallisce e viene creato un duplicato.

**4. Struttura cartella workflows/**
```
workflows/
  W024_UNIFIED_PROCESSOR.json
  W3_AI_PROCESSOR.json
  W5_MARKETPLACE_EXPORTER.json
  W6_AUCTION_EXPORTER.json
  W7_SEMANTIC_LABELLER.json
  W8_PRICING_ENGINE.json
```

**5. Test in dry-run prima di attivare**
```bash
# Localmente, testa il deploy su un n8n di staging (se disponibile)
# oppure aggiungi un flag --dry-run al job che stampa senza eseguire
```

## Gestione delle credenziali hardcodate

Il problema critico: i workflow your-use-case hanno `airtable_base_id`, credenziali n8n, path Drive hardcoded. Il deploy automatico dei JSON propaga questi valori hardcoded in produzione — che è il comportamento attuale corretto.

**Con multi-tenancy (Fase 2):** i workflow parametrizzati non avranno più valori hardcoded — useranno `{{ $json.tenant_id }}` per risolvere dinamicamente dalla Config Table. A quel punto il CI/CD diventa ancora più pulito: un solo set di workflow JSON serve tutti i tenant.

## Strategia di rollback

```yaml
# Aggiunta di un job di rollback manuale (trigger workflow_dispatch)
on:
  workflow_dispatch:  # Triggera manualmente da GitHub UI
    inputs:
      commit_sha:
        description: 'SHA del commit a cui fare rollback'
        required: true

jobs:
  rollback:
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ inputs.commit_sha }}  # Checkout del commit passato
      - name: Deploy previous version
        # Stesso script di deploy — ripristina la versione precedente
```

Con n8n, il "rollback" è eseguire il deploy del JSON della versione precedente — stesso meccanismo del deploy normale.

## Monitoring del deploy

Aggiungi notifica Telegram se il deploy fallisce (allineato con il sistema di notifiche your-use-case):

```yaml
- name: Notify on failure
  if: failure()
  run: |
    curl -s -X POST "https://api.telegram.org/bot${{ secrets.TELEGRAM_BOT_TOKEN }}/sendMessage" \
      -d "chat_id=${{ secrets.TELEGRAM_CHAT_ID }}" \
      -d "text=⚠️ Deploy n8n FALLITO — branch main — controlla GitHub Actions"
```

## Come si applica a your-use-case SaaS

**Oggi:** zero CI/CD, deploy manuale ogni modifica.
**Con questo setup:** `git push main` → GitHub Action → PUT workflows → n8n aggiornato in 30 secondi.

**Gate di implementazione:** subito. È un'ora di lavoro, zero dipendenze, e si applica già al sistema single-tenant. Non serve aspettare la Fase 2.

**Sequenza azioni per attivarlo:**
1. Genera API key in n8n
2. Aggiungi 2 secrets a GitHub (`N8N_URL`, `N8N_API_KEY`)
3. Crea il file `.github/workflows/deploy-n8n.yml`
4. Verifica che tutti i JSON in `/workflows/` abbiano `"id"` che corrisponde al workflow in produzione
5. `git push main` → osserva la GitHub Action girare

## Connected to
[[marketplace-saas-architecture]] | [[saas-infrastructure-as-code]] | [[your-use-case System — Map of Content]]

## Flashcard
Q: Qual è il prerequisito critico prima di attivare il CI/CD automatico per i workflow n8n?
A: {{Verificare che ogni file JSON in `/workflows/` abbia il campo `"id"` che corrisponde esattamente all'ID del workflow in produzione n8n. Se l'ID non corrisponde, il `PUT` fallisce e viene creato un workflow duplicato invece di aggiornare quello esistente.}}
