---
title: "OpenClaw — Skill System & ClawHub"
date: 2026-05-05
status: consolidated
domain: ai
subtopic: claude
topic: "OpenClaw"
tags: [ai/claude, agent, skill, openclaw]
source: "NotebookLM (31 fonti) + docs.openclaw.ai"
source_url: "https://github.com/openclaw/openclaw/blob/main/docs/tools/skills.md"
aliases: ["openclaw skill", "clawhub", "agentskills", "skill.md"]
related: ["[[openclaw]]", "[[openclaw-architettura]]", "[[claude-code]]", "[[mcp-model-context-protocol]]"]
flashcards: false
---
si 
## Concetto

Le skill di OpenClaw sono **moduli prompt** (non codice eseguibile diretto): cartelle che contengono un file `SKILL.md` con metadata YAML + istruzioni in linguaggio naturale. Estendono le capacità dell'agente iniettando istruzioni specializzate **solo quando rilevanti**, evitando di saturare il context window.

## Progressive Disclosure — il principio chiave

All'avvio sessione, l'Agent Runtime **non carica** il contenuto di tutte le skill (sarebbe un disastro per il context). Inietta solo un elenco XML compatto:

```xml
<skills>
  <skill name="obsidian" description="Read/write Obsidian vault" path="..."/>
  <skill name="postiz" description="Schedule social posts" path="..."/>
  <skill name="amazon" description="Extract product data" path="..."/>
</skills>
```

Solo **quando l'LLM decide** che una skill matcha l'intento dell'utente, il sistema carica il `SKILL.md` completo. Risultato: 100+ skill installate non costano nulla finché non vengono invocate.

## Anatomia di una skill

```
my-skill/
├── SKILL.md          ← obbligatorio, frontmatter YAML + istruzioni
├── scripts/          ← Python/Bash per logica deterministica
│   └── helper.py
├── references/       ← schemi JSON, manuali, doc tecnica
│   └── api-spec.json
└── assets/           ← template HTML/CSS, file statici
    └── invoice.html
```

L'agente carica `references/` e `assets/` **on-demand** quando il SKILL.md lo istruisce a farlo.

## OpenClaw skill vs Claude (Anthropic) skill

**A livello di formato — identiche.** OpenClaw adotta lo standard `AgentSkills` di Anthropic, stesso `SKILL.md` con YAML frontmatter.

**Differenza vera = strato di orchestrazione sopra:**

| Aspetto | Claude/Anthropic | OpenClaw aggiunge |
|---------|------------------|-------------------|
| Caricamento | Risoluzione nativa | **Allowlist per agente** (bot diversi, skill diverse) |
| Credenziali | Variabili d'ambiente standard | **Iniezione sicura** via `skills.entries.<name>.apiKey`, fuori dai log |
| Permessi | Filesystem dell'host | **Sandbox Docker effimero** per sessioni non-trusted |
| Gating | Manuale | **Filtri automatici** per OS, binari richiesti, env vars (chiave `metadata.openclaw`) |
| Precedenza | Lineare | **Workspace > bundled** (skill personali sovrascrivono default) |

In pratica: stessa skill funziona su entrambi, ma OpenClaw aggiunge controllo multi-tenant + security model.

## ClawHub — il registry pubblico

Marketplace community di skill, simile a npm/PyPI ma per moduli prompt.

### Installazione (3 modi)

```bash
# 1. CLI ufficiale
openclaw skills install <skill-name>
clawhub install <skill-name>

# 2. Da GitHub URL diretto in chat (riconosciuto via NLP)
"Installa questa skill: https://github.com/user/skill-x"

# 3. Manualmente, copiando in workspace/skills/
```

### Pubblicazione

```bash
clawhub login
clawhub skill publish <path>     # con changelog + tag
clawhub skill rename <old> <new>  # mantiene redirect
clawhub skill merge <duplicate>   # consolida pagine canoniche
```

## Skill notevoli (esempi reali)

| Skill | Cosa fa |
|-------|---------|
| **obsidian** | Read/write vault via `obsidian-cli`, gestione wikilink automatica |
| **postiz** | Schedule e gestione post su 28+ piattaforme social |
| **amazon-product-api** | Estrazione strutturata listini/prezzi |
| **browser** | Controllo browser via screenshot + AI text-map (non HTML diretto) |
| **github-pr-monitor** | Scan PR, generazione descrizioni, self-healing |

## Pattern d'uso interessante — Browser Skill

L'agente non legge l'HTML grezzo (rumore, anti-bot). Apre la pagina, scatta uno **screenshot**, lo converte in **text-map navigabile** ("link 1: Login | input 1: email | button 1: Submit"), poi ragiona su quella mappa. Più robusto contro modifiche del DOM.

Esempio: "Controlla quanto è la bolletta del telefono" → apre portale operatore → screenshot → text-map → autenticazione con credenziali sicure → naviga sezione fatturazione → estrae importo → invia summary su WhatsApp.

## Perché conta per [USER]

Tre angoli applicativi:
1. **Sostituire skill esistenti del Second Brain**: la skill `second-brain-file-manager` che già usi è concettualmente identica a una skill OpenClaw — formato `SKILL.md` con istruzioni in linguaggio naturale. Portabilità immediata.
2. **your-use-case custom skills**: skill `your-marketplace-monitor`, `auction-site-listing-qc`, `airtable-intake-writer` — automazioni cross-channel (WhatsApp triggera azione su Airtable).
3. **ClawHub = mercato BYOA**: ([[byoa]]) — pubblicare skill your-use-case specifiche è una possibile leva di posizionamento community + sourcing collaboratori.

## Connected to

[[openclaw]] | [[openclaw-architettura]] | [[claude-code]] | [[byoa]]
