# Big-AGI Open

[![License: MIT](https://img.shields.io/badge/License-MIT-A8E6CF?style=flat-square&labelColor=000)](https://opensource.org/licenses/MIT)
[![Docker](https://img.shields.io/badge/Self--Host-Docker-blue?style=flat-square&logo=docker&logoColor=white&labelColor=000)](https://github.com/enricoros/big-AGI/pkgs/container/big-agi)
[![Discord](https://img.shields.io/discord/1098796266906980422?style=flat-square&label=Discord&logo=discord&logoColor=white&labelColor=000)](https://discord.gg/MkH4qj2Jp9)

The open-source foundation of [Big-AGI](https://big-agi.com), a multi-model AI workspace. Chat with 500+ models from 20+ providers, and compare or fuse their answers with **Beam**. Bring your own API keys. Chats stay in your browser.

Current version: **2.1.3** · [Release notes](https://big-agi.com/changes) · [Docs](docs/README.md)

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Scripts](#scripts)
- [Architecture](#architecture)
- [Supported vendors](#supported-vendors)
- [Editions](#editions)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Beam**: send one prompt to N models in parallel (scatter), then merge the results with a fusion method (gather). Reduces hallucinations.
- **Multi-model, no lock-in**: every vendor sits behind one protocol layer (AIX). Any OpenAI-compatible endpoint is auto-detected.
- **Local-first**: chats are stored in IndexedDB. Your keys are held client-side, or set on the server via env vars.
- **Direct browser calls**: where CORS allows, the browser talks to the vendor directly.
- **Personas, multi-pane chats, attachments, diagrams, voice (TTS/STT), image generation, web search with citations, and request inspection.**

## Quick start

### Requirements

- Node.js `^22`, `^24` or `^26`
- npm

### Run locally

```bash
git clone https://github.com/enricoros/big-AGI.git
cd big-AGI
npm install        # also runs `prisma generate`
npm run dev        # http://localhost:3000
```

Open the app, go to the Models setup, and add at least one API key.

### Self-host

- **Docker**: image at [ghcr.io/enricoros/big-agi](https://github.com/enricoros/big-AGI/pkgs/container/big-agi)
- **Vercel**: [one-click deploy](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fenricoros%2Fbig-AGI)
- Full guide: [docs/installation.md](docs/installation.md)

## Configuration

Server-side keys and options are optional and can be overridden in the UI. Set them as environment variables (for example in `.env.local`), such as `OPENAI_API_KEY`.

Full list: [docs/environment-variables.md](docs/environment-variables.md).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run tscheck` | Type-check all projects |
| `npm run lint` | ESLint |
| `npm run db:push` | Push the Prisma schema |
| `npm run db:studio` | Open Prisma Studio |

## Architecture

Next.js 15 (Pages Router for pages, App Router for API routes), React 18, Material-UI Joy, Zustand, tRPC + TanStack Query.

| Path | Contents |
|---|---|
| `pages/` | Thin page entries |
| `app/api/` | API routes, delegating to `src/server/` |
| `src/apps/` | Self-contained feature apps (`App*.tsx`) |
| `src/modules/` | Business logic: `aix/` (AI streaming), `beam/`, `blocks/`, `llms/` |
| `src/common/` | Shared infrastructure, stores, layout |
| `src/server/` | tRPC routers (Edge for AI, Node for data ops) |
| `kb/` | Knowledge base, start at `kb/KB.md` |

Chat flow: `Composer` → `DMessage` → `ConversationHandler` → AIX request → `ContentReassembler` → UI → IndexedDB.

## Supported vendors

| Category | Providers |
|---|---|
| Local / open servers | LocalAI, Ollama, LM Studio |
| Multimodal | Anthropic, AWS Bedrock, Azure OpenAI, Google Gemini, Meta AI, OpenAI |
| LLM services | Alibaba, DeepSeek, Groq, Mistral, Moonshot, NVIDIA NIM, OpenRouter, Perplexity, Together AI, xAI, Z.ai |
| Custom | Any OpenAI-compatible endpoint |
| Image | OpenAI, Google Gemini, LocalAI |
| Speech | ElevenLabs, Inworld, OpenAI TTS, LocalAI, Web Speech API |
| Web | Browserless / Puppeteer browsing, Google CSE search |

## Editions

| Edition | Best for | Notes |
|---|---|---|
| Open (this repo) | Self-hosters, IT | First to get new models, full control |
| [big-agi.com](https://big-agi.com) Free | Everyone | Hosted, bring your own keys |
| [big-agi.com](https://big-agi.com) Pro | Professionals | Cross-device sync, 1GB storage, funds development |

Big-AGI never charges for model usage.

## Contributing

- Open an [issue](https://github.com/enricoros/big-agi/issues/new?template=ai-triage.yml) (AI triage responds quickly) or a [feature request](https://github.com/enricoros/big-agi/issues/new?&template=roadmap-request.md)
- [Good first issues](https://github.com/users/enricoros/projects/4/views/4) · [Roadmap](https://github.com/users/enricoros/projects/4/views/2) · [Customization guide](docs/customizations.md)
- Before a PR, run `npm run tscheck && npm run lint`
- Chat on [Discord](https://discord.gg/MkH4qj2Jp9)

## License

MIT · [Third-party notices](src/modules/3rdparty/THIRD_PARTY_NOTICES.md)

2023-2026 · [Enrico Ros](https://www.enricoros.com) × [Token Fabrics](https://www.tokenfabrics.com)
