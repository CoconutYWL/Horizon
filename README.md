<div align="center">

<h1>AI Agent &amp; MCP Security Radar</h1>

<p><strong>Daily bilingual radar for AI Agent &amp; MCP ecosystem security vulnerabilities and breaking changes.</strong></p>

[![License](https://img.shields.io/badge/license-MIT-green.svg?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Tool uv](https://img.shields.io/badge/Tool-uv-4B275F?style=for-the-badge&logo=uv&logoColor=white)](https://github.com/astral-sh/uv)
[![Online Site](https://img.shields.io/badge/Site-GitHub%20Pages-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://CoconutYWL.github.io/Horizon/)
[![Daily Summary](https://img.shields.io/github/actions/workflow/status/CoconutYWL/Horizon/daily-summary.yml?branch=main&label=Daily%20Summary&style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/CoconutYWL/Horizon/actions/workflows/daily-summary.yml)
[![Deploy Docs](https://img.shields.io/github/actions/workflow/status/CoconutYWL/Horizon/deploy-docs.yml?branch=main&label=Deploy%20Docs&style=for-the-badge&logo=jekyll&logoColor=white)](https://github.com/CoconutYWL/Horizon/actions/workflows/deploy-docs.yml)
[![Commit Activity](https://img.shields.io/github/commit-activity/m/CoconutYWL/Horizon?label=Commits&style=for-the-badge&logo=github&logoColor=white)](https://github.com/CoconutYWL/Horizon/commits/main)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/CoconutYWL/Horizon/pulls)

[Live Site](https://CoconutYWL.github.io/Horizon/) · [RSS (EN)](https://CoconutYWL.github.io/Horizon/feed-en.xml) · [RSS (ZH)](https://CoconutYWL.github.io/Horizon/feed-zh.xml) · [RSS (All)](https://CoconutYWL.github.io/Horizon/feed.xml) · [简体中文](README_zh.md)

</div>

## Overview

**AI Agent & MCP Security Radar** (`CoconutYWL/Horizon`) is a customized fork of Horizon dedicated to tracking critical security vulnerabilities, breaking changes, and notable releases across the Model Context Protocol (MCP) and AI Agent ecosystems.

Every day at **00:00 UTC (08:00 Asia/Shanghai)**, GitHub Actions collects official release feeds, security advisories, and community discussions, evaluates them with an LLM against the `ai-creator` security radar profile, deduplicates overlapping topics, and publishes structured bilingual briefings to GitHub Pages and RSS/Atom feeds.

## Live Site & Feeds

| Entry | URL | Description |
|-------|-----|-------------|
| **Web Site** | [CoconutYWL.github.io/Horizon](https://CoconutYWL.github.io/Horizon/) | Daily bilingual briefing archive (GitHub Pages / Jekyll) |
| **English Feed** | [`feed-en.xml`](https://CoconutYWL.github.io/Horizon/feed-en.xml) | Atom feed of the latest 7 English digests (`lang: en`) |
| **Chinese Feed** | [`feed-zh.xml`](https://CoconutYWL.github.io/Horizon/feed-zh.xml) | Atom feed of the latest 7 Chinese digests (`lang: zh`) |
| **All Languages Feed** | [`feed.xml`](https://CoconutYWL.github.io/Horizon/feed.xml) | Full `jekyll-feed` stream across both languages |

## Monitoring Scope

Active sources configured in [`data/config.github.json`](data/config.github.json) (24-hour rolling window, `max_items: 20`):

| Category Group | Digest Cap | Source | What It Tracks |
|----------------|------------|--------|----------------|
| **Protocol & MCP SDKs** (`protocol`) | 8 | RSS / Atom | `modelcontextprotocol/servers`, `modelcontextprotocol/python-sdk`, `modelcontextprotocol/typescript-sdk` |
| **Agent Frameworks & Runtimes** (`framework`) | 8 | RSS / Atom | `anthropics/claude-code`, `langchain-ai/langgraph`, `run-llama/llama_index`, `n8n-io/n8n`, `All-Hands-AI/OpenHands`, `crewAIInc/crewAI`, `cline/cline`, `RooVetGit/Roo-Code`, `langgenius/dify`, `openai/openai-agents-python`, `pydantic/pydantic-ai` |
| **Security Advisories** (`security`) | 8 | RSS / Atom | [GitHub Security Advisories](https://github.com/advisories.atom) |
| **Community** (`community` → `other`) | 4 | Hacker News | Top 100 stories (`min_score: 30`) matching `MCP`, `Model Context Protocol`, `AI Agent`, `Claude Code`, `LangGraph`, `prompt injection`, `CVE`, or `breaking change` |

Reddit and Telegram scrapers are disabled by default in `data/config.github.json`. See [Scrapers](docs/scrapers.md) for all supported source types (GitHub events, RSS/Atom, Hacker News, Reddit, Telegram, Twitter/X, OpenBB, OSS Insight, GDELT, Google News).

## Bilingual Briefing Mechanism

- **Dual output files**: Each run generates `docs/_posts/YYYY-MM-DD-summary-en.md` (`lang: en`) and `docs/_posts/YYYY-MM-DD-summary-zh.md` (`lang: zh`) and keeps historical posts on `gh-pages` (`keep_files: true`, `enable_jekyll: true`).
- **Side-by-side bilingual entries**: Configured by [`profiles/ai-creator/enrichment.md`](profiles/ai-creator/enrichment.md) and [`profiles/ai-creator/profile.json`](profiles/ai-creator/profile.json), every item title and enrichment block places **English first, Simplified Chinese immediately after**:
  1. `Affected Component（受影响组件）`
  2. `Breaking Change / Security Risk（破坏性变动/安全风险）`
  3. `Action Required（建议操作/修复命令）`
  4. `Source（原文链接）`
- **Topic deduplication & executive TL;DR**: `topic_dedup: true` merges duplicate coverage across feeds. The top selected alerts (up to 5) are highlighted in a bilingual executive TL;DR at the top of the digest.
- **Default LLM configuration**: `data/config.github.json` uses `provider: "deepseek"`, `model: "deepseek-chat"`, `api_key_env: "OPENAI_API_KEY"`, `temperature: 0.3`, `max_tokens: 8192`, `languages: ["en", "zh"]`, `analysis_concurrency: 5`, and `enrichment_concurrency: 5`.

## Scoring Rubric

Items are routed to the `ai-creator` profile ([`profiles/ai-creator/match.md`](profiles/ai-creator/match.md), [`profiles/ai-creator/analysis.md`](profiles/ai-creator/analysis.md)) and scored on a **0–10** scale. The current threshold in `data/config.github.json` is **`5.5`** — items below `5.5` are discarded.

| Score | Level | Criteria |
|-------|-------|----------|
| **9–10** | Critical | Confirmed high/critical CVEs (RCE, sandbox escape, arbitrary file R/W, credential/token exposure, malicious MCP server/supply-chain compromise) or severe breaking changes in core MCP SDKs / major frameworks |
| **7–8.9** | High Risk | Medium-to-high advisories, prompt-injection privilege escalation, dangerous default changes, deprecated CLI flag/API removals, or dependency conflicts requiring migration |
| **5.5–6.9** | Notable Update | Significant new feature/capability releases, major SDK/protocol updates, or meaningful performance/reliability optimizations *(meets threshold)* |
| **4–5.4** | Minor Routine | Ordinary bug fixes, trivial doc tweaks, minor non-breaking changes *(filtered out)* |
| **0–3** | Noise | Typos, routine dependency chatter, marketing news, unverified rumors, or off-topic posts *(filtered out)* |

For the general scoring pipeline, see [Scoring](docs/scoring.md).

## How It Works

![Horizon pipeline architecture](docs/assets/architecture.svg)

Each collected item is routed to a profile, analyzed and scored against the rubric, deduplicated, balanced by category limits, enriched with the 4 bilingual risk blocks, and rendered into Markdown briefings and Jekyll posts. Pipeline stages can also be invoked through the built-in [MCP server](src/mcp/README.md).

## Local Setup & Usage

Requires Python **`>= 3.11.5`** (GitHub Actions uses **3.12**) and [`uv`](https://github.com/astral-sh/uv).

### 1. Install

```bash
git clone https://github.com/CoconutYWL/Horizon.git
cd Horizon

# Install runtime dependencies
uv sync

# Include pytest and coverage tools for development
uv sync --extra dev
```

### 2. Configure Environment & Sources

```bash
cp .env.example .env
cp data/config.github.json data/config.json
```

To mirror the GitHub Actions deployment, set these variables in `.env`:

```bash
OPENAI_API_KEY=your-api-key
# Optional: custom OpenAI-compatible endpoint (e.g. DeepSeek endpoint)
OPENAI_BASE_URL=https://api.deepseek.com
```

`data/config.github.json` uses `api_key_env: "OPENAI_API_KEY"` with `provider: "deepseek"`, so `OPENAI_API_KEY` and `OPENAI_BASE_URL` work out of the box. You can also copy `data/config.example.json` or run `uv run horizon-wizard` to build a custom configuration, and reference any environment variable in JSON via `${VAR_NAME}`. See `.env.example` for additional provider and extractor keys (`ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`, `DEEPSEEK_API_KEY`, `GITHUB_TOKEN`, `FIRECRAWL_API_KEY`, etc.).

### 3. Run Locally & Test

```bash
# Generate bilingual briefings for the last 24 hours
uv run horizon --hours 24

# Run the test suite
uv run pytest
```

CLI options:

| Option | Default | Description |
|--------|---------|-------------|
| `--hours N` | `24` | Fetch content from the last N hours |
| `-d`, `--data-dir PATH` | `data` | State directory (summaries, subscribers, default config path) |
| `-c`, `--config PATH` | `<data-dir>/config.json` | Override config file path |
| `-l`, `--log-level LEVEL` | `WARNING` | Logging level (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`) |

## GitHub Actions Automation

Two workflows automate collection and publishing:

- **[`daily-summary.yml`](.github/workflows/daily-summary.yml)**: Runs daily on cron `0 0 * * *` (`00:00 UTC` / `08:00 Asia/Shanghai`) and supports manual `workflow_dispatch`. Uses repository secrets `OPENAI_API_KEY` and `OPENAI_BASE_URL`, copies `data/config.github.json` to `data/config.json`, runs `uv run horizon --hours 24`, and publishes `./docs` to `gh-pages` (`enable_jekyll: true`, `keep_files: true`).
- **[`deploy-docs.yml`](.github/workflows/deploy-docs.yml)**: Runs on pushes to `main` touching `docs/**`, `skills/horizon/**`, `LICENSE`, or `.github/workflows/deploy-docs.yml` (plus manual dispatch). Packages `docs/downloads/horizon-skill.zip` and deploys `./docs` to `gh-pages` with `keep_files: true` so existing daily `_posts/` are preserved.

## Documentation

| Guide | Description |
|-------|-------------|
| [Configuration](docs/configuration.md) | AI providers, sources, filtering, email, webhook, WeChat, and GitHub Pages setup |
| [Processing Profiles](docs/profiles.md) | Profile routing, prompts, runtime settings, enrichment blocks, and tools |
| [Scoring](docs/scoring.md) | How Horizon evaluates and ranks items |
| [Scrapers](docs/scrapers.md) | Source scraper details and extension notes |
| [Extractors](docs/extractors.md) | Full-text article extraction for RSS sources |
| [MCP Tools](src/mcp/README.md) | MCP server tool reference and client setup |
| [Agent Skill](docs/agent-skill.md) | Using an AI assistant to configure and run Horizon |
| [Sign in with ChatGPT](docs/chatgpt.md) | Optional `openai-chatgpt` authentication setup |

## Acknowledgements

This project is customized from the open-source project [**Thysrael/Horizon**](https://github.com/Thysrael/Horizon) (MIT License). Thanks to its author and contributors for building the underlying aggregation, scoring, profiling, and publishing framework.

## License

[MIT](LICENSE)
