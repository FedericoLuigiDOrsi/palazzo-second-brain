---
title: "SaaS — Observability Stack: Logs, Traces, Metrics"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: ops
topic: "SaaS building"
tags: [saas/ops, monitoring, nuovo]
source: "Second Brain — Gap Detection sessione 2026-05-05"
source_url: ""
aliases: ["observability", "logging saas", "opentelemetry", "tracing", "metrics saas"]
related: ["[[marketplace-saas-architecture]]", "[[saas-message-queues]]"]
flashcards: false
---

# SaaS — Observability Stack: Logs, Traces, Metrics

## Concetto

Observability è la capacità di capire cosa sta succedendo *dentro* il sistema guardando *fuori* — senza modificare il codice. È composta da 3 segnali distinti che rispondono a domande diverse.

| Segnale | Domanda | Tool |
|---|---|---|
| **Logs** | Cosa è successo? | Pino.js → Loki, Datadog, BetterStack |
| **Traces** | Come ci siamo arrivati? | OpenTelemetry → Jaeger, Honeycomb |
| **Metrics** | Quanto spesso / quanto è lento? | Prometheus → Grafana, BetterStack |

Sentry è solo error tracking — un subset dei logs. Non è un sistema di observability completo.

## I 3 Segnali in dettaglio

### Logs — eventi discreti nel tempo
Ogni evento rilevante viene registrato con contesto strutturato (JSON, non stringhe leggibili):

```json
{
  "timestamp": "2026-05-05T10:23:11Z",
  "level": "error",
  "tenant_id": "tenant_abc",
  "sku_id": "DT-1234",
  "workflow": "W3_AI_PROCESSOR",
  "event": "gemini_timeout",
  "attempt": 2,
  "duration_ms": 31000
}
```

**Regola fondamentale per multi-tenant:** ogni log deve avere `tenant_id`. Altrimenti, quando un cliente chiama perché "qualcosa non funziona", non riesci a filtrare tutti i suoi eventi.

### Traces — il percorso di una richiesta
Un trace segue una singola richiesta attraverso tutti i servizi. Se un job SKU passa da webapp → API backend → queue → worker → Gemini → Airtable, ogni step è uno **span** dentro lo stesso trace.

```
[trace_id: abc123]
  ├─ span: POST /api/jobs (12ms)
  ├─ span: queue.enqueue (3ms)
  ├─ span: worker.process (28s)
  │   ├─ span: gemini.generate (26s) ← qui il bottleneck
  │   └─ span: airtable.update (800ms)
  └─ span: webhook.notify (50ms)
```

**Standard:** OpenTelemetry (OTEL) — vendor-neutral, esporta su qualsiasi backend (Jaeger, Honeycomb, Datadog).

### Metrics — aggregati nel tempo
I metrics non registrano eventi singoli ma aggregazioni: quanti job al minuto, latenza media, error rate per tenant.

```
job_duration_seconds{tenant="abc", plan="pro"} p99=2.1s
job_error_rate{tenant="xyz", plan="starter"} = 0.34
queue_depth{queue="pro"} = 12
```

I metrics rispondono a "stiamo rallentando?" prima che i clienti se ne accorgano.

## Observability per tenant — la regola chiave

In un SaaS multi-tenant, ogni segnale deve essere filtrabile per `tenant_id`. Questo permette:
- Supporto: "Dammi tutti gli eventi del cliente XYZ negli ultimi 2 giorni"
- SLA: "Il cliente Pro ha avuto un error rate >5% per più di 10 minuti?" → SLA breach
- Churn prevention: "Questo cliente ha 15 job in DLQ da 24 ore" → intervento proattivo prima che cancelli

### Pattern 1 — Pino "child loggers" per ereditarietà del contesto
Invece di passare `tenantId` esplicitamente in ogni `log.info()`, crei un child logger una sola volta nel middleware → tutti i log successivi nella request ereditano il contesto:

```typescript
app.use((req, res, next) => {
  const tenantId = req.headers['x-tenant-id'];
  const span = trace.getSpan(context.active());
  const { traceId, spanId } = span.spanContext();

  // Iniezione contesto una volta sola
  req.log = logger.child({ traceId, spanId, tenantId });
  next();
});

// In qualsiasi handler successivo:
req.log.info({ component: 'api' }, 'Fetching data');
// Output: { traceId, spanId, tenantId, component, msg }
```

### Pattern 2 — OpenTelemetry "Baggage" per propagazione downstream
Quando una richiesta attraversa più servizi (API → queue → worker → DB), il `tenant_id` deve viaggiare con essa. Il meccanismo standard è il **Baggage** di OpenTelemetry: imposti il valore una volta nel servizio iniziale, viene propagato automaticamente in tutti gli span downstream senza dover passare il valore manualmente.

### ⚠️ Cardinality warning — non tracciare metric per ogni tenant
Con 10.000 tenant, una metric `request_duration{tenant_id="..."}` esplode in 10.000 serie temporali distinte → backend metrics (Prometheus, Datadog) sotto stress, costo alto.

**Pattern corretto:**
- Free/Standard tier → raggruppa sotto `tenant_id="free_tier"` (una serie)
- Enterprise → tracking specifico per `tenant_id` (poche serie, alto valore)

I logs e i traces non hanno questo problema (sono per-evento, non aggregati). Solo le metric.

## Stack minimo per your-use-case SaaS

```
Fase 4 (già pianificata):
├─ Sentry           → error tracking (già noto)
├─ BetterStack      → uptime + log aggregation (già noto)

Da aggiungere quando si scala:
├─ Pino.js          → logging strutturato JSON in ogni worker Node.js
├─ OpenTelemetry    → trace injection in API backend
└─ BetterStack Logs → ingestion di tutti i log con filtro per tenant_id
```

### Architettura raccomandata: OpenTelemetry Collector come hub centrale

Invece di fare in modo che ogni servizio Node.js esporti direttamente al backend (BetterStack), si interpone un **OpenTelemetry Collector**:

```
Node.js workers → OTLP → OTel Collector → [exporter routing per backend]
                                              ├─ logs → BetterStack Logs
                                              ├─ traces → BetterStack Traces
                                              └─ metrics → BetterStack/Prometheus
```

**Perché:** se un giorno cambi backend (BetterStack → Datadog), modifichi solo il Collector, non tutti i servizi.

**Bonus per compliance Enterprise:** il **routing processor** del Collector può separare la telemetria di tenant specifici verso storage backend isolati. Esempio: `tenant.tier="enterprise"` → BetterStack EU. Tutti gli altri → BetterStack US. Stessa applicazione, isolamento dati per data residency.

## Perché è importante

Con 1 cliente puoi debuggare chiedendo a te stesso. Con 10 clienti che chiamano in parallelo "il sistema non funziona", senza observability non sai *di chi* è il problema, *dove* è il problema, e *quando* è iniziato. Ogni minuto di debug manuale è un minuto in cui il cliente considera il churn.

## Connected to
[[marketplace-saas-architecture]] | [[saas-message-queues]] | [[saas-architecture-notebooklm-reports]]

## Flashcard
Q: Qual è la differenza tra logs, traces e metrics in un sistema di observability?
A: {{Logs = eventi discreti (cosa è successo e quando). Traces = percorso completo di una richiesta attraverso tutti i servizi (come ci siamo arrivati, dove è il bottleneck). Metrics = aggregati nel tempo (error rate, latenza p99, throughput). Sentry è solo error tracking — un subset dei logs, non è observability completa.}}
