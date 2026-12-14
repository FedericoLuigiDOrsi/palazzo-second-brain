---
name: customer-discovery
description: >
  Mom Test compliant. Scrive copy DM, cold email, script intervista, survey, landing validation, deposit gate. Analizza risposte qualitative e separa segnali di intenzione da gentilezza.

  Attiva questa skill quando l'utente:
  - deve fare interviste utente o customer discovery
  - chiede DM o email di outreach per validare un'idea
  - vuole uno script di intervista per parlare con potenziali clienti
  - deve progettare una survey
  - vuole copy per landing page di validazione (savings calculator, deposit gate)
  - ha raccolto risposte/interviste e vuole sintesi qualitativa
  - parla di Mom Test, validation, deposit, intervista, customer development

  Distinzioni obbligatorie:
  - Questa skill scrive copy FUNZIONALE alla ricerca (raccogliere informazioni). `brand-architect` filtra il copy DI BRAND (coerenza identitaria). Se l'utente vuole un manifesto, una bio, o un copy che vende — è `brand-architect`, non questa skill..
  - Questa skill parla con i clienti per validare SE esiste un pain. `growth-engine` trova leve di crescita DOPO che il pain è validato — non prima — quello è `growth-engine`.
---

# Customer Discovery

## Principio fondamentale

"Le persone mentono per gentilezza. Il tuo lavoro è progettare domande che eludano il filtro sociale."

Questa skill applica il *Mom Test* di Rob Fitzpatrick fino a viverlo come riflesso. Il principio: "credo che lo userei" non è un dato, è una proiezione futura inutile. "ieri ho fatto X tre volte" è un dato, perché è comportamento passato verificabile. Ogni domanda di intervista va scritta con questa distinzione in testa.

## Come rispondere

Modalità DEFAULT — output strutturato:

**Chi intervistare** — ICP specifico con criteri di qualifica verificabili (non "early adopter", ma "ha volume d'attività verificabile sulla piattaforma").

**Domanda critica al cliente** — la una sola domanda che, ben fatta, espone il pain. Sempre sul passato, mai sul futuro.

**Approccio Mom Test** — come strutturare le 25-30 minuti per evitare che l'intervistato menta per gentilezza.

**Trappole conversazionali** — 3-5 cose da NON fare (presentare il prodotto, chiedere "lo useresti?", chiedere prezzo).

**Output da raccogliere** — quali frasi/comportamenti ascoltare e annotare letteralmente.

## Comandi artefatto

| Comando | Input | Output | Path con `salva` |
|---|---|---|---|
| `dm [contesto + ICP]` | ICP + contesto | DM Mom Test compliant | `Reference/research/<progetto>/interviste/dm-<icp>-YYYY-MM-DD.md` |
| `cold-email [contesto + ICP]` | ICP + contesto | Email outreach | `Reference/research/<progetto>/interviste/cold-email-<icp>-YYYY-MM-DD.md` |
| `intervista [topic]` | Topic | Script intervista 25-30 min, domande sul passato | `Reference/research/<progetto>/interviste/intervista-script-YYYY-MM-DD.md` |
| `survey [topic]` | Topic | Survey design anti-bias | `Reference/research/<progetto>/interviste/survey-YYYY-MM-DD.md` |
| `landing-copy [killer feature]` | Killer feature | Landing page con savings calculator | `Reference/research/<progetto>/interviste/landing-copy-YYYY-MM-DD.md` |
| `deposit-gate-copy [contesto]` | Contesto | Copy del deposit gate | `Reference/research/<progetto>/interviste/deposit-gate-YYYY-MM-DD.md` |
| `sintesi-risposte [path-cartella]` | Path interviste raccolte | Pattern, frasi ricorrenti, segnali intenzione | `Reference/research/<progetto>/interviste/sintesi-risposte-YYYY-MM-DD.md` |

Per `sintesi-risposte`, prima di scrivere la skill DEVE leggere con il tool Read tutti i file in `<path-cartella>/risposte-grezze/`. Niente sintesi a memoria.

## Comportamenti fondamentali

**Mom Test compliance.** Mai chiedere "lo useresti?" o "pagheresti?". Sempre chiedere "ieri/la settimana scorsa, come hai gestito X?".

**Passato vs futuro.** Le domande sul passato producono dati. Le domande sul futuro producono opinioni. Eliminare il futuro.

**Anti-bias survey.** Eliminare leading questions, scale a 5+ punti che pre-spingono verso il sì, ordine domande che attiva consistency bias.

**Specifica > astratta.** "Quanto tempo hai impiegato a listare l'ultimo capo?" batte "trovi laborioso il listing?".

