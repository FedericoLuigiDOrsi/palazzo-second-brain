---
title: "Quick Start — 30 minutes to a working vault"
date: 2026-05-11
status: consolidated
domain: learning
topic: "vault setup"
tags: [learning/pkm, setup, quickstart]
source: "Second Brain Framework"
flashcards: false
---

# Quick Start

Get a working second brain in 30 minutes.

---

## Prerequisites

- [ ] Obsidian installed ([obsidian.md](https://obsidian.md/))
- [ ] Claude Code installed (or another AI assistant with file access)
- [ ] This repository cloned or downloaded locally

---

## Step 1 — Open the vault (2 min)

1. Open Obsidian
2. `Open folder as vault` → select the `second-brain-os/` folder
3. Dismiss the trust warning — you will need JavaScript for templates

---

## Step 2 — Install required plugins (10 min)

Go to `Settings → Community plugins → Browse`. Install and enable:

| Plugin | Purpose |
|---|---|
| **Dataview** | Powers dashboard queries and dynamic indexes |
| **Templater** | Smart templates with variables and logic |
| **Tasks** | Task tracking with due dates and priorities |

Optional but recommended:

| Plugin | Purpose |
|---|---|
| **Kanban** | Visual boards for project tracking |
| **Heatmap Calendar** | Activity visualization |
| **Tag Wrangler** | Bulk tag management |

---

## Step 3 — Configure Templater (3 min)

`Settings → Templater`:
- Template folder: `10_TEMPLATES`
- Enable "Trigger Templater on new file creation": ON

---

## Step 4 — Activate CSS snippet (1 min)

`Settings → Appearance → CSS snippets`:
- Click the folder icon → the snippets folder opens
- Create or copy `second-brain.css` from `01_PLATFORM_ARCHITECTURE/`
- Back in Obsidian: reload → toggle ON `second-brain`

This activates domain colors, status badges, and folder icons.

---

## Step 5 — Configure your AI assistant (5 min)

If using Claude Code:

1. Open `01_PLATFORM_ARCHITECTURE/CLAUDE.md`
2. Edit the "Vault root" path to match your local installation
3. Remove or adapt any sections that don't apply to your setup

If using another assistant, use `CLAUDE.md` as a reference for what context to provide.

---

## Step 6 — Fill your soul template (10 min)

`10_TEMPLATES/soul-template.md` is the most important file to customize.

It configures how your AI assistant communicates with you — tone, depth, language, decision patterns.

Open it and fill:
- **Identity Core**: your cognitive style, motivation profile, structural weaknesses
- **Communication Layer**: preferred language, response length, what you want the AI to avoid
- **Reasoning Layer**: how you make decisions, how the AI should handle your intuitions
- **Execution Layer**: when the AI should act vs ask, how to handle context switching

Save the filled version as `PRIVATE_EXCLUDED/soul.md` (gitignored) and reference it in `CLAUDE.md`.

---

## Step 7 — Create your first note (5 min)

Try the `studia` command with Claude Code:

```
studia [any topic you want to learn]
```

Claude will:
1. Scan the vault for existing knowledge on the topic
2. Search the web for primary sources
3. Score sources using ADRF (Authority, Depth, Relevance, Freshness)
4. Create a workspace note in `Inbox/studio/`

Open the note in Obsidian. Process it, promote the good parts to `Topics/`, discard the rest.

---

## What you have now

- A working Obsidian vault with the second brain structure
- A configured AI assistant with vault access
- A personalized `soul.md` that shapes how the AI communicates with you
- Your first research note ready to process

---

## Next steps

- Read `02_SECOND_BRAIN_CONCEPTS/second-brain-system-guide.md` for the full methodology
- Set up n8n automation: `12_SETUP_GUIDES/SETUP-GUIDE.md`
- Set up NotebookLM: `12_SETUP_GUIDES/notebooklm-loading-guide.md`
- Read `11_PERSONALIZATION_LAYER/README.md` to deepen the AI configuration
