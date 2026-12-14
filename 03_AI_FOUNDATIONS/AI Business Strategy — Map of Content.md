---
title: "AI Business Strategy — Map of Content"
date: 2026-05-05
status: in-progress
domain: business
topic: "AI strategy"
tags: [moc, business, ai, strategia]
aliases: ["ai strategy moc", "strategia ai moc"]
related: ["[[AI — Map of Content]]"]
---

# MOC: AI Business Strategy
*Ultimo aggiornamento: 2026-05-05*

Framework strategici per costruire e posizionare un'azienda nell'era AI. Tutti derivati dalla sessione Hormozi (27/04/2026) — concetti distinti ma parte di un sistema coerente.

**Nota master:** [[hormozi-ai-strategy]] — sintesi completa con tabella concetti + citazioni + azioni concrete

---

## Framework di Posizionamento

- [[barbell-strategy]] — portafoglio a bilanciere: AI-Native + settori fisici resistenti. Niente nel mezzo — il middle ground è il posto più pericoloso
- [[darwinismo-aziendale]] — vince chi ha la latenza più bassa tra innovazione disponibile e implementazione operativa. Non il più grande, il più adattabile
- [[curva-adozione-ai]] — la finestra competitiva si chiude. 6-12 mesi di ritardo nell'adozione possono significare posizionamento permanente nel tier sbagliato

## Execution & Organizzazione

- [[workflow-based-thinking]] — shift da "chi fa cosa" (ruoli) a "come fluisce il lavoro" (step atomici). Prerequisito per automatizzare davvero
- [[atomic-tasks]] — decomposizione ogni processo in micro-step osservabili e automatizzabili singolarmente
- [[byoa]] — i collaboratori portano il proprio ecosistema di agenti pre-addestrati. Agente ben configurato > CV tradizionale
- [[internal-disruption-play]] — disruptare deliberatamente il proprio business model prima che lo faccia un competitor. La pipeline W3 nasce da questa logica
- [[ai-trainer]] — l'imprenditore come allenatore di agenti: tradurre la visione in protocolli osservabili

## Margini & Finestra Temporale

- [[price-stickiness-arbitrage]] — i prezzi di mercato scendono lentamente anche quando il costo AI crolla. Chi automatizza prima incassa il differenziale — window finita ma reale

---

## Come si connettono

```
curva-adozione-ai
    ↓ (chi è lento diventa vulnerabile)
darwinismo-aziendale
    ↓ (soluzione: flessibilità sistemica)
barbell-strategy ←→ internal-disruption-play
    ↓ (nella pratica operativa)
byoa + price-stickiness-arbitrage
    (chi esegue con agenti incassa il margine temporale)
```

---

## Da approfondire

- `[ ]` [[multi-agent-systems]] — coordinamento di più agenti come implementazione di BYOA a livello di sistema
- `[ ]` Review trimestrale sistema your-use-case — applicazione pratica del monitoring curva-adozione-ai
- `[ ]` Fonti secondarie: cosa non viene da Hormozi? Cercare casi reali di aziende che hanno eseguito Internal Disruption Play con successo

## Connessioni con altri topic

- [[AI — Map of Content]] — MOC parent per l'ecosistema AI più ampio
- [[Foresight & Strategia Dirompente — Map of Content]] — Christensen + oobrain: la teoria sotto a Hormozi (internal-disruption-play, barbell, darwinismo)
- [[your-use-case OS — Map of Content]] — ogni framework qui ha un'applicazione diretta in your-use-case
- [[your-use-case System — Map of Content]] — l'architettura tecnica è l'implementazione del darwinismo-aziendale
- [[openclaw]] — il sistema di agenti persistenti è l'infrastruttura BYOA
