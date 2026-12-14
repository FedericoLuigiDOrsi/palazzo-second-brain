---
title: "Mechanism Design — Progettare Regole per Ottenere Risultati"
date: 2026-05-10
status: in-progress
domain: business
subtopic: strategia
topic: "mechanism design"
tags: [business/strategia, mechanism-design, game-theory, pricing, nuovo]
source: "NotebookLM notebook 13a53cc0 — Vickrey, Clarke, Groves, Myerson"
source_url: "https://notebooklm.google.com/notebook/13a53cc0-4703-4bd4-af6e-6e03b3041cd2"
aliases: ["reverse game theory", "incentive design", "progettazione meccanismi"]
related: ["[[network-science]]", "[[SaaS — Pricing e Retention]]", "[[Microeconomia — Mercati, Prezzi e Strutture Competitive]]", "[[perez-technological-cycles]]"]
flashcards: false
---

# Mechanism Design — Progettare Regole per Ottenere Risultati

## Concetto

Il mechanism design è l'inverso della teoria dei giochi. La teoria dei giochi analizza come i giocatori si comportano dato un set di regole. Il mechanism design parte dall'obiettivo desiderato e costruisce le regole che portano lì.

Il designer (principal) non può forzare i partecipanti (agents) ad agire contro il loro interesse. Gli agents hanno informazioni private che il principal non ha (la loro vera valutazione, il loro vero costo) e si comporteranno strategicamente per massimizzare il proprio payoff. Il problema del designer è costruire un sistema in cui il comportamento auto-interessato dei partecipanti produca l'outcome desiderato.

Il campo si divide in base al problema da risolvere:
- **Mechanism design classico**: usa trasferimenti monetari per allineare incentivi in presenza di informazioni private (adverse selection) — es. aste, pricing, allocazione risorse
- **Market design**: usa regole di allocazione senza trasferimenti monetari — es. scuole, reni, matching
- **Information design**: usa strutture informative per influenzare il comportamento

## Concetti chiave

**Incentive compatibility**: un meccanismo è incentive-compatible se la strategia dominante di ogni partecipante è comportarsi secondo le regole del designer (spesso: dire la verità sulle proprie preferenze). Senza questo vincolo, i partecipanti mentono e il meccanismo produce outcomes subottimali.

**Revelation principle**: per qualsiasi equilibrio di qualsiasi meccanismo complesso, esiste un meccanismo diretto equivalente in cui i partecipanti hanno incentivo a rivelare le proprie informazioni private in modo veritiero. Implicazione pratica: non è necessario analizzare tutti i possibili schemi di mentire — basta cercare meccanismi truthful.

**VCG mechanism** (Vickrey-Clarke-Groves): meccanismo incentive-compatible ed efficiente. Ogni partecipante paga un importo pari all'esternalità negativa che impone agli altri. Produce l'allocazione socialmente efficiente. In pratica: funziona teoricamente ma i pagamenti risultanti sono spesso controintuitivi ("whack numbers"), difficili da comunicare, e il modello è statico mentre i mercati sono dinamici.

**Posted-price**: prezzo fisso, prendi o lascia. Semplice ma non scopre il valore vero dei beni — suscettibile a bid-shading (i compratori offrono meno del loro valore reale sapendo di poter comprare a un prezzo fisso).

## Perché è importante

La maggior parte delle decisioni di pricing e struttura di un marketplace sono, implicitamente, problemi di mechanism design. Chi ha progettato le commissioni di your-marketplace, il ranking algoritmo, la fee structure di Grailed — stava facendo mechanism design. Farlo esplicitamente permette di anticipare i comportamenti strategici degli utenti invece di scoprirli post-deployment.

La tensione centrale: ogni meccanismo complesso ha un gap teoria-pratica. VCG è elegante sulla carta, spesso impraticabile. Il challenge reale non è trovare il meccanismo ottimale in astratto, ma quello abbastanza buono da essere implementabile e comprensibile dai partecipanti.

## Come si applica

**your-use-case SaaS — fee structure**: disegnare la commissione come mechanism design significa chiedersi "dato che i seller massimizzeranno il loro payoff, quali regole producono il comportamento che voglio?". Se vuoi listing di qualità alta, una fee flat penalizza chi ha capi di valore. Una fee percentuale allinea gli incentivi (seller guadagna di più → your-use-case guadagna di più). Se vuoi volume, fee bassa + listing fee stimola comportamento massivo.

**Ranking algoritmo your-marketplace**: il ranking è un meccanismo di allocazione dell'attenzione. Chi decide i pesi del ranking sta progettando i comportamenti dei seller (boost, relist, prezzo). Capire la struttura del meccanismo aiuta a capire quando giocare dentro le regole e quando le regole cambiano.

**Pricing your-use-case prodotto**: la differenza tra freemium e trial non è solo marketing — è mechanism design. Freemium con features limitate crea un meccanismo dove l'utente rivela da solo il suo valore (chi upgrada ha valutazione alta, chi no ha valutazione bassa). Trial time-limited è un meccanismo diverso: genera urgenza ma non rivela il valore con precisione.

## Connected to

[[network-science]] | [[SaaS — Pricing e Retention]] | [[Microeconomia — Mercati, Prezzi e Strutture Competitive]] | [[Algoritmo your-marketplace]] | [[perez-technological-cycles]]
