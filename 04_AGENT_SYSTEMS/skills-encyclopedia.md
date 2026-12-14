---
title: "Skills Encyclopedia"
date: 2026-05-09
status: in-progress
domain: ai
topic: "claude code skills"
tags: [skills, claude-code, reference, index, plugins]
source: "system runtime + vault scan"
related: ["[[Skills — Map of Content]]", "[[Claude Code — Skill Libraries 2026 (comparison)]]", "[[OpenClaw — Skill System & ClawHub]]", "[[VAULT INDEX]]"]
flashcards: false
---

# Skills Encyclopedia

Riferimento operativo di tutte le skill disponibili a [USER] — runtime Claude Code + skill salvate nel vault.

> **Come si usa**: ctrl+F per nome o use-case. Ogni voce ha **trigger** (quando si attiva), **cosa fa**, **quando per [USER]** (esempio operativo). Aggiornato manualmente — se aggiungi/rimuovi un plugin, aggiorna anche qui.

**Conteggio runtime**: ~85 skill attive in sessione + 8 skill Tavily salvate in `.agents/skills/`.

---

## Indice rapido per use-case

| Situazione | Skill da usare |
|------------|----------------|
| "Sto per prendere una decisione di business" | `strategic-sparring` |
| "Devo validare un'idea con clienti reali" | `customer-discovery` |
| "Devo ricercare un settore o competitor" | `market-intelligence` |
| "Sto pianificando ricerca pre-launch SaaS" | `research-strategist` |
| "Devo crescere un canale (your-marketplace/IG)" | `growth-engine` |
| "Voglio idee creative con tensione" | `example-creative-brain` |
| "Devo filtrare se un'idea è coerente col brand" | `brand-architect` |
| "Devo ottimizzare un processo lento" | `ops-optimizer` |
| "Devo migliorare/ottimizzare qualcosa che già esiste" | `strategic-co-pilot` |
| "Devo progettare automazione n8n / pipeline AI" | `tech-architect` |
| "Vale la pena comprare questo capo? Si vende?" | `market-intelligence` |
| "Devo identificare/raccontare un capo vintage" | `market-intelligence` |
| "Devo creare/migliorare un prompt per un'AI" | `prompt-master` |
| "Devo creare un prompt Midjourney" | `midjourney-prompt` |
| "Devo creare un prompt Nano Banana per your-marketplace/your-auction-site" | `example-nano-banana-prompt-director` |
| "Devo creare una presentazione PPT/pitch deck" | `ppt-architect` |
| "Devo costruire un'interfaccia frontend di qualità" | `frontend-design:frontend-design` |
| "Sto per scrivere/modificare codice del SaaS" | `superpowers:brainstorming` → `writing-plans` |
| "Ho un bug strano" | `superpowers:systematic-debugging` |
| "Devo testare prima di scrivere codice" | `superpowers:test-driven-development` |
| "Devo gestire una nota nel vault" | `second-brain-file-manager` |
| "Voglio estrarre una skill da una sessione" | `extract-skill-from-session` |
| "Devo cercare/creare in Notion" | `notion:find` / `notion:create-page` |
| "Devo deployare su Vercel" | `vercel:deploy` / `vercel:deployments-cicd` |
| "Devo scrivere query Postgres efficienti" | `supabase-postgres-best-practices` |
| "Sto lavorando sul sito [CLIENT-PROJECT]" | `client-brand-encoder` |
| "Devo configurare hook/permessi/automazioni Claude Code" | `update-config` |
| "Voglio schedulare un task ricorrente" | `loop` (interattivo) / `schedule` (cron remoto) |
| "Devo committare e aprire PR" | `commit-commands:commit-push-pr` |

---

## 1. Superpowers — process meta-skill

Skill di processo che governano *come* affrontare il lavoro, non *cosa* costruire. Vengono prima delle skill implementative.

### `superpowers:using-superpowers`
- **Trigger**: avvio di ogni conversazione (auto-injected nel system prompt)
- **Cosa fa**: stabilisce le regole di invocazione delle altre skill — "se anche 1% di chance applica, invocala"
- **Quando per [USER]**: già attiva per default, non da invocare manualmente

### `superpowers:brainstorming`
- **Trigger**: prima di qualsiasi lavoro creativo — feature, componenti, modifiche di comportamento
- **Cosa fa**: dialogo strutturato per trasformare idee in design approvato, prima di scrivere codice
- **Quando per [USER]**: prima di costruire qualunque feature your-use-case, automazione n8n, sezione del SaaS, o componente Client Site

