---
title: "[BRAND] Photo Prompt Library — On-Model AI"
date: 2026-05-05
status: consolidated
domain: example
topic: "prompt design"
subtopic: brand
tags: [example/brand, ai, fotografia, prompt, your-marketplace]
source: "Design doc 2026-05-05"
source_url: null
related: ["[[photo-psychology-ctr]]", "[[prompt-library-visual]]", "[[marketplace-prompt-engineering]]", "[[virtual-try-on-vton]]", "[[your-marketplace — Map of Content]]"]
flashcards: false
---

## Come usare questa library

Questa library ha due sezioni:

- **Sezione A** — eseguita **una sola volta**: genera le foto modello-base (headless, ambiente autentico). Le salvi in Airtable come asset riutilizzabili.
- **Sezione B** — eseguita **per ogni listing**: scegli l'entry per materiale, usa img2img con la foto reale del capo come input.

**Flusso per listing:**
1. Fotografa il capo (front, luce naturale)
2. Scegli entry materiale in Sezione B
3. Photo 1: img2img [foto capo] + prompt on-model
4. Photo 2: prompt AI pura detail shot
5. Verifica checklist 5 Marcatori di Autenticità
6. Pubblica (2 foto = 4x conversione vs 0 foto)

**Tool supportati:** Nano Banana Pro (default) · GPT-4o Image (alternativa)
**Psicologia incorporata:** [[photo-psychology-ctr]] · [[prompt-library-visual#07-autenticita]]

## SEZIONE A — Model_base Setup (una tantum)

Genera 4-6 foto headless in ambienti autentici. Servono come riferimento estetico per coerenza su tutti i listing. Salva quelle che passano la checklist in Airtable (campo `model_base`).

**Struttura prompt model_base:**
```
[figura headless] + [posa casual non posata] + [ambiente reale] +
[luce naturale direzionale] + [segnali raw/autenticità] + [ottica] + [negative]
```

### M1 — Muro europeo [BRAND] / finestra *(default profilo)*

```
headless person, casual relaxed stance, aged European plaster wall
with visible brick patches, soft natural window light from left,
warm falloff, 35mm film grain, off-center composition rule of thirds,
authentic candid not posed, slight fabric wrinkles visible,
contact shadow on floor, 85mm lens f/2.8
negative: face, head, perfect symmetry, studio lighting, stock photo,
AI smooth, watermark, floating shadows, CGI
```

### M2 — Muro [BRAND] / golden hour *(capi warm-tone, leather, denim)*

```
headless person, relaxed pose, aged plaster wall, warm golden hour
light low angle, long soft shadows, analog color grading, visible
film grain, natural fabric drape, contact shadow
negative: face, head, clinical lighting, perfect symmetry, CGI, watermark
```

### M3 — Outdoor urbano / overcast *(streetwear, bomber, outerwear)*

```
headless person, urban outdoor environment, overcast daylight diffused,
concrete or brick architecture visible, documentary photography style,
candid, 35mm film aesthetic, uneven ambient lighting
negative: face, head, posed fashion shoot, studio, stock photo, AI smooth
```

### M4 — Interno domestico / ambiente vissuto *(massimo proof of possession)*

```
headless person, lived-in interior space, soft ambient room light,
real domestic environment visible, UGC style authentic, natural fabric
wrinkles, off-center framing, contact shadow
negative: face, head, professional backdrop, perfect lighting, stock photo aesthetic
```

### M5 — Appartamento autentico / your-marketplace style *(default nuovo stile [BRAND])*

Ambiente domestico reale con modella visibile. La persona porta il capo, non lo presenta. Mirror selfie come shot primario. Definisce il nuovo standard visivo [BRAND] per your-marketplace.

Caratteristiche ambiente:
- Parete grigio-chiaro con texture organica (non seamless da studio)
- Luce naturale da finestra laterale, soft, leggermente calda — nessun flash
- Modella con capelli scuri lunghi, posa rilassata e naturale
- Styling neutro: bianco semplice o monocolore sotto
- Telefono visibile nel mirror selfie — parte dell'estetica, non errore da nascondere

```
young woman with long dark hair wearing [ITEM], relaxed natural mirror
selfie stance, full body visible, phone visible in mirror reflection.
Background: textured light grey apartment wall — organic surface, not
studio seamless. Natural window light from left, soft diffused, slight
warmth, no flash, gentle shadow on wall. Styling: simple white fitted
top [or neutral base]. True garment proportions, realistic drape.
Photorealistic, natural light photography, sharp focus, high detail.
negative: studio lighting, seamless background, flash, professional
model pose, accessories, plastic fabric, artificial perfection
```

Shot structure per listing completo con M5:
```
SHOT 1 — Mirror selfie, full body, on-model (foto di copertina)
SHOT 2 — Frontale diretto, full body, on-model (no mirror)
SHOT 3 — Retro, on-model
SHOT 4 — Hanger shot, stessa parete grigia
SHOT 5 — Label / detail macro
```

Note d'uso: questo ambiente è il nuovo standard [BRAND] per your-marketplace. La coerenza tra listing (stessa parete, stessa luce, stesso styling neutro) costruisce brand identity senza logo. Fonte: analisi reference seller your-marketplace 2026-05-06 → [[marketplace-apartment-authentic-style]].

### Checklist selezione model_base

Prima di salvare in Airtable — verificare i 5 Marcatori di Autenticità:
- [ ] Ombre coerenti con la sorgente luminosa (non floating)
- [ ] Optical noise / grana visibile (non superficie waxy)
- [ ] Fisica ambientale corretta (prospettiva, scala, riflessi)
- [ ] Nessuna anomalia anatomica
- [ ] Visible labor presente (grinze, texture, contesto reale)

Se un marker fallisce → scarta e rigenera con negative prompt rinforzato.

## SEZIONE B — Per-listing Kit

### B1 — Denim Raw

**Quando usare:** giacche trucker, salopette, overshirt denim non lavato. Indigo saturo, trama rigida visibile.

**Photo 1 — On-model img2img**
Model_base consigliata: M1 o M2

```
[input: foto capo reale front]
headless figure wearing vintage denim jacket, heavyweight 14oz raw
selvedge denim visible weave, indigo saturation preserved, natural
window light from left, muro europeo background, off-center composition,
35mm grain, contact shadow, candid pose
negative: face, perfect symmetry, studio light, AI smooth fabric,
floating shadows, oversaturated indigo, plastic texture
```

**Photo 2 — Detail shot (AI pura)**
```
Heavyweight 14oz selvedge denim, distinct 3x1 left-hand twill weave
visible, indigo fade at stress points, natural wear at collar and cuffs
as feature, raking light at 30 degrees to reveal texture depth, macro
focus, optical noise grain present, contact shadow, warm analog grading
negative: plastic fabric, AI smooth, clinical lighting, unworn perfect look
```

**Check prima di pubblicare:**
- [ ] Trama denim leggibile (non sfumata o plastic)
- [ ] Usura reale visibile nella Photo 2
- [ ] No indigo oversaturato
- [ ] Nessuna anomalia anatomica sulla figura
### B2 — Denim Washed

**Quando usare:** denim con fading naturale, wash vintage, distressed. Colori morbidi, tessuto broken-in.

**Photo 1 — On-model img2img**
Model_base consigliata: M2 (golden hour esalta il fading caldo)

```
[input: foto capo reale front]
headless figure wearing washed vintage denim, natural fade patterns
visible, broken-in soft drape, warm ambient light, authentic environment,
film grain, off-center, contact shadow
negative: face, studio, AI smooth, plastic, perfect unworn look
```

**Photo 2 — Detail shot (AI pura)**
```
Washed vintage denim, natural fade patterns at knees and stress points,
soft broken-in drape, worn character as feature, raking light to reveal
texture variation, optical noise, warm color grading
negative: oversaturated, AI smooth, new unworn look, clinical light
```

**Check prima di pubblicare:**
- [ ] Fading leggibile come feature (non difetto nascosto)
- [ ] No colore artificiale o oversaturato
- [ ] Drape broken-in visibile
### B3 — Cotton Vintage

**Quando usare:** t-shirt vintage, sweatshirt plain, camicie cotone, workwear. Patina da aging visibile.

**Photo 1 — On-model img2img**
Model_base consigliata: M1 o M4

```
[input: foto capo reale front]
headless figure wearing vintage cotton garment, weathered texture visible,
optical noise present, patina from age, natural window light, muro
europeo background, 35mm grain, off-center, candid
negative: face, perfect new cotton, AI smooth, studio light, floating shadows
```

**Photo 2 — Detail shot (AI pura)**
```
Vintage-aged heavy cotton, weathered texture, optical noise, subtle
patina, distressed edges if present, washed-out colors natural,
high detail, raking light to show surface character
negative: new cotton look, AI smooth, oversaturated, clinical light
```

**Check prima di pubblicare:**
- [ ] Patina visibile (non corretta via post-processing)
- [ ] Optical noise presente
- [ ] Colore autentico non "bilanciato al perfetto"

### B4 — Wool / Chunky Knit

**Quando usare:** maglioni, cardigan, beanie, knitwear strutturato. Il yarn-level è il detail critico.

**Photo 1 — On-model img2img**
Model_base consigliata: M1 o M4 (luce calda esalta il volume del knit)

```
[input: foto capo reale front]
headless figure wearing chunky knit wool sweater, yarn-level texture
visible, cozy volume natural, soft diffused daylight from above,
warm interior ambient, 35mm grain, off-center framing
negative: face, plastic texture, AI smooth yarn, studio light, floating shadows
```

**Photo 2 — Detail shot (AI pura)**
```
Chunky cable knit wool, yarn-level detail visible, slight pilling
and loose fibers as feature, ivory or natural color, extreme macro
focus, soft diffused daylight from above, depth in stitch pattern
negative: AI smooth, no pilling visible, perfect synthetic look
```

**Check prima di pubblicare:**
- [ ] Yarn-level visibile (non sfumato)
- [ ] Volume del capo comunicato
- [ ] Pilling mostrato come feature, non nascosto

**Note tool:** NB Pro gestisce yarn-level nativamente. GPT-4o: aggiungere `yarn-level fiber detail` esplicito nel prompt.
### B5 — Leather Full-grain

**Quando usare:** giacche pelle, accessori in pelle piena. La porosity del grain è il segnale di qualità.

**Photo 1 — On-model img2img**
Model_base consigliata: M2 (golden hour rivela la profondità del grain)

```
[input: foto capo reale front]
headless figure wearing vintage leather jacket, full-grain leather
visible grain pattern, natural skin porosity, burnished patina,
Rembrandt lighting pattern soft shadow, muro europeo background,
medium format film aesthetic, off-center
negative: face, plastic leather, AI smooth, synthetic sheen, floating shadows
```

**Photo 2 — Detail shot (AI pura)**
```
Full-grain leather, SSS for natural skin porosity, micro-organic
creases, burnished vintage patina, rim lighting to reveal surface
depth, age-darkened edges as feature, sharp focus 4K, warm grading
negative: plastic texture, synthetic perfect surface, clinical light
```

**Check prima di pubblicare:**
- [ ] Grain porosity leggibile (non plastic)
- [ ] Patina autentica visibile
- [ ] Rim light rivela profondità superficiale
### B6 — Suede

**Quando usare:** giacche scamosciate, stivaletti, accessori suede. Il nap matte è il segnale distintivo.

**Photo 1 — On-model img2img**
Model_base consigliata: M1 (luce laterale diffusa esalta il nap)

```
[input: foto capo reale front]
headless figure wearing suede garment, matte nap texture visible,
soft brushed surface, diffused lateral lighting to emphasize nap
direction, authentic environment, film grain
negative: face, specular highlights, AI smooth, shiny leather look
```

**Photo 2 — Detail shot (AI pura)**
```
Suede leather, matte directional nap texture, soft brushed surface,
diffused lateral lighting emphasizing nap direction, no specular
highlights, natural color, micro texture depth visible
negative: shiny, specular, AI smooth, plastic
```

**Check prima di pubblicare:**
- [ ] Nap direction visibile
- [ ] Nessun riflesso speculare
- [ ] Superficie matte autentica
### B7 — Technical Nylon / Ripstop

**Quando usare:** bomber MA-1, giacche militari nylon, outerwear tecnico. Il micro-grid del ripstop è il detail.

**Photo 1 — On-model img2img**
Model_base consigliata: M3 (outdoor overcast enfatizza il carattere tecnico)

```
[input: foto capo reale front]
headless figure wearing technical nylon jacket, ripstop weave pattern
visible, semi-translucent quality in light areas, micro-grid panels,
outdoor overcast light, urban environment, documentary style, film grain, off-center
negative: face, AI smooth nylon, plastic, CGI render, floating shadows
```

**Photo 2 — Detail shot (AI pura)**
```
Technical ripstop nylon, semi-translucent quality, micro-grid pattern
visible under light, softbox to emphasize functional sheen, structured
panel seams visible, hardware detail (zip, velcro, patches) sharp focus
negative: AI smooth, plastic, blurry seams
```

**Check prima di pubblicare:**
- [ ] Micro-grid ripstop visibile
- [ ] Hardware (zip, velcro) leggibile
- [ ] No plastic sheen artificiale

### B8 — Fleece / Sweatshirt

**Quando usare:** fleece vintage, felpe, hoodies, pile militare. Il pile texture è il segnale di comfort.

**Photo 1 — On-model img2img**
Model_base consigliata: M1 o M4

```
[input: foto capo reale front]
headless figure wearing vintage fleece or sweatshirt, soft pile texture
visible, natural drape, warm interior light, lived-in environment,
35mm grain, candid off-center pose
negative: face, AI smooth, studio light, perfect new look
```

**Photo 2 — Detail shot (AI pura)**
```
Vintage fleece pile texture, soft surface with slight pilling as feature,
warm color natural, macro focus on texture surface, diffused overhead light,
optical noise present
negative: AI smooth, new look, clinical light
```

**Check prima di pubblicare:**
- [ ] Pile texture visibile
- [ ] Pilling mostrato come feature
- [ ] Warmth comunicato visivamente

### B9 — Military / Heavy Canvas

**Quando usare:** surplus militare, field jacket, cargo, canvas workwear. Il weave pesante e l'aging sono i selling point.

**Photo 1 — On-model img2img**
Model_base consigliata: M3 (outdoor overcast è il contesto naturale del militare)

```
[input: foto capo reale front]
headless figure wearing vintage military surplus jacket, heavy canvas
or ripstop fabric, faded olive or khaki color authentic, visible wear
as feature, outdoor urban environment, overcast light, documentary
photography style, 35mm film, off-center
negative: face, new unworn military, AI smooth, studio light
```

**Photo 2 — Detail shot (AI pura)**
```
Heavy military canvas, distinct warp-weft weave under raking light,
faded authentic color, hardware detail (buttons, epaulettes, patches)
sharp focus, wear at stress points as feature, period-correct aging
negative: new uniform look, AI smooth, oversaturated olive
```

**Check prima di pubblicare:**
- [ ] Weave canvas visibile
- [ ] Hardware (bottoni, patch) leggibile
- [ ] Fading autentico (non artificiale)

## Negative Prompt Universale

Da includere come base minima in ogni generazione:

```
oversaturated colors, plastic texture, waxy surface, clinical perfect
lighting, absolute symmetry, AI-smooth fabric, CGI render, stock photo
look, floating object, blurry edges, distorted weave, mismatched seams,
watermark, text overlay, extra limbs, deformed fingers, face visible,
mannequin, ghost mannequin effect, white studio background
```

## Note Tool — NB Pro vs GPT-4o Image

| Contesto | Nano Banana Pro | GPT-4o Image |
|----------|----------------|--------------|
| Yarn-level knitwear | Ottimo (fashion-trained) | Aggiungere `yarn-level fiber detail` esplicito |
| Istruzioni composizione | Interpreta liberamente | Segue più letteralmente |
| Img2img fidelity capo | Media-alta | Media |
| Negative prompt | Efficace | Meno affidabile — preferire istruzioni positive |
| **Default consigliato** | ✅ | Alternativa per prompt molto specifici |

## Checklist 5 Marcatori di Autenticità

Da applicare su ogni output prima di pubblicare.
Fonte: [[photo-psychology-ctr#anti-perfezionismo]]

- [ ] **Coerenza ombre** — ancorate fisicamente alla sorgente luminosa, non floating
- [ ] **Optical noise / grana** — texture visibile, nessuna superficie waxy o AI-smooth
- [ ] **Fisica ambientale** — prospettiva, scala e riflessi fisicamente plausibili
- [ ] **Scala umana** — nessuna anomalia anatomica sulla figura
- [ ] **Visible labor** — grinze naturali, patina, contesto reale presente

Se un marker fallisce → scarta e rigenera con negative prompt rinforzato.

## Connected to

[[photo-psychology-ctr]] | [[prompt-library-visual]] | [[marketplace-prompt-engineering]] | [[virtual-try-on-vton]] | [[copywriting-psychology-c2c]] | [[your-marketplace — Map of Content]]
