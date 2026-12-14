# CHANGELOG

## v1.0.0 — Palazzo public launch (2026-05-26)

First public release under the **Palazzo** brand.

This release renames and republishes the Second Brain Framework as Palazzo — an open framework of 18 autonomous agents for AI-native knowledge work in Obsidian.

### What's new in this release

- **Palazzo brand** — new name, README, and AGENTS.md replacing the private "Second Brain Framework" identity
- **24-agent roster** — full registry in `AGENTS.md` with names, shifts, scopes, and known limitations per agent
- **19 bundled skills** — ready to use via Claude Code, no install step
- **`install.sh`** — one-command installer (launchd on macOS, cron on Linux). Sets up agents, skills, scheduler, and 4 run slots
- **`14_EXAMPLES/`** — three sanitized real-world notes: daily digest, study note (post-`studia`), Map of Content rebuilt by Chiara
- **`17_ROADMAP/README.md`** — framework-level roadmap (V1.1 → V1.3) replacing the private product roadmap
- **Complete sanitization**: no personal data in the repository.

### Architecture changes

- Agents use `propose-never-force` pattern: all writes go to `Inbox/proposed/` as checkboxes, applied only after human approval
- Scheduler: 4 fixed slots (`night 03:00`, `morning-0 07:00`, `morning-1 07:15`, `evening 21:30`)
- Kill switch: `claude /orchestrate disable <agent>` suspends any agent without touching files
- File-as-IPC: no direct agent-to-agent communication — all coordination via filesystem + Enzo routing

### Known issues (v1.0)

- Skill SKILL.md files are in Italian — English translation deferred to V1.1 (~40h effort)
- `install.sh` requires manual `VAULT_PATH` if Obsidian vault isn't in standard location
- 65 wikilinks reference notes removed during sanitization (cosmetic — resolve in Obsidian context)

---

## v1.1.0 — 2026-05-11

### Skills bundling

Added 19 Claude Code skills under `.claude/skills/`, ready to use without any install step.

- **8 generic skills** copied as-is: vault management (`second-brain-file-manager`, `daily-newsletter-digest`, `extract-skill-from-session`), prompting (`prompt-master`, `full-output-enforcement`), design (`image-to-code`, `design-taste-frontend`), presentation (`ppt-architect`)
- **11 sanitized skills** derived from internal persona-based skills — all biographical references and brand-specific examples removed, methodology preserved: `strategic-sparring`, `strategic-co-pilot`, `research-strategist`, `market-intelligence`, `customer-discovery`, `growth-engine`, `creative-direction`, `brand-architect`, `ops-optimizer`, `tech-architect`, `notion-os-architect`

Added Obsidian-visible catalog at `04_AGENT_SYSTEMS/skills-catalog.md` and per-skill detail pages at `04_AGENT_SYSTEMS/skills/*.md`.

---

## v1.0.0 — 2026-05-11

### Initial release

First distributable version of the Second Brain Framework. Derived from a production personal vault through a 4-phase transformation pipeline.

#### What's included

- **350 sanitized notes** across 18 thematic folders (`00_START_HERE` → `17_ROADMAP`)
- **Enterprise folder architecture** — replaces the Obsidian-native flat structure with a navigable hierarchy
- **Full personalization layer** — 6-file guide for configuring an AI assistant to your cognitive profile (`11_PERSONALIZATION_LAYER/`)
- **Research pipeline** — ADRF scoring, NotebookLM integration, n8n automation templates
- **Agent systems documentation** — skills, orchestrators, MCP server patterns
- **Template library** — 8 Obsidian templates for notes, flashcards, MOCs, soul
- **Setup guides** — n8n, NotebookLM, Obsidian, Copilot prompts
- **Security and privacy** — vault privacy model, web security patterns, SaaS compliance notes

#### Sanitization applied

- Personal names, email addresses, local paths anonymized
- Client project materials removed
- Personal identity notes removed (template provided in `10_TEMPLATES/soul-template.md`)
- Business-specific brand references generalized to domain categories
- Calendar, daily notes, and personal MOCs excluded

#### Source vault stats

| Operation | Count |
|---|---|
| Files classified | 493 |
| Files kept (verbatim) | 117 |
| Files anonymized | 231 |
| Files transformed (template/skeleton) | 5 |
| Files removed | 143 |
| Files in distributed repo | 350 |

#### Known issues

- 65 broken wikilinks point to intentionally removed files — these are cosmetic (links to personal notes that were excluded)
- 56 wikilinks use Italian title-style syntax — these resolve correctly in Obsidian but may appear broken in plain text readers
- `14_EXAMPLES/` folder is empty — examples will be added in v1.1

---

## Planned — v1.1

- [ ] Populate `14_EXAMPLES/` with sanitized example notes and outputs
- [ ] Add `Dashboard.md` template (currently excluded — too personal)
- [ ] Add Dataview query library
- [ ] English translation of Italian-language notes (optional, community contribution)
- [ ] Fix remaining resolvable broken wikilinks
