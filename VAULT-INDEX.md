---
title: "VAULT-INDEX — Second Brain Framework"
date: 2026-05-11
status: in-progress
domain: learning
topic: "vault index"
tags: [learning/pkm, index, navigation]
source: "Second Brain Framework"
flashcards: false
---

# VAULT-INDEX

Master index of the Second Brain Framework. Entry point for navigation and AI-assisted vault exploration.

> **Note for adopters**: This file should be rebuilt to reflect your actual vault content. The structure below is inherited from the source vault and annotated for the distributed framework.

---

## Tier system

Notes in this vault are organized in four tiers:

| Tier | Description | Typical location |
|---|---|---|
| **Atom** | Single-concept notes — one idea, fully explained | `Topics/`, `07_MICROLEARNING/` |
| **Cluster** | Multi-concept notes — a topic with 2-5 interacting ideas | `Topics/`, `09_USE_CASES/` |
| **MOC** | Map of Content — index of 5+ related notes on a theme | `MOC/` (in your vault) |
| **Hub** | Aggregated MOC — master index for an entire domain | `MOC/[Domain] Master.md` |

---

## Domain map

| Domain | Folder | Status |
|---|---|---|
| AI Foundations | `03_AI_FOUNDATIONS/` | Active |
| Agent Systems | `04_AGENT_SYSTEMS/` | Active |
| Prompt Engineering | `05_PROMPT_ENGINEERING/` | Active |
| Workflow Automation | `06_WORKFLOW_AUTOMATION/` | Active |
| Learning Science | `07_MICROLEARNING/` | Active |
| Knowledge Management | `08_KNOWLEDGE_MANAGEMENT/` | Active |
| Use Cases | `09_USE_CASES/` | Active |
| Tech Stack | `13_TECH_STACK/` | Active |

---

## Navigation shortcuts

**Entry points for new adopters:**
- `00_START_HERE/README.md` — orientation
- `00_START_HERE/quick-start.md` — get running in 30 min
- `11_PERSONALIZATION_LAYER/README.md` — configure your AI

**Core methodology:**
- `02_SECOND_BRAIN_CONCEPTS/second-brain-system-guide.md`
- `01_PLATFORM_ARCHITECTURE/CLAUDE.md`
- `10_TEMPLATES/soul-template.md`

**Research pipeline:**
- `05_PROMPT_ENGINEERING/ricerca-fonti-prompts.md`
- `12_SETUP_GUIDES/notebooklm-loading-guide.md`
- `06_WORKFLOW_AUTOMATION/` (n8n templates)

---

## Dataview queries (for use in your Obsidian vault)

```dataview
TABLE status, domain, date
FROM ""
WHERE status = "new"
SORT date ASC
LIMIT 20
```

```dataview
TABLE status, domain
FROM ""
WHERE flashcards = false AND status = "consolidated"
SORT date DESC
LIMIT 10
```

---

## Maintenance

This index is a reference point, not an auto-generated registry. Update it when:
- A new domain is added to the vault
- A Hub MOC is created or substantially reorganized
- The tier classification of a major note changes

For automatic discovery, use Dataview queries in your vault dashboard instead of maintaining this file manually.
