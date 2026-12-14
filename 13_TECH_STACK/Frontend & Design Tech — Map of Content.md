---
title: "Frontend & Design Tech — Map of Content"
date: 2026-05-05
status: in-progress
domain: ai
subtopic: claude
topic: "frontend tech"
tags: [ai/claude, moc, design, frontend]
aliases: ["frontend tech moc", "design tools moc"]
related: ["[[Claude Design — Map of Content]]", "[[AI — Map of Content]]"]
---

# MOC: Frontend & Design Tech
*Ultimo aggiornamento: 2026-05-05*

Tool, librerie e tecniche per costruire interfacce, visualizzazioni e pipeline di immagini nel browser. Copre AI design tools, animazioni, WebGL/mappe, e generazione AI di immagini prodotto.

---

## AI Design Tools

- [[figma-make]] — code generation da file Figma (pixel-first). Ha senso solo se esiste già un design system dettagliato in Figma. Per your-use-case: non rilevante ora
- [[google-stitch]] — competitor enterprise di Claude Design, Material Design 3 integrato, ecosistema Firebase/GCP. Per your-use-case: stack incompatibile (Vercel + Claude Code)
- °claude-design — lo strumento principale per your-use-case. Vedi [[Claude Design — Map of Content]] per la copertura completa

### Matrice decisionale rapida

| Scenario | Tool |
|----------|------|
| Zero → prototipo rapido, nessun file Figma | Claude Design |
| Design system Figma consolidato, team designer | Figma Make |
| Ecosistema Google/Firebase, enterprise | Google Stitch |
| Componenti React specifici per produzione | v0 |

## Animation & Component Libraries

- [[web-animation-design-tools]] — mappa completa di librerie animazione (Framer Motion, GSAP, AOS, Lottie, Swiper.js) e component library (shadcn/ui, Aceternity UI, Magic UI). Include stack raccomandato per your-use-case

### Stack minimo your-use-case (2025)

1. **AOS** — scroll animations, 5 min setup
2. **Swiper.js** — carousel prodotti
3. **Lottie** — micro-animazioni icone/loading
4. Se React/Next.js → **Framer Motion** + **shadcn/ui**

## AI Image Generation (your-use-case)

- [[virtual-try-on-vton]] — confronto VTON models (FASHN vs MagicClothing vs Flux img2img). FASHN vince per listing e-commerce: API REST, fidelity garment alta, 1 nodo n8n. Pipeline: model_base pre-prodotta con Flux rawAesthetics → FASHN → foto on-model in Airtable

---

## Da approfondire

- `[ ]` **ComfyUI cloud setup** — MagicClothing su RunPod come alternativa FASHN per volumi alti
- `[ ]` **Spline / Rive** — oggetti 3D e animazioni interattive premium per hero your-use-case
- `[ ]` **GSAP ScrollTrigger** — animazioni editoriali avanzate (fashion-grade) per landing your-use-case
- `[ ]` **FASHN pricing model** — valutare costo per listing su volumi your-use-case reali

## Connessioni con altri topic

- [[Claude Design — Map of Content]] — copertura completa di Claude Design (AI design tool principale)
- [[your-use-case System — Map of Content]] — virtual-try-on-vton si integra nella pipeline W3
- [[marketplace-w3-workflow]] — nodo FASHN nella pipeline di generazione immagini
