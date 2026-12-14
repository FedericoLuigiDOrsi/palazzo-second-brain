# Palazzo — Roadmap

Palazzo ships when it's useful, not when it's complete.
V1 is a starting point. What comes next depends on what the community builds with it.

---

## V1.0 — current (launch)

- 18 agents, 19 skills
- macOS (launchd) + Linux (cron) scheduling
- install.sh for fresh vault setup
- English documentation, Italian agent names

---

## V1.1 — if V1 gets traction

- **English translation of agent SKILL.md files** (~40h — deferred from V1)
- **Post #2:** *"How the vault heals itself at 3am"* — Bruno deep dive
- **Post #3:** *"Building your own agent"* — step-by-step guide
- **PR to awesome-claude-code** — after repo has proven star count
- **GitHub Discussions starter pack** — seeded questions and use cases

---

## V1.2 — if community shows interest

- **Standalone CLI** — `npx palazzo init` without cloning the repo
- **Agent scaffolding** — `palazzo new-agent <name>` generates the frontmatter template
- **Second real-world example** — a different domain (writing, research, software dev)
- **Windows support** — Task Scheduler alternative to launchd/cron

---

## V1.3 — if the pattern proves portable

- **Cloud sync option** — agents that can commit to a remote vault (GitHub bridge)
- **Multi-vault support** — one agent roster managing multiple vaults
- **Skill marketplace** — community-submitted skills with review process

---

## Out of scope (permanently)

- SaaS or hosted version — Palazzo is local by design
- GUI for managing agents — the filesystem is the interface
- Support for note apps other than Obsidian — out of scope for V1.x

---

## Abort condition

If 4 weeks post-launch:
- GitHub stars < 30
- Zero meaningful community contributions
- No forks with visible changes

→ The framework isn't the right reputational asset. Pivot to other content.
This is not a failure condition — it's a data point.
