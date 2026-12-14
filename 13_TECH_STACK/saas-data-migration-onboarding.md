---
title: "SaaS — Data Migration e Onboarding Operativo Cliente"
date: 2026-05-05
status: in-progress
domain: saas
subtopic: ops
topic: "SaaS building"
tags: [saas/ops, business, example, onboarding, nuovo]
source: "Marco Ferrante — gap detection pillar mancanti"
source_url: ""
aliases: ["data migration saas", "onboarding cliente saas", "migrazione inventory", "import SKU"]
related: ["[[marketplace-saas-icp]]", "[[marketplace-saas-architecture]]", "[[saas-infrastructure-as-code]]", "[[saas-support-customer-success]]"]
flashcards: false
---

# SaaS — Data Migration e Onboarding Operativo Cliente

## Concetto

La migrazione dell'inventory esistente è il momento in cui il cliente decide se your-use-case SaaS è un sistema che funziona davvero o un'altra promessa. Non è un problema tecnico — è un problema di esperienza. I clienti ICP (150-600 SKU attivi, 2+ piattaforme) arrivano con dati disomogenei: export CSV di your-marketplace, fogli Excel personali, foto in cartelle Drive non strutturate. Il processo di import deve essere definito, prezzato e comunicato prima della firma — non scoperto durante l'onboarding.

## Perché è importante

Le 3 domande aperte nella nota ICP non hanno ancora una risposta. Senza risponderle, non puoi fare un'offerta commerciale completa. Ogni prospect chiederà "e il mio inventory esistente?" — se non hai la risposta pronta, il deal si raffredda.

## Come si applica

### I formati che arrivano dai clienti ICP

| Fonte | Formato | Dati disponibili | Gap tipici |
|---|---|---|---|
| your-marketplace export | CSV via "Scarica i miei dati" | Titolo, prezzo, categoria, foto URL | Foto spesso già scadute (your-marketplace le rimuove), nessuna taglia standardizzata |
| your-auction-site export | CSV da seller dashboard | Titolo, categoria, prezzo riserva, stato asta | Nessuna foto esportata — solo link a listing |
| Excel personale | .xlsx non standardizzato | Variabile: codice interno, prezzo acquisto, note | Struttura unica per ogni cliente, non importabile direttamente |
| Foto in Drive | Cartelle con nomi non strutturati | File immagine grezze | Nessuna associazione SKU→foto, nomi file casuali |
| Memoria del venditore | Nessun file | Solo conoscenza tacita | Nessuna migrazione possibile — solo nuovi SKU |

### Modello di migrazione — 3 tier

**Tier 1 — Self-service (incluso in tutti i piani)**
- Il cliente carica i nuovi SKU da zero nel sistema your-use-case
- Nessuna migrazione dell'inventory esistente
- Adatto a: chi vuole partire pulito, chi ha <50 SKU attivi, chi vuole testare senza rischio
- Messaggio: *"Da domani, ogni nuovo capo entra nativamente nel sistema. L'inventory esistente resta dove è — lo migri quando vuoi, al tuo ritmo."*

**Tier 2 — Guided migration (fee una tantum €150-300)**
- [USER] o operatore your-use-case importa il CSV your-marketplace/your-auction-site
- Il cliente prepara il file secondo il template fornito
- Tempo stimato: 2-4 giorni lavorativi per 400 SKU
- Incluso in Growth e Pro per i primi 200 SKU, a pagamento oltre
- Adatto a: clienti che vogliono partire con tutto il catalogo subito

**Tier 3 — Full migration service (fee una tantum €400-800)**
- your-use-case gestisce tutta la migrazione: raccoglie i file grezzi, li standardizza, li importa
- Include anche la ri-categorizzazione AI dei capi esistenti
- Tempo stimato: 1-2 settimane per 400 SKU
- Solo per piani Pro e sopra
- Adatto a: clienti Enterprise con inventory complessi o disorganizzati

**Perché la migrazione come servizio a pagamento ha senso:**
- Copre il costo reale del lavoro (2-4h per 400 SKU non è gratis)
- Qualifica il cliente: chi paga per la migrazione è serio, non sta solo "provando"
- Crea switching cost positivo: dopo la migrazione, il cliente ha tutto dentro your-use-case

### Template CSV di importazione — standard your-use-case

