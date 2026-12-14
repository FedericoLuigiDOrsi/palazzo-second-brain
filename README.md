# Palazzo: a Second Brain with a staff


**An Obsidian knowledge framework (17 folders of notes, templates, setup guides) plus 18 scheduled Claude Code agents that tend it.**

*This started as a vault. It became a building.*

<p align="center"><img src="docs/img/palazzo-building.svg" alt="Palazzo: an isometric building with five furnished floors, one per agent team" width="900"></p>

<p align="center"><img src="docs/img/palazzo-organigram.svg" alt="Palazzo org chart: 18 agents on five floors, pulsing by shift" width="860"></p>

---

PKM tools give you containers. Palazzo gives your containers a staff.

A knowledge vault doesn't fail because you chose the wrong app.
It fails because nobody tends it while you work.

Palazzo is an open framework: 18 autonomous agents living inside your
Obsidian vault. Each one has a name, a shift, a scope, and a rule for
when to stop. They run while you sleep. They propose — never force.
You approve. They execute.

The vault stays coherent. You keep building.

---

## How it works in one picture

Agents propose, you tick, the next run applies. That is the whole contract.

<p align="center"><img src="docs/img/palazzo-loop.svg" alt="The loop: an agent scans and proposes, you tick the boxes, the next run applies only what you ticked" width="900"></p>

---

## Install

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/FedericoLuigiDOrsi/palazzo-second-brain/main/install.sh)
```

**Requires:** Obsidian · Claude Code (signed in)

The installer copies agent definitions to `your-vault/.claude/agents/`,
sets up the schedule (launchd on macOS, cron on Linux), and runs a
preflight check on your vault structure.

No cloud. No account. The agents run locally via Claude Code
against your own vault.

> First run: `claude /orchestrate status` — Enzo will introduce the building.

<p align="center"><img src="docs/img/palazzo-install.svg" alt="Install in three steps: run install.sh, schedule with launchd or cron, first run with /orchestrate status" width="900"></p>

---

## How it works in practice

Every morning at 08:15, Sofia runs.

```
slot: morning-0 · 2026-05-14 09:40 · agent: sofia-marchetti · 97s

inbox/studio/ scan: 5 notes
  → promote: anthropic-skills-guide    (→ Topics/ai/claude/)
  → promote: founder-narrative-lore    (→ Topics/business/strategia/)
  → promote: game-theory               (→ Topics/business/strategia/)
  → skip:    scarcity-design           (already in Topics/ — idempotent)
  → hold:    2026-05-13-studio-mcp     (domain: none — needs human judgment)

commit: vault-os: morning-0 @ 2026-05-14 [Sofia]
```

She doesn't ask. She doesn't explain the ones she skips.
The `hold` note sits in `Inbox/proposed/triage-2026-05-14.md`
until you open it.

Sofia is one of 18 agents. Each one has a slot, a scope,
and a stopping condition. None of them touch `soul.md`.

---

<p align="center"><img src="docs/img/palazzo-note.svg" alt="What happens to a note: it arrives in the inbox, Sofia triages, you decide, it is promoted to Topics, then mapped and logged" width="900"></p>

## The Building

18 agents. Organized by shift.

<p align="center"><img src="docs/img/palazzo-day.svg" alt="A day in the building: shift times on a 24 hour line and the weekly observers" width="900"></p>

### Ground floor — doorman

| Agent | Role | Shift |
|-------|------|-------|
| Enzo Bruni | the doorman | on-demand |

Enzo orchestrates every run. He dispatches agents, pre-checks write scopes,
and writes the audit log. Nothing runs without him.

### First floor — maintenance (nights)

| Agent | Role | Shift |
|-------|------|-------|
| Bruno Castelli | the caretaker | 03:00 daily |
| Chiara Albini | the librarian | 03:15 daily |
| Tommaso Greco | the chronicler | 21:30 daily |

Bruno fixes broken frontmatter and dead links while you sleep.
Chiara rebuilds the Maps of Content when the vault shifts.
Tommaso writes the learning log and audits CLAUDE.md monthly.

### Second floor — intake (mornings)

| Agent | Role | Shift |
|-------|------|-------|
| Sofia Marchetti | the customs officer | 08:15 daily |
| Valentina De Santis | the planner | 07:00 daily |

Sofia triages everything in `Inbox/` and proposes what to promote, skip, or archive.
Valentina handles the task calendar.

### Third floor — observers (weekly)

| Agent | Role | Shift |
|-------|------|-------|
| Pietro Russo | the detective | 09:00 Mon |
| Anna Lombardi | the observer | 22:00 Sun |
| Filippo Caruso | the falsifier | 09:00 Tue |
| Giordano Mele | the investigator | cascade from Filippo |
| Beatrice Lupo | the chief of staff | 09:00 Thu |
| Stefano Riva | the verifier | 09:00 Fri |
| Aurelia Conte | the memory keeper | 10:00 Wed |
| Greta Verdi | the talent scout | 22:00 1st/month |

### In-session — active when called

| Agent | Role | Trigger |
|-------|------|---------|
| Marco Venturi | the weekly coordinator | 09:00 Mon |
| Renzo Bonelli | the synthesizer | `consolida [note]` |
| Renato Esposito | the porter | 21:45 daily |
| Diego Marin | the promise keeper | tracks open commitments |
| Luca Ferretti | the taxonomist | `normalizza-topic` |

Full specs, scopes, and known limitations: [AGENTS.md](./AGENTS.md)

---

## Architecture

<p align="center"><img src="docs/img/palazzo-scope.svg" alt="Who writes where: each agent has a small write scope inside the vault" width="900"></p>

```
Your Obsidian vault
├── Inbox/
│   ├── studio/          ← raw study notes (pipeline input)
│   ├── digest/          ← newsletter feed (daily)
│   └── proposed/        ← agent proposals with checkboxes (you approve)
├── Topics/              ← permanent knowledge (agent write target)
├── Reference/memory/    ← working context, hot start, creative index
├── Log/agent-runs/      ← audit trail (one file per run)
└── .claude/
    ├── agents/          ← 18 agent definitions (markdown)
    └── skills/          ← 19 skills (markdown)

