---
title: "Fonti — SaaS Architecture (BullMQ, Tenancy, Observability, Provisioning)"
date: 2026-05-05
status: new
domain: saas
subtopic: architettura
topic: "SaaS building"
tags: [saas/architettura, tech, reference, nuovo]
source: "Perplexity — scoring ADRF sessione 2026-05-05"
source_url: ""
aliases: ["saas architecture sources", "bullmq sources", "notebooklm saas"]
related: ["[[saas-tenancy-models]]", "[[saas-message-queues]]", "[[saas-observability]]", "[[saas-infrastructure-as-code]]", "[[saas-caching-strategy]]", "[[saas-rate-limiting]]"]
flashcards: false
---

# Fonti — SaaS Architecture (28 fonti, score ≥ 6.5)

> Dataset filtrato con scoring ADRF per NotebookLM. Tema: architettura e infrastruttura SaaS applicata a your-use-case.

---

## BullMQ / Message Queues

https://github.com/taskforcesh/bullmq
https://docs.bullmq.io/guide/going-to-production
https://docs.bullmq.io/guide/jobs/prioritized
https://docs.bullmq.io/guide/retrying-failing-jobs
https://bullmq.io
https://docs.bullmq.io/patterns/stop-retrying-jobs
https://docs.bullmq.io/bull/patterns/custom-backoff-strategy
https://github.com/vendure-ecommerce/vendure/blob/master/packages/job-queue-plugin/src/bullmq/bullmq-job-queue-strategy.ts
https://github.com/wasp-lang/open-saas/blob/main/template/app/src/payment/stripe/webhook.ts
https://github.com/taskforcesh/bullmq/discussions/1285

## Observability / OpenTelemetry / Node.js

https://betterstack.com/community/guides/observability/monitoring-nodejs-apps-with-opentelemetry
https://betterstack.com/community/guides/observability/distributed-tracing-in-nodejs
https://oneuptime.com/blog/post/2026-02-06-instrument-saas-multi-tenant-application-opentelemetry/view
https://oneuptime.com/blog/post/2026-01-24-multi-tenancy-opentelemetry/view
https://dev.to/axiom_agent/nodejs-structured-logging-in-production-pino-correlation-ids-and-log-aggregation-262m
https://dev.to/shiviyer/how-to-build-multi-tenancy-in-postgresql-for-developing-saas-applications-p81
https://leapcell.io/blog/weaving-observability-traces-and-logs-in-node-js
https://last9.io/blog/npm-pino-logger/

## Multi-tenancy Database / Supabase RLS

https://supabase.com/docs/guides/database/postgres/row-level-security
https://aws.amazon.com/blogs/database/choose-the-right-postgresql-data-access-pattern-for-your-saas-application/
https://dasroot.net/posts/2026/01/multi-tenancy-database-patterns-schema-database-row-level/
https://dev.to/blackie360/-enforcing-row-level-security-in-supabase-a-deep-dive-into-lockins-multi-tenant-architecture-4hd2
https://designrevision.com/blog/supabase-row-level-security
https://www.penetrify.cloud/guides/en/multi-tenant-saas-case-study-analysis
https://github.com/dikshantrajput/supabase-multi-tenancy

## Stripe + Provisioning + Storage

https://github.com/stripe-samples/stripe-node-cloudflare-worker-template
https://github.com/jezweb/n8n-nodes-cloudflare-r2
https://github.com/dzlau/stripe-supabase-saas-template
