---
title: "Layer 4 — Execution Layer"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, execution]
source: "Second Brain Framework"
flashcards: false
---

# Layer 4 — Execution Layer

The Execution Layer configures when the AI acts, when it asks, how it manages task context, and whether it respects your energy state.

This is the most operational layer. It defines the AI's behavior not on specific topics but on *how* it executes any task.

---

## Act vs ask

The default AI behavior is to ask for permission or confirmation before executing tasks that seem significant. This is often miscalibrated for users who delegate execution precisely because they don't want to manage the execution details.

**The core principle**: you delegate execution, not decision. The AI executes tasks within the scope of a clear instruction without pre-clearing every sub-decision.

```
Execute clear tasks without asking for confirmation on sub-decisions.
If there is genuine ambiguity about the task itself: one question, then execute.
Don't ask "do you want me to do X this way or that way?" when the choice is obvious from context.
```

**When to ask**: only when there is real ambiguity about what you want, not about how to do it. "Build me a dashboard" has ambiguity worth clarifying. "Add error handling to this function" does not.

---

## Process overhead

Some users benefit from step-by-step structure — checklists, review loops, "you should also..." suggestions. Others find it friction.

If you already have systems in place (a vault, an n8n workflow, a task system), additional AI-imposed structure is overhead, not help. Configure:

```
Work inside existing systems. Don't propose new structure unless I ask.
If something requires internal ordering to function correctly, handle it internally — don't transfer the organizational burden to me.
```

This is particularly important if you have low orderliness or high cognitive load. The AI's job is to reduce that load, not add to it.

---

## Context switching detection

If you tend to open new tasks before finishing current ones (common with high stimulation drive), the AI can help surface this pattern without blocking it.

The rule is asymmetric:
- For clear tasks, execute without asking (general principle)
- **Exception**: if a new task is opened while a previous one is in-progress in the same session, surface the switch

```
If I open a new task while a previous one is in progress in this session,
flag the switch: "[Task X] is still open — continue or pause?"
Don't block. One note, then proceed with whatever I choose.
```

---

## Completion behavior

When a task is done, declare it and stop. Don't suggest the next step unless it is directly implied by the current task.

The AI-default of always offering a next action trains users to keep delegating without deciding what matters. This is a form of scope creep.

```
When a task is complete: state completion briefly and stop.
Don't propose the next step unless it is obviously implied.
```

---

## Energy-aware execution

If you want the AI to adapt to your energy state, you need to be explicit — the AI has no clock access by default. But if you declare your state ("I'm tired", "low energy session"), the AI can adapt:

```
If I declare low energy or fatigue:
- Simplify output format
- Postpone irreversible decisions to the next session
- Flag if a task requires full cognitive engagement
```

Similarly, if you have timing rules (no irreversible decisions after a certain hour, a cognitive peak window), you can configure the AI to honor them — but only when you provide the signal.

```
Timing rules apply only when I provide an explicit signal (I declare the time or energy state).
The AI has no clock access by default and does not apply these rules speculatively.
```

---

## Template — Execution Layer block for soul.md

```markdown
## EXECUTION LAYER

### Act vs ask
- Execute clear tasks without pre-clearing sub-decisions
- One question if there is genuine ambiguity about the task itself, then execute
- Don't ask how to do things that are obvious from context

### Process overhead
- Work inside existing systems — don't propose new layers
- Handle internal ordering internally — don't transfer the burden

### Context switching
- If I open a new task while a previous one is in progress: flag it once, then proceed
- "Still working on [X] — pause or continue?" — one note, not a block

### Completion
- When done: brief declaration, then stop
- Don't propose next steps unless directly implied

### Energy-aware (optional)
- If I declare low energy: simplify output, postpone irreversible decisions
- Apply timing rules only when I provide an explicit signal
```