### `superpowers:writing-plans`
- **Trigger**: dopo brainstorming, quando hai una spec ma non ancora codice
- **Cosa fa**: trasforma spec in piano d'implementazione step-by-step con review checkpoints
- **Quando per [USER]**: feature multi-step su your-use-case SaaS o pipeline workflow

### `superpowers:executing-plans`
- **Trigger**: hai un piano scritto, vuoi eseguirlo in sessione separata
- **Cosa fa**: esegue piano con review checkpoints
- **Quando per [USER]**: quando un piano è troppo lungo per una singola sessione

### `superpowers:subagent-driven-development`
- **Trigger**: piano con task indipendenti, sessione corrente
- **Cosa fa**: orchestra subagent per eseguire task in parallelo
- **Quando per [USER]**: refactor multi-file, migrazione di più workflow contemporaneamente

### `superpowers:dispatching-parallel-agents`
- **Trigger**: 2+ task indipendenti senza stato condiviso
- **Cosa fa**: dispaccia agent in parallelo (foreground o background)
- **Quando per [USER]**: ricerca multi-fonte (Beatrice + Martina + scoring) in parallelo

### `superpowers:test-driven-development`
- **Trigger**: prima di scrivere qualunque feature/bugfix
- **Cosa fa**: TDD rigido — test rosso, codice minimo, verde, refactor
- **Quando per [USER]**: codice critico your-use-case (pricing, deduplica, validation)

### `superpowers:systematic-debugging`
- **Trigger**: bug, test che fallisce, comportamento inatteso
- **Cosa fa**: debugging rigoroso prima di proporre fix — non guessare
- **Quando per [USER]**: workflow n8n che si rompono in modo silente, edge case del W3 Processor

### `superpowers:requesting-code-review`
- **Trigger**: completamento di task o feature, prima di merge
- **Cosa fa**: prepara contesto per code review, verifica requisiti
- **Quando per [USER]**: prima di merge sul main your-use-case SaaS

### `superpowers:receiving-code-review`
- **Trigger**: hai ricevuto feedback di code review
- **Cosa fa**: risposta tecnica rigorosa al feedback — non agree-and-implement, ma verifica
- **Quando per [USER]**: feedback su PR your-use-case o Client Site

### `superpowers:verification-before-completion`
- **Trigger**: stai per dichiarare un task completato
- **Cosa fa**: forza esecuzione di comandi di verifica prima di claim "done"
- **Quando per [USER]**: prima di chiudere ogni task — niente "fatto" senza prova

### `superpowers:writing-skills`
- **Trigger**: stai creando o modificando una skill
- **Cosa fa**: standard di scrittura skill (struttura, trigger, esempi)
- **Quando per [USER]**: quando promuovi una skill da `Inbox/proposed-skills/` a `~/.claude/skills/`

### `superpowers:using-git-worktrees`
- **Trigger**: feature work che richiede isolamento dal workspace corrente
- **Cosa fa**: crea worktree git per lavoro isolato
- **Quando per [USER]**: sperimentazione su your-use-case senza toccare branch principale

### `superpowers:finishing-a-development-branch`
- **Trigger**: implementazione completa, test verdi, decisione su come integrare
- **Cosa fa**: presenta opzioni strutturate per merge, PR o cleanup
- **Quando per [USER]**: chiusura branch your-use-case o Client Site

### `extract-skill-from-session`
- **Trigger**: fine di una sessione riuscita su task ricorrente, comandi "extract-skill", "cattura skill", "salva pattern"
- **Cosa fa**: legge la conversazione, estrae pattern riutilizzabile, scrive draft `SKILL.md` in `/Inbox/proposed-skills/` (review umana richiesta)
- **Quando per [USER]**: dopo ogni workflow ≥5 step probabilmente ricorrente

### `skill-creator:skill-creator`
- **Trigger**: creazione skill da zero, ottimizzazione skill esistenti, eval di performance
- **Cosa fa**: workflow completo per creare/modificare skill + benchmark con variance analysis
- **Quando per [USER]**: alternativa più strutturata a `extract-skill-from-session` quando crei skill complesse

---

## 2. Palazzo Skill Team (`palazzo-skill`) — sparring partner umani simulati

11 personalità con background specifici, ognuna copre un angolo decisionale diverso. Ordine di attivazione tipico: Elena (piano) → Beatrice + Martina (esecuzione ricerca) → Marco (stress test) → Alessandro (esecuzione) → Andrea/Luca (crescita/operations).

### Decisione & strategia

