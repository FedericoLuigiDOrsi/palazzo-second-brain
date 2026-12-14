---
title: "Claude Design"
date: 2026-04-28
status: consolidated
domain: ai
subtopic: claude
topic: "Claude Design"
tags: [ai/claude, design, claude, anthropic]
source: "NotebookLM — analisi fonti Perplexity"
source_url: "https://www.anthropic.com/news/claude-design-anthropic-labs"
aliases: ["anthropic design", "claude design tool", "generative design"]
related: ["[[web-animation-design-tools]]"]
flashcards: false
---

## Concetto

Claude Design è il tool di progettazione visiva di Anthropic, lanciato il 17 aprile 2026, alimentato da Claude Opus 4.7. Trasforma prompt in linguaggio naturale in prototipi interattivi, slide deck, dashboard e landing page. La differenza chiave rispetto a Figma: è **code-first**, non pixel-first. Genera HTML, CSS e React funzionante — non specifiche visive.

Gli output si chiamano **Artifacts**: non immagini statiche ma "oggetti vivi" in codice (React/Tailwind) che possono essere eseguiti, testati e iterati istantaneamente nel canvas.

**Personalità dello strumento**: Claude Design è "refreshingly blunt" — non esegue passivamente le istruzioni, ma contesta attivamente scelte estetiche deboli per favorire la funzionalità. Va trattato come un partner tecnico, non come un esecutore.

## Perché è importante

Elimina il passaggio più lento tra idea e prototipo funzionante. Per chi costruisce da solo (founder, dev), vale come un junior designer che lavora in tempo reale senza bloccarsi su dettagli estetici. Integra nativamente con Claude Code via MCP per chiudere il loop: dall'idea al codice di produzione senza uscire dall'ecosistema Anthropic.

## Come si applica

Per your-use-case: usare Claude Design per prototipare rapidamente pagine prodotto, landing page campagne, dashboard interni, o deck per presentazioni. Passare poi a Claude Code per implementazione finale. Non sostituisce un designer professionista — accelera la fase "zero → prima bozza".

---

## Interfaccia e workflow

**Layout doppio pannello:**
- **Sinistra (Chat)**: descrivi obiettivo, layout, target audience
- **Destra (Canvas)**: rendering live del codice generato come interfaccia interattiva

**Flusso base:**
1. Scrivi il brief in chat → Claude genera il primo mockup
2. Modifica via messaggi globali in chat o commenti inline sugli elementi del canvas
3. Usa slider per regolare tipografia, colori, densità senza consumare token di chat
4. Handoff a Claude Code via MCP → codice di produzione integrato nella codebase

---

## Ingestione Design System

Una delle feature più potenti: Claude Design può "imparare" il contesto esistente prima di generare.

| Input | Come |
|-------|------|
| Codebase | Collegamento GitHub — apprende componenti, architettura, Tailwind/CSS |
| File Figma | Importazione diretta degli asset |
| Documentazione brand | Linee guida, loghi, font per coerenza visiva |

⚠️ **Attenzione**: importare una codebase complessa può consumare fino al 70% del budget settimanale di token prima ancora di generare la prima schermata.

---

## Tipologie di output

| Tipologia | Funzionalità |
|-----------|-------------|
| Prototipi interattivi | Flussi onboarding, dashboard con filtri funzionanti, form di feedback |
| Slide / Pitch Deck | Deck completi con note per il relatore |
| Landing page | Da URL concorrente o brief testuale |
| Visualizzazioni dati | Caricando XLSX o CSV, Claude popola i mockup con **grafici su dati reali** (non Lorem Ipsum) — filtri funzionali testabili |
| Strumenti interni | Mockup per app operative o dashboard B2B |

---

## Pipeline Design → Code (ecosistema Anthropic)

```
Claude Design → [Handoff via MCP] → Claude Code → Codebase produzione
```

1. **Ideazione**: definisci estetica e struttura visiva con prompt
2. **Raffinamento**: slider per aggiustamenti senza consumare token
3. **Handoff**: invio del progetto a Claude Code
4. **Implementazione**: Claude Code legge il design via MCP e genera codice di produzione

**Handoff step-by-step**: `Share` → `Hand off to Claude Code` → copia il comando generato → incollalo nel terminale di VS Code o Cursor → Claude Code legge l'artifact via MCP e scrive il codice nel tuo stack

---

## Formati di export

| Formato | Uso |
|---------|-----|
| PDF / PPTX | Stakeholder e presentazioni |
| HTML standalone | Deploy immediato o invio via email |
| ZIP | Download codice sorgente completo |
| Canva | Team marketing non tecnici che devono modificare gli asset |
| Anima (plugin) | Percorso inverso: importa HTML generato in Figma come frame modificabili |

⚠️ Comportamenti interattivi (hover, transizioni) spesso si perdono nell'export PDF/PPTX.

