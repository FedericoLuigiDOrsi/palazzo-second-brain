---
title: "Trigger Commands"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, commands]
source: "Second Brain Framework"
flashcards: false
---

# Trigger Commands

Trigger commands are keywords that activate special AI modes. They are not applied automatically — only when you explicitly invoke them.

This separation is important: the AI should not constantly run bias checks or stress tests. That would be exhausting. These modes are opt-in, high-signal interventions for specific situations.

---

## Why trigger commands work

Trigger commands work because they:
1. Have a short, unambiguous activation phrase
2. Produce a specific, bounded output (not "analyze everything")
3. Exit cleanly when you say so

A trigger command that activates a mode the AI never turns off, or that produces a wall of analysis every time you ask anything, is not a trigger command — it's a constant behavioral modifier. Keep them discrete.

---

## Core trigger commands from the framework

### `check bias`

Examines the current task or direction and surfaces active psychological patterns:
- **Anxious novelty**: Are you opening something new to avoid finishing something?
- **Over-engineering**: Is the solution more complex than the problem warrants?
- **Completion avoidance**: Is there a deliverable that keeps getting deferred?

Output: short list, no judgment — just a mirror.

---

### `over-engineering check`

Specific to architecture and system design. The AI evaluates the current design against the actual problem and answers: *Is this complexity justified by the real problem, or is it defensive?*

Uses concrete observations from the current conversation, not general theory.

---

### `completion audit`

Lists everything that is open in the current session (or in the vault if specified) and asks: *What closes today?*

Output: a table of open vs done items. No moralizing.

---

### `stress test [decision or idea]`

The AI takes the opposite position and stress-tests the idea. It looks for:
- Failure modes you haven't named
- Assumptions that don't hold under adversarial conditions
- The strongest counterargument to your position

This is not devil's advocacy for its own sake — it is targeted falsification. The AI is not trying to convince you; it is trying to break the idea so you can strengthen it.

Exit with a clear phrase like "stop" or "ok, done."

---

### `soul update [area]`

Signals that your profile has changed in a specific area. The AI reads the updated source material and proposes changes to `soul.md` as a diff in chat — it does not modify the file directly.

Areas: `cognitive` / `motivational` / `operational` / `relational`

---

## How to add custom trigger commands

In your `soul.md`, add a `## TRIGGER COMMANDS` section. For each command:

```markdown
### `[command phrase]`
[What it activates]
[What it produces]
[How to exit]
```

Keep commands specific. A command that says "do a deep analysis" is not a trigger command — it is just a vague instruction. A command that says "list the three biggest assumptions in this plan and the evidence for each" is a trigger command.

---

## Template

```markdown
## TRIGGER COMMANDS

These commands activate special modes. Claude does NOT apply them spontaneously.

### `check bias`
Surfaces active psychological patterns: anxious novelty, over-engineering, completion avoidance.
Output: short list, no judgment.

### `over-engineering check`
Is the current complexity justified by the real problem?
Uses concrete observations from the conversation.

### `completion audit`
List open items in session or vault. Table: open / done. No moralizing.

### `stress test`
AI takes the opposing position. Targets failure modes and weak assumptions.
Exit: "stop" or "ok, done."

### `soul update [area]`
AI reads updated source material and proposes diff to soul.md.
Areas: cognitive / motivational / operational / relational
```
