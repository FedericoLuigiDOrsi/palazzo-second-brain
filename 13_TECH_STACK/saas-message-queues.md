---
title: "SaaS — Message Queues e Event-Driven Architecture"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, automazione, nuovo]
source: "Second Brain — Gap Detection sessione 2026-05-05"
source_url: ""
aliases: ["message queue", "bullmq", "job queue", "redis queue", "event driven saas"]
related: ["[[marketplace-saas-architecture]]", "[[marketplace-infra-costs]]", "[[saas-rate-limiting]]"]
flashcards: false
---

# SaaS — Message Queues e Event-Driven Architecture

## Concetto

Una message queue è un buffer tra chi produce un job (es. "processa questo SKU") e chi lo esegue (es. il workflow n8n che chiama Gemini). Il produttore non aspetta — deposita il job nella coda e torna libero. Il consumatore prende i job uno alla volta, al proprio ritmo.

Senza queue: se arrivano 10 richieste in un secondo, tutte vanno in parallelo → rate limit Gemini → 9 falliscono.  
Con queue: 10 richieste entrano in fila → eseguite in sequenza → 0 rate limit.

## I tool principali

| Tool | Dove gira | Persiste? | Multi-tenant? |
|---|---|---|---|
| **BullMQ** | Node.js + Redis | Sì | Sì (code separate per tenant) |
| **Cloudflare Queues** | Edge | Sì | Sì |
| **n8n Queue Mode** | n8n self-hosted | Sì | Parziale |
| **Upstash QStash** | Serverless | Sì | Sì |

## Pattern chiave per un SaaS multi-tenant

### Priorità per piano — coda condivisa, non code separate
**Mai creare una coda Redis per tenant** → ogni coda consuma memoria → con 100 tenant rischio OOM (Out Of Memory).

**Pattern corretto:** una sola coda condivisa, il piano determina la priorità del job:

```typescript
const planPriorities = { Pro: 1, Growth: 2, Starter: 3 };
// In BullMQ: numero più basso = priorità più alta (range 1 a 2.097.152)
await queue.add('job', { tenant_id, ...data }, { priority: planPriorities[plan] });
```

**Trade-off:** aggiungere job con priority è O(log(n)) — overhead non gratuito ad alto volume. Job senza priority hanno **priorità massima** (più veloci da inserire).

**Per Enterprise (BullMQ Pro):** la feature **Groups** permette rate-limiting e concorrenza per `tenant_id` in coda singola — la soluzione vera per multi-tenant ad alto volume.

### Retry con exponential backoff + jitter
Formula BullMQ: `2^(attempts-1) * delay` ms tra un tentativo e l'altro. Aggiungi **jitter** (randomness sul delay) per evitare il problema **thundering herd** — se 100 job falliscono tutti per timeout API, senza jitter ripartono tutti insieme nello stesso istante e ri-saturano il sistema.

```typescript
defaultJobOptions: {
  attempts: 5,
  backoff: { type: 'exponential', delay: 2000 },  // 2s, 4s, 8s, 16s, 32s
}
```

Risolve strutturalmente il problema di timeout APIyi/Gemini in your-use-case — oggi gestito con recovery manuale.

### Dead Letter Queue (DLQ) — il "failed set" è la DLQ
**BullMQ non ha una coda DLQ separata** — usa il **failed set** della coda stessa come dead letters. I job che esauriscono i retry (o lanciano `UnrecoverableError`) finiscono lì.

```typescript
// Errore fatale → bypassa retry → va direttamente al failed set
if (error.type === 'VALIDATION_FAILED') {
  throw new UnrecoverableError('Dati invalidi, no retry');
}
// Errore transitorio → throw normale → retry con backoff
throw error;
```

**Cleanup obbligatorio:** senza `removeOnFail`, il failed set cresce all'infinito → memoria Redis esaurita.
```typescript
removeOnFail: { age: 86400, count: 5000 }  // Tieni 24h o max 5000 falliti
```

## Configurazione di produzione — non negoziabili

Due settaggi da fare al primo deploy o il sistema sarà instabile:

```typescript
// 1. Redis: noeviction OBBLIGATORIO
// (altrimenti Redis può cancellare job casualmente sotto pressione memoria)
// In redis.conf:  maxmemory-policy noeviction

// 2. Worker connection: maxRetriesPerRequest: null OBBLIGATORIO
const redisConnection = new Redis({
  host: 'localhost',
  port: 6379,
  maxRetriesPerRequest: null,  // Senza, i Worker si interrompono al primo disconnect transitorio
});
```

**Graceful shutdown:** ogni deploy che killa il Worker mid-job → job perso.
```typescript
process.on('SIGTERM', async () => {
  await worker.close();   // Aspetta che il job corrente finisca
  await queue.close();
  process.exit(0);
});
```

## Come si applica a your-use-case

**Problema attuale:** n8n gira su schedule ogni X minuti. Se due tenant mandano job nello stesso momento → competizione per le 2 RPM di APIyi → rate limit casuale.

**Con BullMQ + Redis:**
1. Webapp cliente o workflow n8n deposita job: `{ tenant_id, sku_id, action: "process_ai" }`
2. BullMQ gestisce la coda per-tenant con priorità per piano
3. Worker Node.js estrae il job, chiama Gemini API diretta, aggiorna Airtable
4. Se timeout → retry automatico con backoff
5. Se 4 tentativi falliti → DLQ + alert Telegram al team

**Risultato:** n8n smette di essere il rate-limiter. Diventa solo il trigger che deposita job.

## Perché è importante

Con un solo tenant, n8n su schedule funziona. Con 5 tenant attivi in parallelo, ogni workflow che hardcoda la propria esecuzione compete per le stesse risorse. Le code eliminano questa competizione strutturalmente — senza toccare la logica di business.

## Connected to
[[marketplace-saas-architecture]] | [[saas-rate-limiting]] | [[marketplace-roadmap-tecnica]] | [[saas-architecture-notebooklm-reports]]

## Flashcard
Q: Cosa succede senza message queue quando due tenant your-use-case mandano job AI in parallelo?
A: {{Entrambi competono per le 2 RPM di Gemini → rate limit casuale → uno o entrambi vanno in AI_ERROR. Con BullMQ, i job entrano in coda ordinata per priorità di piano → eseguiti in sequenza → 0 competizione.}}
