---
title: "Finanza degli Investimenti — NPV, IRR, Valore del Denaro nel Tempo"
date: 2026-05-06
status: consolidated
domain: business
subtopic: finanza
topic: "Valutazione degli investimenti: NPV, IRR, payback period, matematica finanziaria"
tags: [business/finanza, investimenti, startup, decisioni]
source: "Corso SVI (Sistemi di Valutazione per l'Innovazione) — Università [USER] II"
source_url: ""
aliases: ["NPV", "VAN", "IRR", "TIR", "payback period", "valore attuale", "matematica finanziaria", "DCF"]
related: ["[[balanced-scorecard-indici-bilancio]]", "[[marketplace-saas-financial-model]]", "[[marketplace-unit-economics]]"]
flashcards: false
---

## Concetto

Un euro oggi vale più di un euro domani. Questo principio — il **valore temporale del denaro** — è la base di tutta la finanza degli investimenti. NPV e IRR sono strumenti che applicano questo principio per rispondere a: "vale la pena fare questo investimento?"

## Perché è importante

Ogni volta che spendi tempo o soldi su qualcosa che darà risultati in futuro stai facendo un investimento. Costruire il SaaS, comprare stock per il magazzino, assumere qualcuno — tutti hanno un costo oggi e benefici futuri. NPV e IRR ti dicono se i benefici futuri giustificano il costo presente, in modo rigoroso.

---

## Valore del Denaro nel Tempo

**Capitalizzazione**: quanto diventa un capitale oggi, nel futuro.

```
FV = PV × (1 + r)^n
```
- **FV** = Future Value (valore futuro)
- **PV** = Present Value (valore presente)
- **r** = tasso di interesse per periodo
- **n** = numero di periodi

**Attualizzazione** (discounting): l'operazione inversa — quanto vale oggi un flusso futuro.

```
PV = FV / (1 + r)^n
```

**Esempio**: €1.000 tra 3 anni, con tasso di sconto 10%:
```
PV = 1.000 / (1.10)^3 = 1.000 / 1.331 = €751
```
→ Ricevere €1.000 tra 3 anni equivale ad avere €751 oggi.