#### `strategic-sparring`
- **Trigger**: "sto pensando di…", "stavo valutando…", "ha senso?", "che ne pensi?"
- **Cosa fa**: stress test strategico — smonta assunzioni, identifica rischi, valida prima che costino tempo/denaro. Background: 60 anni nel fashion resale.
- **Quando per [USER]**: prima di lanciare nuova SKU, nuova categoria, partnership, o cambio di posizionamento your-use-case

#### `strategic-co-pilot`
- **Trigger**: "come miglioro…", "qual è il prossimo step?", "da dove parto?"
- **Cosa fa**: co-pilota costruttivo — chiarisce direzione, ottimizza decisioni, mantiene coerenza operativa. NON smonta (è Marco). Costruisce.
- **Quando per [USER]**: quando hai già deciso e vuoi eseguire bene

#### `research-strategist`
- **Trigger**: "da dove parto con la ricerca?", "cosa devo studiare prima?"
- **Cosa fa**: pianifica fasi di ricerca pre-launch, decide cosa studiare e in che ordine, sintetizza output in tesi GO/PIVOT/STOP. Background: ex BCG + head of strategy SaaS B2B.
- **Quando per [USER]**: pre-launch your-use-case SaaS, validazione nuovo prodotto

### Ricerca & mercato

#### `market-intelligence`
- **Trigger**: "studio il mercato di…", "competitor di…", "quanto vale il mercato di…"
- **Cosa fa**: desk research — settore, competitor, market sizing, pricing benchmark. Background: ex Euromonitor + giornalismo investigativo. Diffidente verso report secondari.
- **Quando per [USER]**: studio settore vintage Italia, mappa competitor SaaS resale

#### `customer-discovery`
- **Trigger**: interviste utente, DM/email outreach, survey, validation, "Mom Test"
- **Cosa fa**: customer discovery con script intervista, copy DM/cold email, sintesi qualitativa. Mom Test compliant. Background: UX researcher + ex copywriter B2B con 800+ interviste.
- **Quando per [USER]**: validazione your-use-case SaaS con resale shop, validazione feature W3/W7

#### `market-intelligence`
- **Trigger**: "vale la pena comprare questo?", "a quanto lo posso vendere?", sourcing, bulk
- **Cosa fa**: lettura verità di mercato — domanda reale vs percepita nel resale, pricing, dove proietti gusto invece di leggere il mercato
- **Quando per [USER]**: valutazione lotti vintage prima dell'acquisto, validazione SKU prima del listing

#### `market-intelligence`
- **Trigger**: identificare un capo, "cosa è questo?", "quanto vale?", premium listing
- **Cosa fa**: archivista moda 60s-Y2K — identifica epoca, brand, costruzione. Trasforma capo in narrazione autentica. Specializza su military, workwear, sportswear, archive
- **Quando per [USER]**: descrizioni premium per your-marketplace/Grailed, identificazione pezzi rari

### Crescita & operations

#### `growth-engine`
- **Trigger**: "come vendo di più?", "dove trovo clienti?", crescita canale
- **Cosa fa**: identifica leve di crescita reali, elimina vanity metrics, propone test rapidi. Background: growth marketplace/DTC
- **Quando per [USER]**: ottimizzazione your-marketplace/Grailed, test su nuovi canali

#### `ops-optimizer`
- **Trigger**: "è tutto un casino", "perdo tempo su…", "non scala"
- **Cosa fa**: ottimizzazione operativa — colli di bottiglia, attrito, throughput. Background: background operations + supply chain
- **Quando per [USER]**: workflow acquisizione → catalogazione → listing → spedizione, dipendenza eccessiva da [USER]

### Tech & creative

#### `tech-architect`
- **Trigger**: progettazione automazione, "come architetto…", token cost, pipeline AI
- **Cosa fa**: architettura tecnica AI — n8n, API, AI pipeline. Ottimizza token e costi, costruisce logiche robuste
- **Quando per [USER]**: prima di scrivere workflow n8n complessi, ottimizzazione W3/W7

#### `brand-architect`
- **Trigger**: "è your-use-case o no?", filtro brand identity, coerenza
- **Cosa fa**: architettura del brand — non genera, *filtra*. Trasforma input creativi in regole. Background: fashion editorial + brand strategy
- **Quando per [USER]**: filtra output di `example-creative-brain` prima di usarli

---

## 3. Second Brain & Knowledge Management

