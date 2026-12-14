---
title: "Security and Privacy — README"
date: 2026-05-11
status: consolidated
domain: ai
topic: "security privacy"
tags: [ai/agents, security, privacy, compliance]
source: "Second Brain Framework"
flashcards: false
---

# Security and Privacy

This folder covers security patterns, privacy considerations, and compliance notes relevant to running an AI-augmented knowledge system.

---

## Files

| File | Content |
|---|---|
| `web-security-vercel.md` | Web security patterns for Vercel deployments — CSP, rate limiting, auth |
| `saas-legal-compliance.md` | Legal and compliance considerations for SaaS: GDPR, data residency, ToS |
| `README.md` (this file) | Overview and navigation |

---

## Privacy in the context of this framework

The Second Brain Framework involves AI assistants with read/write access to your vault. This creates specific privacy surface:

### What stays local

By design, this framework keeps sensitive content local:
- `PRIVATE_EXCLUDED/` is gitignored — never committed to shared repositories
- `soul.md` (your psychological profile) lives in `PRIVATE_EXCLUDED/`
- Personal notes, client work, and private research live in `PRIVATE_EXCLUDED/`
- `.obsidian/workspace.json` is gitignored (contains your window state and recent files)

### What the AI sees

An AI assistant with vault access sees everything in the vault folder except gitignored files. Consider:
- Never put credentials, API keys, or tokens in Markdown notes
- Use environment variables or a password manager for secrets
- Webhook URLs and service credentials belong in `.env` files, not vault notes

### What leaves your machine

When you use cloud AI APIs (Claude API, OpenAI API, NotebookLM), the content you send in prompts and tool calls leaves your machine and is processed on their servers. Review each provider's data handling policies:
- Anthropic: [anthropic.com/privacy](https://anthropic.com/privacy)
- OpenAI: [openai.com/privacy](https://openai.com/privacy)
- Google NotebookLM: [policies.google.com](https://policies.google.com)

### Recommendations

1. Keep your `soul.md` in `PRIVATE_EXCLUDED/` — it contains your psychological profile
2. Do not paste credentials or API keys into chat sessions
3. If working with client data, keep those notes in `PRIVATE_EXCLUDED/`
4. Review your AI provider's data retention policy before sending sensitive business data
5. For sensitive research, consider running a local model (Ollama, LM Studio) instead of cloud APIs

---

## Vault sanitization

If you want to distribute your vault (like this framework was distributed from a production vault), see `_PHASE_REPORTS/` for the sanitization process used:
- Phase 1: classification (what to keep, anonymize, transform, remove)
- Phase 2: sanitization (regex-based anonymization with Python)
- Phase 3: reorganization (enterprise folder structure)
- Phase 4: documentation (this folder and the rest of the framework docs)
