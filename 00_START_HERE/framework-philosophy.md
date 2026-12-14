---
title: "Framework Philosophy"
date: 2026-05-11
status: consolidated
domain: learning
topic: "second brain framework"
tags: [learning/pkm, framework, philosophy]
source: "Second Brain Framework"
flashcards: false
---

# Framework Philosophy

Five principles that explain every design decision in this system.

---

## 1. Filter first, capture second

The default mode of knowledge workers is to save everything and organize later. The result is a graveyard of bookmarks, highlights, and orphaned notes.

This framework inverts that: **the Inbox is a filter, not a bin**. Something enters the Inbox only if it might be worth a permanent note. It becomes a permanent note only if it passes the 20% test: *Is this genuinely new to me, or do I already know this in substance?*

The goal is not a large vault. It is a useful vault.

---

## 2. Notes are for thinking, not storing

A note that copies a source adds no value — you could just re-read the source. A note that synthesizes, connects, or questions a source creates value that didn't exist before.

Every note in this system aims for the **Feynman standard**: explain the concept as if teaching it to someone with no prior knowledge. If you can't do that, you don't understand it yet. Write the note when you understand it.

---

## 3. Connection is the product

An isolated note is worth almost nothing. A note connected to five other notes is worth exponentially more — because the connections surface relationships, contradictions, and applications that no single note contains.

Every permanent note must link to at least one other note. The MOC system makes clusters of connection visible. The graph view is not decoration — it is a map of your understanding.

---

## 4. AI is infrastructure, not automation

AI assistants in this framework are not task automators. They are **cognitive infrastructure** — they extend your working memory, surface connections you missed, and help you think through problems you wouldn't tackle alone.

This requires the AI to have context: your knowledge level (`soul.md`), your existing notes (vault access), your vocabulary (frontmatter conventions). A generic AI prompt produces generic output. A contextualized AI assistant produces work you couldn't do alone.

The `soul.md` file and the `CLAUDE.md` configuration are not optional extras — they are the interface between your cognition and the system.

---

## 5. The system must have lower friction than not using it

Every workflow decision prioritizes speed of capture and retrieval over completeness. The Inbox exists so you don't have to decide folder placement under cognitive load. The frontmatter standard is minimal but sufficient. The `studia` command runs an entire research pipeline with one instruction.

If using the system requires more effort than not using it, the system will be abandoned. Every process in this framework was validated against the question: *Would I actually do this at 11pm after a long day?*

---

## Anti-patterns this framework avoids

| Anti-pattern | Why it fails |
|---|---|
| Capture everything | Creates noise that drowns signal |
| Perfect organization upfront | Taxonomy evolves with understanding — lock it too early and it becomes a cage |
| Notes as filing cabinets | Storage ≠ knowledge. Retrieval ≠ understanding. |
| Automation for its own sake | Complexity that doesn't reduce friction just adds maintenance surface |
| AI as a replacement for thinking | AI that thinks for you produces outputs you can't defend or build on |

---

## The 20% rule in practice

Before saving any note, ask:

1. Do I already have a note that covers this concept?
   - Yes → append to the existing note, don't create a new one
   - No → continue

2. Is this genuinely new to me, or is it something I already know in substance?
   - Already know → skip
   - Genuinely new → create the note

3. Can I explain this concept in my own words right now?
   - No → mark as `status: new`, come back when you can
   - Yes → write the note, mark as `status: in-progress`

When the note is connected to at least two other notes and has flashcards: `status: consolidated`.
