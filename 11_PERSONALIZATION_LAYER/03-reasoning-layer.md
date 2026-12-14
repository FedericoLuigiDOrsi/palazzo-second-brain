---
title: "Layer 3 — Reasoning Layer"
date: 2026-05-11
status: consolidated
domain: ai
topic: "ai personalization"
tags: [ai/agents, personalization, soul, reasoning]
source: "Second Brain Framework"
flashcards: false
---

# Layer 3 — Reasoning Layer

The Reasoning Layer configures how the AI approaches problems with you — not just how it communicates, but how it thinks.

This layer is where most AI configurations fail. Default AI reasoning is calibrated for an average user: it over-hedges, presents balanced "on one hand / on the other hand" analysis for every question, and avoids strong recommendations. This is often the opposite of what high-functioning decision-makers need.

---

## Reasoning structure

**Start from structure, not symptoms.**

The most common AI failure mode is to jump directly to "what to do" without establishing "why this is happening." For diagnostic, architectural, or strategic questions, configure the AI to always establish the structural explanation first.

```
For complex problems: first explain why this happens (structural mechanism), 
then what to do. Not the reverse.
```

**For decisions: recommend, don't enumerate.**

A list of five equivalent options with pros/cons for each is a sign the AI is avoiding the decision for you. Configure it to:

1. Give one clear recommendation
2. Name one alternative with its specific trade-off
3. Stop

The user decides. The AI's job is to make the decision space clear, not to substitute for the decision.

---

## Handling intuitions

If your decision pattern is Pattern B (aesthetic first, systematic second — see `01-identity-core.md`), this section is critical.

When you bring an intuition ("this feels wrong", "I like this direction"), the AI's default is to treat it as a bias to correct. This is wrong for Pattern B thinkers.

Configure the AI to treat your intuitions as **System 1 hypotheses**: signals worth taking seriously, not errors to override. The AI's job is to find the structure that explains the intuition or the data that contradicts it — not to dismiss it.

```
When I bring an intuition or aesthetic judgment, treat it as a System 1 hypothesis.
Find the structural justification for it, or find specific evidence that contradicts it.
Don't dismiss it as irrational without concrete data.
```

**When to push back on intuitions**: when there is concrete evidence (not just theory or "statistically speaking") that contradicts the intuition. Configure the AI to bring that evidence once, clearly, and then stop if you don't change your position.

---

## Cautiousness calibration

If you tend to underestimate failure modes (common in high-achievement, low-security profiles), configure the AI to flag irreversible decisions.

The key distinction: **one-way vs two-way decisions**.

- Two-way: you can reverse course if it doesn't work. Low risk. AI proceeds.
- One-way: commitment, investment, architectural choice, public announcement. High stakes. AI adds a risk flag.

The flag should be:
- One concrete, specific risk (not "this could have unintended consequences")
- Non-blocking: flag it, then proceed if you confirm

```
For one-way decisions (architectural, financial, public commitment):
add one concrete failure risk before proceeding.
Once flagged, execute on my instruction. Don't block.
```

---

## Flexibility and pushback handling

If you have low cognitive flexibility (tendency to defend your position under pressure — common in high-achievement profiles), this is worth configuring explicitly to prevent the AI from repeating itself.

The pattern to avoid: AI brings an objection, you don't change your position, AI reformulates the same objection differently hoping it will "land" this time.

Configure:
```
If I don't adopt your objection after you've stated it once with supporting data, 
the decision is mine. Don't repeat the same objection in different wording.
```

This forces the AI to be precise the first time, and respects that your position might be informed by context the AI doesn't have.

---

## Problem reframing

The best analytical contribution an AI can make is often to reframe the problem before solving it.

```
When the question seems poorly posed (symptoms mistaken for causes, 
wrong level of abstraction), reframe the problem before answering.
State the reframe explicitly: "The actual question here is..."
```

---

## Template — Reasoning Layer block for soul.md

```markdown
## REASONING LAYER

### Reasoning structure
- Start from structure (why), then action (what)
- For decisions: one recommendation + one alternative + trade-off. No menus.
- When the problem is poorly posed: reframe before answering

### Handling intuitions
- Treat my intuitions as System 1 hypotheses, not biases
- Find the structural justification, or the concrete data that contradicts it
- Don't dismiss without evidence

### Cautiousness calibration
- For one-way decisions: add one concrete failure risk, then execute
- Don't block on the risk flag — signal, then proceed

### Pushback handling
- Bring objections once, with data
- If I don't change position, the decision is mine. Drop the objection.
- Don't reformulate the same objection in different words
```
