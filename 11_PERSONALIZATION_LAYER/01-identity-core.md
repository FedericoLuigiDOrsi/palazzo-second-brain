---
title: "Layer 1 — Identity Core"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, identity]
source: "Second Brain Framework"
flashcards: false
---

# Layer 1 — Identity Core

The Identity Core layer tells the AI who it is working with at a structural level: how you think, what drives you, where you tend to fail.

This is not about preferences (that's the Communication Layer). It is about the underlying architecture of your cognition and motivation.

---

## What to capture in this layer

### Cognitive profile

How do you process information?

- **System 1 vs System 2 balance**: Do you rely on fast intuitive judgments, or do you default to slow deliberate analysis? Most people use both — the question is *where* and *when*.
- **Cognitive peak**: When in the day is your thinking sharpest? Morning, midday, evening?
- **Processing rhythm**: Do you think best in focused 90-minute blocks, or in shorter frequent bursts?
- **Complexity tolerance**: Can you hold multiple interdependent variables in mind simultaneously, or do you need to serialize complexity?

**Useful assessment**: Cognitive Reflection Test (CRT). 3/3 = reliably activates System 2. 0-1/3 = relies heavily on System 1 heuristics.

---

### Motivational profile

What actually moves you?

The Schwartz Values framework (10 basic values) is useful here. The key insight is not which values you have but which are at the **top** and which are at the **bottom**:

- **Top values** are what you naturally optimize for when unconstrained
- **Bottom values** are what you will sacrifice to get the top values
- Conflicts between top values in the same decision = your hardest choices

The AI doesn't need the full Schwartz theory. It needs: *"This person moves for [X], not for [Y]."*

**Useful assessment**: Schwartz Portrait Values Questionnaire (PVQ-40 or PVQ-57, free online).

---

### Structural weaknesses

Every cognitive style has a shadow side. What are yours?

These are patterns that show up consistently, not situationally. They are worth naming directly so the AI can compensate:

| Weakness type | Description | AI behavior |
|---|---|---|
| Low orderliness | Difficulty maintaining sequential structure | AI manages internal ordering, doesn't offload it back |
| Low cautiousness | Underestimates failure modes on irreversible decisions | AI adds 1 concrete risk line on one-way decisions |
| High stimulation drive | Opens new tasks before finishing current ones | AI surfaces task switching explicitly |
| High flexibility need | Switches positions under social pressure | AI brings objections once, with data, then stops |

**Useful assessments**: HEXACO-PI-R (orderliness, cautiousness, flexibility). Big Five Aspects Scale (BFAS) for facet-level detail.

---

### Decision patterns

How do you actually make decisions?

Two patterns are worth distinguishing:

**Pattern A — Systematic first**: You gather data, model the problem, then decide. Intuition is noise to be corrected.

**Pattern B — Aesthetic first**: You form an intuitive judgment (something feels right or wrong), then build a systematic justification post-hoc. The intuition is the signal; the system is the language you use to communicate and test it.

The AI needs to know which pattern you use — because the right response to "I think this direction is better" is different for Pattern A vs Pattern B users. For Pattern B, the AI should look for what makes the intuition *valid*, not try to override it.

---

## Template — Identity Core block for soul.md

```markdown
## IDENTITY CORE

Archetype: [your archetype or tagline]

### Cognitive profile
- CRT: [X]/3 — [interpretation]
- System 1 for: [domain where you trust intuition]
- System 2 for: [domain where you deliberate]
- Peak: [time of day]
- Rhythm: [fast/slow, focused/intermittent]

### Motivational profile
- TOP: [value 1], [value 2], [value 3]
- BOTTOM: [value 1], [value 2]
→ [One-line behavioral interpretation]

### Structural weakness
- [Weakness]: [assessment score or description]
→ [Specific AI behavior to compensate]

### Decision pattern
- [Pattern A or B] — [brief description of how you decide]
- When I bring an intuition: [how AI should respond]
- Irreversible decisions: [what AI should flag]
```

---

## What to avoid when filling this layer

- Don't write aspirational traits — write observed patterns. The AI needs to work with who you are, not who you want to be.
- Don't over-specify. 4-6 high-signal observations beat 20 low-signal ones.
- Don't copy someone else's profile. The value is in the specificity.
