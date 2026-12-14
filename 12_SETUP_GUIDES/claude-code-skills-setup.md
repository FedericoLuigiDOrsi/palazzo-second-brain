---
title: "Claude Code — Skills Setup"
date: 2026-05-11
status: in-progress
domain: agent-systems
topic: "claude-code setup"
tags: [claude-code, skills, setup]
---

# Claude Code — Skills Setup

Questo framework include 19 skill pre-configurate per Claude Code. Si caricano **automaticamente** quando apri questa cartella — non devi installarle manualmente.

---

## Come funziona

Claude Code carica le skill da due posizioni:

| Posizione | Scope | Note |
|---|---|---|
| `~/.claude/skills/` | Personale (tutte le sessioni) | Le tue skill private |
| `.claude/skills/` nel progetto | Solo quando apri questa cartella | Le skill del framework |

Quando apri `second-brain-os/` con Claude Code, le 19 skill del framework si aggiungono alla tua sessione automaticamente. Le tue skill personali restano separate e non vengono modificate.

---

## Quick start

```bash
# 1. Clona o scarica il framework
cd ~/Desktop/second-brain-os

# 2. Apri Claude Code dalla cartella del framework
claude

# 3. Le skill sono già attive — prova con:
# /strategic-sparring
# /research-strategist
# /second-brain-file-manager
```

Nessuna installazione, nessuna configurazione.

---

## Verifica che le skill siano caricate

All'inizio di ogni sessione, Claude Code mostra le skill disponibili nei system prompt. Puoi anche verificare con:

```
Mostrami la lista delle skill disponibili in questa sessione
```

Dovresti vedere le 19 skill del framework (es. `strategic-sparring`, `market-intelligence`, `brand-architect`, ecc.).

---

## Catalog completo

→ [`04_AGENT_SYSTEMS/skills-catalog.md`](../04_AGENT_SYSTEMS/skills-catalog.md)

19 skill organizzate per area: vault management, prompting, design, presentazioni, strategy, market & customer, brand & creative, ops & tech.

---

## Personalizzare le skill

### Disabilitare una skill
Elimina la sua cartella da `.claude/skills/`:
```bash
rm -rf .claude/skills/strategic-sparring
```

### Aggiungere una skill propria
```bash
mkdir .claude/skills/nome-skill
```
Crea `SKILL.md` con frontmatter minimo:
```yaml
---
name: nome-skill
description: >
  Cosa fa la skill e quando si attiva.
---

# Nome Skill
...
```

### Modificare una skill esistente
Edita direttamente `.claude/skills/<nome>/SKILL.md`. Le modifiche si applicano dalla sessione successiva.

---

## CLAUDE.md del framework

Il file [`01_PLATFORM_ARCHITECTURE/CLAUDE.md`](../01_PLATFORM_ARCHITECTURE/CLAUDE.md) è il cervello dell'agente — configura il comportamento di Claude su questo vault. Leggilo e adattalo prima di iniziare a lavorare.

Le skill amplificano ciò che CLAUDE.md definisce: CLAUDE.md dice *chi è* l'agente, le skill dicono *cosa sa fare*.

---

## Domande frequenti

**Le mie skill personali (in `~/.claude/skills/`) vengono modificate?**
No. Il framework usa solo `.claude/skills/` nella propria cartella. Le tue skill personali non vengono mai toccate.

**Posso usare le skill del framework anche nel mio vault personale?**
Sì. Copia la cartella `.claude/skills/<nome>/` in `~/.claude/skills/<nome>/`. Da quel momento la skill è disponibile in tutte le tue sessioni.

**Le skill funzionano con altri AI assistant (Gemini, Copilot)?**
La sintassi SKILL.md è specifica per Claude Code. Alcuni pattern sono adattabili ad altri sistemi — vedi `04_AGENT_SYSTEMS/` per la documentazione sulle skill.
