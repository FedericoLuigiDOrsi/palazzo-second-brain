---
title: "Web Security per siti statici su Vercel"
date: 2026-05-08
status: in-progress
domain: saas
subtopic: architettura
topic: "web security"
tags: [saas/architettura, vercel, security, nuovo]
source: "Sessione Second Brain 2026-05-08"
source_url: ""
aliases: ["security headers", "CSP", "vercel.json security", "sicurezza landing page", "X-Frame-Options"]
related: ["[[client-site]]", "[[saas-rate-limiting]]", "[[saas-rls-postgres]]"]
flashcards: false
---

# Web Security per siti statici su Vercel

## Concetto

Il codice frontend di un sito (HTML, CSS, JS) **non si può proteggere dalla copia**: il browser deve scaricarlo per eseguirlo. Chiunque apra DevTools (F12) lo vede tutto. È una limitazione fisica del web, non un problema risolvibile.

**Analogia — il muro di vetro:** il sito è una vetrina. Se è in vetrina, è visibile. Quello che proteggi non è il vetro, è ciò che succede dentro il negozio (transazioni, dati, comportamento) e impedire a estranei di travestirsi da te (clickjacking, XSS).

Tre categorie distinte di "sicurezza":

1. **Connessione** → HTTPS (Vercel lo fa automaticamente)
2. **Comportamento del sito** → HTTP Security Headers (configurazione manuale via `vercel.json`)
3. **API/endpoint** → rate limiting, validazione input (solo se hai form o backend)

## Perché è importante

Anche una landing solo "vetrina" ha superficie d'attacco reale:
- **Clickjacking**: qualcuno mette il tuo sito in un `<iframe>` su un sito phishing per ingannare i tuoi utenti
- **Hotlinking**: altri siti caricano le tue immagini consumando il tuo bandwidth Vercel
- **XSS**: se hai anche un solo form (newsletter, contatti), input non validato = porta aperta
- **Bot scraping**: scraper automatici copiano contenuti, immagini, prezzi

I security headers risolvono la maggior parte di questi rischi con 5 righe di config.

## Come si applica

### Step 1 — `vercel.json` con i 5 header essenziali

Crea `vercel.json` nella root del progetto:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        { "key": "Content-Security-Policy", "value": "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline'" }
      ]
    }
  ]
}
```

| Header | Cosa fa | Rischio bloccato |
|--------|---------|------------------|
| `X-Frame-Options: DENY` | Vieta iframe del tuo sito | Clickjacking |
| `X-Content-Type-Options: nosniff` | Browser non indovina tipo file | XSS via MIME confusion |
| `Referrer-Policy` | Limita info inviate a siti terzi | Privacy leak |
| `Permissions-Policy` | Blocca webcam/mic/GPS | Abuso permessi browser |
| `Content-Security-Policy` | Whitelist di domini caricabili | XSS, code injection |

**Test post-deploy:** vai su [securityheaders.com](https://securityheaders.com), inserisci l'URL, verifica grade (target: A o A+).

### Step 2 — Cosa Vercel fa già da solo

- HTTPS automatico (certificato Let's Encrypt rinnovato auto)
- DDoS protection a livello edge network
- Password protection per deploy preview (gratis su Pro)
- Vercel Firewall con rate limiting + country blocking (Pro/Enterprise)

### Step 3 — Se hai form/API

Per qualunque endpoint che riceve input:
- **Rate limiting**: vedi [[saas-rate-limiting]] (Upstash Redis + token bucket)
- **Validazione input**: schema validation (Zod) prima di processare
- **CAPTCHA**: hCaptcha o Turnstile su form pubblici (newsletter, contatti)

### Anti-copia "codice" — cosa puoi e non puoi fare

| Azione | Effettivo? | Note |
|--------|-----------|------|
| Disabilitare click destro | ❌ No | Bypass con F12, security theater |
| Minificazione | ✅ Già automatica | Next.js/Vite la fanno in build |
| JS obfuscation | ⚠️ Parziale | Rallenta reverse engineering, non lo blocca |
| CSS modules con hash | ✅ Sì | Class name `a1b2c3` invece di `hero-title` |
| Watermark immagini | ✅ Sì | Solo per asset originali (foto prodotto) |
| DMCA takedown | ✅ Reattivo | Se qualcuno copia, segnali a hosting + Google |

**Verità pratica:** un competitor motivato copia comunque. La vera difesa è velocità di iterazione, non muri tecnici.

## Connected to

[[client-site]] | [[saas-rate-limiting]] | [[saas-rls-postgres]]

## Flashcard

Q: Perché non si può "proteggere il codice" di un sito frontend?
A: {{Il browser deve scaricarlo per eseguirlo — è una limitazione fisica del web, non un bug risolvibile}}

Q: Cosa fa l'header `X-Frame-Options: DENY`?
A: {{Impedisce che il sito sia caricato dentro un `<iframe>` di un altro dominio — blocca il clickjacking}}

Q: Quali 5 header di sicurezza dovrebbero stare in ogni `vercel.json`?
A: {{X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Content-Security-Policy}}

Q: A cosa serve la Content-Security-Policy (CSP)?
A: {{È una whitelist: dice al browser da quali domini è autorizzato a caricare script, immagini, stili — blocca code injection da fonti non previste}}

Q: Quali protezioni Vercel include automaticamente senza configurazione?
A: {{HTTPS automatico (Let's Encrypt), DDoS protection a livello edge, password protection sui deploy preview}}
