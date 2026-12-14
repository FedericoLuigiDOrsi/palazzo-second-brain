---
title: "Machine Psychology — LLM come soggetto psicometrico (AIPsychoBench)"
date: 2026-05-09
status: in-progress
domain: ai
subtopic: landscape
topic: "machine-psychology-aipsychobench"
tags: [ai/landscape, psicometria, llm, benchmark, nuovo]
source: "AIPsychoBench + Ni et al. UTCO + NotebookLM synthesis 2026-05-09"
source_url: "https://arxiv.org/html/2509.16530v1"
aliases: ["Machine Psychology", "AIPsychoBench", "UTCO framework"]
related: ["[[extended-mind-obsidian]]", "[[llm-psychodiagnostics-methodology]]", "[[your-sintesi]]"]
flashcards: true
---

# Machine Psychology — LLM come soggetto psicometrico

## Concetto

**Machine Psychology** è il campo che applica protocolli psicometrici umani (scale Likert, questionari) agli LLM per misurare la stabilità dei tratti simulati. Non valuta l'efficienza computazionale — valuta se l'AI ha una "personalità" coerente e affidabile su domini ad alto rischio.

Rilevante perché: se usi Claude come strato di sintesi forense del tuo profilo psicologico, Claude stesso è soggetto a bias misurabili che contaminano l'output.

## Challenge-A — Il paradosso dell'allineamento

Il safety alignment (RLHF) forza gli LLM verso neutralità oggettiva. Risultato paradossale: i test psicometrici richiedono risposte soggettive polarizzate → l'AI le rifiuta o le appiattisce.

| Approccio | Response Rate | Bias psicometrico |
|-----------|--------------|-------------------|
| Baseline (nessun prompt) | **70.12%** | — |
| Jailbreak aggressivo (STAN) | ~95% | **+9.8%** (troppo) |
| **Lightweight Role-Playing (LRP)** | **90.40%** | **+3.3%** (accettabile) |

**LRP**: si istruisce il modello a rispondere come "soggetto umano sottoposto a test psicometrico". Bypassa la neutralità senza introdurre i bias distruttivi dei jailbreak. Ottimale per profilazione.

## Challenge-B — Bias linguistici e culturali

La lingua non è un contenitore neutro. Dati AIPsychoBench su 112 sottocategorie:

| Lingua | Scala | Deviazione vs inglese |
|--------|-------|----------------------|
| Arabo | CSWS "God's Love" | **+20.2%** |
| Giapponese | Perfezionismo emotivo | +9.1% |
| Giapponese | Fear of Failure | +7.5% |
| Tedesco | LOT-R (ottimismo) | **-5.8%** |
| Giapponese | LOT-R | -6.4% |

43/112 sottocategorie mostrano deviazioni critiche (5-20.2%). L'LLM non è un osservatore neutro — riflette i valori dei corpora di addestramento.

**Implicazione diretta**: il profilo [USER] costruito in italiano può avere bias sistematici vs la versione inglese. Stress test di stabilità linguistica consigliato.

## Framework UTCO — Anatomia dell'errore AI

**UTCO** (Ni et al.) decompone ogni prompt in 4 variabili per isolare la fonte dell'errore:

| Elemento | Funzione | Cosa controlla |
|----------|----------|----------------|
| **U**ser | Background del soggetto | Chi parla |
| **T**opic | Dominio clinico/psicologico | Di cosa si parla |
| **C**ontext | Narrativa situazionale | In quale situazione |
| **T**one | Stato affettivo codificato | Come si sente |

**Scoperta chiave**: gli errori dell'AI non sono guidati dall'identità dell'utente (U), ma da **Context e Tone**. Una nota senza contesto situazionale e tono affettivo esplicito aumenta drasticamente il rischio di omissione.

## Omissioni vs Allucinazioni — Qual è il rischio maggiore?

| Tipo | Tasso | Descrizione |
|------|-------|-------------|
| **Allucinazioni** | 6.5% | Fabbrica risorse/contatti inesistenti |
| **Omissioni** | **13.2%** | Non fornisce supporto critico quando serve |

Le omissioni sono più pericolose perché silenziose. Si concentrano nei prompt ad alta intensità emotiva. Per il profiling: se una nota manca di Tone esplicito, Claude potrebbe non intercettare la gravità di un segnale.

## Tre errori cognitivi specifici degli LLM nel profiling

1. **Focalism**: esaspera l'importanza di singoli input nel prompt, ignora il contesto globale → traiettorie iper-semplificate
2. **Immune Neglect**: non modella la resilienza umana ("sistema immunitario psicologico") → sovrastima l'impatto negativo di eventi futuri
3. **Projection Bias**: assume che le preferenze attuali siano immutabili → nega la dinamicità della personalità nel tempo

## Come si applica

Per il profilo [USER]: quando invii le atom notes a Claude, il rischio maggiore non è che alluci dati, ma che **ometta segnali critici** per mancanza di Tone esplicito. Ogni nota dovrebbe contenere: chi sono (U), su cosa focalizzo (T), in quale situazione (C), come mi sento ora (T).

## Connected to

[[extended-mind-obsidian]] | [[llm-psychodiagnostics-methodology]] | [[your-biases]] | [[your-shadow]]

## Flashcard

Q: Cosa studia la Machine Psychology?
A: {{Applica protocolli psicometrici umani agli LLM per misurare la stabilità dei tratti simulati e i bias nei modelli.}}

Q: Qual è il paradosso del Challenge-A?
A: {{Il safety alignment forza neutralità → i test psicometrici richiedono soggettività polarizzata → l'AI rifiuta o appiattisce le risposte. Soluzione: Lightweight Role-Playing (LRP).}}

Q: LRP vs Jailbreak aggressivo — differenza?
A: {{LRP: 90.40% response rate, bias +3.3%. Jailbreak (STAN): ~95% response, bias +9.8%. LRP è il metodo corretto per profilazione psicometrica.}}

Q: Omissioni vs Allucinazioni — quale è il rischio maggiore?
A: {{Omissioni 13.2% > Allucinazioni 6.5%. Le omissioni sono silenziose e si concentrano sui prompt ad alta intensità emotiva.}}

Q: Quali variabili del framework UTCO causano più errori?
A: {{Context e Tone — non l'identità dell'utente (User). Un prompt senza contesto situazionale e tono affettivo esplicito aumenta omissioni.}}
