---
title: "Feedback Loop Operativo (AI)"
date: 2026-04-28
status: consolidated
domain: business
subtopic: strategia
topic: "ai-strategy"
tags: [business/strategia, ai, automazione]
source: "YouTube — Alex Hormozi"
source_url: "https://www.youtube.com/watch?v=sc_NqV92l3I"
aliases: ["feedback loop AI", "100 cicli 100 minuti"]
related: ["[[ai-trainer]]", "[[atomic-tasks]]", "[[hormozi-ai-strategy]]", "[[AI — Map of Content]]"]
flashcards: false
---

## Concetto

Metodologia di addestramento AI: 100 cicli di feedback in 100 minuti. Ogni ciclo è: input → output AI → valutazione binaria (corretto/non corretto) → aggiustamento regola → ciclo successivo. La densità del feedback (tanti cicli rapidi) è più efficace di feedback rari e profondi. Regole fisse, rinforzo positivo esplicito, zero ambiguità nelle correzioni.

## Perché è importante

Gli agenti AI imparano dai pattern — più feedback specifici ricevono in poco tempo, più velocemente convergono verso il comportamento corretto. La velocità del ciclo conta quanto la qualità: aspettare troppo tra un ciclo e l'altro disperde il contesto e rallenta l'adattamento.

## Come si applica

Per your-use-case: quando si modifica un prompt nel sistema W3, non testare su 1-2 item e dichiarare successo. Fare girare 20+ item con il nuovo prompt, valutare l'output sistematicamente, aggiustare la regola, ripetere. Il QC Control Tower su Vercel serve esattamente a questo: vedere pattern di errore su volume, non su singoli casi.

## Connected to

[[ai-trainer]] | [[atomic-tasks]] | [[algorithmic-orchestration]] | [[your-biases]] | [[your-mental-models]]
