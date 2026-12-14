---
title: "[BRAND] — Prompt Engineering per Foto AI"
date: 2026-04-29
status: in-progress
domain: example
topic: "prompt design"
subtopic: brand
tags: [example/brand, ai, fotografia, prompt, gemini]
source: "NotebookLM (54 fonti validate)"
source_url: null
related: ["[[prompt-library-visual]]", "[[photo-psychology-ctr]]", "[[marketplace-ai-prompting]]"]
flashcards: false
---

## Concetto

Guida tecnica operativa al prompt engineering per la generazione di foto prodotto AI in [BRAND]. Complementare a [[prompt-library-visual]] (vocabolario ingredienti) e [[photo-psychology-ctr]] (perché funzionano). Questo documento risponde alla domanda: *come si scrive il prompt, concretamente*.

Focus: Nano Banana Pro / Gemini / FLUX.2 per due profili visivi [BRAND] — editorial wall e catalog white.

---

## 1. Formula struttura prompt (sequenza operativa) {#formula}

I modelli AI processano le informazioni con peso decrescente: i termini iniziali ancorano il soggetto, quelli finali definiscono la finitura tecnica. Rispettare l'ordine è critico.

```
[Soggetto] + [Materiale/PBR] + [Color Palette HEX] + 
[Illuminazione] + [Camera/Ottica] + [Sfondo/Contesto] + 
[Negative Prompt] + [Compliance/Risoluzione]
```

**Esempio completo — profilo [BRAND] editorial:**
```
Vintage MA-1 bomber jacket on matte black tailoring mannequin,
heavyweight nylon ripstop with visible diagonal weave, faded olive
color (#4A5240), natural window light from left with soft shadows,
85mm lens f/2.8 slight depth of field, aged European plaster wall
background with visible brick patches,
negative: plastic texture, perfect symmetry, clinical lighting, floating shadows, watermark,
high resolution sharp focus
```

**Esempio completo — profilo your-profile catalog:**
```
Vintage bomber jacket, ghost mannequin effect, full-grain nylon
PBR normal maps visible, accurate olive color (#4A5240), studio
softbox even lighting, contact shadow on surface, white seamless
background RGB 255,255,255,
negative: uneven lighting, wrinkles, grain, distorted, watermark,
4K resolution
```

---

## 2. PBR vocabulary — termini tecnici per texture realistiche {#pbr}

Il linguaggio PBR (Physically Based Rendering) forza l'AI a simulare come la luce interagisce fisicamente con il materiale — non solo il colore, ma la micro-struttura.

| Termine PBR | Cosa fa nel prompt | Quando usarlo |
|-------------|-------------------|---------------|
| **Normal Map** | Definisce micro-trama superficiale (trama twill, pori pelle) | Sempre su tessuti strutturati |
| **Displacement Map** | Crea variazioni di altezza reali (pieghe, fibre sporgenti) | Knit, denim distressed, bordi sfrangiati |
| **Roughness Map** | Governa dispersione luce (opaco vs speculare) | Distinguere cotone/pelle/seta |
| **SSS (Subsurface Scattering)** | Luce che penetra la fibra — glow naturale | Seta, chiffon, organza, pelle sottile |
| **Yarn-level physics** | Calcola attrito, peso e drape filato per filato | Chunky knit, jacquard, maglia grossa |

**Come usarli nel prompt:**
- Non scrivere "seta lucida" — scrivi "silk with subsurface scattering, light penetrating fibers, fluid drape with shear resistance simulation"
- Non scrivere "denim" — scrivi "3x1 left-hand twill weave, indigo dye saturation, displacement map for seam relief"

---

## 3. Prompt specifici per materiali [BRAND] {#materiali}

### Denim — raw / washed
```
Heavyweight 14oz raw selvedge denim, distinct 3x1 left-hand twill weave,
indigo dye saturation, high contrast at tobacco-colored seams,
macro focus on fiber texture, raking light at 30 degrees
```
→ Per denim washed: aggiungi `natural fade patterns, worn areas at stress points, soft broken-in drape`

