---
title: "Claude Code — Red Flags & Anti-pattern"
date: 2026-05-07
status: in-progress
domain: ai
subtopic: claude
topic: "Claude ecosystem"
tags: [ai/claude, claude, anti-pattern, nuovo]
source: "Claude Code Engineering Playbook (NotebookLM webinar)"
source_url: ""
aliases: ["red flags claude", "anti-pattern claude code", "trappole claude"]
related: ["[[claude-delega-framework-5-layer]]", "[[claude-spec-driven-workflow]]", "[[claude-multi-agent-patterns]]", "[[claude-skill-libraries-2026]]"]
flashcards: false
---

# Claude Code — Red Flags & Anti-pattern

## Concetto

6 trappole ricorrenti che fanno fallire i team che adottano Claude Code. Ogni trappola ha un meccanismo di failure preciso e una **contromisura operativa** che la neutralizza. Sono lezioni dalle trincee — non teoria, errori reali commessi da team in produzione.

## Perché è importante

Claude Code è uno strumento potente ma **non perdona la sciatteria**. Lo stesso strumento che amplifica un team disciplinato (test coverage 50% → 80-90%) amplifica il caos di un team sciatto (debiti tecnici esponenziali, allucinazioni in produzione, costi API fuori controllo).

Le 6 trappole sono il "cosa non fare" da stampare e tenere accanto al CLAUDE.md. [USER] le applica al passaggio your-use-case pipeline → SaaS.

## Come si applica

### 1. Copiare CLAUDE.md altrui
- **Trappola**: copy-paste di un CLAUDE.md trovato online o in un altro repo
- **Conseguenza**: sovraccarico di regole ignorate. Claude vede 500+ righe di istruzioni e ne segue ~20%.
- **Contromisura**: max **100 righe**. Usa `@imports` per modulare. Documenta solo i fatti specifici del repo, non principi generici.

### 2. Multi-agent setup prematuro
- **Trappola**: spawnare sub-agent quando non serve, sui primi task
- **Conseguenza**: loop infiniti, costi API esplosi, debugging impossibile
- **Contromisura**: passa ai sub-agent **solo se il task supera le 2 ore umane**. Sotto, lavora single-agent. Vedi [[claude-multi-agent-patterns]] per i 3 pattern (Lead-Worker, Parallel, Sequential) e quando applicarli.

### 3. Policy No-Verification
- **Trappola**: nessun hook o check che forza l'esecuzione dei test post-edit
- **Conseguenza**: bug invisibili in produzione. "Sembrava funzionare" → cliente trova edge case → reputazione bruciata.
- **Contromisura**: Hook **PostToolUse** su Edit/Write che esegue test locali automaticamente. Se i test falliscono, il commit non parte.

### 4. Skill installate ma abbandonate
- **Trappola**: installi 10 skill al day-1, non le aggiorni mai
- **Conseguenza**: l'agente usa API/pattern deprecati che le skill cristallizzano. Bug silenti in feature critiche.
- **Contromisura**: **audit mensile** della cartella `~/.claude/skills/`. Rimuovi skill non usate negli ultimi 30 giorni. Aggiorna le skill core.

### 5. Nessun logging delle sessioni
- **Trappola**: non salvi i piani (`tasks.md`, `plan.md`) o le sessioni Claude
- **Conseguenza**: impossibile fare debug di un task fallito. "Cosa ha pensato Claude qui?" → non sai.
- **Contromisura**: usa **flag di persistenza** + file `plan.md` tracciabili in git. Ogni sessione L3+ deve lasciare un artefatto auditabile.

### 6. PR generati senza Human Review
- **Trappola**: merge automatico di PR generate da Claude
- **Conseguenza**: allucinazioni architetturali in main. Claude inventa pattern che "sembrano corretti" ma non lo sono.
- **Contromisura**: **la responsabilità del codice mergiato è dell'umano, non dell'AI**. Tech lead approva sempre. Gate non bypassabile (vedi [[claude-spec-driven-workflow]]).

## Tabella riassuntiva

| # | Trappola | Conseguenza | Contromisura |
|---|---|---|---|
| 1 | CLAUDE.md altrui | Regole ignorate | Max 100 righe + `@imports` |
| 2 | Multi-agent prematuro | Loop infiniti, costi | Solo se task > 2 ore umane |
| 3 | No-verification | Bug invisibili | Hook PostToolUse → test locali |
| 4 | Skill abbandonate | API deprecate | Audit mensile `~/.claude/skills/` |
| 5 | No logging | Debug impossibile | `plan.md` tracciabile in git |
| 6 | PR senza review | Allucinazioni in main | Human gate non bypassabile |

## Per your-use-case

Setup difensivo da attivare prima del SaaS:
- **CLAUDE.md per repo SaaS**: parti da 80 righe, mai oltre 120
- **Hook PostToolUse**: forza esecuzione test su Edit di file in `/api/` o `/lib/`
- **Audit skill mensile**: il primo lunedì di ogni mese
- **PR template**: checkbox obbligatorio "Test eseguiti localmente: sì/no"
- **No auto-merge**: anche per PR Claude su task triviali (L1)

## Connected to
[[claude-delega-framework-5-layer]] | [[claude-spec-driven-workflow]] | [[claude-multi-agent-patterns]] | [[claude-skill-libraries-2026]] | [[claude-orchestratore-stack]]

## Flashcard
Q: Qual è la regola anti-trappola n°1 per CLAUDE.md (copiare quello altrui)?
A: {{Max **100 righe**, usa `@imports` per modularizzare, documenta solo i fatti specifici del repo (non principi generici). Sopra le 100 righe Claude segue ~20% delle istruzioni — sovraccarico cognitivo.}}

Q: Quando passare ai sub-agent vs lavorare single-agent in Claude Code?
A: {{Sub-agent **solo se il task supera le 2 ore umane**. Sotto, single-agent. Multi-agent prematuro genera loop infiniti, costi API esplosi, debugging impossibile. È un'arma per task L3+ complessi, non un default.}}

Q: Di chi è la responsabilità del codice mergiato in un workflow con Claude Code?
A: {{**Dell'umano, non dell'AI**. PR generate da Claude richiedono sempre Human Review prima del merge. Auto-merge = allucinazioni architetturali in main. Il gate umano non è bypassabile, anche per task triviali.}}