---

## Posizionamento vs competitor

| Tool | Posizionamento | Quando usarlo |
|------|---------------|---------------|
| **Claude Design** | Code-first, prototipazione rapida, ingestione codebase | Fondatori soli, dev che vogliono visualizzare prima di costruire |
| **Figma** | Design di produzione, sistemi componenti complessi, collaborazione team | Design system maturi, team con designer dedicato |
| **Figma Make** | Usa Claude Sonnet 4, vive dentro Figma | Chi ha già workflow Figma consolidati |
| **v0 (Vercel)** | Componenti React/Next.js pronti per produzione | Componenti specifici, non interi flussi |
| **Lovable** | App web complete end-to-end (database + hosting) | Vuoi un'app funzionante, non un prototipo |

**Regola pratica**: Claude Design sta nello step prima di v0 e Lovable — esplori visivamente, poi consegni.

**Google Stitch** (competitor enterprise non ancora documentato):
- Modello: Gemini 2.x
- Output: Open Standards / Canvas AI
- Target: Enterprise / Developer
- Prezzo: integrato Google Cloud
- Posizionamento: punta agli standard aperti, mercato enterprise — non si sovrappone direttamente al target fondatori/PM di Claude Design

**Figma Make — dettaglio costi** (aggiornamento rispetto alla tabella precedente):
- Billing credit-based: 0.03$/credito, fino a **100 crediti per una singola generazione complessa** → costo imprevedibile e potenzialmente alto
- Questo rende il canone fisso di Claude Design Pro ($20/mese) strategicamente più conveniente per chi itera molto

**Canva** (non in tabella perché non è un competitor diretto):
- Canva vince su: materiali marketing da stampare, grafiche social, editing fotografico, template pronti
- Integrazione: Claude Design esporta direttamente in Canva con un clic → il team marketing rifina senza toccare codice

---

## Limiti e criticità

### Limiti di utilizzo (il problema principale)
- Budget settimanale esauribile in **2 ore di lavoro intensivo**
- **14 slide = ~32% del limite Pro settimanale** — un solo pitch deck brucia un terzo del budget
- Piano Max: si esaurisce in **30-60 minuti** durante l'importazione di design system complessi
- Impossibile acquistare utilizzi extra su piano Pro
- **Raccomandazione piano**: Pro è sufficiente solo per mockup occasionali. Per sessioni di product design professionali → **Max o Team è il requisito minimo**
- Soluzione: usare **Sonnet per iterazioni veloci**, riservare **Opus 4.7 per la generazione iniziale**
- **Azioni gratuite** (zero token): slider laterali per tipografia/spazi/colori, modifica diretta testo

### Bug documentati (research preview)
- **Split-fork error**: iterazioni multiple su più pagine → "invalid token" che blocca l'accesso al file
- Perdita di context della codebase nei mockup
- Comportamenti interattivi persi nell'export PDF/PPTX
- Navigazione canvas poco intuitiva (mancanza di uno switcher di modalità)
- **Monorepo timeout**: caricare interi repository causa crash → collegare solo sottodirectory specifiche (es. `/src/styles` o `/src/components`)
- **Visualizzazione compatta**: causa errori di salvataggio → operare sempre in **Full View**
- **Drift tipografia su import Figma**: i pesi dei font spesso non vengono mantenuti durante l'import via plugin Anima

### Vantaggi reali
- **Comprensione dell'intento**: se chiedi "rendi il layout più affidabile", Claude aggiusta autonomamente colori, pesi tipografici e spazi — su Figma servirebbero decine di clic manuali
- **Assimilazione del brand**: dopo aver ingerito la codebase, genera output coerenti senza dover rispiegare i colori ogni volta
- **Zero-to-First-Draft**: prototipo o pitch deck da 10 slide in 45-90 secondi da un prompt

### Svantaggi specifici
- **UX slop**: senza Design System Ingestion, Claude replica l'estetica predefinita Anthropic — font serif, colori sobri. I designer lo chiamano "design slop". Fix: caricare sempre il contesto aziendale prima di generare
- **Nessuna manipolazione diretta**: non puoi spostare elementi con il mouse come su Figma. Solo slider e commenti → controllo pixel-perfect **approssimativo (80-90%)**, non totale
- **Limiti token**: già documentato sopra

### Tensione designer vs developer
- **Developer, PM, Founder**: "game changer" — elimina la fase di mockup, genera UI in codice pronta, permette di visualizzare prima di costruire
- **Designer senior**: lo usa come acceleratore per esplorare 10-20 direzioni creative in pochi minuti, poi sceglie la migliore e rifina su Figma. Non come strumento finale
- **Designer frustrazioni**: la piattaforma asseconda più le esigenze di developer e manager che la metodologia del design professionista

**Percezione management vs realtà designer:**