### Wool / Chunky Knit
```
Chunky cable knit wool, yarn-level detail, visible pilling and loose fibers,
ivory color, extreme macro focus, soft diffused daylight from above
```
→ La keyword `yarn-level` attiva la simulazione fisica del punto — non ometterla

### Leather — full-grain / vintage
```
Full-grain leather, SSS for natural skin porosity, micro-organic creases,
burnished patina, rim lighting to reveal Normal Map surface depth,
sharp focus 4K
```
→ Aggiungi `weathered grain, age-darkened edges` per effetto vintage

### Suede
```
Suede leather, matte directional nap texture, soft brushed surface,
diffused lateral lighting to emphasize nap direction, no specular highlights
```

### Technical Nylon / Ripstop
```
Technical ripstop nylon, semi-translucent quality, micro-grid pattern visible,
softbox lighting to emphasize synthetic sheen, sharp edges, structured panels
```

### Vintage Cotton — aging autentico
```
Vintage-aged heavy cotton, weathered texture, optical noise, subtle patina,
distressed edges, washed-out charcoal color HEX #36454F, high detail
displacement map
```
→ Il termine `optical noise` è chiave — rompe la perfezione AI rendendo il capo autentico

### Velvet — distressed
```
Distressed velvet, uneven specular maps, deep displacement folds,
chiaroscuro lighting to reveal nap texture, Rembrandt lighting pattern
```

---

## 4. Parametri ottici come prompt {#ottica}

Specificare ottica fisica costringe l'AI a emulare il comportamento reale delle lenti — bypassa i dataset stock predefiniti.

| Parametro | Effetto | Quando usare |
|-----------|---------|-------------|
| `85mm lens f/1.8` | Compressione prospettica, bokeh naturale | Portrait mannequin, focus capo |
| `50mm lens` | Proporzioni neutre, no distorsione | Packshot catalog |
| `35mm film aesthetic` | Grana analogica, aloni organici | Profilo [BRAND] editorial |
| `medium format film` | Dettaglio altissimo, rendering skin-like | Pezzi premium, leather |
| `shallow depth of field` | Background sfocato, soggetto isolato | Feed mobile, pattern interrupt |
| `chromatic aberration 0.02` | Leggera aberrazione cromatica analogica | Anti-AI signal sottile |
| `macro lens` | Texture estrema, fibra visibile | Detail shots materiale |

---

## 5. Illuminazione per profilo {#illuminazione}

| Setup | Prompt phrase | Profilo | Effetto psicologico |
|-------|--------------|---------|-------------------|
| **Natural Window** | `soft natural window lighting from left, warm falloff` | [BRAND] editorial | Autenticità, anti-AI |
| **Rembrandt** | `Rembrandt lighting pattern, soft shadow right side, chiaroscuro` | [BRAND] luxury pieces | Profondità, lusso percepito |
| **Golden Hour** | `warm golden hour light, low angle, long soft shadows` | [BRAND] lifestyle | Aspirazionale, storytelling |
| **Studio Softbox** | `professional e-commerce softbox, even lighting, no harsh shadows` | your-profile | Cognitive fluency, catalog |
| **Rim Light** | `rim lighting for silhouette separation, product stacks against background` | Capi scuri su sfondo scuro | Figura/sfondo Gestalt |
| **Three-Point** | `key light 45°, soft fill, rim lighting, contact shadows` | Universal quality standard | Tridimensionalità |

**Regola grounding:**
Sempre specificare `soft contact shadow on surface below product` — l'ombra di contatto ancora il prodotto alla realtà fisica. Senza: floating effect → segnale AI → diffidenza.

---

## 6. Negative prompt protocol {#negative}

Lista da includere in ogni generazione. Controlla cosa il modello NON deve produrre.

**Versione base (sempre attivo):**
```
oversaturated colors, plastic texture, waxy skin, clinical lighting,
perfect symmetry, floating shadows, blurry, distorted, watermark,
extra objects, low resolution, deformed limbs, anatomical artifacts
```

