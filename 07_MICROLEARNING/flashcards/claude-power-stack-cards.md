# Flashcard: Claude Power Stack 2026

> 12 card derivate dal "Test di Comprensione Professionale" NotebookLM. Active recall sui pilastri del Claude ecosystem 2026.

---

## Card 1 — Capability vs Encoded Preference
**Q:** Differenza tra Capability Uplift skill e Encoded Preference skill, con un esempio per ciascuna?
**A:** {{Capability Uplift = nuove abilità che Claude non ha (es. Firecrawl per web scraping affidabile, 80% recall su siti JS-heavy). Encoded Preference = standard del team (es. format commit, regole React Vercel). Le prime espandono il raggio d'azione, le seconde mantengono coerenza architettonica.}}
**Difficoltà:** Base

---

## Card 2 — Performance Multi-agent
**Q:** Perché un sistema Lead-Worker (Opus + Sonnet) supera un singolo Opus su task complessi, e di quanto?
**A:** {{+90.2% di performance (dati Anthropic). Lead Opus pianifica e sintetizza, Worker Sonnet eseguono in parallelo. La compressione dei sub-agenti permette di superare i limiti della singola context window. Costo: 15x token vs chat singola.}}
**Difficoltà:** Avanzata

---

## Card 3 — Le 3 regole AgentLint per CLAUDE.md
**Q:** Quali sono le regole 2026 per un CLAUDE.md disciplinato?
**A:** {{1. Sotto 250 righe (oltre, context budget esploso). 2. Regole falsificabili ("ogni async ha timeout", non "scrivi codice robusto"). 3. Cattura decisioni, non comportamenti ("abbiamo scelto X perché Y"). 4. Revisione trimestrale obbligatoria (il contesto decade).}}
**Difficoltà:** Intermedia

---

## Card 4 — Progressive Disclosure
**Q:** Cos'è la progressive disclosure delle skill e come ottimizza il context budget?
**A:** {{Claude carica inizialmente solo metadati della skill (~100 token: nome + descrizione). Le istruzioni complete (~5000 token) vengono caricate solo se il task è pertinente. Evita di saturare il contesto con dati irrilevanti.}}
**Difficoltà:** Intermedia

---

## Card 5 — Day-1 SaaS scaffolding errors
**Q:** Quali sono i 3 controlli critici post-scaffolding di un SaaS Next.js generato da Claude?
**A:** {{1. Conflitti versione in package.json (Claude può "indovinare" versioni incompatibili). 2. Gap di config Auth (env Clerk + middleware). 3. Type Safety (verifica strict mode attiva e tipi ORM propagati). Sempre verificare prima di buildare.}}
**Difficoltà:** Intermedia

---

## Card 6 — PM2 per debug autonomo
**Q:** Quale strumento permette a Claude di debuggare microservizi in autonomia leggendo i log in tempo reale?
**A:** {{PM2. A differenza degli script devLog su file temporizzati (che fallivano), PM2 permette a Claude di monitorare i processi e leggere i log con `pm2 logs`, garantendo autonomia totale nel debugging senza intervento umano come "ponte".}}
**Difficoltà:** Intermedia

---

## Card 7 — Git Worktrees per parallelismo
**Q:** A cosa servono i Git Worktrees nel workflow multi-agent?
**A:** {{Permettono a più istanze di Claude di lavorare in parallelo su branch diversi senza conflitti di filesystem. Trasformano lo sviluppatore in un supervisore di più feature simultanee. Risolve il context window bottleneck e il tipico context drift delle sessioni lunghe.}}
**Difficoltà:** Avanzata

---

## Card 8 — Stop Hook & Context Bloat
**Q:** Come si implementa uno Stop Event Hook e qual è il rischio principale?
**A:** {{Stop Hook esegue build/lint/test post-risposta e raccomanda fix se necessario. Rischio: l'uso di Prettier negli hook può causare Context Bloat fino a 160k token di system-reminder per i diff dei file su file grandi. A volte è preferibile formattazione manuale post-sessione.}}
**Difficoltà:** Intermedia

---

## Card 9 — Collaborative Paradox
**Q:** Cos'è il "Collaborative Paradox" del 2026 e quali numeri lo definiscono?
**A:** {{Anthropic Trends Report 2026: gli ingegneri usano AI per il 60% del lavoro ma riescono a delegare completamente solo lo 0-20% dei task. Il resto richiede supervisione strategica. La verificabilità conta più della complessità concettuale.}}
**Difficoltà:** Avanzata

---

## Card 10 — Kitchen-sink CLAUDE.md
**Q:** Cos'è la "Kitchen-sink section" e qual è l'alternativa?
**A:** {{Anti-pattern: sezione di norme di stile infinite che Claude ignora dopo le prime 50 righe. Alternativa 2026: sezione "Language & Style" max 20 righe che delega tutto il possibile a linter/formatter automatici, riportando solo le eccezioni non automatizzabili.}}
**Difficoltà:** Intermedia

---

## Card 11 — Decorative Pricing
**Q:** Cos'è la "Decorative Pricing" in un SaaS B2B e come si testa?
**A:** {{Anti-pattern: Claude crea UI di billing perfetta ma non implementa la logica di gating nel backend. Risultato: utenti Free accedono a feature Pro. Test obbligatorio: tenta accesso a feature Pro con token Free. Se la mutazione passa, il gating è fallito.}}
**Difficoltà:** Avanzata

---

## Card 12 — Costo 15x giustificato
**Q:** In quale scenario è giustificato un consumo di token 15x rispetto a una chat standard?
**A:** {{Query breadth-first (esplorazione di più direzioni indipendenti) su codebase massive. Il vantaggio è la Compression: i sub-agenti filtrano e distillano i risultati, fornendo all'Orchestrator solo i token più rilevanti. Esempio canonico: identificazione board members per S&P 500.}}
**Difficoltà:** Avanzata

---

## Auto-valutazione

| Card corrette | Profilo |
|---|---|
| 10-12 | **Architect** — domini lo stack, progetti sistemi sicuri e token-efficient |
| 7-9 | **Lead Developer** — gestisci bene gli agenti, affina la prevenzione del Context Bloat |
| <7 | **Junior Orchestrator** — riprendi `[[claude-glossario-2026]]` e `[[claude-delega-framework-5-layer]]` |

## Connected to
[[claude-glossario-2026]] | [[claude-delega-framework-5-layer]] | [[claude-skill-libraries-2026]] | [[claude-multi-agent-patterns]] | [[claude-orchestratore-stack]] | [[claude-power-stack-notebooklm-reports]]
