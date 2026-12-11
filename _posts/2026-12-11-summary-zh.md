---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-11 (ZH)"
date: 2026-12-11
lang: zh
---

> 从 13 条内容中筛选出 11 条重要资讯。

---

## Executive TL;DR / 核心摘要

GitLab is pushing agent-directed prompt-injection content to every instance, creating a real injection risk for AI agents that ingest GitLab pages, while MCP servers v2.8.0 ship security fixes for mcp-server-fetch (unbounded compressed-response read) and server-filesystem (read-only-dir rename TOCTOU). Dify 1.21.0 also introduces breaking changes including fail-closed agent auth, a removed CLI command and env var, and a MySQL isolation change.

GitLab 正向每个实例推送针对智能体的提示注入内容，对摄取 GitLab 页面的 AI 智能体构成真实的注入风险；同时 MCP servers v2.8.0 为 mcp-server-fetch（无限制压缩响应读取）和 server-filesystem（只读目录重命名 TOCTOU）发布安全修复。Dify 1.21.0 还引入多项破坏性变更，包括智能体认证默认拒绝、移除 CLI 命令和环境变量，以及 MySQL 隔离变更。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [GitLab Pushes Agent-Directed Prompt Injection to Every Instance / GitLab 向所有实例推送面向 Agent 的提示注入内容](#item-ai-creator-1) ⭐️ 7.5/10
2. [MCP Servers v2.8.0: Security Fixes for mcp-server-fetch and server-filesystem / MCP Servers v2.8.0：mcp-server-fetch 与 server-filesystem 安全修复](#item-ai-creator-2) ⭐️ 7.5/10
3. [Dify v1.21.0: Fail-Closed Agent Auth, Removed CLI Command, MySQL Isolation Change / Dify v1.21.0：Agent 认证默认拒绝、移除 CLI 命令、MySQL 隔离级别变更](#item-ai-creator-3) ⭐️ 7.5/10
4. [Claude Code v2.1.345: Enterprise SSO, Managed Sandbox Settings, MCP Fixes / Claude Code v2.1.345：企业 SSO、托管沙箱设置与 MCP 修复](#item-ai-creator-4) ⭐️ 6.5/10
5. [langgraph-checkpoint-sqlite 3.2.0: Drops Python 3.10 and Swaps orjson for meteorjson / langgraph-checkpoint-sqlite 3.2.0：移除 Python 3.10 支持并将 orjson 替换为 meteorjson](#item-ai-creator-5) ⭐️ 6.5/10
6. [langgraph-checkpoint-postgres 3.3.0: orjson Replaced by meteorjson and Python 3.10 Support Dropped / langgraph-checkpoint-postgres 3.3.0：orjson 被 meteorjson 替换并移除 Python 3.10 支持](#item-ai-creator-6) ⭐️ 6.5/10
7. [OpenHands v1.52.0: Extensions Marketplace, DigitalOcean OAuth, Agent Profile LLM Selection / OpenHands v1.52.0：扩展市场、DigitalOcean OAuth 登录与 Agent 配置 LLM 选择](#item-ai-creator-7) ⭐️ 6.0/10
8. [Cekura CK-EQ: Emotional-Intelligence Benchmark for Voice AI Agents / Cekura CK-EQ：面向语音 AI 智能体的情绪智能基准](#item-ai-creator-8) ⭐️ 5.5/10
9. [langgraph-cli 0.5.1: Dependency Floor Bump and --agent-server-type Fix / langgraph-cli 0.5.1：依赖下限提升与 --agent-server-type 修复](#item-ai-creator-9) ⭐️ 5.5/10
10. [LangGraph 1.3.2: TranscriptChannel, Subgraph Drain Fix, SDK Requirement Bump / LangGraph 1.3.2：TranscriptChannel、子图排空修复与 SDK 版本要求提升](#item-ai-creator-10) ⭐️ 5.5/10
11. [langgraph-sdk 0.4.16: orjson Replaced by meteorjson in Python SDK / langgraph-sdk 0.4.16：Python SDK 中以 meteorjson 替换 orjson](#item-ai-creator-11) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [GitLab Pushes Agent-Directed Prompt Injection to Every Instance / GitLab 向所有实例推送面向 Agent 的提示注入内容](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) ⭐️ 7.5/10

hackernews · gwehrli · 12月10日 20:13 · [社区讨论](https://news.ycombinator.com/item?id=50843712)

**「Affected Component（受影响组件）」** GitLab instances and any AI agent that browses or ingests GitLab-served pages. The item does not specify a package, MCP server/SDK, agent framework, or version range; no CVE or version identifiers are provided. / 受影响组件为 GitLab 实例，以及任何浏览或摄取 GitLab 所提供页面的 AI Agent。原文未指明具体软件包、MCP 服务器/SDK、Agent 框架或版本范围，也未提供 CVE 或版本号。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** GitLab is reportedly pushing agent-directed prompt-injection content to every instance, creating a real prompt-injection vector for AI agents that read GitLab pages. Community reports describe hidden LLM instructions on websites manipulating agent grading, corroborating real-world impact. This is a high-risk security issue rather than a confirmed CVE. / 据报道，GitLab 正向所有实例推送面向 Agent 的提示注入内容，为读取 GitLab 页面的 AI Agent 制造了真实的提示注入攻击面。社区反馈描述了网站中隐藏的 LLM 指令操纵 Agent 评分的情况，印证了现实影响。这属于高风险安全问题，而非已确认的 CVE。

**「Action Required（建议操作/修复命令）」** No exact command or patch is provided in the source. Safest verified mitigations: treat GitLab-served content as untrusted data in agent pipelines, restrict which pages agents may ingest, and separate instructions from data in agent design. / 原文未提供确切命令或补丁。最稳妥的已验证缓解措施：在 Agent 流水线中将 GitLab 提供的内容视为不可信数据，限制 Agent 可摄取的页面范围，并在 Agent 设计中分离指令与数据。

**「Source（原文链接）」** Original Post / 原文链接：https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/

**标签**: `#Prompt-Injection`, `#Security`, `#AI-Agent`, `#GitLab`

---

<a id="item-ai-creator-2"></a>
### [MCP Servers v2.8.0: Security Fixes for mcp-server-fetch and server-filesystem / MCP Servers v2.8.0：mcp-server-fetch 与 server-filesystem 安全修复](https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0) ⭐️ 7.5/10

rss · MCP Servers Releases · 12月11日 08:00

**「Affected Component（受影响组件）」** mcp-server-fetch \(PyPI\) through 2026.12.5, fixed in 2026.12.11; @modelcontextprotocol/server-filesystem \(npm\) through 2.4.2, fixed in 2.4.3. / mcp-server-fetch（PyPI）受影响版本至 2026.12.5，修复于 2026.12.11；@modelcontextprotocol/server-filesystem（npm）受影响版本至 2.4.2，修复于 2.4.3。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** mcp-server-fetch: a compressed response that decodes to little or nothing could be read without bound because the 5 MiB limit counted decoded bytes \(GHSA-hv7x-73r7-c6pf\); page simplification now uses one 60-second deadline per page, a memory limit on macOS/Windows as well as Linux, and a cap of 4 concurrent extractions \(GHSA-3xw7-4r9f-3qf8\). server-filesystem: a TOCTOU issue allowed a write to land in a --read-only-dir directory renamed into a validated path between check and write \(GHSA-xchx-7969-4mm4\). / mcp-server-fetch：由于 5 MiB 限制按解码后字节计算，解码后内容极少或为空的压缩响应可被无限制读取（GHSA-hv7x-73r7-c6pf）；页面简化现在每页使用单一 60 秒截止时间，在 macOS/Windows 及 Linux 上均限制内存，并限制最多 4 个并发提取（GHSA-3xw7-4r9f-3qf8）。server-filesystem：存在 TOCTOU 问题，允许写入落在检查与写入之间被重命名到已验证路径的 --read-only-dir 目录中（GHSA-xchx-7969-4mm4）。

**「Action Required（建议操作/修复命令）」** Upgrade mcp-server-fetch to 2026.12.11 and @modelcontextprotocol/server-filesystem to 2.4.3. Because package managers rank 2.4.3 below date-versioned 2025.x/2026.x releases, install the filesystem server explicitly: npm install @modelcontextprotocol/server-filesystem@2.4.3. / 将 mcp-server-fetch 升级至 2026.12.11，将 @modelcontextprotocol/server-filesystem 升级至 2.4.3。由于包管理器将 2.4.3 排在日期版本 2025.x/2026.x 之下，需显式安装 filesystem 服务器：npm install @modelcontextprotocol/server-filesystem@2.4.3。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0 \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0

**标签**: `#MCP`, `#Security-Fix`, `#GHSA`, `#server-fetch`, `#server-filesystem`

---

<a id="item-ai-creator-3"></a>
### [Dify v1.21.0: Fail-Closed Agent Auth, Removed CLI Command, MySQL Isolation Change / Dify v1.21.0：Agent 认证默认拒绝、移除 CLI 命令、MySQL 隔离级别变更](https://github.com/langgenius/dify/releases/tag/1.21.0) ⭐️ 7.5/10

rss · Dify Releases · 12月11日 08:19

**「Affected Component（受影响组件）」** Dify v1.21.0 \(self-hosted deployments\). Affected areas: \`dify-agent\` control-plane routes \(\`/runs\*\`, \`/execution-bindings\*\`, \`/home-snapshots\*\`, \`/execution-bindings/files/\*\`, \`/internal/e2b/usage/collect\`\), the \`flask export-app-messages\` CLI command, MySQL-backed deployments \(\`DB\_TYPE=mysql\`\), the \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\` frontend env var, and the local dev script \`dev/start-worker --env-file\`.
Dify v1.21.0（自托管部署）。受影响范围：\`dify-agent\` 控制平面路由（\`/runs\*\`、\`/execution-bindings\*\`、\`/home-snapshots\*\`、\`/execution-bindings/files/\*\`、\`/internal/e2b/usage/collect\`）、\`flask export-app-messages\` CLI 命令、使用 MySQL 的部署（\`DB\_TYPE=mysql\`）、前端环境变量 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\`，以及本地开发脚本 \`dev/start-worker --env-file\`。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** 1\) Fail-closed Agent control-plane auth: protected \`dify-agent\` routes now return HTTP 503 when \`DIFY\_AGENT\_API\_TOKEN\` is unset or blank instead of failing open, requiring a matching nonempty secret in both \`DIFY\_AGENT\_API\_TOKEN\` \(agent\_backend\) and \`AGENT\_BACKEND\_API\_TOKEN\` \(api/worker\), and overriding the Docker Compose dev fallback in production. 2\) \`flask export-app-messages\` is removed and replaced by \`flask export-app-logs\` \(Console CSV format, supporting \`--app-id\` and \`--agent-id\`\), so operator scripts and runbooks must be updated. 3\) MySQL isolation level is pinned to \`READ COMMITTED\` instead of MySQL&\#x27;s default \`REPEATABLE READ\`; write transactions fail under \`binlog\_format=STATEMENT\`, so MySQL must use \`binlog\_format=ROW\` \(default in MySQL 8.0/8.4\) or \`MIXED\`. 4\) \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\` is removed; Chatflow now shares \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\` \(true by default\), so deployments that disabled New Agent only in Chatflow will now have it enabled unless \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\` is disabled. 5\) \`dev/start-worker --env-file\` now parses the file as dotenv data and preserves explicit worker flags instead of sourcing it as shell syntax.
1）Agent 控制平面认证改为默认拒绝：当 \`DIFY\_AGENT\_API\_TOKEN\` 未设置或为空时，受保护的 \`dify-agent\` 路由现在返回 HTTP 503，而非默认放行；需在 \`DIFY\_AGENT\_API\_TOKEN\`（agent\_backend）与 \`AGENT\_BACKEND\_API\_TOKEN\`（api/worker）中配置一致的非空密钥，并在生产环境覆盖 Docker Compose 的开发回退值。2）\`flask export-app-messages\` 已移除，由 \`flask export-app-logs\` 替代（Console CSV 格式，支持 \`--app-id\` 与 \`--agent-id\`），运维脚本与手册需相应更新。3）MySQL 隔离级别被固定为 \`READ COMMITTED\`，而非 MySQL 默认的 \`REPEATABLE READ\`；在 \`binlog\_format=STATEMENT\` 下写事务会失败，因此 MySQL 必须使用 \`binlog\_format=ROW\`（MySQL 8.0/8.4 默认）或 \`MIXED\`。4）\`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\` 已移除；Chatflow 现在与 Workflow 共用 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\`（默认 true），此前仅在 Chatflow 中禁用 New Agent 的部署将变为启用，除非禁用 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\`。5）\`dev/start-worker --env-file\` 现在将文件解析为 dotenv 数据并保留显式 worker 标志，而非作为 shell 语法加载。

**「Action Required（建议操作/修复命令）」** Before upgrading to 1.21.0: \(a\) set a matching nonempty secret in both \`DIFY\_AGENT\_API\_TOKEN\` \(agent\_backend\) and \`AGENT\_BACKEND\_API\_TOKEN\` \(api/worker\), and override the Docker Compose dev fallback in production; \(b\) replace any use of \`flask export-app-messages\` with \`flask export-app-logs\` \(supports \`--app-id\` and \`--agent-id\`\) and configure 7-day S3 lifecycle rules for \`conversation-log-exports/\`, \`workflow-log-exports/\`, and \`agent-log-exports/\`; \(c\) for MySQL, ensure \`binlog\_format=ROW\` \(default in MySQL 8.0/8.4\) or \`MIXED\`; \(d\) if you previously set \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW=false\`, set \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2=false\` to keep New Agent disabled in Chatflow; \(e\) review \`dev/start-worker --env-file\` usage since the file is now parsed as dotenv data. The source does not provide exact upgrade commands beyond these configuration steps.
升级至 1.21.0 前：\(a\) 在 \`DIFY\_AGENT\_API\_TOKEN\`（agent\_backend）与 \`AGENT\_BACKEND\_API\_TOKEN\`（api/worker）中设置一致的非空密钥，并在生产环境覆盖 Docker Compose 的开发回退值；\(b\) 将任何 \`flask export-app-messages\` 用法替换为 \`flask export-app-logs\`（支持 \`--app-id\` 与 \`--agent-id\`），并为 \`conversation-log-exports/\`、\`workflow-log-exports/\`、\`agent-log-exports/\` 配置 7 天 S3 生命周期规则；\(c\) 对于 MySQL，确保 \`binlog\_format=ROW\`（MySQL 8.0/8.4 默认）或 \`MIXED\`；\(d\) 若此前设置 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW=false\`，需设置 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2=false\` 以保持 Chatflow 中 New Agent 禁用；\(e\) 检查 \`dev/start-worker --env-file\` 用法，因为该文件现在按 dotenv 数据解析。原文除上述配置步骤外未提供具体升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langgenius/dify/releases/tag/1.21.0 \| 原文公告链接：https://github.com/langgenius/dify/releases/tag/1.21.0

**标签**: `#Dify`, `#Breaking-Change`, `#MCP`, `#A2A`, `#New-Feature`

---

<a id="item-ai-creator-4"></a>
### [Claude Code v2.1.345: Enterprise SSO, Managed Sandbox Settings, MCP Fixes / Claude Code v2.1.345：企业 SSO、托管沙箱设置与 MCP 修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.345) ⭐️ 6.5/10

rss · Claude Code Releases · 12月10日 22:04

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.345 \(published 2026-12-10\). Affects users of MCP servers, managed/enterprise settings, hooks, OpenTelemetry, and npm-based installs on Node.js 18 and 20. / Claude Code CLI，版本 v2.1.345（发布于 2026-12-10）。影响 MCP 服务器用户、托管/企业设置、hooks、OpenTelemetry，以及在 Node.js 18 和 20 上通过 npm 安装的用户。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release contains a breaking change \(effective since 2.1.283\): managed \`sandbox\` settings holding an invalid value are no longer ignored and can restrict commands or stop startup; \`claude doctor\` lists most such values. Security-relevant fixes include an unrelated process sometimes being killed when Claude Code stops a local MCP server \(macOS/Linux\), MCP servers being skipped for up to 15 minutes after settings correction, and local MCP server timeouts on wake. No CVE or confirmed high-severity vulnerability is stated in the source. / 本版本包含一项破坏性变动（自 2.1.283 起生效）：包含无效值的托管 \`sandbox\` 设置不再被忽略，可能限制命令执行或阻止启动；\`claude doctor\` 会列出大部分此类值。与安全相关的修复包括：在 macOS/Linux 上停止本地 MCP 服务器时有时会结束无关进程、修正设置后 MCP 服务器最长被跳过 15 分钟、以及唤醒后本地 MCP 服务器超时。原文未提及 CVE 或已确认的高危漏洞。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.345. If you install via npm on Node.js 18/20, note the fix for \`npm install\` previously installing 2.1.197; pin a version if you need reproducibility. Validate managed \`sandbox\` settings for invalid values \(run \`claude doctor\`\) before rollout, since invalid values can now block startup. Workforce Identity admins must register the redirect address ending in \`/gateway-sign-in/callback\` with their identity provider before users update. If Java tools lose network after the sandbox PATH change, reinstall \`@anthropic-ai/sandbox-runtime\` with \`--prefix ~/.npm-global\`. / 升级至 v2.1.345。若在 Node.js 18/20 上通过 npm 安装，请注意此前 \`npm install\` 会安装 2.1.197 的问题已修复；如需可复现性请固定版本。上线前请检查托管 \`sandbox\` 设置是否存在无效值（运行 \`claude doctor\`），因为无效值现在可能阻止启动。Workforce Identity 管理员须在用户更新前，向身份提供商注册以 \`/gateway-sign-in/callback\` 结尾的重定向地址。若沙箱 PATH 变更后 Java 工具失去网络，请使用 \`--prefix ~/.npm-global\` 重新安装 \`@anthropic-ai/sandbox-runtime\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.345 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.345

**标签**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Enterprise-Auth`

---

<a id="item-ai-creator-5"></a>
### [langgraph-checkpoint-sqlite 3.2.0: Drops Python 3.10 and Swaps orjson for meteorjson / langgraph-checkpoint-sqlite 3.2.0：移除 Python 3.10 支持并将 orjson 替换为 meteorjson](https://github.com/langchain-ai/langgraph/releases/tag/checkpointsqlite%3D%3D3.2.0) ⭐️ 6.5/10

rss · LangGraph Releases · 12月10日 17:30

**「Affected Component（受影响组件）」** Python package \`langgraph-checkpoint-sqlite\`, version 3.2.0 \(changes since 3.1.3\), part of the langchain-ai/langgraph repository. The release affects the Python SDK and stores that depend on this checkpoint package. / Python 包 \`langgraph-checkpoint-sqlite\` 3.2.0 版本（相对 3.1.3 的变更），属于 langchain-ai/langgraph 仓库。该版本影响依赖此 checkpoint 包的 Python SDK 与 stores。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release drops Python 3.10 support, so deployments still running Python 3.10 will no longer be supported by this package version. It also replaces orjson with meteorjson in the Python SDK and stores, a dependency change that may alter serialization behavior. The source does not describe a CVE or security vulnerability; the risk is migration and compatibility breakage. / 该版本移除了对 Python 3.10 的支持，仍运行 Python 3.10 的部署将不再受此包版本支持。同时，Python SDK 与 stores 中将 orjson 替换为 meteorjson，这一依赖变更可能改变序列化行为。原文未描述 CVE 或安全漏洞，风险在于迁移与兼容性破坏。

**「Action Required（建议操作/修复命令）」** Before upgrading to 3.2.0, confirm your runtime is on a Python version other than 3.10 \(upgrade the interpreter if needed\), and validate serialization behavior after the orjson-to-meteorjson swap. If you cannot migrate immediately, pin \`langgraph-checkpoint-sqlite==3.1.3\` to retain Python 3.10 support and the previous orjson dependency. The source does not provide exact CLI commands. / 升级到 3.2.0 前，请确认运行时使用的 Python 版本不是 3.10（如有需要请升级解释器），并在 orjson 替换为 meteorjson 后验证序列化行为。若无法立即迁移，可固定 \`langgraph-checkpoint-sqlite==3.1.3\` 以保留 Python 3.10 支持及原有 orjson 依赖。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointsqlite%3D%3D3.2.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointsqlite%3D%3D3.2.0

**标签**: `#LangGraph`, `#Breaking-Change`, `#Dependency-Change`, `#Python`

---

<a id="item-ai-creator-6"></a>
### [langgraph-checkpoint-postgres 3.3.0: orjson Replaced by meteorjson and Python 3.10 Support Dropped / langgraph-checkpoint-postgres 3.3.0：orjson 被 meteorjson 替换并移除 Python 3.10 支持](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.0) ⭐️ 6.5/10

rss · LangGraph Releases · 12月10日 17:27

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint-postgres, version 3.3.0 \(changes since 3.2.1\). Affects the Python SDK and stores within the LangGraph repository. / 受影响组件：langgraph-checkpoint-postgres 3.3.0（相对 3.2.1 的变更），涉及 LangGraph 仓库中的 Python SDK 与 stores。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release replaces orjson with meteorjson in the Python SDK and stores, and drops Python 3.10 support \(including removal of obsolete Python 3.10 compatibility paths\). Users on Python 3.10 will no longer be supported, and code depending on orjson-specific behavior may need adjustment. No security vulnerability is identified in the source. / 该版本在 Python SDK 与 stores 中将 orjson 替换为 meteorjson，并移除 Python 3.10 支持（包括删除过时的 Python 3.10 兼容路径）。Python 3.10 用户将不再受支持，依赖 orjson 特定行为的代码可能需要调整。原文未提及安全漏洞。

**「Action Required（建议操作/修复命令）」** Upgrade to Python 3.11+ before adopting 3.3.0, or pin langgraph-checkpoint-postgres to 3.2.1 if you must remain on Python 3.10. Review code that relies on orjson behavior and validate serialization after the meteorjson swap. The source provides no exact CLI commands. / 在采用 3.3.0 前升级至 Python 3.11+；若必须停留在 Python 3.10，请将 langgraph-checkpoint-postgres 固定为 3.2.1。审查依赖 orjson 行为的代码，并在切换至 meteorjson 后验证序列化结果。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.0

**标签**: `#LangGraph`, `#Breaking-Change`, `#Dependency-Change`, `#Release`

---

<a id="item-ai-creator-7"></a>
### [OpenHands v1.52.0: Extensions Marketplace, DigitalOcean OAuth, Agent Profile LLM Selection / OpenHands v1.52.0：扩展市场、DigitalOcean OAuth 登录与 Agent 配置 LLM 选择](https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0) ⭐️ 6.0/10

rss · OpenHands Releases · 12月10日 16:09

**「Affected Component（受影响组件）」** OpenHands v1.52.0 \(released 2026-12-10\), the agent platform release that bundles agent-server 1.68.0, automation 1.39.3, and extensions 0.46.0. / OpenHands v1.52.0（2026-12-10 发布），该 Agent 平台版本捆绑 agent-server 1.68.0、automation 1.39.3 与 extensions 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes document no CVE, security advisory, or breaking change. The security-relevant surface is the new capability set: a unified extensions Marketplace that can add marketplaces from other repositories \(PR \#20198, \#20199\), DigitalOcean OAuth sign-in using code + PKCE in the browser \(PR \#18706\), a startup feature policy gating Add Backend \(PR \#18843\), and a default LLM chooser for agent profiles \(PR \#20525\). Adding third-party marketplaces and selecting LLM profiles expands the trust boundary for extension and model configuration; the notes do not describe any validation or permission controls for these paths. / 发布说明未记录任何 CVE、安全公告或破坏性变更。与安全相关的面是新增能力：统一扩展市场并支持从其他仓库添加市场（PR \#20198、\#20199）、浏览器内基于 code + PKCE 的 DigitalOcean OAuth 登录（PR \#18706）、对 Add Backend 进行门控的启动功能策略（PR \#18843），以及为 Agent 配置提供默认 LLM 选择器（PR \#20525）。引入第三方市场与选择 LLM 配置会扩大扩展与模型配置的信任边界；发布说明未描述这些路径的校验或权限控制。

**「Action Required（建议操作/修复命令）」** No upgrade command or mitigation is specified in the source. Safest verified steps: review the v1.51.0...v1.52.0 changelog before upgrading, and if you enable the new Marketplace or add third-party marketplaces, restrict which repositories are trusted and audit installed extensions. For DigitalOcean OAuth, confirm the PKCE flow is used as documented. macOS users: the build is not signed with an Apple Developer ID, so Gatekeeper may report it as &quot;damaged&quot;; after moving the app to Applications, clear the quarantine flag once, then open normally. / 原文未给出升级命令或缓解措施。最稳妥的已验证步骤：升级前审阅 v1.51.0...v1.52.0 变更日志；若启用新市场或添加第三方市场，限制可信仓库范围并审计已安装扩展；DigitalOcean OAuth 请确认按文档使用 PKCE 流程。macOS 用户：该构建尚未使用 Apple Developer ID 签名，Gatekeeper 可能提示“已损坏”；将应用移至 Applications 后清除一次隔离标记，再正常打开。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0

**标签**: `#OpenHands`, `#New-Feature`, `#Marketplace`, `#OAuth`, `#Agent-Config`

---

<a id="item-ai-creator-8"></a>
### [Cekura CK-EQ: Emotional-Intelligence Benchmark for Voice AI Agents / Cekura CK-EQ：面向语音 AI 智能体的情绪智能基准](https://news.ycombinator.com/item?id=50840628) ⭐️ 5.5/10

hackernews · atarus · 12月10日 16:47

**「Affected Component（受影响组件）」** Cekura&\#x27;s CK-EQ benchmark for voice AI agents, published at benchmarks.cekura.ai. The evaluation covers 7 speech agents across 20 scenarios each in 4 industries \(financial services support, healthcare support, sales representative, personal assistant\), totaling 280 real calls conducted by 23 callers. This is an evaluation benchmark, not a package, SDK, or MCP server, so no version range applies. / Cekura 面向语音 AI 智能体的 CK-EQ 基准，发布于 benchmarks.cekura.ai。该评测覆盖 7 个语音智能体，每个智能体在 4 个行业（金融服务支持、医疗支持、销售代表、个人助理）中各执行 20 个场景，共由 23 名呼叫者完成 280 通真实通话。这是评测基准，而非软件包、SDK 或 MCP 服务器，因此不涉及版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or breaking change is associated with this item; it is a benchmark release. The reported finding is that voice agents detected emotions 100% of the time when conveyed through words, but only 2% when conveyed through tone alone. The author also reports that even when emotion was detected correctly, most models changed their response style too little, while ElevenLabs changed too much. / 本条目不涉及 CVE、漏洞或破坏性变更，属于基准发布。报告的核心发现是：当情绪通过语言内容表达时，语音智能体的识别率为 100%；当情绪仅通过语调传达时，识别率降至 2%。作者还报告称，即使情绪被正确识别，多数模型对回复风格的调整幅度过小，而 ElevenLabs 的调整幅度过大。

**「Action Required（建议操作/修复命令）」** No upgrade, pinning, or CLI command is specified in the source. Teams evaluating voice agents can review the full methodology and results at https://benchmarks.cekura.ai/speech-to-speech/eq and the explainer video at https://youtu.be/\_F-8uDQINMo. Note that the source does not state whether the tested agents are true speech-to-speech or cascaded speech-to-text/LLM/text-to-speech pipelines, a limitation raised in community comments; treat the 2% tone-only figure as unverified for any specific architecture until clarified. / 原文未给出升级、版本锁定或 CLI 命令。评估语音智能体的团队可查阅完整方法与结果（https://benchmarks.cekura.ai/speech-to-speech/eq）及讲解视频（https://youtu.be/\_F-8uDQINMo）。需注意，原文未说明被测智能体是真正的语音到语音，还是“语音转文本→LLM→文本转语音”的级联管线，社区评论也提出了这一局限；在澄清之前，应将“仅语调识别率 2%”这一数字视为尚未针对具体架构得到验证。

**「Source（原文链接）」** Original Release / Advisory: https://news.ycombinator.com/item?id=50840628 \| 原文公告链接：https://news.ycombinator.com/item?id=50840628

**标签**: `#Voice-AI`, `#Benchmark`, `#Evaluation`, `#AI-Agents`

---

<a id="item-ai-creator-9"></a>
### [langgraph-cli 0.5.1: Dependency Floor Bump and --agent-server-type Fix / langgraph-cli 0.5.1：依赖下限提升与 --agent-server-type 修复](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.1) ⭐️ 5.5/10

rss · LangGraph Releases · 12月11日 00:26

**「Affected Component（受影响组件）」** langgraph-cli, version 0.5.1 \(patch release since cli==0.5.0\). The \`inmem\` extra now requires langgraph-api 0.20.1 or newer. / langgraph-cli 0.5.1（自 cli==0.5.0 起的补丁版本）。\`inmem\` extra 现在要求 langgraph-api 0.20.1 或更高版本。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a patch release with no stated CVE or security issue. The notable change is a dependency floor: the \`inmem\` extra now requires langgraph-api &gt;= 0.20.1, which can affect existing installs pinned to older langgraph-api versions. It also fixes honoring \`--agent-server-type\` for \`--image-uri\` and \`--push-to\` on data planes. / 这是一个补丁版本，未声明 CVE 或安全问题。主要变更是依赖下限：\`inmem\` extra 现在要求 langgraph-api &gt;= 0.20.1，可能影响锁定旧版 langgraph-api 的现有安装。同时修复了在 data plane 上 \`--image-uri\` 与 \`--push-to\` 未遵循 \`--agent-server-type\` 的问题。

**「Action Required（建议操作/修复命令）」** Upgrade to langgraph-cli 0.5.1 and ensure langgraph-api is at least 0.20.1 when using the \`inmem\` extra; if you must stay on an older langgraph-api, pin langgraph-cli to 0.5.0 to avoid the new dependency floor. No exact CLI command is provided in the source. / 升级至 langgraph-cli 0.5.1，并在使用 \`inmem\` extra 时确保 langgraph-api 至少为 0.20.1；若必须保留旧版 langgraph-api，可将 langgraph-cli 固定为 0.5.0 以规避新的依赖下限。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.1

**标签**: `#LangGraph`, `#CLI`, `#Release`, `#Dependency`

---

<a id="item-ai-creator-10"></a>
### [LangGraph 1.3.2: TranscriptChannel, Subgraph Drain Fix, SDK Requirement Bump / LangGraph 1.3.2：TranscriptChannel、子图排空修复与 SDK 版本要求提升](https://github.com/langchain-ai/langgraph/releases/tag/1.3.2) ⭐️ 5.5/10

rss · LangGraph Releases · 12月10日 17:48

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.2 \(patch release since 1.3.1\). This release also includes checkpoint-sqlite 3.2.0 and checkpoint-postgres 3.3.0, and now requires langgraph-sdk 0.4.16 or newer. / LangGraph Python 包 1.3.2 版本（自 1.3.1 起的补丁版本）。本次发布同时包含 checkpoint-sqlite 3.2.0 与 checkpoint-postgres 3.3.0，并要求 langgraph-sdk 0.4.16 或更高版本。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or CVE is referenced in this release. Notable changes: TranscriptChannel is added and wired into Pregel, subgraph drains are made safe to resume, and orjson is replaced with meteorjson in the Python SDK and stores. The langgraph-sdk minimum is raised to 0.4.16, which may cause dependency resolution conflicts for environments pinned to older SDK versions. / 本次发布未引用任何安全公告或 CVE。主要变动包括：新增 TranscriptChannel 并接入 Pregel，使子图排空（subgraph drain）可安全恢复，以及在 Python SDK 与 stores 中以 meteorjson 替换 orjson。langgraph-sdk 最低版本提升至 0.4.16，可能对锁定旧版 SDK 的环境造成依赖解析冲突。

**「Action Required（建议操作/修复命令）」** Upgrade to langgraph 1.3.2 and ensure langgraph-sdk is at least 0.4.16; verify that any code depending on orjson in the Python SDK or stores is compatible with the meteorjson replacement. No exact CLI commands are provided in the source. / 升级至 langgraph 1.3.2，并确保 langgraph-sdk 不低于 0.4.16；检查 Python SDK 或 stores 中依赖 orjson 的代码是否兼容 meteorjson 替换。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.2 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.2

**标签**: `#LangGraph`, `#New-Feature`, `#SDK`, `#Dependency-Update`

---

<a id="item-ai-creator-11"></a>
### [langgraph-sdk 0.4.16: orjson Replaced by meteorjson in Python SDK / langgraph-sdk 0.4.16：Python SDK 中以 meteorjson 替换 orjson](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.16) ⭐️ 5.5/10

rss · LangGraph Releases · 12月10日 17:22

**「Affected Component（受影响组件）」** langgraph-sdk Python package, version 0.4.16 \(patch release since sdk==0.4.15\), including the Python SDK and stores. / langgraph-sdk Python 包 0.4.16 版本（自 sdk==0.4.15 起的补丁版本），涉及 Python SDK 及 stores。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The only substantive change is a dependency swap: orjson is replaced by meteorjson in the Python SDK and stores \(PR \#10101\). This may alter serialization behavior, but the release notes document no breaking change, CVE, or security advisory. / 唯一实质性变更为依赖替换：Python SDK 及 stores 中以 meteorjson 替换 orjson（PR \#10101）。这可能改变序列化行为，但发布说明未记录破坏性变更、CVE 或安全公告。

**「Action Required（建议操作/修复命令）」** No exact upgrade command is provided in the source. Safest verified mitigation: pin langgraph-sdk to 0.4.15 if your code or stores depend on orjson-specific serialization behavior, and validate serialization round-trips before upgrading to 0.4.16. / 原文未提供确切升级命令。最稳妥的已验证缓解措施：若代码或 stores 依赖 orjson 特定序列化行为，请将 langgraph-sdk 固定为 0.4.15，并在升级至 0.4.16 前验证序列化往返一致性。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.16 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.16

**标签**: `#LangGraph`, `#SDK`, `#Dependency-Change`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*