launchd / cron
└── runs agents on schedule → Enzo dispatches → agents write → git commit
```

**Four rules the building runs on:**

1. **No direct agent-to-agent messages.**
   All coordination passes through the filesystem.
   Enzo reads the logs and routes signals.

2. **Propose, never force.**
   Scheduled agents write checkbox proposals to `Inbox/proposed/`.
   You approve with `[x]`. The next run applies only what's approved.

3. **Scoped writes.**
   Each agent declares `write_scope` in its frontmatter.
   Writes outside scope abort the run.

4. **The memory is the git log.**
   No in-process state. Every run produces a commit.
   The diff is the audit trail.

**Kill switch:**

```bash
claude /orchestrate disable sofia        # suspend one agent
claude /orchestrate disable night        # suspend an entire shift
claude /orchestrate enable sofia         # resume
```

---

## Skills

19 Claude Code skills for knowledge work and decision-making.

| Skill | What it does |
|-------|-------------|
| `second-brain-file-manager` | Create, search, and link vault notes |
| `strategic-sparring` | Stress-test decisions — dismantles assumptions, zero tolerance for self-deception |
| `customer-discovery` | Mom Test compliant. DM scripts, interview flows, survey design, signal vs. noise |
| `market-intelligence` | Sector research, competitor analysis, pricing benchmarks — primary sources only |
| `brand-architect` | Filters ideas through brand coherence. Turns creative input into rules |
| `research-strategist` | Plans research phases, finds the critical question, outputs GO/PIVOT/STOP |
| `creative-direction` | Creative directions with tension and cultural roots — not execution, direction |
| `ops-optimizer` | Finds bottlenecks, reduces friction, increases throughput without adding complexity |
| `growth-engine` | Growth levers, distribution strategy, concrete tests — no vanity metrics |
| `tech-architect` | Architecture and automation pipeline design |
| `strategic-co-pilot` | Ongoing strategy alignment and decision clarity |
| `design-taste-frontend` | Frontend design with calibrated taste |
| `image-to-code` | Screenshot or mockup → working component |
| `ppt-architect` | Pitch deck structure |
| `prompt-master` | Cross-LLM prompt engineering |
| `daily-newsletter-digest` | Pull and summarize RSS feeds |
| `extract-skill-from-session` | Capture a recurring workflow as a reusable skill |
| `notion-os-architect` | Build a Notion OS for project management |
| `full-output-enforcement` | Prevent truncated responses in long sessions |

Skills are markdown files in `.claude/skills/`. Fork, adapt, replace.

---

## Status and limits

This is the reference setup I run on my own Mac, with the 18 agent definitions sanitized for sharing.

- The dispatcher and the slot map are real: launchd starts a slot, the dispatcher runs the agents of that slot, every run leaves a log file and a git commit.
- Honest status: from 18 November 2026 every scheduled run on my machine failed with "Login expired", because the Claude Code login available to launchd had lapsed. A manual run succeeded on 14 December; scheduled runs were still failing in the logs I checked that morning. I will not claim uptime until a scheduled evening run succeeds. Scheduled runs depend on a valid Claude Code login: renew it before it expires.
- In my own building, 13 of 21 agents are idle or on demand. Shipping fewer, working agents beats shipping all of them.
- Agent limits are conventions, not walls. `write_scope`, `read_scope` and `tools_whitelist` in each agent file tell the agent what it may touch; Claude Code does not enforce those fields for you. Keep your vault in git and read the diff of each run.
- The installer writes no API key to disk. It backs up existing agents and skills before copying, and it keeps an existing `state.json`.
- Agent names and shifts in this README are the defaults of the framework. Check `.claude/agents/` and the dispatcher before trusting a schedule.

---

## Community

Palazzo is a starting point.

Fork it. Rename the agents. Swap the schedule.
Add skills for your domain. Remove what doesn't fit.

The Italian names and the condominio metaphor are the default skin —
not a constraint.

→ [GitHub Discussions](https://github.com/FedericoLuigiDOrsi/palazzo-second-brain/discussions)
→ Issues for bugs. Discussions for everything else.

Built something on top of Palazzo? Open a Discussion.
We're collecting forks.