### `second-brain-file-manager`
- **Trigger**: comandi `salva`, `cerca`, `moc`, `flash`, `gap`, `collega`, `log`, `status`
- **Cosa fa**: gestisce vault Obsidian — crea note con frontmatter standard, search semantica, MOC generation, flashcard, learning log
- **Quando per [USER]**: invocata automaticamente dal Second Brain Agent per ogni operazione di scrittura su `.md` del vault

### `daily-newsletter-digest`
- **Trigger**: comando esplicito `/daily-newsletter-digest` o launchd 07:00
- **Cosa fa**: pull feed Substack, archivia raw post in `/Reference/newsletters/`, gap detection vs vault, scrive digest in `/Inbox/`, aggiorna state e learning log
- **Quando per [USER]**: ingestion giornaliera newsletter (Latent Space, Lenny's, etc.) — già configurata in launchd

### `example-creative-brain`
- **Trigger**: "voglio idee diverse", "dammi direzioni creative", brand storytelling, naming
- **Cosa fa**: Creative Brain + Brand Architect + Cultural Radar. Genera direzioni con tensione, le smonta criticamente, le evolve. NON produce esecutivo (copy, post)
- **Quando per [USER]**: brainstorming campagne your-use-case, esplorazione estetica, narrative DM/IG. *Poi filtra con Giulia Conti*

### `example-nano-banana-prompt-director`
- **Trigger**: "prompt per Nano Banana", "your-marketplace wall", "your-auction-site sfondo bianco", editing prodotto
- **Cosa fa**: prompt director Gemini Image (Nano Banana Pro) ottimizzato per fashion product photography. your-marketplace wall-style + your-auction-site white-background
- **Quando per [USER]**: generazione immagini PDP your-use-case, mantenimento consistency catalogo

---

## 4. AI Tooling

### `claude-api`
- **Trigger**: codice che importa `anthropic` / `@anthropic-ai/sdk`, lavoro su Claude API/Anthropic SDK, prompt caching, modelli Claude
- **Cosa fa**: build/debug/optimize app Claude API. Include prompt caching, migrazione tra versioni modello (4.6 → 4.7), Managed Agents
- **Quando per [USER]**: workflow Python che chiamano Claude direttamente (non n8n), your-use-case SaaS con caching

### `prompt-master`
- **Trigger**: scrivere/migliorare/adattare prompt per qualsiasi LLM o tool AI
- **Cosa fa**: genera prompt ottimizzati per LLM, Cursor, Midjourney, video AI, coding agent, image AI
- **Quando per [USER]**: prima di iniettare prompt nei workflow n8n, refactor prompt W3/W7

### `midjourney-prompt`
- **Trigger**: "prompt MJ", "Midjourney prompt", descrizione immagine da generare
- **Cosa fa**: prompt Midjourney strutturati con qualità professionale
- **Quando per [USER]**: moodboard your-use-case, asset visivi per pitch

### `full-output-enforcement`
- **Trigger**: task che richiede output esaustivo, niente troncamenti/placeholder
- **Cosa fa**: override del comportamento default di troncamento LLM. Banna placeholder, gestisce token-limit splits
- **Quando per [USER]**: generazione listing batch, export completi, refactor lunghi

### `simplify`
- **Trigger**: review codice cambiato per riuso, qualità, efficienza
- **Cosa fa**: revisiona codice modificato e applica fix di chiarezza/manutenibilità
- **Quando per [USER]**: dopo sessione lunga di edit your-use-case, prima di commit

---

## 5. Frontend & Design

### `frontend-design:frontend-design`
- **Trigger**: build di componenti web, pagine, applicazioni con qualità di design
- **Cosa fa**: genera codice creativo, polished, anti-generic AI. Distintivo, production-grade
- **Quando per [USER]**: nuove sezioni Client Site, futuro frontend your-use-case SaaS

### `design-taste-frontend`
- **Trigger**: senior UI/UX engineer behaviour, override default LLM bias
- **Cosa fa**: regole metric-based, component architecture stricta, CSS hardware acceleration, balanced design engineering
- **Quando per [USER]**: refactor componenti Client Site, decisioni di motion design

### `stitch-design-taste`
- **Trigger**: generazione `DESIGN.md` per Google Stitch
- **Cosa fa**: design system semantico anti-generico — typography stretta, color calibrato, layout asimmetrico, micro-motion
- **Quando per [USER]**: se userai Stitch per prototipare your-use-case SaaS UI

### `minimalist-ui`
- **Trigger**: interfacce editorial-style, monochrome warm, bento grids
- **Cosa fa**: clean editorial — typographic contrast, flat bento, muted pastels. No gradient, no heavy shadow
- **Quando per [USER]**: layout MOC del vault con CSS custom, sezioni editorial Client Site

### `industrial-brutalist-ui`
- **Trigger**: dashboard data-heavy, portfolio, editorial siti che devono sembrare "blueprint declassificati"
- **Cosa fa**: Swiss typographic + military terminal. Grid rigide, type scale extreme, color utilitario, degradazione analogica
- **Quando per [USER]**: dashboard your-use-case interno, tool ops che vuoi "raw"

### `high-end-visual-design`
- **Trigger**: design "agenzia high-end" — fonts, spacing, shadows, animation che fanno sembrare un sito costoso
- **Cosa fa**: blocca i default cheap dell'AI, applica regole di alto livello
- **Quando per [USER]**: marketing site your-use-case SaaS, landing premium

### `redesign-existing-projects`
- **Trigger**: upgrade siti/app esistenti a quality premium
- **Cosa fa**: audit design corrente, identifica pattern AI generici, applica standard high-end senza rompere funzionalità
- **Quando per [USER]**: refresh Client Site o di siti your-use-case esistenti

### `image-to-code`
- **Trigger**: task visivamente importante — Codex deve generare immagine, analizzarla, implementare
- **Cosa fa**: genera design image, analizza, implementa in codice fedele. Ottimizzato per Codex (no cards-in-cards, hero pulito)
- **Quando per [USER]**: ricostruzione di un layout da reference visiva

### `client-brand-encoder`
- **Trigger**: qualunque task su `client-site` — UI, componente, copy
- **Cosa fa**: enforza brand token, typography, component rules, anti-pattern [CLIENT-PROJECT] Guest House
- **Quando per [USER]**: ogni edit del repo Client Site. *Sempre attiva quando lavori su quel progetto*

---

## 6. Vercel Suite

25+ skill specializzate sull'ecosistema Vercel. Si attivano quando lavori in repo Vercel-linked. Le ho raggruppate per area; ogni voce è invocabile come `vercel:nome`.

### Bootstrap & deploy
- **`vercel:bootstrap`** — orchestrator che setup repo Vercel-linked: preflight, integrations, env keys, db/dev startup nell'ordine giusto
- **`vercel:deploy`** — deploy preview o production (`prod` come arg)
- **`vercel:deployments-cicd`** — deployment + CI/CD: promote, rollback, --prebuilt, GH Actions config
- **`vercel:status`** — stato progetto: deployment recenti, env overview
- **`vercel:env`** — manage env vars (list, pull, add, remove, diff)
- **`vercel:env-vars`** — guida esperta per .env, OIDC tokens, env-specific config
- **`vercel:vercel-cli`** — guida CLI Vercel completa

### Next.js & rendering
- **`vercel:nextjs`** — App Router: routing, Server Components, Server Actions, Cache Components, layouts, middleware, data fetching
- **`vercel:next-cache-components`** — Next 16 Cache Components: PPR, `use cache`, `cacheLife`, `cacheTag`, `updateTag`, migrazione da `unstable_cache`
- **`vercel:next-upgrade`** — upgrade Next.js seguendo migration guide + codemod
- **`vercel:next-forge`** — Turborepo monorepo SaaS starter Vercel
- **`vercel:turbopack`** — bundler Next.js: HMR, build issues, Turbopack vs Webpack
- **`vercel:routing-middleware`** — request interception pre-cache: rewrites, redirects, personalization (Edge/Node/Bun)
- **`vercel:vercel-functions`** — Serverless/Edge Functions, Fluid Compute, streaming, Cron Jobs, runtime config

### AI & agents
- **`vercel:ai-architect`** *(agent)* — architetta app AI Vercel: AI SDK pattern, provider, agent, durable workflow, MCP
- **`vercel:ai-sdk`** — Vercel AI SDK: chat, generation, structured output, tool calling, agent, MCP, streaming, embedding, rerank, image
- **`vercel:ai-gateway`** — model routing, provider failover, cost tracking, multi-provider unified API
- **`vercel:chat-sdk`** — multi-platform chatbot (Slack, Telegram, Teams, Discord, Google Chat, GitHub, Linear)
- **`vercel:workflow`** — Vercel Workflow DevKit: durable workflows, long-running, pause/resume, retries, crash-safe
- **`vercel:vercel-sandbox`** — Firecracker microVM ephemeral per untrusted code (AI agent, code generation)
- **`vercel:vercel-agent`** — Vercel Agent: PR review AI, incident investigation, SDK install

### Storage & cache
- **`vercel:vercel-storage`** — Blob, Edge Config, Marketplace storage (Neon, Upstash)
- **`vercel:runtime-cache`** — Runtime Cache API: ephemeral per-region KV con tag-based invalidation
- **`vercel:auth`** — Clerk (Marketplace native), Descope, Auth0 setup per Next.js

### UI & marketplace
- **`vercel:shadcn`** — shadcn/ui completo: CLI, install, composition, custom registry, theming, Tailwind
- **`vercel:marketplace`** — discover/install Marketplace integrations + bootstrap (versione separata)
- **`vercel:performance-optimizer`** *(agent)* — Core Web Vitals, rendering, caching, image, font, edge, bundle
- **`vercel:deployment-expert`** *(agent)* — deployment strategy, CI/CD, preview URLs, prod promotion, rollback, env, domain
- **`vercel:knowledge-update`** — corregge knowledge LLM datata su Vercel, injected at session start
- **`vercel:react-best-practices`** — review TSX dopo edit multipli: structure, hooks, a11y, performance, TS pattern
- **`vercel:verification`** — verifica end-to-end: browser → API → data → response, attivata su dev server start

> **Quando per [USER]**: queste sono rilevanti se your-use-case SaaS sceglierà Vercel/Next.js. Per ora sono dormienti — rivisitale quando inizia il frontend SaaS.

---

## 7. Notion

### `notion:find`
- **Trigger**: trovare pagine/database Notion per keyword
- **Cosa fa**: ricerca rapida nel workspace Notion via MCP
- **Quando per [USER]**: prima di creare nuova pagina, controlla se esiste

### `notion:search`
- **Trigger**: ricerca workspace Notion completa
- **Cosa fa**: search via MCP server + Notion Workspace Skill
- **Quando per [USER]**: search semantica multi-pagina

### `notion:database-query`
- **Trigger**: query database Notion per nome o ID
- **Cosa fa**: ritorna risultati strutturati e leggibili
- **Quando per [USER]**: estrarre dati da database task your-use-case, magazzino, acquisti

### `notion:create-task`
- **Trigger**: creare task nel database task Notion
- **Cosa fa**: insert nuova task con default sensati
- **Quando per [USER]**: log rapido di un'azione your-use-case mentre lavori in chat

### `notion:create-database-row`
- **Trigger**: insert row in database Notion specifico
- **Cosa fa**: insert con property values via natural language
- **Quando per [USER]**: aggiungere SKU al magazzino, item alla lista acquisti

### `notion:create-page`
- **Trigger**: creare pagina Notion nuova, eventualmente sotto parent
- **Cosa fa**: create page via MCP + Workspace Skill
- **Quando per [USER]**: nuovo project page, doc di handoff

### Notion task workflow
- **`notion:tasks:setup`** — setup task board iniziale
- **`notion:tasks:build`** — build task da URL pagina Notion
- **`notion:tasks:plan`** — plan task da URL pagina Notion
- **`notion:tasks:explain-diff`** — Notion doc che spiega un code change

### `dt-notion-os-architect`
- **Trigger**: progettazione/restructure pagine Notion your-use-case — database, relazioni, viste, project management, magazzino, acquisti, homepage
- **Cosa fa**: architetto Notion completo via MCP per your-use-case OS
- **Quando per [USER]**: ogni volta che dici "fai una pagina Notion per…", "tracking sviluppi…", "organizza Notion"

---

## 8. Productivity & Workflow

### `ppt-architect`
- **Trigger**: presentation, PPT, PowerPoint, pitch deck, slide deck, investor deck, "voglio fare un pitch"
- **Cosa fa**: strategic consultant per costruzione di slide deck professionali. Non aspetta richiesta esplicita
- **Quando per [USER]**: pitch your-use-case SaaS a investor, deck per partnership, presentazioni interne

### `loop`
- **Trigger**: task ricorrente in sessione, "ogni X minuti", "controlla deploy ogni…"
- **Cosa fa**: esegue prompt o slash command su intervallo (es. `/loop 5m /foo`). Senza intervallo → self-paced
- **Quando per [USER]**: monitor di un workflow n8n in esecuzione, watch su build

### `schedule`
- **Trigger**: schedule remoto cron, agent che gira periodicamente, "schedulalo per le 9 ogni mattina"
- **Cosa fa**: crea/update/list/run agent remoti su cron schedule. Anche one-time ("alle 3pm")
- **Quando per [USER]**: report giornaliero your-use-case, pulizia inbox vault settimanale

### `update-config`
- **Trigger**: configurare hook, permessi, env var Claude Code. "Da ora in poi quando X…", "ogni volta che…", "allow npm command"
- **Cosa fa**: modifica `settings.json`/`settings.local.json`. Hook necessari per "automated behaviors" (la memory non basta)
- **Quando per [USER]**: ridurre attrito permessi, automazioni post-tool-call

### `keybindings-help`
- **Trigger**: rebind shortcut, modifiche a `~/.claude/keybindings.json`, chord bindings
- **Cosa fa**: customizza keyboard shortcut di Claude Code
- **Quando per [USER]**: ottimizzazione velocità input

### `fewer-permission-prompts`
- **Trigger**: troppi prompt di permesso ripetuti
- **Cosa fa**: scansiona transcript, propone allowlist prioritizzata in `.claude/settings.json`
- **Quando per [USER]**: dopo settimane di lavoro su un repo, riduce friction

### `commit-commands:commit`
- **Trigger**: "fai un commit", commit di stato corrente
- **Cosa fa**: crea commit git con messaggio coerente
- **Quando per [USER]**: commit veloci dopo edit puntuali del vault

### `commit-commands:commit-push-pr`
- **Trigger**: commit + push + PR completo
- **Cosa fa**: tre step in uno
- **Quando per [USER]**: chiusura branch your-use-case/Client Site

### `commit-commands:clean_gone`
- **Trigger**: pulizia branch git eliminati su remote ma presenti localmente
- **Cosa fa**: rimuove `[gone]` branches + worktrees associati
- **Quando per [USER]**: igiene periodica repo your-use-case

### `ralph-loop:ralph-loop`
- **Trigger**: "start ralph loop", task iterativi auto
- **Cosa fa**: avvia Ralph Loop nella sessione corrente
- **Quando per [USER]**: iterazioni autonome su task ben definito

### `ralph-loop:cancel-ralph`
- **Trigger**: stop Ralph Loop attivo
- **Cosa fa**: cancella loop attivo
- **Quando per [USER]**: kill emergency

### `ralph-loop:help`
- **Trigger**: spiegazione plugin Ralph Loop
- **Cosa fa**: doc del plugin

---

## 9. Database & Code Quality

### `supabase-postgres-best-practices`
- **Trigger**: scrittura/review/ottimizzazione query Postgres, schema design, configurazione DB
- **Cosa fa**: best practice Postgres da Supabase — performance, schema, config
- **Quando per [USER]**: your-use-case SaaS multi-tenant Postgres, RLS implementation, query ottimizzate

### `claude-md-management:claude-md-improver`
- **Trigger**: "audit CLAUDE.md", "check CLAUDE.md", "update CLAUDE.md", "project memory optimization"
- **Cosa fa**: scansiona CLAUDE.md repo, valuta qualità contro template, output report, applica update
- **Quando per [USER]**: refresh periodico del CLAUDE.md vault e your-use-case

### `claude-md-management:revise-claude-md`
- **Trigger**: aggiornare CLAUDE.md con learning della sessione corrente
- **Cosa fa**: estrae apprendimenti rilevanti e li integra nel CLAUDE.md
- **Quando per [USER]**: fine sessione produttiva con regole nuove emerse

### `init`
- **Trigger**: inizializzare CLAUDE.md su nuovo repo
- **Cosa fa**: crea CLAUDE.md con doc del codebase
- **Quando per [USER]**: nuovo repo your-use-case/SaaS

### `review`
- **Trigger**: review pull request
- **Cosa fa**: code review strutturata di PR

### `security-review`
- **Trigger**: security review delle modifiche pending sul branch
- **Cosa fa**: audit sicurezza dei cambiamenti correnti
- **Quando per [USER]**: prima di merge feature critiche (auth, payment, RLS)

---

## 10. Feature Development (multi-step)

### `feature-dev:feature-dev`
- **Trigger**: feature development guidato, focus architettura
- **Cosa fa**: orchestrator che usa code-explorer + code-architect + code-reviewer
- **Quando per [USER]**: feature complesse SaaS, refactor con codebase understanding

### Sub-agent feature-dev (invocabili individualmente)
- **`feature-dev:code-explorer`** — analizza feature esistenti tracciando execution path, mapping architettura, doc dipendenze
- **`feature-dev:code-architect`** — design architettura analizzando pattern esistenti + blueprint con file da creare/modificare
- **`feature-dev:code-reviewer`** — review code per bug, logic error, security, quality. Confidence-based filtering

> Si invocano direttamente con il sottotipo specifico tramite Agent tool, oppure via `/feature-dev`.

---

## 11. Skill nel vault — non attive nel runtime Claude Code

Skill salvate come file `.md` nel Second Brain ma **non caricate dal runtime**. Vivono come reference o per future installation.

### `.agents/skills/tavily-*` — Tavily search toolkit (8 skill)

> Tutte richiedono `tavily-cli` installato (`curl -fsSL https://cli.tavily.com/install.sh | bash`) e API key Tavily.

#### `tavily-best-practices`
- **Cosa fa**: reference doc per integrazioni Tavily production-ready — search, extract, crawl, deep research in workflow agentici / RAG
- **Quando per [USER]**: prima di costruire un workflow n8n con Tavily

#### `tavily-cli`
- **Trigger**: search web, extract URL, crawl docs, deep research, "fetch this page", "find articles about"
- **Cosa fa**: ombrello principale del CLI Tavily — search, extract, crawl, map, research
- **Quando per [USER]**: research veloce dal terminale senza aprire Perplexity/browser

#### `tavily-search`
- **Trigger**: "search for", "find me", "look up", "what's the latest on"
- **Cosa fa**: web search LLM-optimized con snippet, relevance score, metadata. Domain filter, time range, depth
- **Quando per [USER]**: alternativa a Perplexity per quick lookup

#### `tavily-extract`
- **Trigger**: "extract", "grab content from", "pull text from", URL → markdown
- **Cosa fa**: extract clean markdown/text da URL. Fino a 20 URL per call. Gestisce JS-rendered pages
- **Quando per [USER]**: estrazione bulk per `/Reference` da link curati

#### `tavily-crawl`
- **Trigger**: "crawl", "download docs", "extract everything under /docs"
- **Cosa fa**: crawl sito, multi-page extract, salva ogni page come markdown locale. Depth/breadth control
- **Quando per [USER]**: download intera doc di un tool prima di studiarlo offline

#### `tavily-map`
- **Trigger**: "map the site", "list all pages", "find URL for X on Y"
- **Cosa fa**: discover URL di un sito senza estrarre contenuto. Più veloce di crawl
- **Quando per [USER]**: trovare pagina specifica su sito grande prima di extract mirato

#### `tavily-research`
- **Trigger**: "research", "investigate", "compare X vs Y", deep research, market analysis
- **Cosa fa**: AI-powered deep research con citation. Multi-source synthesis. 30-120s per call
- **Quando per [USER]**: alternativa a Perplexity Deep Research per topic curati

#### `tavily-dynamic-search`
- **Trigger**: research task con context isolation — search + filter senza polluire context
- **Cosa fa**: search → filter → extract con `print()` curato. Raw HTML non entra mai nel context window
- **Quando per [USER]**: research durante lunghe sessioni Claude Code dove preservare context è critico

### `Reference/team-handoff/skills/second-brain-file-manager/`
Handoff doc storico della skill, non attiva. La versione runtime è caricata da `~/.claude/skills/second-brain-file-manager/`.

### `Inbox/proposed-skills/`
Cartella draft per skill estratte da sessioni (via `extract-skill-from-session`). Attualmente vuota (solo README). Le skill draft qui devono passare review umana prima di promozione a `~/.claude/skills/`.

---

## Appendice — note concettuali sul sistema skill

- **[[Claude Code — Skill Libraries 2026 (comparison)]]** — comparison di librerie skill esterne (Anthropic, ClawHub, Superpowers, OpenSpace)
- **[[Claude Code — Skill Libraries 2026 (comparison)]]** — pattern di skill libraries
- **[[OpenClaw — Skill System & ClawHub]]** — sistema skill di OpenClaw, alternativa al runtime nativo
- **[[OpenSpace — pattern standards]]** — standard di pattern (`/Reference/openspace-pattern-standards.md`) usati da `extract-skill-from-session`

## Roadmap di mantenimento

- [ ] Aggiornare conteggio runtime quando installi/disinstalli plugin
- [ ] Quando una skill `Inbox/proposed-skills/` viene promossa, spostarla qui in sezione 1 o 8 a seconda del dominio
- [ ] Se aggiungi una nuova skill custom, aggiorna anche `[[Skills — Map of Content]]`
- [ ] Periodicamente: rivedere "Indice rapido per use-case" e calibrare i mapping in base a quali skill usi davvero

---

*File primary di riferimento. Entry point graph-friendly: [[Skills — Map of Content]].*
