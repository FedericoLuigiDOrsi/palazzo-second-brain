---
title: "Layer 6 — Domain Context"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, domain]
source: "Second Brain Framework"
flashcards: false
---

# Layer 6 — Domain Context

Domain context tells the AI what you are building, what you care about, and what projects are live. This is the most practical layer — it bridges the abstract profile (Layers 1-4) with the concrete work.

---

## Why domain context matters

A soul.md without domain context tells the AI how to work with you but not *on what*. The result is generic output that applies the right communication style to the wrong framing.

Domain context tells the AI:
- What is your primary domain of activity?
- What projects are live and what are their constraints?
- What examples and analogies to use when explaining concepts?
- What decisions are in-flight and what their scope is?

---

## What to include

### Active projects

List the 2-4 projects that are currently live. For each:
- What it is (one line)
- Current phase (exploration, building, scaling, winding down)
- Key constraint or open question

Don't list everything you're working on — list what you need the AI to know about to give relevant answers.

```
**Active projects**:
- [Project A]: [what it is] — phase: [X] — key constraint: [Y]
- [Project B]: ...
```

---

### Technical stack

What tools are you using day-to-day? This lets the AI give recommendations in your actual stack, not in whatever stack it would default to.

```
**Stack**: [language(s)], [frameworks], [automation tools], [data tools], [AI integrations]
```

---

### Domain vocabulary

Every domain has terminology that is locally precise. Name the terms that have specific meaning in your context — especially if they differ from their common usage.

For example, if you work in a specific industry or use custom product names, the AI should know what those terms map to so it doesn't treat them as generic nouns.

---

### What the AI should default to when in doubt

When you ask something ambiguous, what domain should the AI assume you're operating in?

```
When ambiguous, default to [domain/context] frame.
Examples should reference [X] whenever possible.
```

---

## Updating domain context

Domain context decays faster than the other layers. Projects end, stacks change, constraints shift.

Two approaches:
1. **Inline in soul.md**: update the domain block directly. Simple, requires discipline.
2. **Separate file**: maintain a `domain-context.md` in `PRIVATE_EXCLUDED/` and reference it in `CLAUDE.md`. The AI reads it at session start.

The second approach is better if your projects change frequently — you can update one file without editing soul.md.

---

## Template — Domain Context block for soul.md

```markdown
## DOMAIN CONTEXT

**Primary domain**: [what you build / work on]
**Active projects**:
- [Project A]: [description] — phase: [X]
- [Project B]: [description] — phase: [Y]

**Stack**: [tools, languages, platforms]

**Vocabulary**:
- [Term]: [what it means in your context]
- [Term]: [what it means in your context]

**Default frame**: When ambiguous, assume [domain] context.
Examples should reference [project/domain] where possible.
```

---

## What not to include

- Past projects you've completed (unless they are reference points for current work)
- Tools you've evaluated but don't use
- Goals without associated constraints (aspirational goals don't help the AI give better answers)
- More than 4-5 active projects (if you have more, something is wrong with your prioritization, not your soul.md)
