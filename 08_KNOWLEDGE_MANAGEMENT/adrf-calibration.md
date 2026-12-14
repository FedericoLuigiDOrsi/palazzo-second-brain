---
title: "ADRF Calibration — Pesi per dominio"
date: 2026-05-08
status: consolidated
domain: ai
subtopic: agenti
topic: "scoring fonti, calibrazione ADRF"
tags: [ai/agenti, research, workflow, scoring]
source: "Second Brain Research Engine Design"
source_url: ""
related: ["[[pipeline-ricerca-fonti]]"]
flashcards: false
---

# ADRF Calibration

Claude legge questo file ad ogni `score [lista-link]` per applicare i pesi corretti per dominio.
Per aggiornare i pesi: usa il comando `calibrate` — Claude propone ±0.05, [USER] approva.

## Pesi correnti

| Dominio   | A (Authority) | D (Depth) | R (Relevance) | F (Freshness) | Threshold |
|-----------|:------------:|:---------:|:-------------:|:-------------:|:---------:|
| ai        | 0.35         | 0.30      | 0.25          | 0.10          | 6.5       |
| business  | 0.25         | 0.35      | 0.30          | 0.10          | 6.5       |
| example   | 0.20         | 0.30      | 0.40          | 0.10          | 6.0       |
| learning  | 0.25         | 0.40      | 0.25          | 0.10          | 6.5       |
| creative  | 0.40         | 0.25      | 0.30          | 0.05          | 6.0       |
| growth    | 0.45         | 0.25      | 0.20          | 0.10          | 7.0       |
| default   | 0.35         | 0.30      | 0.25          | 0.10          | 6.5       |

**Note sui pesi:**
- `growth`: Authority 0.45 + threshold 7.0 per filtrare pseudoscienza wellness
- `creative`: Freshness 0.05 perché i classici della psicologia/marketing non invecchiano
- `example`: Relevance 0.40 perché le fonti specifiche per your domain sources are rare e vanno premiate
- `ai`: pesi standard — il dominio ha fonti di qualità variabile ma facilmente valutabili

## Log calibrazioni

| Data       | Dominio  | Campo | Prima | Dopo | Motivo |
|------------|----------|-------|-------|------|--------|
| 2026-05-08 | tutti    | init  | —     | —    | Setup iniziale |