**Versione estesa (per capi vintage/secondhand):**
```
oversaturated colors, plastic texture, waxy surface, clinical perfect lighting,
absolute symmetry, AI-smooth fabric, cartoon, CGI render, stock photo look,
floating object, blurry edges, distorted weave, mismatched seams,
watermark, text overlay, extra limbs, deformed fingers
```

**3 errori critici da evitare:**
1. **UV scale incoerenti** — trama denim sproporzionata vs bottoni/asole → aggiungere `coherent texture scale, proportional weave to garment details`
2. **Illuminazione piatta** — luce troppo frontale annulla la Normal Map, uccide la texture → sempre specificare angolazione e direzione della luce
3. **Eccesso post-processing** — smoothing che distrugge yarn-level detail → aggiungere `preserve fabric grain, no AI smoothing, retain optical noise`

---

## 7. Multi-Reference System {#multi-reference}

Per garantire coerenza su centinaia di SKU — separa i layer creativi in 3 immagini di riferimento distinte:

```
Reference A → [Subject/Pose]: struttura manichino, posizione capo
Reference B → [Style/Aesthetic]: estetica brand (muro [BRAND], luce editoriale)
Reference C → [Lighting Mood]: configurazione luci specifica
```

**Applicazione [BRAND]:**
- Reference B = foto del muro europeo [BRAND] → coerenza sfondo garantita senza ridescrivere ogni volta
- Reference C = lighting reference per la sessione → uniformità luce su tutti i pezzi del batch

**Iterazione sistematica:** cambia **una sola variabile** per turno. Modificare solo la luce mentre mantieni soggetto e stile fissi = isolamento dell'effetto → A/B test di fatto.

---

## 8. Modelli AI — quando usare quale {#modelli}

| Modello | Punto di forza | Quando usare per [BRAND] |
|---------|---------------|--------------------------|
| **Nano Banana Pro** | Fashion-trained, [BRAND] W3 nativo | Default per tutto il workflow |
| **FLUX.2 / Luna Ultra** | Coerenza materica, fedeltà prompt | Pezzi premium, leather, seta |
| **RealVisXL** | Skin/fabric realism, evita plastic look | Foto con presenza umana |
| **Midjourney** | Stilizzazione, texture, campagne editoriali | Moodboard, campagne marketing |
| **DALL-E 3** | Precisione prompt, layout complessi | Quando fedeltà istruzioni è prioritaria |
| **Rawshot.ai** | Click-driven UI, no prompt, vintage-specific | Produzione batch senza expertise prompting |

---

## 9. Analog Color Grading vocabulary {#colore}

Usare terminologia fotografica analogica bypassa i dataset stock e attiva estetiche cinematografiche:

- `muted earth tones, warm sunset glow, faded vintage colors` → vintage authentic
- `desaturated highlights, analog color grading` → anti-AI aesthetic
- `washed-out [color] HEX #XXXXXX` → colore accurato + aging effect
- `film photography color science` → look analogico sistematico
- `cross-processed film` → effetto vintage specifico anni '90

**Regola pratica:** se il colore del capo è difficile da descrivere, specificare sempre il codice HEX esatto + `accurate color, no color drift, true-to-life saturation`.

---

## 10. Checklist pre-generazione {#checklist}

Prima di mandare il prompt:

- [ ] Soggetto specificato con dettagli materici (non solo tipo capo)
- [ ] Almeno un termine PBR (Normal Map, SSS, Displacement, Roughness)
- [ ] Codice HEX per colore dominante
- [ ] Setup luce con direzione esplicita + contact shadow
- [ ] Parametro ottico (lens mm o film aesthetic)
- [ ] Sfondo corretto per profilo (muro europeo vs RGB 255,255,255)
- [ ] Negative prompt attivo (almeno versione base)
- [ ] Risoluzione specificata (4K o high resolution)

---

## Connected to

[[prompt-library-visual]] | [[photo-psychology-ctr]] | [[marketplace-ai-prompting]] | [[your-marketplace — Map of Content]]
