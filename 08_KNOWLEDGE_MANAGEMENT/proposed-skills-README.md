---
title: "Proposed Skills — staging area"
date: 2026-05-09
status: consolidated
domain: meta
topic: "skill-staging"
tags: [meta, skills, staging]
source: "OpenSpace Pattern 2 — extract-skill-from-session"
related: ["[[openspace-pattern-standards]]"]
---

# Proposed Skills — Staging Area

Cartella di staging per draft di skill Claude Code generati dalla skill `extract-skill-from-session`.

## Workflow

1. **Cattura** → la skill `extract-skill-from-session` (in `~/.claude/skills/`) scrive draft qui dopo sessioni operative riuscite
2. **Review** → [USER] legge il draft, decide se promuovere
3. **Promozione** → manuale:
   ```bash
   mkdir -p ~/.claude/skills/<slug>
   cp /path/to/this/dir/YYYY-MM-DD_<slug>.md ~/.claude/skills/<slug>/SKILL.md
   # edit rifinitura
   ```
4. **Scarto** → cancellazione del draft o spostamento in `/Reference/proposed-skills-archive/`

## Convenzioni

- Filename: `YYYY-MM-DD_<slug>.md`
- Frontmatter sempre con `status: draft` e `review_required: true`
- Lineage `origin: captured`, `generation: 0` (vedi `/Reference/openspace-pattern-standards.md` Pattern 1)

## Cleanup

Draft non promossi a 30+ giorni → archiviare in `/Reference/proposed-skills-archive/<anno>/`. Non eliminare — è il dataset per capire quali pattern propongo ma non promuovi mai (segnale di calibrazione skill capture).
