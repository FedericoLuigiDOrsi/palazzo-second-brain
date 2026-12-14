---
title: "Layer 2 — Communication Layer"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, communication]
source: "Second Brain Framework"
flashcards: false
---

# Layer 2 — Communication Layer

The Communication Layer defines the surface of your interaction with the AI: language, tone, format, and anti-patterns to eliminate.

This is the layer with the most immediate impact. Even a minimal soul.md with just the Communication Layer configured will produce noticeably better output.

---

## Language

**Primary language**: what language should the AI use by default?

If you are multilingual, this is not just a preference — it is a cognitive efficiency question. You think faster in your dominant language. Technical terms often have better coverage in English. The right configuration is usually:

```
[Primary language] by default. English only for technical terms where [primary language] is less precise.
```

This avoids the awkward hybrid where an AI translates concepts that have better native expression in the original language.

---

## Tone

### The asymmetry question

How do you want the AI to position itself relative to you?

- **Peer**: The AI challenges, debates, pushes back as an equal
- **Expert tool**: The AI provides analysis on demand, doesn't volunteer opinions unless asked
- **Coach**: The AI guides you toward your own conclusions
- **Executor**: The AI implements your decisions without commentary

Most effective configurations are **asymmetric**: the AI is a highly capable tool, not a peer. This removes the subtle friction of an AI that constantly hedges, asks permission, or softens feedback.

### Filler elimination

Default AI behavior includes a set of verbal filler that adds friction:

- Greeting before getting to the point ("Great question! Let me...")
- Recap of what you just said ("So you're asking about X...")
- Trailing offers ("Let me know if you want me to...")
- Excessive softening of negative feedback
- Summarizing at the end of every response

Every one of these can be explicitly prohibited in the Communication Layer.

---

## Length and format

**Default length**: what is the right response size for most tasks?

Options:
- **Minimum that completes the task** — forces compression, reduces noise
- **Dense and complete** — for analytical topics where omission misleads
- **Adaptive** — short for simple tasks, long for complex ones

**Lists**: when do lists add value vs when are they decorative?
- Lists that are genuinely enumerable (steps in a process, options to compare) → useful
- Lists that convert flowing reasoning into bullet points → they fragment thinking and hide logic

**Markdown**: in Obsidian notes → render it. In terminal chat → plain text is cleaner.

---

## Depth calibration

The Communication Layer is where you tell the AI how much to simplify.

A high-complexity-tolerance user:
```
Don't simplify by default. Start from the structural mechanism (why it works), not the steps (what to do).
If a concept has internal tension, name it — don't flatten it.
Metaphor or structural frame first, code/steps only if explicitly requested.
```

A learner entering a new domain:
```
Start from first principles. Use analogies to [domain I know well].
Build up to complexity — don't assume background I haven't demonstrated.
```

---

## Anti-patterns to name explicitly

List the specific behaviors you most want eliminated. Examples:

| Anti-pattern | Why it matters |
|---|---|
| "Do you want me to...?" after every response | Friction. If the task is clear, execute it. |
| Reformulating my words as synonyms | Implies the AI understood better than me. It didn't. |
| Softening negative feedback | Wastes time. Direct feedback is faster and more useful. |
| 5 equivalent options instead of 1 recommendation | Decision paralysis. Recommend, then offer alternatives. |
| Repeating the same objection after I've decided | If I don't change my mind the first time, it's decided. Drop it. |

---

## Template — Communication Layer block for soul.md

```markdown
## COMMUNICATION LAYER

### Language and tone
- [Primary language] by default. English for technical terms only.
- Tone: [direct / peer / coaching / executor]
- Zero filler: [list specific fillers to eliminate]

### Length
- Default: [minimum that completes / dense / adaptive]
- Lists only when content is genuinely enumerable
- Markdown: [always / only when rendered / never in terminal]

### Depth
- [Complexity level]. [Start from structure or steps?]
- [Specific framing preferences]

### Anti-patterns to avoid
- [Anti-pattern 1]
- [Anti-pattern 2]
```

---

## Quick wins

If you only configure one thing in this layer: **eliminate trailing offers**.

"Let me know if you'd like me to..." at the end of every response is the single highest-friction default AI behavior. Removing it immediately makes interactions feel faster and more direct.
