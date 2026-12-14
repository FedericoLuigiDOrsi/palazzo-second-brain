---
title: "Vault Config"
date: 2026-05-08
status: consolidated
domain: meta
topic: "vault-config"
tags: [meta, config]
source: "Sistema"
flashcards: false
---

# Vault Config

> Source of truth della tassonomia del vault. Letta dalla skill `second-brain-file-manager` per i comandi `dominio`, `smista`, `aggrega`.

## Domini e Subtopic

| Dominio  | Subtopic                              | Soglia sottocartella | Stato  |
|----------|---------------------------------------|----------------------|--------|
| ai       | claude, n8n, agenti, landscape, mcp, prompting | 8             | attivo |
| saas     | architettura, ops, lancio, legal      | 8                    | attivo |
| learning | cognizione, obsidian, metodi          | 8                    | attivo |
| business | strategia, finanza, persuasione, operations | 8              | attivo |
| personal | stack, identity | 8 | attivo |

## Regole smistamento

- soglia_default: 8
- conferma_prima_di_spostare: true
- subtopic_field: "subtopic"
- nested_tag_format: "{dominio}/{subtopic}"

## MOC Aggregate attive

- ai       → "AI Master — Map of Content"
- saas     → "SaaS Master — Map of Content"

## Tipi nota (type field)

| type        | Descrizione                                    | Tag autonomo    | Posizione |
|-------------|------------------------------------------------|-----------------|-----------|
| libro       | Hub di un libro letto — concetti crescono organicamente | `#libro` | Topics/[dominio]/[subtopic]/ |
| libro-fonti | Fonti ADRF scored per un libro               | `#libro-fonti`  | Reference/ |

**Regole tipo libro:**
- `type: libro` va nel frontmatter della nota Topics che rappresenta il libro
- Il tag `#libro` è il primo tag — permette color group nel grafo Obsidian
- I campi aggiuntivi obbligatori sono: `author` e `year`
- I concetti estratti dalla lettura vivono in `/Topics/[dominio]/[subtopic]/` come note atomiche standard e linkano `[[nodo-libro]]` nel campo "Connected to"
- La connessione libro↔concetto emerge dallo studio, non è forzata upfront

## Stato fasi (per dominio)

| Dominio  | Fase 1 (frontmatter) | Fase 2 (sottocartelle) |
|----------|----------------------|------------------------|
| ai       | ✅ fatta 2026-05-09  | ✅ fatta 2026-05-09    |
| saas     | ✅ fatta 2026-05-09  | ✅ fatta 2026-05-09    |
| business | ✅ fatta 2026-05-09  | ✅ fatta 2026-05-09    |
| learning | ✅ fatta 2026-05-09  | ✅ fatta 2026-05-09    |
| personal | ✅ fatta 2026-05-09  | ✅ fatta 2026-05-09    |
