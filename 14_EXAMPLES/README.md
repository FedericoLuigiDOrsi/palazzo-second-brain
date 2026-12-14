# Chapter 14 — Examples

Three real note types from a live Palazzo deployment, sanitized.

These show the format and structure — not the content.
Your notes will look different. The patterns transfer.

| File | Type | When it's created |
|------|------|-------------------|
| `example-daily-note.md` | Inbox digest | Automatically, by the newsletter digest skill |
| `example-study-note.md` | Inbox studio | When you run `studia [topic]` |
| `example-moc.md` | Map of Content | When Chiara rebuilds, or you run `moc [area]` |

---

## How notes flow through the building

```
External source (RSS, YouTube, article)
  ↓
Inbox/digest/ or Inbox/studio/          ← created here
  ↓
Sofia proposes: promote / skip / hold   ← checkbox in Inbox/proposed/
  ↓  (you approve)
Topics/[domain]/[sub]/note.md           ← permanent home
  ↓
Chiara updates MOC/                     ← index rebuilt nightly
```

Notes in `Inbox/` are temporary. Notes in `Topics/` are permanent.
Bruno fixes the frontmatter. Chiara keeps the index.
You do the thinking.
