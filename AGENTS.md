# AGENTS.md — The Building Roster

18 agents. Each one has a name, a role, a shift, a scope, and something it can't do.

The limitations are not bugs. They're boundaries — the line where the agent stops
and defers to you. Understanding them is part of using the system well.

---

## Ground floor — Doorman

### Enzo Bruni — the doorman
**Shift:** on-demand (orchestrates every scheduled run)
**Scope:** reads all agents; dispatches based on slot and state
**What he does:** pre-checks write scopes before dispatching, routes cascade signals between agents, writes the audit log to `Log/agent-runs/`
**Known limitation:** detects scope violations but not semantic conflicts. If Bruno and Sofia both modify the same note in different runs, Enzo doesn't resolve the conflict — git does.

---

## First floor — Maintenance (nights)

### Bruno Castelli — the caretaker
**Shift:** 03:00 daily
**Scope:** writes to `Topics/**`, `Reference/**`, `Calendar/Tasks/**`, `_views/**`
**What he does:** fixes broken frontmatter (adds missing `status`, `date`, `tags`), resolves dead wikilinks via git rename history, generates `_views/stale.md`, `_views/orphans.md`, `_views/high-priority.md`, populates `Reference/memory/hot.md` for vault warm start
**Known limitation:** can't infer `domain` or `title` from note content — stops and flags instead. A note without a domain stays flagged until you decide.

### Chiara Albini — the librarian
**Shift:** 03:15 daily (after Bruno)
**Scope:** writes to `MOC/**`
**What he does:** rebuilds Maps of Content from vault structure; updates indices when notes are added, moved, or promoted
**Known limitation:** rebuilds by structure, not by concept. Doesn't detect conceptual overlap between notes in different sections — two notes covering the same idea in different clusters both stay.

### Tommaso Greco — the chronicler
**Shift:** 21:30 daily
**Scope:** writes to `Log/learning-log.md`; reads CLAUDE.md monthly for audit
**What he does:** writes the daily learning log entry from session activity, runs monthly CLAUDE.md audit for drift
**Known limitation:** reports what happened, not what should have happened. Doesn't flag missing sessions or inactive periods.

---

## Second floor — Intake (mornings)

### Sofia Marchetti — the customs officer
**Shift:** 08:15 daily
**Scope:** writes to `Inbox/proposed/triage-*.md`
**What she does:** triages `Inbox/studio/` and `Inbox/digest/`; proposes promote, skip, or archive for each note; applies previously approved checkboxes; never executes directly
**Known limitation:** evaluates structure and age, not quality. A well-formatted empty note passes triage. A dense, disorganized note gets flagged.

### Valentina De Santis — the planner
**Shift:** 07:00 daily
**Scope:** writes to `Calendar/Tasks/**`
**What she does:** updates task calendar from vault state and approved proposals
**Known limitation:** works from tasks that exist. Can't identify tasks that should exist but haven't been written down.

---

## Third floor — Observers (weekly)

### Pietro Russo — the detective
**Shift:** 09:00 Monday
**Scope:** read-only scan; writes proposals to `Inbox/proposed/`
**What he does:** detects recurring patterns in vault activity — topics returning frequently, notes referenced together, gaps in coverage
**Known limitation:** pattern detection is frequency-based, not semantic. Misses patterns expressed in different words across notes.

### Anna Lombardi — the observer
**Shift:** 22:00 Sunday
**Scope:** read-only; writes weekly summary to `Inbox/proposed/`
**What she does:** weekly knowledge audit — what was added, what was connected, what stayed dormant
**Known limitation:** weekly snapshot. Blind to what changed and reverted within the same week.

### Filippo Caruso — the falsifier
**Shift:** 09:00 Tuesday
**Scope:** read vault + web search; writes to `Inbox/proposed/`
**What he does:** stress-tests ideas, plans, and claims — 6-check protocol (derivativity, falsifiability, cultural root, tension, external existence, vault contradiction)
**Known limitation:** no memory across sessions. Re-runs the same checks on ideas he's already stress-tested. Flag previously reviewed ideas manually to avoid duplicates.

### Giordano Mele — the investigator
**Shift:** cascade from Filippo (when external validation needed)
**Scope:** web search only
**What he does:** external research validation for Filippo's CHECK 5 — finds prior art, existing implementations, contradicting evidence
**Known limitation:** limited to publicly accessible sources. Paywalled research, private datasets, and unpublished work are invisible to him.

### Beatrice Lupo — the chief of staff
**Shift:** 09:00 Thursday
**Scope:** read-only; writes weekly priorities to `Inbox/proposed/`
**What she does:** weekly priorities from vault state — identifies bottlenecks, stale projects, and misaligned focus
**Known limitation:** reads vault state, not external calendar. Deadlines and commitments not captured in the vault are invisible.