| Percezione management | Realtà designer |
|----------------------|-----------------|
| "Instant ROI — interfacce finite in secondi" | "AI Hand-holding": il designer passa il tempo a correggere spaziature e typography drift (~20 min per import) |
| "Chiunque può creare dashboard professionali" | "Design Mush": output generici che replicano lo stile Anthropic, erodono l'identità di brand |
| "L'AI sa cosa funziona per l'utente" | "Erosione dell'Intenzionalità": i PM saltano la ricerca UX → interfacce esteticamente accettabili ma funzionalmente vuote |

**Rischio "Vibe Coding"**: la velocità di generazione prende il posto dell'intenzionalità progettuale. Output veloci ma generici che richiedono ore di correzione — diventano debito tecnico invece che asset.

**Segnale strategico — Jenny Wen (Anthropic leadership)**: ha suggerito pubblicamente ai designer di evolversi verso ruoli di PM o Ingegneri. Claude Design non è pensato per servire il designer classico, ma per permettere a figure non tecniche di generare boilerplate visuale.

### Livello tecnico necessario

| Livello | Requisito | Cosa sblocca |
|---------|-----------|--------------|
| Base | Buon prompting — input densi: target + contenuto + densità visiva + vincoli in un paragrafo | Generazione e iterazione |
| Avanzato | Competenze dev — estrarre design system da GitHub senza crashare il sistema | Handoff a Claude Code, integrazione in codebase reale |

**Regola**: nessuna competenza in software grafica o programmazione richiesta per iniziare. Ma per usare handoff e GitHub integration serve saper stare nella codebase.

---

## Accesso e prezzi

| Piano | Prezzo | Note |
|-------|--------|------|
| Claude Pro | $20/mese | Limiti standard |
| Claude Max | Fascia alta | Limiti 5x rispetto a Pro |
| Claude Team | $25-30/utente/mese | — |
| Claude Enterprise | Prezzi custom | Disattivato di default per admin |

---

---

## Workflow dettagliato (5 step)

### Step 1 — Onboarding e contesto
- **Prompt testuale**: obiettivo, layout, contenuto, pubblico target
- **Design system**: codebase GitHub o file Figma → Claude apprende token (colori, font, componenti)
- **Materiali di riferimento**: DOCX, PPTX, XLSX, screenshot concorrenti, wireframe
- **Web capture tool**: preleva elementi grafici direttamente da un sito web esistente

### Step 2 — Prima bozza
- Claude Opus 4.7 elabora e genera un prototipo interattivo direttamente nel canvas
- **Tempo medio: 45-90 secondi**
- Non è un'immagine statica — è codice renderizzato live

### Step 3 — Iterazione (la fase centrale)

| Strumento | Uso | Token consumati |
|-----------|-----|-----------------|
| **Chat** | Modifiche strutturali o globali ("rendi il tema più scuro") | Sì |
| **Inline comments** | Clic su elemento specifico nel canvas → modifica mirata senza descrivere dove si trova | Sì |
| **Custom sliders** | Controlli contestuali generati da Claude: scala tipografica, densità spazi, temperatura colori | No |
| **Modifica diretta testo** | Edit diretto sulla tela per interventi rapidi | No |

**Strategia token**: usa slider e modifica diretta per affinare il dettaglio, conserva i turni di chat per cambiamenti strutturali.

**Pro-tip — Validazione Pre-Prompt**: prima di iniziare a generare, chiedere a Claude `"Cosa hai estratto dal mio design system?"` — verifica che abbia letto correttamente la codebase e non stia lavorando su dati parziali o errati. Evita di sprecare token su generazioni sbagliate.

**Pro-tip — Push back sul font serif**: se Claude impone il suo stile predefinito (font serif Anthropic, colori sobri), chiedigli esplicitamente di ignorare i suoi default e attenersi rigidamente ai tuoi token CSS. Non lo fa automaticamente.

**Dettagli operativi:**
- Chat: puoi chiedere "mostrami 2-3 layout alternativi" per esplorare varianti senza committarsi
- Inline comments: supportano anche **commenti vocali**. Bug noto: a volte il commento sparisce prima che Claude lo legga — workaround: incollare il testo direttamente in chat
- Modifica diretta testo: dopo aver corretto un testo manualmente, puoi dire a Claude di applicare lo stesso "tono di voce" all'intera composizione
- **Versioning**: puoi chiedere a Claude di salvare il design attuale e tentare una direzione completamente diversa. Claude salva e conferma la posizione — esplori senza rischio di perdere il lavoro fatto

### Step 4 — Collaborazione (opzionale)
- Condivisione link in sola visualizzazione o accesso in modifica
- Più persone possono lavorare sullo stesso design **e chattare con Claude in una conversazione di gruppo**

