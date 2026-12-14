<%*
const dateStr = tp.date.now("YYYY-MM-DD");
const dayName = tp.date.now("dddd", 0, tp.file.title, "YYYY-MM-DD");
const isWeekend = ["Saturday", "Sunday", "sabato", "domenica"].includes(dayName);
-%>
---
title: "<% dateStr %> — Daily"
date: <% dateStr %>
status: in-progress
domain: personal
subtopic: identity
topic: "daily-note"
tags: [personal/identity, calendar/daily]
source: "Self-built"
related: ["[[Calendar Dashboard]]", "[[2026-05-master-plan]]"]
flashcards: false
---

# <% dateStr %> — <% dayName %>

> Daily note auto-generata. Diario energia + slot del giorno + task con due oggi.

---

## ⚡ Diario energia (compila 2 volte al giorno)

### Mattina (slot 7:30)
- **Wake**: hh:mm
- **Energia circadiana 10-12** (1-5):
- **Mood emotivo** (1-5):
- **Sonno**: ore + qualità (1-5)
- **Pasti / caffeina cutoff**:
- **Note**:

### Sera (slot 21:30)
- **Energia circadiana 14-17** (1-5):
- **Energia circadiana 18-21** (1-5):
- **Mood emotivo finale** (1-5):
- **Sport fatto?** (durata + tipo):
- **Slot 10-13 deep work rispettato?** (S/N + ostacolo):
- **Note giorno**:

---

## ✅ Daily anchors (counter su Self-Reg 24/24 + Immoderation 17)

- [ ] Diario energia mattina ⏫ 📅 <% dateStr %>
- [ ] Sport (slot 8-10 picco fisico) <% isWeekend ? "" : "📅 " + dateStr %>
- [ ] Slot 10-13 deep work BLINDATO ⏫ <% isWeekend ? "" : "📅 " + dateStr %>
- [ ] Diario energia sera 📅 <% dateStr %>
- [ ] Bedtime cap 23:30 (counter Immoderation 17) 📅 <% dateStr %>
- [ ] No decisioni one-way dopo 21:00 (counter Vulnerability 13) 📅 <% dateStr %>

---

## 📋 Task con due oggi

```dataview
LIST file.link
FROM "Calendar/Tasks"
WHERE due = date(<% dateStr %>) AND status != "done"
SORT priority DESC
```

```tasks
not done
due on <% dateStr %>
```

---

## 🎯 Slot del giorno (allineati al MEQ)

| Slot | Stato | Cosa |
|------|-------|------|
| 7:30-9:30 | | mattina fisica + diario |
| 10:00-13:00 | | **DEEP WORK BLINDATO** (no email, calls, Substack) |
| 13:00-14:30 | | recovery + pasto reale |
| 14:30-18:00 | | esecutivo: task definiti, ops, calls |
| 18:00-21:30 | | creativo / social / Substack reading |
| 21:30-23:30 | | wind-down (no schermi blu, lettura cartacea) |

---

## 📝 Note libere giorno

<% tp.file.cursor() %>

---

## 🔗 Connected

[[Calendar Dashboard]] | [[[USER] — Map of Content]] | [[2026-05-master-plan]]