```csv
sku_code,title,brand,category,size,color,condition,purchase_price,target_price,platform_marketplace,platform_auction,notes
DT-001,Giacca Levi's 501 vintage,Levi's,Giacche,L,Blu denim,Very Good,15,85,true,false,Bottoni originali
DT-002,Maglione Kenzo anni 90,Kenzo,Maglie,M,Verde,Good,40,180,false,true,Etichetta vintage intatta
```

Campi obbligatori: `sku_code`, `title`, `category`, `condition`
Campi opzionali: tutto il resto (la AI integra le informazioni mancanti)

**Istruzioni al cliente:**
1. Scarica il template CSV da `/onboarding/template.csv`
2. Compila con il tuo inventory (un capo per riga)
3. Carica il CSV nella dashboard (sezione "Importa inventory")
4. Il sistema importa i dati in <5 minuti
5. Le foto vanno caricate separatamente (upload batch dalla dashboard)

### Processo di onboarding step-by-step (prime 48h)

```
T+0  → Stripe invoice.paid → provisioning automatico (account, Airtable base, R2)
T+0  → Email automatica: "Il tuo account è pronto"
       Contenuto: link dashboard, video onboarding 5min, link template CSV

T+1  → Check-in manuale [USER]: "Hai provato a fare il primo SKU?"
       Se risponde "sì" → incoraggia e chiedi feedback
       Se risponde "no" → offri 30min di call per walkthrough

T+2  → Se il cliente ha scelto Guided Migration:
       Email: "Inviaci il tuo CSV entro domani per iniziare la migrazione"
       Template allegato, istruzioni chiare, deadline esplicita

T+3-6 → Migrazione in corso (se Tier 2/3):
       Update giornaliero al cliente: "Processati 120/400 SKU"

T+7  → Primo review: quanti SKU processati, prime impressioni, blockers
```

### Domande aperte dalla nota ICP — ora risposta

**1. Chi esegue la migrazione e in quanto tempo per un cliente medio (400 SKU)?**
- Self-service: il cliente in autonomia, 1-2 ore per compilare il CSV
- Guided: [USER] o operatore your-use-case, 2-4 giorni lavorativi
- Full: 1-2 settimane

**2. È inclusa nel piano o è un servizio separato?**
- Primi 200 SKU inclusi in Growth e Pro (vedi Tier 2)
- Oltre 200 SKU: €0.50-1.00 per SKU aggiuntivo
- Full migration: fee fissa €400-800 (negoziabile per clienti Pro annuali)

**3. I dati arrivano in formati disomogenei — il processo è standard o case-by-case?**
- Standard per: CSV your-marketplace, CSV your-auction-site, il template your-use-case
- Case-by-case per: Excel personalizzati, Google Sheet non strutturati
- Regola: se il formato non è supportato nativamente → il cliente usa il template your-use-case come base

### Red flags durante l'onboarding

Segnali che il cliente sta per churnarsi nella prima settimana:
- Non ha aperto la dashboard dopo 48h dall'attivazione
- Ha scaricato il template CSV ma non l'ha restituito entro 3 giorni
- Fa domande che indicano aspettative non allineate ("ma fa anche X?" dove X non era nel prodotto)
- Non risponde ai check-in di [USER]

**Azione immediata:** call telefonica diretta, non email. La conversazione vocale risolve in 10 minuti quello che 5 email non risolvono.

## Connected to
[[marketplace-saas-icp]] | [[saas-infrastructure-as-code]] | [[saas-support-customer-success]] | [[marketplace-saas-architecture]] | [[saas-legal-compliance]]

## Flashcard
Q: Quali sono i 3 tier di migrazione per your-use-case SaaS e quando si applica ciascuno?
A: {{Tier 1 = Self-service (incluso, solo nuovi SKU da zero). Tier 2 = Guided migration (€150-300 una tantum, [USER] importa il CSV, 2-4 giorni per 400 SKU — incluso per i primi 200 SKU su Growth/Pro). Tier 3 = Full migration service (€400-800, your-use-case gestisce tutto, 1-2 settimane).}}

Q: Qual è il red flag più importante nelle prime 48h di onboarding di un cliente your-use-case SaaS?
A: {{Il cliente non ha aperto la dashboard dopo 48h dall'attivazione. Azione: call telefonica diretta (non email). La mancata attivazione nei primi 2 giorni è il predittore più forte di churn entro il primo mese.}}
