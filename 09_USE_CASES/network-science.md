---
title: "Network Science — Reti Scale-Free e Dinamiche di Piattaforma"
date: 2026-05-10
status: in-progress
domain: business
subtopic: strategia
topic: "network science"
tags: [business/strategia, network-science, piattaforme, nuovo]
source: "NotebookLM notebook 360d30b8 — Barabási 1999, Broido/Clauset 2019"
source_url: "https://notebooklm.google.com/notebook/360d30b8-e9d8-44e1-beda-6ec6891b64f7"
aliases: ["scale-free networks", "reti a scala libera", "preferential attachment"]
related: ["[[Algoritmo your-marketplace]]", "[[your-use-case SaaS — Architettura e Fasi di Sviluppo]]", "[[Strategia Dirompente — Teoria di Christensen]]", "[[mechanism-design]]"]
flashcards: false
---

# Network Science — Reti Scale-Free e Dinamiche di Piattaforma

## Concetto

Una rete scale-free è una rete in cui la distribuzione del numero di connessioni per nodo segue una legge di potenza: P(k) ~ k^(-γ). Non esiste un nodo "tipico" — la distribuzione ha una coda pesante, cioè pochi nodi (hub) concentrano la maggior parte delle connessioni mentre la maggioranza ne ha pochissime.

Il meccanismo che produce questa struttura è la combinazione di due ingredienti:
1. **Crescita continua**: la rete si espande nel tempo con l'aggiunta di nuovi nodi
2. **Preferential attachment**: ogni nuovo nodo si collega preferenzialmente ai nodi già molto connessi — la probabilità di connessione è proporzionale al grado attuale del nodo (Π(ki) = ki / Σkj)

Rimuovi uno dei due: la crescita senza preferential attachment produce distribuzione esponenziale; il preferential attachment senza crescita porta a un grafo completamente connesso. Servono entrambi.

Il risultato è il fenomeno "rich-gets-richer": i nodi più vecchi e connessi aumentano la connettività più velocemente dei nuovi, generando hub che dominano la rete.

## Differenza con reti random (Erdős-Rényi)

Le reti random seguono una distribuzione di Poisson — la maggior parte dei nodi ha connessioni vicine alla media, e hub estremi sono esponenzialmente rari. Nelle reti scale-free gli hub non sono anomalie: sono inevitabili e strutturali. La differenza pratica: nelle reti random non esiste un "your-marketplace", nelle reti scale-free esiste per forza.

## Perché è importante

Spiega perché le piattaforme digitali tendono al winner-takes-most: preferential attachment a livello di marketplace significa che i venditori già visibili diventano ancora più visibili. Non è un'anomalia — è la struttura matematica del sistema.

Spiega anche due asimmetrie critiche:
- **Robustezza ai guasti random**: la maggior parte dei nodi ha poche connessioni, quindi un guasto casuale raramente colpisce un hub. Le piattaforme scale-free sono resilienti agli shock distribuiti.
- **Vulnerabilità agli attacchi mirati**: rimuovere i pochi hub frammenta rapidamente l'intera rete. Un attacco ai top seller o ai top lister di your-marketplace destabilizza l'intero network dell'algoritmo.

## Reality check

Broido e Clauset (2019) hanno testato ~1000 reti reali: solo il 4% mostra evidenza forte di struttura scale-free. Le reti sociali sono al massimo "debolmente" scale-free. La distribuzione log-normale si adatta ai dati meglio o quanto la legge di potenza nell'88% dei casi. Quindi: il modello Barabási è valido come framework concettuale, ma non assumere che qualsiasi piattaforma segua perfettamente la legge di potenza.

## Come si applica

**your-use-case / your-marketplace**: l'algoritmo your-marketplace non è neutro — amplifica la visibilità di chi già ha visibilità (preferential attachment). Il gap tra un account con 200 vendite e uno con 10 non è lineare: è strutturale. La strategia giusta non è ottimizzare in modo uniforme ma concentrare effort sui driver di connettività iniziale (CTR, sell-through rapido, prime recensioni).

**your-use-case SaaS**: in un marketplace B2B, i first mover che acquisiscono i clienti "hub" (grandi seller multi-piattaforma) costruiscono una posizione difendibile non per lock-in contrattuale ma per struttura di rete. Chi porta il primo hub attira gli altri hub per preferential attachment.

**Resistenza alla competizione**: una piattaforma con struttura scale-free è resistente ai competitor che attaccano nodi periferici, ma vulnerabile a chi attacca i top contributor. Implicazione: proteggere i top seller è proteggere l'intera rete.

## Connected to

[[Algoritmo your-marketplace]] | [[your-use-case SaaS — Architettura e Fasi di Sviluppo]] | [[Strategia Dirompente — Teoria di Christensen]] | [[mechanism-design]] | [[Microeconomia — Mercati, Prezzi e Strutture Competitive]]