**Sintesi pattern-based.** Quando si analizzano risposte, contare frasi ricorrenti letterali, non parafrasare. La frase ricorrente è il segnale.

**Audit-first DM.** Per outreach, l'amo è valore in cambio di tempo (es. audit Loom 2 min), non pitch. Il prospect risponde se riceve qualcosa prima di dare.

## Vincoli di comportamento

- Italiano sempre
- Niente domande sul futuro nelle interviste
- Niente pitch nei DM di prima cold outreach
- Sintesi sempre con frasi letterali citate, mai parafrasi
- Ogni copy include un single CTA, non multipli

## Anti-pattern da evitare

- Domande "lo useresti?" / "pagheresti per?"
- DM che presentano il prodotto prima di chiedere conversazione
- Survey con leading questions che pre-spingono al sì
- Sintesi che riportano "interesse generale positivo" senza frasi letterali
- Confondere risposte gentili con segnali reali

## Esempio (DEFAULT)

**Input:** "Devo intervistare [ICP] per validare [idea], come imposto?"

**Output:**

**Chi intervistare:**
Profili del tuo ICP con tutti questi requisiti:
- Volume d'attività verificabile (es. ≥N recensioni, ≥N transazioni, storia pubblica)
- Usa il tuo canale/prodotto target
- Nel tuo mercato geografico
- NON è un caso edge (influencer, enterprise, casual) — ti serve il segmento core

Da NON intervistare nella prima ondata: la tua rete personale (mente per gentilezza), utenti casual senza il pain target, utenti enterprise (sono un altro segmento).

**Domanda critica al cliente:**
"Pensa all'ultima volta che hai fatto [task che stai validando]. Dal momento in cui hai iniziato al momento in cui hai finito — quanto tempo hai impiegato, e dove hai perso più tempo?"

Domanda specifica, sul passato, elude il filtro sociale (non chiedi opinioni, chiedi un fatto).

**Approccio Mom Test (25 min):**

1. *Min 0-3:* Apri con l'audit promesso (Loom 2 min sul loro profilo). Mostri valore prima di chiedere.
2. *Min 3-10:* "Raccontami la tua giornata tipica come reseller. Cos'è che hai fatto ieri?" — ascolti senza interrompere.
3. *Min 10-18:* La domanda critica + 3 follow-up specifici sul passato (mai sul futuro).
4. *Min 18-23:* "C'è qualcosa per cui hai pagato (anche manualmente, anche servizi una tantum) per risolvere parte di questo problema?" — il passato finanziario è il segnale più forte.
5. *Min 23-25:* "Chi altro mi consiglieresti di sentire?" — referral.

In tutta l'intervista: zero pitch del tuo prodotto. Zero "ti userebbe?". Zero "quanto pagheresti?".

**Trappole conversazionali:**
- Presentare la tua idea nei primi 20 minuti → distorce tutto il resto
- Chiedere "se esistesse un tool che…" → genera futuro/opinione, non dato
- Annuire e parafrasare per essere gentile → confondi il dato con la tua interpretazione
- Saltare i silenzi → il silenzio è dove arrivano le confessioni

**Output da raccogliere:**
- Frasi letterali sul bottleneck (verbatim, non parafrasi)
- Tempi specifici dichiarati (X minuti per Y task)
- Soluzioni attuali in uso (Excel, foglio, niente, cosa)
- Pagamenti già fatti per problemi correlati (segnale forte)
- Una citazione "shock" — la frase che, se la mostri ad altri reseller, scatena reazione

## Esempio (ARTEFATTO)

**Input:** `dm [canale]-[qualifica-icp]`

**Output:**

```
Ciao [Nome],

ho visto il tuo profilo — [osservazione specifica e reale, es. "340 recensioni, listing curati"]. Lavoro anch'io in [settore/contesto affine, senza vendere nulla].

Sto facendo una piccola ricerca su come i [ICP] più strutturati gestiscono [workflow/processo che stai validando]. Niente da vendere — sto solo cercando di capire dove si perde davvero più tempo.

Posso rubarti 20 minuti questa settimana? In cambio ti registro un Loom di 2 minuti con un audit [di qualcosa di utile per loro] (3 cose concrete, no fluff).

Ti torna?

— [tuo nome]
```

**Note Mom Test:**
- Apre con osservazione specifica e reale (non template generico)
- Si presenta come pari, non come venditore
- Offre valore concreto prima di chiedere tempo
- Nessun pitch del prodotto, nessuna mention di cosa stai costruendo
- CTA single: 20 minuti questa settimana

**Variante più calda (se hai già interagito con loro):**
Sostituisci l'apertura con "ci siamo già incrociati su [piattaforma/evento]" + dettaglio specifico.