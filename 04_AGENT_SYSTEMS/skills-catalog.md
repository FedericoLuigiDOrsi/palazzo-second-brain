---
title: "Skills Catalog"
date: 2026-05-11
status: in-progress
domain: agent-systems
topic: "skills"
tags: [agents, skills, claude-code]
---

# Skills Catalog

Questo framework include 19 Claude Code skill pre-configurate in `.claude/skills/`. Si caricano automaticamente quando apri questa cartella con Claude Code — nessuna installazione richiesta.

Per disabilitare una skill: elimina la sua cartella in `.claude/skills/`. Per aggiungerne una propria: crea una sottocartella con un `SKILL.md` valido (frontmatter con `name` e `description`).

---

## Vault management

- **`second-brain-file-manager`** — crea/cerca note, genera MOC, flashcard, log, pipeline `studia` → [[skills/second-brain-file-manager]]
- **`daily-newsletter-digest`** — pull Substack feeds + digest in /Inbox con gap detection → [[skills/daily-newsletter-digest]]
- **`extract-skill-from-session`** — estrae draft SKILL.md da conversazione conclusa, output in /Inbox/proposed-skills/ → [[skills/extract-skill-from-session]]

## Prompting & output control

- **`prompt-master`** — genera prompt ottimizzati per qualsiasi tool AI (LLM, Cursor, Midjourney, video AI, coding agents) → [[skills/prompt-master]]
- **`full-output-enforcement`** — override del default-truncation degli LLM; vieta placeholder, gestisce token-limit split → [[skills/full-output-enforcement]]

## Image & design

- **`image-to-code`** — pipeline image→code: genera mockup, analizza in profondità, implementa website fedele alle immagini → [[skills/image-to-code]]
- **`design-taste-frontend`** — senior UI/UX engineer: override bias default LLM, regole metriche, hardware acceleration, design engineering bilanciato → [[skills/design-taste-frontend]]

## Presentazioni

- **`ppt-architect`** — strategic consultant per pitch deck, investor deck, struttura slide → [[skills/ppt-architect]]

## Strategic sparring & decision

- **`strategic-sparring`** — stress test strategico: smonta assunzioni, identifica rischi reali, valida idee prima che costino → [[skills/strategic-sparring]]
- **`strategic-co-pilot`** — co-pilota operativo: raffina esecuzione in corso, chiarisce direzione, mantiene coerenza → [[skills/strategic-co-pilot]]
- **`research-strategist`** — pianifica fasi di ricerca pre-launch, decide sequenza, sintetizza output in tesi GO/PIVOT/STOP → [[skills/research-strategist]]

## Market & customer

- **`market-intelligence`** — desk research di settore: competitor analysis, market sizing, pricing benchmark, fonti primarie → [[skills/market-intelligence]]
- **`customer-discovery`** — customer discovery Mom-Test compliant: copy DM/email/script intervista/survey, sintesi qualitativa → [[skills/customer-discovery]]
- **`growth-engine`** — identifica leve di crescita reali, elimina vanity metrics, propone test concreti e rapidi → [[skills/growth-engine]]

## Brand & creative

- **`creative-direction`** — genera direzioni creative con tensione e identità reale, le smonta criticamente, le evolve → [[skills/creative-direction]]
- **`brand-architect`** — filtra idee creative, decide cosa è on-brand, trasforma input in regole e linee guida sostenibili → [[skills/brand-architect]]

## Ops & tech

- **`ops-optimizer`** — identifica colli di bottiglia operativi, riduce attrito, aumenta throughput senza aggiungere complessità → [[skills/ops-optimizer]]
- **`tech-architect`** — architettura n8n, AI pipeline, API design: ottimizza token/costi, costruisce logiche robuste → [[skills/tech-architect]]
- **`notion-os-architect`** — architetto Notion per OS aziendali via MCP: database, pagine, relazioni, viste per PM/dev/ops → [[skills/notion-os-architect]]

---

## Aggiungere skill proprie

Crea una cartella in `.claude/skills/<nome>/` con un `SKILL.md` contenente frontmatter valido (`name`, `description`). Claude Code la carica automaticamente. Per aggiungere la skill anche alla vista Obsidian, crea una pagina in `04_AGENT_SYSTEMS/skills/<nome>.md` e aggiungi un bullet sopra.

## Lingue

Le skill sono in italiano. La metodologia e i trigger si trasferiscono anche a contesti in inglese — riscrivi il body in inglese se preferisci.
