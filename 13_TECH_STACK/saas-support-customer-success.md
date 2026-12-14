---
title: "SaaS — Support & Customer Success"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: ops
topic: "SaaS building"
tags: [saas/ops, business, customer-success, nuovo]
source: "Marco Ferrante — gap detection pillar mancanti"
source_url: ""
aliases: ["saas support", "customer success saas", "SLA saas", "help desk saas"]
related: ["[[marketplace-saas-architecture]]", "[[saas-pricing-retention]]", "[[saas-observability]]", "[[saas-acquisizione-clienti]]"]
flashcards: false
---

# SaaS — Support & Customer Success

## Concetto

Il support non è rispondere alle email. Il customer success è l'infrastruttura che previene le email. La distinzione è fondamentale: il support è reattivo (qualcosa si è rotto), il customer success è proattivo (previeni che si rompa o che il cliente non capisca il valore). In un SaaS early-stage, il founder fa entrambi — ma deve sapere che sono lavori diversi con metriche diverse.

## Perché è importante

A €150-200/mese il cliente B2B si aspetta risposte in ore, non giorni. Il churn non avviene solo per bug tecnici — avviene quando il cliente sente di essere abbandonato dopo il pagamento. Il 60% del churn early-stage è prevenibile con un onboarding strutturato e touchpoint proattivi nei primi 30 giorni.

## Come si applica

### SLA per piano — definiscili prima di vendere, mettili sul sito

| Piano | Canale | Tempo risposta | Ore copertura |
|---|---|---|---|
| Starter | Email | 48h lavorative | Lun-Ven |
| Growth | Email + chat | 24h | Lun-Ven |
| Pro | Email + chat + Telegram | 4h | Lun-Sab 9-18 |

**Regola:** pubblica gli SLA sul sito prima di vendere. Il cliente firma sapendo cosa compra. Senza SLA pubblicato, ogni risposta ritardata è una promessa implicita rotta.

**Fase early (0-10 clienti):** [USER] gestisce tutto direttamente. Va bene — è inevitabile e prezioso per imparare. Ma serve un canale separato per ogni cliente: non mescolare DM personali con il supporto clienti.

### Tool minimi per il supporto

**0-5 clienti:** email dedicata `support@example.io` + Telegram (se cliente Pro). Nessun tool esterno necessario.

**5-20 clienti:** Crisp (gratuito fino a 2 operatori) o Intercom Starter (€39/mese). Entrambi si integrano con il sito web e con l'email.

**20+ clienti:** valuta Intercom con automazioni, o Freshdesk. A questo punto hai abbastanza volume da giustificare ticket routing e knowledge base pubblica.

### Customer Success — il calendario dei 90 giorni

I primi 90 giorni determinano se il cliente rinnova o cancella. Sequenza raccomandata:

```
Giorno 0  → Email onboarding automatica: link dashboard, video walkthrough 5min
Giorno 3  → Check-in manuale (call o messaggio): "Hai processato i primi SKU?"
Giorno 7  → Se <10 SKU processati → email proattiva: "Vuoi che ti aiutiamo a partire?"
Giorno 14 → Email automatica: prime metriche (SKU processati, tempo risparmiato stimato)
Giorno 30 → Check-in mensile: feedback qualitativo, blockers, richieste feature
Giorno 60 → Se utilizzo basso → call proattiva prima del rinnovo. Se utilizzo alto → suggerisci upgrade
Giorno 90 → Review trimestrale: ROI reale, nuove funzionalità, piano per i prossimi 3 mesi
```

**La regola del giorno 7:** se un cliente non ha processato almeno 10 SKU in 7 giorni dall'attivazione, è a rischio churn. Intervieni prima che decida di abbandonare — è molto più facile tenerlo ora che riconquistarlo dopo.

### Metriche di Customer Success da tracciare

| Metrica | Target | Come misurare |
|---|---|---|
| Time to First Value | <48h dal signup | Data primo SKU processato — data attivazione |
| Activation Rate | >70% | % clienti che processano ≥10 SKU nella prima settimana |
| Monthly Active Usage | >80% | % clienti che usano il sistema almeno 2 volte/settimana |
| NPS (Net Promoter Score) | >40 | Survey trimestrale (domanda semplice: "Consiglieresti your-use-case?" 1-10) |
| Churn mensile | <3% | Cancellazioni / clienti attivi del mese |

### Escalation process

```
Livello 1 — Self-service:
  → Knowledge base (Notion pubblica o GitBook) con guide per le domande frequenti
  → Video walkthrough per ogni funzione principale

Livello 2 — Supporto email/chat:
  → [USER] risponde entro SLA del piano
  → Template risposte per i problemi più comuni (salva tempo, mantieni qualità)

Livello 3 — Intervento tecnico:
  → Problema richiede accesso alla pipeline o al worker n8n
  → [USER] accede al sistema, diagnostica, fix
  → Post-fix: documentare la causa root per evitare recidiva

Livello 4 — Escalation critica (Pro):
  → Pipeline completamente bloccata per >2h
  → [USER] contatta il cliente proattivamente via Telegram prima che chiami lui
  → SLA breach → credito sul prossimo mese (gesto di buona volontà, non obbligo legale se non nel contratto)
```

### Problemi più frequenti per your-use-case SaaS — e le risposte

| Problema | Causa probabile | Risposta template |
|---|---|---|
| "Il SKU è bloccato in AI_ERROR" | Timeout Gemini o immagine non leggibile | Verifica log → retry manuale → se persiste, segnala a [USER] |
| "La foto non viene generata" | imgbb TTL scaduto o R2 path errato | Rigenera upload foto → riavvia job |
| "Non vedo il listing su your-marketplace" | Export bloccato o credenziale scaduta | Controlla log W5 → rinnova token your-marketplace se necessario |
| "Ho superato la quota" | Piano Starter con >100 SKU/mese | Upgrade a Growth o attendi reset mensile |

### Knowledge Base — struttura minima

Prima di onboardare il quinto cliente, crea una KB pubblica (Notion o GitBook):

```
Iniziare
  ├─ Come configurare il tuo account
  ├─ Il tuo primo SKU: walkthrough completo
  └─ Connettere your-marketplace e your-auction-site

Workflow quotidiano
  ├─ Come inserire un nuovo capo
  ├─ Come approvare le foto AI
  └─ Come esportare i listing

Problemi frequenti
  ├─ SKU bloccato in errore
  ├─ Foto non generate
  └─ Export non partito

Billing
  ├─ Come cambiare piano
  ├─ Come scaricare le fatture
  └─ Come cancellare l'account
```

## Connected to
[[saas-observability]] | [[saas-pricing-retention]] | [[marketplace-saas-architecture]] | [[saas-acquisizione-clienti]] | [[saas-legal-compliance]]

## Flashcard
Q: Cos'è la "regola del giorno 7" nel customer success di un SaaS e perché è critica?
A: {{Se un cliente non ha completato almeno 10 SKU nei primi 7 giorni, è ad alto rischio churn. Intervieni proattivamente prima che decida di abbandonare — è il momento più facile per salvare il cliente perché non ha ancora preso la decisione di andarsene.}}

Q: Qual è la differenza operativa tra support e customer success?
A: {{Support è reattivo: il cliente ha un problema e lo segnala. Customer success è proattivo: tu intervieni prima che il cliente si accorga del problema o perda motivazione. In un SaaS early-stage il founder fa entrambi, ma le metriche sono diverse: support misura tempo di risposta, CS misura activation rate e churn.}}
