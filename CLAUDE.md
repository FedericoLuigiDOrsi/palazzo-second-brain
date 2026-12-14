# Palazzo — Contributor Guide

## What this repo is

Palazzo is an open framework of 18 autonomous agents + 19 skills for Obsidian + Claude Code.
This repo is the canonical source. Fork it to adapt it to your vault.

## Structure

- `00_START_HERE/` → `17_ROADMAP/` — 18 chapters of framework documentation
- `.claude/agents/` — 18 agent definitions (markdown)
- `.claude/skills/` — 19 skills (markdown)
- `scripts/` — validate-frontmatter, gen-skills-html, gen-framework-index, serve
- `docs/` — images used by the README

## Commands

- `pnpm test` — vitest suite
- `pnpm validate-frontmatter` — check frontmatter on `.claude/skills/`
- `pnpm gen-framework-index` — rebuild `INDEX.md`

## When modifying skills

1. Bump `version` in frontmatter (semver: patch/minor/major)
2. Frontmatter required: `name` (kebab-case), `description` (≥50 chars), `version` (semver)

## When adding chapters

1. Create `NN_TITLE/` in root
2. Run `pnpm gen-framework-index` to rebuild INDEX.md

## Conventions

- Skill naming: kebab-case, no personal name prefixes
- Commits: Conventional Commits — `feat:`, `fix:`, `chore:`, `docs:`, `test:`
- Scope: `(skills)`, `(framework)`, `(showcase)`, `(scripts)`, `(agents)`
- Branch: `feat/<topic>`, `fix/<topic>` — no direct commits to main
- PR: 1 review required

## Privacy

- No real names, API keys, passwords, or personal data in any file
- Path placeholders: use `~/your-vault/` not hardcoded user paths
- Agent examples: use generic names or the built-in Italian roster