### Step 5 — Export e handoff
- Export già documentato nella sezione Formati di export
- **Handoff bundle**: Claude impacchetta design + interazioni + intenzioni progettuali → Claude Code riceve tutto il contesto e genera codice di produzione (React, Vue, ecc.)

---

## Cosa NON fa Claude Design

Fondamentale per non avere aspettative sbagliate:

- ❌ **No disegno vettoriale**: non permette di creare icone o illustrazioni con curve di Bézier
- ❌ **No generazione immagini AI**: non produce foto o immagini complesse — per questo usare Canva o tool dedicati
- ❌ **No fotoritocco**: rimozione sfondi, filtri, editing fotografico sono fuori scope
- ❌ **No file video MP4 nativi**: i "video" animati sono HTML strutturato da registrare a schermo

---

## Casi d'uso reali (esempi documentati)

### Pitch Deck
- **Input**: prompt strutturato in un paragrafo (target investitori seed, stile visivo, vincoli)
- **Output**: 10 slide coerenti in 45-90 secondi, con note per lo speaker. Esportabile in PDF o PPTX

### Landing page — Design system da file .md
- **Input**: file Markdown con le direttive del design system Lamborghini (colori, spaziature, tipografia) + prompt
- **Output**: wireframe ad alta fedeltà che rispettava la palette (oro, bianco puro, ferro scuro)

### Landing page "vibe-coded"
- **Input**: prompt basilare + mood images (non riferimenti rigidi, ma "vibrazioni")
- **Output**: pagina costruita attorno all'immagine più forte. Claude ha aggiunto autonomamente un effetto fulmine animato basato su un dettaglio dell'immagine — senza che fosse richiesto

### Web app (Trail Run)
- **Input**: prompt su mappa topografica, schermata community, ottima resa mobile
- **Output**: prototipo navigabile e scorrevole — piccoli difetti di leggibilità font, ma struttura solida

### App mobile (flusso login / MVP)
- **Input**: accesso alla codebase dell'app mobile esistente
- **Output**: prima bozza interattiva del flusso di accesso, allineata ai componenti esistenti

### Proposta commerciale (app autolavaggio)
- **Input**: richiesta di proposta visiva per app già parzialmente programmata
- **Output**: prototipo visivo usato come strumento di vendita per chiudere il contratto

### Video aziendale (agenti AI)
- **Input**: design system aziendale + prompt "video presentazione sugli agenti AI, formato 16:9"
- **Output**: animazione HTML di ~1 minuto con transizioni e schede dinamiche, da registrare a schermo

### Fallimento documentato (HUD fantascientifici)
- **Input**: asset in vetro vettoriali + prompt complesso (elementi stile *The Expanse*, quadrante rotante 45°, piastrelle in vetro 3D)
- **Output**: ellissi distorte e griglia infinita di rettangoli
- **Lezione**: per interfacce altamente custom e geometriche, Claude Design non è ancora adeguato

---

## Aggiornamento sezione output

**Output primario = codice** (HTML, CSS, JavaScript, React + Tailwind), renderizzato live nel canvas.

**Whiteboard mode**: modalità alternativa per creare diagrammi di flusso e mappe di sistema.

---

---

## Il nuovo ruolo professionale: AI Orchestrator

Nel 2026, la competenza non è più spostare pixel — è orchestrare la pipeline.

**"Taste" come hard skill**: sapere *quando* usare la velocità di Claude e *quando* la precisione di Figma è la competenza non negoziabile. Non è negoziabile perché non si delega — richiede giudizio.

**L'AI Orchestrator**: governa la logica tra generazione conversazionale e codice di produzione:
1. **Exploration** (Claude Design) — V1 da prompt denso o screenshot
2. **Refinement** (Figma via Anima) — export HTML → import in Figma. Budget: 15-20 min per correggere typography drift
3. **Production** (Claude Code via MCP) — codice di produzione integrato nel repository Git

---

## Connected to

[[Claude Design — Map of Content]] | [[web-animation-design-tools]] | °MCP-Model-Context-Protocol

## Flashcard

Q: Qual è la differenza fondamentale tra Claude Design e Figma?
A: {{Claude Design è code-first e genera HTML/CSS/React funzionante. Figma è pixel-first e produce specifiche visive (mockup statici). Claude Design produce output eseguibile, Figma produce documentazione per sviluppatori.}}

Q: Come funziona la pipeline Claude Design → Claude Code?
A: {{Claude Design crea il prototipo visivo → handoff via MCP → Claude Code legge il design e genera il codice di produzione integrandolo nella codebase esistente.}}

Q: Qual è la criticità principale di Claude Design in research preview?
A: {{I limiti di utilizzo settimanali: il budget può esaurirsi in 2 ore di lavoro intensivo. Strategia: usare Sonnet per iterazioni, Opus 4.7 solo per la generazione iniziale.}}