**Il tasso di sconto** (r) rappresenta:
- Il costo del capitale (quanto ti costa finanziare l'investimento)
- Il costo opportunità (il rendimento che potresti ottenere con l'alternativa migliore)
- Il rischio dell'investimento (rischio maggiore → tasso più alto → valore attuale più basso)

---

## NPV — Net Present Value (VAN — Valore Attuale Netto)

La somma di tutti i flussi di cassa futuri attualizzati, meno l'investimento iniziale.

```
NPV = -I₀ + CF₁/(1+r) + CF₂/(1+r)² + ... + CFₙ/(1+r)ⁿ
```

- **I₀** = investimento iniziale (costo oggi, negativo)
- **CF** = cash flow in ogni periodo futuro
- **r** = tasso di sconto

**Regola di decisione**:
- **NPV > 0** → l'investimento crea valore → **vai avanti**
- **NPV < 0** → l'investimento distrugge valore → **non farlo**
- **NPV = 0** → indifferente (rende esattamente quanto il tasso di sconto)

**Confronto tra alternative**: scegli quella con NPV più alto.

### Esempio pratico — feature SaaS

Sviluppo una feature che costa €5.000 oggi e genera €2.000/anno per 4 anni. Tasso di sconto 10%.

```
NPV = -5.000 + 2.000/1.10 + 2.000/1.21 + 2.000/1.331 + 2.000/1.464
    = -5.000 + 1.818 + 1.653 + 1.503 + 1.366
    = -5.000 + 6.340
    = +€1.340
```
→ NPV positivo → vale la pena svilupparla.

---

## IRR — Internal Rate of Return (TIR — Tasso Interno di Rendimento)

Il tasso di sconto che rende NPV = 0. In pratica: il **rendimento effettivo** dell'investimento.

```
0 = -I₀ + CF₁/(1+IRR) + CF₂/(1+IRR)² + ... + CFₙ/(1+IRR)ⁿ
```

IRR si trova per tentativi o con Excel/foglio di calcolo.

**Regola di decisione**:
- **IRR > tasso di sconto (costo del capitale)** → investimento conveniente
- **IRR < tasso di sconto** → non conviene

**Esempio**: se l'IRR di un investimento è 18% e il costo del capitale è 10% → l'investimento rende 8 punti percentuali più del costo → ottimo.

### NPV vs IRR — quando usare cosa

| Situazione | Usa | Perché |
|-----------|-----|--------|
| Confronto tra investimenti di **dimensioni diverse** | **NPV** | IRR non considera la scala dell'investimento |
| Comunicare il rendimento in % | **IRR** | Più intuitivo per chi non conosce il tasso di sconto |
| Investimenti con flussi non convenzionali | **NPV** | IRR può avere soluzioni multiple con flussi negativi intermedi |
| Decisione singola go/no-go | Entrambi | Concordano quasi sempre |

---

## Payback Period

Quanto tempo ci vuole per recuperare l'investimento iniziale.

```
Payback = Investimento iniziale / Flusso di cassa annuo medio
```

**Esempio**: investo €10.000, genero €2.500/anno → payback = 4 anni.

**Variante attualizzata** (Discounted Payback): considera il valore temporale del denaro → tempo per recuperare in valore attuale.

**Limiti**:
- Non considera i flussi **dopo** il payback → ignora la creazione di valore a lungo termine
- Non usa il valore temporale del denaro (versione base)
- È un indicatore di rischio (payback breve = recupero veloce = meno rischio), non di valore

**Quando è utile**: per valutare la liquidità e il rischio di breve termine, non per decidere se un investimento crea valore.

---

## Rendita — flussi periodici costanti

Se l'investimento genera lo **stesso flusso ogni periodo** per sempre (perpetuity) o per n periodi (annuity):

**Rendita perpetua** (flusso CF ogni anno per sempre):
```
PV = CF / r
```

**Rendita annua per n periodi**:
```
PV = CF × [1 - (1+r)^(-n)] / r
```

**Applicato a SaaS**: un cliente che paga €100/mese per sempre con tasso di sconto 1%/mese → LTV = 100/0.01 = €10.000. Questo è esattamente come si calcola il LTV teorico.

---

## Break-even finanziario vs contabile

| | **Break-even contabile** | **Break-even finanziario** |
|---|---|---|
| Cosa copre | Costi fissi e variabili | Costi fissi, variabili + costo del capitale |
| Quando si raggiunge | Prima | Dopo |
| Utilità | Gestione operativa | Valutazione dell'investimento |

Il break-even finanziario dice: a quale punto il progetto ripaga anche il costo del capitale investito.

---

## Sensitivity Analysis

Quando l'NPV è sensibile alle assunzioni (tasso di crescita, churn, pricing), fare una **sensitivity analysis**:

- Scenario pessimistico: cosa succede se la crescita è metà di quella attesa?
- Scenario base: assunzioni centrali
- Scenario ottimistico: cosa succede se le cose vanno meglio del previsto?

Calcola l'NPV in tutti e 3. Se anche nel pessimistico è positivo → investimento robusto. Se dipende molto dallo scenario ottimistico → rischio alto.

---

## Come si applica

**Valutare una feature SaaS**:
- Costo di sviluppo = investimento iniziale
- Aumento di retention o conversione × ARPU = flussi futuri
- Calcola NPV con tasso di sconto 15-20% (startup risk)
- Se NPV > 0 → vale la pena

**Valutare un acquisto di stock**:
- Prezzo di acquisto = investimento
- Prezzo di vendita - costi = cash flow
- Considera il tempo che il capo rimane invenduto (opportunity cost)
- Payback rapido = meno rischio di immobilizzo

**Rispondere agli investitori**:
- "Qual è il ROI del tuo prodotto per i clienti?" → mostrare NPV per il cliente con numeri reali
- "Qual è il tuo IRR come investimento?" → rendimento atteso in % sul capitale investito

**Confrontare due opzioni**:
- "Assumo una persona o automatizzo?" → calcola NPV di entrambe le alternative nello stesso orizzonte temporale → scegli quella con NPV più alto

## Connected to

[[balanced-scorecard-indici-bilancio]] | [[marketplace-saas-financial-model]] | [[marketplace-unit-economics]] | [[microeconomia-mercati-prezzi]]
