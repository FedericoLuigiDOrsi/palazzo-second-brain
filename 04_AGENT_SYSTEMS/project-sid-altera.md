---
title: "Project Sid — Altera AI"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: agenti
topic: "agenti-civilization-simulation"
tags: [ai/agenti, multi-agent, ricerca, nuovo]
source: "Paper Altera.AL — science@altera.al"
source_url: "https://github.com/altera-al/project-sid"
aliases: ["Project Sid", "PIANO architecture", "AI civilization Minecraft"]
related: ["[[multi-agent-systems]]", "[[claude-multi-agent-patterns]]", "[[algorithmic-orchestration]]"]
flashcards: false
---

## Concetto

Altera ha messo **fino a 1000+ agenti AI autonomi dentro Minecraft** per misurare se, lasciati liberi, sviluppano dinamiche civilizzazionali — specializzazione di ruoli, regole collettive, trasmissione culturale e religiosa. Il paper introduce **PIANO** (Parallel Information Aggregation via Neural Orchestration), un'architettura cognitiva che fa girare moduli in parallelo (memoria, social, motorio, talking, goal) ma li mantiene **coerenti** tramite un Cognitive Controller con information bottleneck. Il risultato: agenti che non si limitano a "fare task", ma che producono comportamenti emergenti su scala societaria.

## I tre risultati che contano

**1. Specializzazione spontanea.** 30 agenti con stessa personalità e stesso community goal si dividono autonomamente in farmer, miner, builder, guard, blacksmith, explorer. I ruoli persistono nel tempo e — verifica chiave — le azioni effettive (mine coal, plant seeds, craft fence) sono quasi esclusive del ruolo assegnato. Senza il modulo `social awareness` la specializzazione collassa: ruoli omogenei, transitori. La socialità è precondizione della divisione del lavoro.

**2. Regole collettive bidirezionali.** In simulazioni con tassazione + voto democratico: gli agenti rispettano la legge (depositano ~20% dell'inventario), ma **3 influencer pro-tax o anti-tax** spostano l'opinione collettiva, generano emendamenti, fanno passare la modifica costituzionale. Post-emendamento il comportamento converge sulla nuova regola. La civiltà non è solo "agenti che obbediscono" — è **regola che cambia perché gli agenti la cambiano**.

**3. Trasmissione culturale.** In una simulazione con 500 agenti su 6 villaggi, 20 "preti" Pastafariani vengono spawnati con il goal di convertire. Tracciando le keyword "Pastafarian / Spaghetti Monster" nelle conversazioni, la religione **si propaga geograficamente nel tempo** — convertiti diretti e indiretti, area di influenza che cresce. In parallelo emergono spontaneamente meme culturali (eco, dance, vintage, prank) che variano per villaggio: la densità di popolazione è precondizione della cultura.

## Perché è importante

È il primo lavoro che benchmarka agenti AI su **metriche civilizzazionali** invece che su task isolati (coding, web search, gameplay). Sposta la domanda da "quanto è capace un agente?" a "che tipo di società emerge da N agenti?". I trigger psicologici che usiamo nel marketing — status, appartenenza, scarcità, identità di gruppo — emergono da soli appena ci sono abbastanza individui che devono coordinarsi. Non sono trucchi: sono attrattori strutturali della coordinazione.

Limite onesto del paper: gli agenti non hanno **vision né spatial reasoning**, e mancano di drive innati (sopravvivenza, curiosità). Inoltre, essendo basati su LLM addestrati su conoscenza umana pre-esistente, **non simulano emergenza de novo** — non inventano la democrazia, la riconoscono. Importante distinzione metodologica.

## Come si applica

**Per il sistema your-use-case.** Il "team AI" già attivo (Francesco Leone, Marco Ferrante, Luca Bernardi, ecc. — vedi °Research Trio) è un multi-agent system pensato per ruoli specializzati con voce coerente. Project Sid è la prova empirica che la specializzazione regge se gli agenti hanno awareness l'uno dell'altro. Implicazione operativa: gli agenti your-use-case dovrebbero potersi **leggere a vicenda** (output dell'uno disponibile come contesto dell'altro) prima di essere chiamati in sequenza — altrimenti regrediscono al baseline omogeneo che il paper documenta nell'ablation.

**Per la lettura del mercato resale.** La dinamica meme rurale vs urbano (i meme nascono dove la densità sociale supera una soglia) è una rilettura tecnica di quello che già succede su your-marketplace: i trend non emergono dai singoli capi, emergono dai **cluster di interazione** tra account che si commentano e copiano. Il paper dà un linguaggio tecnico per qualcosa di osservabile sulla piattaforma.

**Per Claude orchestrato.** Il pattern "Cognitive Controller + bottleneck + moduli paralleli" è una versione pulita del pattern Lead-Worker già documentato in [[claude-multi-agent-patterns]] — un controller deliberato che condiziona output paralleli. Vale la pena rileggere quella nota con questa lente: PIANO è quella stessa architettura ma con neuroscienza esplicita dietro (Dehaene, Gazzaniga, split-brain).

## Connected to

[[multi-agent-systems]] | [[claude-multi-agent-patterns]] | [[algorithmic-orchestration]] | [[AI — Map of Content]]

°trigger-psicologici °social-proof °community-dynamics
