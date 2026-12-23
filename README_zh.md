<div align="center">

<h1>AI Agent &amp; MCP 安全雷达</h1>

<p><strong>AI Agent 与 MCP 生态安全漏洞及破坏性更新双语雷达。</strong></p>

[![License](https://img.shields.io/badge/license-MIT-green.svg?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Tool uv](https://img.shields.io/badge/Tool-uv-4B275F?style=for-the-badge&logo=uv&logoColor=white)](https://github.com/astral-sh/uv)
[![在线站点](https://img.shields.io/badge/Site-GitHub%20Pages-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://CoconutYWL.github.io/Horizon/)
[![Daily Summary](https://img.shields.io/github/actions/workflow/status/CoconutYWL/Horizon/daily-summary.yml?branch=main&label=Daily%20Summary&style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/CoconutYWL/Horizon/actions/workflows/daily-summary.yml)
[![Deploy Docs](https://img.shields.io/github/actions/workflow/status/CoconutYWL/Horizon/deploy-docs.yml?branch=main&label=Deploy%20Docs&style=for-the-badge&logo=jekyll&logoColor=white)](https://github.com/CoconutYWL/Horizon/actions/workflows/deploy-docs.yml)
[![Commit Activity](https://img.shields.io/github/commit-activity/m/CoconutYWL/Horizon?label=Commits&style=for-the-badge&logo=github&logoColor=white)](https://github.com/CoconutYWL/Horizon/commits/main)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/CoconutYWL/Horizon/pulls)

[在线站点](https://CoconutYWL.github.io/Horizon/) · [中文 RSS](https://CoconutYWL.github.io/Horizon/feed-zh.xml) · [英文 RSS](https://CoconutYWL.github.io/Horizon/feed-en.xml) · [全量 RSS](https://CoconutYWL.github.io/Horizon/feed.xml) · [English](README.md)

</div>

## 项目简介

**AI Agent & MCP 安全雷达**（`CoconutYWL/Horizon`）是基于 Horizon 深度定制的自动化双语情报雷达，专注于追踪 Model Context Protocol（MCP）协议及主流 AI Agent 生态中的高危安全漏洞、破坏性更新与重要版本发布。

每日 **00:00 UTC（北京时间 08:00）** 由 GitHub Actions 自动拉取官方 Release、安全公告与社区讨论，通过大模型按 `ai-creator` 安全雷达 Profile 进行评分筛选与主题去重，并将结构化中英双语日报发布到 GitHub Pages 与 RSS/Atom 订阅源。

## 在线访问与订阅

| 入口 | 地址 | 说明 |
|------|------|------|
| **在线站点** | [CoconutYWL.github.io/Horizon](https://CoconutYWL.github.io/Horizon/) | 每日双语安全雷达归档站点（GitHub Pages / Jekyll） |
| **中文 RSS** | [`feed-zh.xml`](https://CoconutYWL.github.io/Horizon/feed-zh.xml) | Atom 订阅源，包含最近 7 期中文日报（`lang: zh`） |
| **英文 RSS** | [`feed-en.xml`](https://CoconutYWL.github.io/Horizon/feed-en.xml) | Atom 订阅源，包含最近 7 期英文日报（`lang: en`） |
| **全量 RSS** | [`feed.xml`](https://CoconutYWL.github.io/Horizon/feed.xml) | `jekyll-feed` 生成的中英全量订阅源 |

## 监控范围

当前 [`data/config.github.json`](data/config.github.json) 已启用的信息源（24 小时滚动窗口，单期上限 `max_items: 20`）：

| 类别分组 | 配额上限 | 采集方式 | 监控对象 |
|----------|----------|----------|----------|
| **协议与 MCP SDK**（`protocol`） | 8 | RSS / Atom | `modelcontextprotocol/servers`、`modelcontextprotocol/python-sdk`、`modelcontextprotocol/typescript-sdk` |
| **Agent 框架与运行时**（`framework`） | 8 | RSS / Atom | `anthropics/claude-code`、`langchain-ai/langgraph`、`run-llama/llama_index`、`n8n-io/n8n`、`All-Hands-AI/OpenHands`、`crewAIInc/crewAI`、`cline/cline`、`RooVetGit/Roo-Code`、`langgenius/dify`、`openai/openai-agents-python`、`pydantic/pydantic-ai` |
| **安全公告**（`security`） | 8 | RSS / Atom | [GitHub Security Advisories](https://github.com/advisories.atom) |
| **社区动态**（`community` → `other`） | 4 | Hacker News | Top 100 热门帖（`min_score: 30`），关键词匹配 `MCP`、`Model Context Protocol`、`AI Agent`、`Claude Code`、`LangGraph`、`prompt injection`、`CVE`、`breaking change` |

Reddit 与 Telegram 采集器在 `data/config.github.json` 中默认关闭。Horizon 支持的全部采集源类型（GitHub 事件、RSS/Atom、Hacker News、Reddit、Telegram、Twitter/X、OpenBB、OSS Insight、GDELT、Google News）见[抓取器文档](docs/scrapers.md)。

## 双语日报机制

- **双文件归档**：每次运行同步生成 `docs/_posts/YYYY-MM-DD-summary-en.md`（`lang: en`）和 `docs/_posts/YYYY-MM-DD-summary-zh.md`（`lang: zh`），通过 `keep_files: true` 与 `enable_jekyll: true` 保留 `gh-pages` 上的历史日报。
- **英中对照条目结构**：由 [`profiles/ai-creator/enrichment.md`](profiles/ai-creator/enrichment.md) 与 [`profiles/ai-creator/profile.json`](profiles/ai-creator/profile.json) 定义，每条情报的标题及 4 个结构化区块均采用 **英文在前、简体中文紧随其后** 的排版：
  1. `Affected Component（受影响组件）`
  2. `Breaking Change / Security Risk（破坏性变动/安全风险）`
  3. `Action Required（建议操作/修复命令）`
  4. `Source（原文链接）`
- **去重与高危速览（TL;DR）**：启用 `topic_dedup: true` 合并跨源重复事件；日报顶部会自动汇总当期排名靠前（最多 5 条）的入选告警生成双语 TL;DR 速览。
- **默认模型配置**：`data/config.github.json` 配置为 `provider: "deepseek"`、`model: "deepseek-chat"`、`api_key_env: "OPENAI_API_KEY"`、`temperature: 0.3`、`max_tokens: 8192`、`languages: ["en", "zh"]`、`analysis_concurrency: 5`、`enrichment_concurrency: 5`。

## 评分体系

所有条目统一路由至 `ai-creator` Profile（见 [`profiles/ai-creator/match.md`](profiles/ai-creator/match.md) 与 [`profiles/ai-creator/analysis.md`](profiles/ai-creator/analysis.md)），按 **0–10 分** 评估。当前 `data/config.github.json` 入选阈值为 **`5.5`**，低于 `5.5` 的条目自动过滤。

| 分数段 | 等级 | 评估标准 |
|--------|------|----------|
| **9–10** | 严重漏洞 / 重大破坏性更新 | 已确认的高危/严重 CVE（RCE、沙箱逃逸、任意文件读写、凭证/Token 泄露、恶意 MCP Server 或供应链投毒），或核心 MCP SDK / 主流框架的重大不兼容变更 |
| **7–8.9** | 高危风险 / 明确破坏性变更 | 中高危安全公告、具备实际提权影响的提示词注入、危险默认配置变更、已废弃 CLI 参数/API 移除、需要迁移的依赖冲突 |
| **5.5–6.9** | 重要发布 / 值得关注更新 | 具有实际工程价值的新功能/能力发布、重要 SDK/协议更新、显著的性能或可靠性优化 *（达到阈值即可入选）* |
| **4–5.4** | 次要日常更新 | 常规 Bug 修复、轻微文档调整、无破坏性小改动 *（过滤）* |
| **0–3** | 噪音 | 拼写修改、无影响依赖升级、纯营销新闻、未经证实的传闻或无关讨论 *（过滤）* |

通用评分流水线说明见[评分机制](docs/scoring.md)。

## 工作原理

![Horizon 流水线架构](docs/assets/architecture.svg)

采集到的每条内容会先路由至对应 Profile，依次完成评分筛选、主题去重、分组配额平衡与 4 区块双语内容增强，最终渲染为 Markdown 日报与 Jekyll 文章。流水线各阶段也可通过内置的 [MCP Server](src/mcp/README.md) 调用。

## 本地运行与配置

环境要求：Python **`>= 3.11.5`**（GitHub Actions 使用 **3.12**）与 [`uv`](https://github.com/astral-sh/uv)。

### 1. 安装依赖

```bash
git clone https://github.com/CoconutYWL/Horizon.git
cd Horizon

# 安装运行依赖
uv sync

# 开发或运行测试时附带 dev 依赖
uv sync --extra dev
```

### 2. 配置环境变量与信息源

```bash
cp .env.example .env
cp data/config.github.json data/config.json
```

如需复现 GitHub Actions 配置，在 `.env` 中设置：

```bash
OPENAI_API_KEY=your-api-key
# 可选：自定义 OpenAI 兼容接口地址（如 DeepSeek API 地址）
OPENAI_BASE_URL=https://api.deepseek.com
```

`data/config.github.json` 使用 `api_key_env: "OPENAI_API_KEY"`（`provider: "deepseek"`），可直接搭配 `OPENAI_API_KEY` 与 `OPENAI_BASE_URL` 使用。若需自定义配置，也可参考 `data/config.example.json` 或运行 `uv run horizon-wizard`；JSON 中的任意字符串均支持 `${VAR_NAME}` 环境变量引用。其余模型与内容提取器密钥（`ANTHROPIC_API_KEY`、`GOOGLE_API_KEY`、`DEEPSEEK_API_KEY`、`GITHUB_TOKEN`、`FIRECRAWL_API_KEY` 等）见 `.env.example`。

### 3. 本地运行与测试

```bash
# 抓取最近 24 小时内容并生成双语日报
uv run horizon --hours 24

# 运行测试套件
uv run pytest
```

常用 CLI 参数：

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `--hours N` | `24` | 抓取最近 N 小时的内容 |
| `-d`, `--data-dir PATH` | `data` | 数据与状态目录（含日报输出与默认配置路径） |
| `-c`, `--config PATH` | `<data-dir>/config.json` | 指定配置文件路径 |
| `-l`, `--log-level LEVEL` | `WARNING` | 日志级别（`DEBUG`、`INFO`、`WARNING`、`ERROR`、`CRITICAL`） |

## GitHub Actions 定时运行

仓库通过两个工作流自动完成抓取与部署：

- **[`daily-summary.yml`](.github/workflows/daily-summary.yml)**：按 `0 0 * * *`（每日 `00:00 UTC` / 北京时间 `08:00`）定时执行，并支持手动 `workflow_dispatch`。读取仓库 Secrets `OPENAI_API_KEY` 与 `OPENAI_BASE_URL`，复制 `data/config.github.json` 为 `data/config.json`，执行 `uv run horizon --hours 24`，并将 `./docs` 发布至 `gh-pages`（`enable_jekyll: true`、`keep_files: true`）。
- **[`deploy-docs.yml`](.github/workflows/deploy-docs.yml)**：在 `main` 分支修改 `docs/**`、`skills/horizon/**`、`LICENSE` 或 `.github/workflows/deploy-docs.yml` 时触发（亦支持手动触发），打包 `docs/downloads/horizon-skill.zip` 并以 `keep_files: true` 部署 `./docs` 到 `gh-pages`，不会覆盖既有日报 `_posts/`。

## 相关文档

| 文档 | 说明 |
|------|------|
| [配置指南](docs/configuration.md) | AI 模型、信息源、筛选规则、邮件、Webhook、微信与 GitHub Pages 配置 |
| [Profile 指南](docs/profiles.md) | Profile 路由、提示词、运行偏好、内容区块与工具配置 |
| [评分机制](docs/scoring.md) | Horizon 的内容评估与排序流程 |
| [抓取器](docs/scrapers.md) | 信息源抓取器说明与扩展指南 |
| [内容提取器](docs/extractors.md) | RSS 信息源全文提取器说明 |
| [MCP 工具](src/mcp/README.md) | MCP Server 工具参考与客户端接入 |
| [Agent Skill](docs/agent-skill.md) | 使用 AI 助手配置与运行 Horizon |
| [ChatGPT 登录授权](docs/chatgpt.md) | 可选的 `openai-chatgpt` 订阅授权方式 |

## 致谢

本项目基于开源项目 [**Thysrael/Horizon**](https://github.com/Thysrael/Horizon)（MIT 许可证）进行定制开发，诚挚感谢原作者及社区贡献者提供的信息聚合、评分、Profile 编排与发布框架。

## 许可证

[MIT](LICENSE)
