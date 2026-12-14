---
title: "<% tp.file.title %>"
date: <% tp.date.now("YYYY-MM-DD") %>
status: in-progress
domain: 
topic: ""
tags: [moc]
related: []
---

# <% tp.file.title %>

> Map of Content per [area tematica]
> Aggiornato: <% tp.date.now("YYYY-MM-DD") %>

## Note core

<% tp.file.cursor() %>

## Sotto-argomenti

## Risorse esterne

## Aree da espandere

---

```dataview
LIST
FROM #<% tp.file.title.toLowerCase().replace(/ /g, "-") %>
SORT file.cday DESC
```