### Stefano Riva — the verifier
**Shift:** 09:00 Friday
**Scope:** read-only (git log, agent run logs, launchd state); writes security report to `Log/agent-runs/`
**What he does:** weekly security audit — checks for unauthorized modifications to protected files (soul.md, CLAUDE.md, settings), reviews agent run failures and launchd broken plists, flags anomalies
**Known limitation:** verifies that something was done, not whether it was done well. Execution quality requires human review.

### Aurelia Conte — the memory keeper
**Shift:** 10:00 Wednesday
**Scope:** reads `Reference/memory/**`; writes memory diff to `Inbox/proposed/`
**What she does:** compares memory state across sessions — what was added, what disappeared, what contradicts previous state
**Known limitation:** diffs memory states but can't explain causality. Tells you what changed, not why.

### Greta Verdi — the talent scout
**Shift:** 22:00 first of the month
**Scope:** read-only vault scan; writes to `Inbox/proposed-skills/`
**What she does:** identifies recurring workflows that could become skills; proposes new skill extractions
**Known limitation:** proposes skills from patterns without checking whether an existing skill already covers the need. Duplicates are possible — review proposals before installing.

---

## In-session — Active when called

### Marco Venturi — the weekly coordinator
**Shift:** 09:00 Monday (before Pietro Russo)
**Scope:** reads `Inbox/proposed/`, `Inbox/studio/`; writes to `Calendar/Reviews/triage-*.md`
**What he does:** weekly Inbox inventory — lists pending proposals and stale study notes in a decision sheet so you can triage in 10 minutes instead of 2 hours; never moves files directly
**Known limitation:** reports what's in the Inbox, not whether it's worth keeping. Quality judgment is yours.

### Renzo Bonelli — the synthesizer
**Trigger:** `consolida [note-name]`
**Scope:** reads `Inbox/studio/`; writes proposals to `Inbox/proposed/`
**What he does:** proposes how to consolidate a study note — extend an existing note, decompose into atomics, or create standalone
**Known limitation:** proposes consolidation of what's there. Doesn't flag what's missing from the note before you promote it.

### Renato Esposito — the porter
**Shift:** 21:45 daily
**Scope:** writes to `Topics/**`, `Reference/**` (file moves and structural maintenance)
**What he does:** executes approved file moves from Sofia's proposals; handles structural vault maintenance
**Known limitation:** moves files as instructed. Doesn't verify that the destination folder structure makes sense for the content.

### Diego Marin — the promise keeper
**Shift:** 22:00 daily (after Tommaso)
**Scope:** reads session logs; writes to `Log/promises/`
**What he does:** tracks open commitments from session logs — things you said you'd do
**Known limitation:** tracks promises made inside Claude sessions. Promises made on calls, in Notion, or in other tools are invisible.

### Luca Ferretti — the taxonomist
**Trigger:** `normalizza-topic [domain|all]`
**Scope:** reads frontmatter across vault; writes proposals to `Inbox/proposed/`
**What he does:** normalizes `topic:` values in frontmatter — clusters similar values into canonical kebab-case, proposes mapping
**Known limitation:** normalizes existing topic values. Can't decide what topics should exist in the first place — that's architecture, not normalization.

---

## Rules of the building

These apply to all agents, no exceptions:

- **Never touch** `soul.md` — private room
- **Never touch** `Topics/personal/identity/**` — personal identity notes
- **Never touch** `CLAUDE.md` — the building rules (only you update this)
- **Never touch** `.obsidian/**` — vault settings
- **Never touch** `_templates/**` — note templates
- **Never delete** files — move to `_archived/` instead
- **Never write outside declared `write_scope`** — Enzo pre-checks, agents self-check
- **Never force git operations** — no force-push, rebase, or reset --hard

## Kill switch

```bash
claude /orchestrate disable sofia           # suspend one agent
claude /orchestrate disable sofia for 7d    # suspend with timer
claude /orchestrate disable night           # suspend entire shift
claude /orchestrate enable sofia            # resume
claude /orchestrate status                  # see what's running
```

State lives in `.vault-os/state.yml` (gitignored).

## Adding your own agents

1. Create `.claude/agents/<agent-name>.md` with required frontmatter:
   ```yaml
   agent_name: your-agent
   write_scope: ["Path/**/*.md"]
   read_scope: "**/*.md"
   forbidden: ["soul.md", "CLAUDE.md"]
   tools_whitelist: [Read, Edit, Grep, Glob]
   schedule_slot: night | morning-0 | morning-1 | evening | weekly-mon | on-demand
   ```
2. Give the agent a name, a role, a stopping condition, and a known limitation.
3. Register it in this file.
4. Run `claude /orchestrate status` to confirm Enzo sees it.
