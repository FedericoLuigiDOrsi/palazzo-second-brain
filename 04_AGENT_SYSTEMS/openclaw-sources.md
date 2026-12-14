---
title: "OpenClaw — Fonti filtrate per NotebookLM"
date: 2026-05-05
status: new
domain: ai
subtopic: agenti
topic: "OpenClaw"
tags: [ai/agenti, agent, openclaw, automazione, nuovo]
source: "Ricerca Perplexity + scoring ADRF"
source_url: "https://openclaw.ai/"
aliases: ["openclaw", "open claw", "clawdbot", "moltbot"]
related: ["[[mcp-model-context-protocol]]", "[[multi-agent-systems]]", "[[claude-code]]", "[[byoa]]", "[[n8n]]"]
flashcards: false
---

## Contesto

Dataset di **31 fonti filtrate** con scoring ADRF (su 35 totali) per studiare l'**ecosistema OpenClaw** — assistente AI personale open-source di Peter Steinberger (ex "Crawdbot" / "Moltbot"). Gira locale (Mac/Win/Linux/Raspberry Pi), agisce attraverso chat app (WhatsApp, Telegram, Slack, Signal, iMessage), con memoria persistente, controllo browser, accesso filesystem e skill estensibili via ClawHub.

**Soglia applicata:** score ≥ 6.5. Scartati 4 link: 1 skill irrilevante (gaming), 2 fonti hype/low-authority, 1 contenuto AI-generated con dati fabbricati e tentativo di prompt injection.

**Formula:** Score = 0.35·A + 0.30·D + 0.25·R + 0.10·F

---

## Fonti — Dataset NotebookLM

### 🟢 Ufficiali OpenClaw (priorità massima)
- https://docs.openclaw.ai — Score 9.7
- https://github.com/openclaw/openclaw — Score 9.7
- https://github.com/openclaw/openclaw/blob/main/docs/tools/skills.md — Score 9.7
- https://github.com/openclaw/openclaw/blob/main/skills/obsidian/SKILL.md — Score 9.4 ⭐
- https://github.com/openclaw/clawhub/blob/main/README.md — Score 9.4
- https://github.com/openclaw/skills — Score 9.4
- https://docs.openclaw.ai/tools/browser — Score 9.15 ⭐
- https://github.com/openclaw/openclaw/blob/main/docs/start/getting-started.md — Score 9.1

### 🎙️ Voce del creator
- https://www.youtube.com/watch?v=YFjfBk8HI5o — Score 9.65 ⭐ Lex Fridman #491 con Peter Steinberger
- https://www.youtube.com/watch?v=Wm7tsiJ1nIo — Score 7.8 — "The Rise of The Claw"

### 📐 Architettura & deep dive tecnico
- https://ppaolo.substack.com/p/openclaw-system-architecture-overview — Score 9.3 ⭐ Paolo Perazzo, ~7000 parole
- https://www.anthropic.com/engineering/code-execution-with-mcp — Score 8.7
- https://leehanchung.github.io/blogs/2025/10/26/claude-skills-deep-dive/ — Score 7.9
- https://mem0.ai/blog/adding-persistent-memory-to-local-ai-agents-with-mem0-openclaw-and-ollama — Score 8.1 ⭐
- https://skywork.ai/skypage/en/openclaw-vs-mcp-ai-agents/2038537173225705472 — Score 7.1 *(leggere con scetticismo)*

### 🧪 Tutorial hands-on
- https://www.freecodecamp.org/news/how-to-build-and-secure-a-personal-ai-agent-with-openclaw/ — Score 8.7 ⭐
- https://www.youtube.com/watch?v=sO6NSSOWDO0 — Score 8.0 — Tutorial 45min
- https://www.youtube.com/watch?v=CxErCGVo-oo — Score 8.0 — "The only tutorial you'll ever need" (March 2026)
- https://www.youtube.com/watch?v=AcwK1Uuwc0U — Score 8.35 — "Run His Life in 40 Min"

### 💡 Use cases reali
- https://www.tldl.io/blog/openclaw-use-cases-2026 — Score 8.0 ⭐ 25+ casi con metriche
- https://dev.to/armorbreak/how-i-built-an-autonomous-ai-agent-that-pays-for-its-own-server-a-real-world-openclaw-story-2e4p — Score 7.45
- https://www.reddit.com/r/openclaw/comments/1r071ol/real_success_case_personal_assistant_to_manage_my/ — Score 7.8

### 🧠 Integrazione Obsidian (caso d'uso prioritario)
- https://www.youtube.com/watch?v=5_JN4kfr-9o — Score 7.7 ⭐ "OpenClaw + Obsidian: The Perfect Co-Working System"

### 💬 Community insight
- https://www.reddit.com/r/LocalLLaMA/comments/1r5v1jb/anyone_actually_using_openclaw/ — Score 8.15
- https://github.com/danielmiessler/Personal_AI_Infrastructure/discussions/542 — Score 7.9
- https://news.ycombinator.com/item?id=47004203 — Score 7.6
- https://news.ycombinator.com/item?id=47783940 — Score 7.6
- https://www.reddit.com/r/openclaw/comments/1sa4uhh/what_personal_ai_agents_are_people_actually_using/ — Score 7.5
- https://github.com/VoltAgent/awesome-openclaw-skills — Score 7.4

### ⚖️ Critical view (stress-test)
- https://www.reddit.com/r/sysadmin/comments/1rg2kc1/openclaw_is_going_viral_as_a_selfhosted_chatgpt/ — Score 6.65
- https://www.reddit.com/r/OpenAI/comments/1rogyyl/is_openclaw_just_hype_or_is_it_really_that_good/ — Score 6.6

---

## Ranking suggerito di lettura

1. **Architettura** → Paolo Perazzo (substack) → docs ufficiali → Anthropic MCP
2. **Voce del creator** → Lex Fridman #491
3. **Hands-on** → freeCodeCamp guide → tutorial 45min → tutorial March 2026
4. **Use cases reali** → tldl.io → "Run His Life in 40 Min" → Reddit success case
5. **Tuo caso d'uso (Obsidian)** → skill ufficiale Obsidian → video co-working
6. **Critical view** → Reddit threads tier 3 (per validare contro hype)

---

## Scartati

| URL | Score | Motivo |
|-----|-------|--------|
| github.com/openclaw/.../skills/gog/SKILL.md | 7.3 (R:4) | Skill GOG (gaming), irrilevante per casi d'uso your-use-case/Obsidian |
| reddit r/vibecoding "game changer" | 5.45 | Titolo hype, depth bassa |
| eyefi.com forum thread | 5.65 | Forum sconosciuto, low authority (utile solo per storia naming) |
| skywork.ai openclaw-obsidian | 2.85 | ❌ AI-generated SEO con statistiche fabbricate, prodotti fittizi inventati, **prompt injection rilevata** |

---

## Note

- Il vecchio nome del progetto era **"Crawdbot"** (poi **"Moltbot"**, infine **OpenClaw**). La mascotte "Molty" è un'aragosta spaziale 🦞.
- Il nodo **Obsidian + OpenClaw** è strategico: il Second Brain potrebbe diventare scrivibile/leggibile da un agente persistente.
- Browser control + skill estensibili = potenziale leva per automazioni your-use-case (monitoraggio your-marketplace, sourcing, intake).
- Da approfondire: confronto architetturale OpenClaw vs MCP nativo (Claude) vs n8n — sono livelli diversi dello stesso problema.
