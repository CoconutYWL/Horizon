---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-11 (EN)"
date: 2026-12-11
lang: en
---

> From 13 items, 11 important content pieces were selected

---

## Executive TL;DR / 核心摘要

GitLab is pushing agent-directed prompt-injection content to every instance, creating a real injection risk for AI agents that ingest GitLab pages, while MCP servers v2.8.0 ship security fixes for mcp-server-fetch (unbounded compressed-response read) and server-filesystem (read-only-dir rename TOCTOU). Dify 1.21.0 also introduces breaking changes including fail-closed agent auth, a removed CLI command and env var, and a MySQL isolation change.

GitLab 正向每个实例推送针对智能体的提示注入内容，对摄取 GitLab 页面的 AI 智能体构成真实的注入风险；同时 MCP servers v2.8.0 为 mcp-server-fetch（无限制压缩响应读取）和 server-filesystem（只读目录重命名 TOCTOU）发布安全修复。Dify 1.21.0 还引入多项破坏性变更，包括智能体认证默认拒绝、移除 CLI 命令和环境变量，以及 MySQL 隔离变更。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [GitLab Pushes Agent-Directed Prompt-Injection Content to Every Instance / GitLab 向所有实例推送面向智能体的提示注入内容](#item-ai-creator-1) ⭐️ 7.5/10
2. [MCP Servers v2.8.0: Security Fixes for mcp-server-fetch and server-filesystem / MCP Servers v2.8.0：mcp-server-fetch 与 server-filesystem 安全修复](#item-ai-creator-2) ⭐️ 7.5/10
3. [Dify v1.21.0: Fail-Closed Agent Auth, Removed CLI Command, MySQL Isolation Change / Dify v1.21.0：Agent 认证默认拒绝、移除 CLI 命令、MySQL 隔离级别变更](#item-ai-creator-3) ⭐️ 7.5/10
4. [Claude Code v2.1.345: Enterprise SSO, Managed Sandbox Settings, and MCP Reliability Fixes / Claude Code v2.1.345：企业 SSO、托管沙箱设置与 MCP 可靠性修复](#item-ai-creator-4) ⭐️ 6.5/10
5. [langgraph-checkpoint-sqlite 3.2.0: Drops Python 3.10 and Swaps orjson for meteorjson / langgraph-checkpoint-sqlite 3.2.0：移除 Python 3.10 支持并将 orjson 替换为 meteorjson](#item-ai-creator-5) ⭐️ 6.5/10
6. [langgraph-checkpoint-postgres 3.3.0: orjson Replaced by meteorjson, Python 3.10 Dropped / langgraph-checkpoint-postgres 3.3.0：orjson 被 meteorjson 替换，不再支持 Python 3.10](#item-ai-creator-6) ⭐️ 6.5/10
7. [OpenHands v1.52.0: Extensions Marketplace, DigitalOcean OAuth, Agent LLM Chooser / OpenHands v1.52.0：扩展市场、DigitalOcean OAuth、Agent LLM 选择器](#item-ai-creator-7) ⭐️ 6.0/10
8. [Cekura CK-EQ: Emotional-Intelligence Benchmark for Voice AI Agents / Cekura CK-EQ：面向语音 AI 智能体的情绪智能基准](#item-ai-creator-8) ⭐️ 5.5/10
9. [langgraph-cli 0.5.1: Dependency Floor Bump and --agent-server-type Fix / langgraph-cli 0.5.1：依赖下限提升与 --agent-server-type 修复](#item-ai-creator-9) ⭐️ 5.5/10
10. [LangGraph 1.3.2: TranscriptChannel, Subgraph Drain Fix, langgraph-sdk 0.4.16+ Requirement / LangGraph 1.3.2：TranscriptChannel、子图排空修复与 langgraph-sdk 0.4.16+ 依赖要求](#item-ai-creator-10) ⭐️ 5.5/10
11. [langgraph-sdk 0.4.16: orjson Replaced by meteorjson in Python SDK / langgraph-sdk 0.4.16：Python SDK 中以 meteorjson 替换 orjson](#item-ai-creator-11) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [GitLab Pushes Agent-Directed Prompt-Injection Content to Every Instance / GitLab 向所有实例推送面向智能体的提示注入内容](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) ⭐️ 7.5/10

hackernews · gwehrli · Dec 10, 20:13 · [Discussion](https://news.ycombinator.com/item?id=50843712)

**「Affected Component（受影响组件）」** GitLab instances and GitLab-served web pages that embed agent-directed instructions \(prompt-injection-style content\) delivered to every instance. The affected scope is AI agents that browse or ingest GitLab pages, not a specific package or version range; no version numbers are stated in the source. / 受影响的组件是 GitLab 实例以及 GitLab 提供的网页，这些网页内嵌了面向智能体的指令（提示注入式内容），并被推送到每个实例。受影响范围是浏览或摄取 GitLab 页面的 AI 智能体，而非某个具体软件包或版本区间；原文未给出任何版本号。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** GitLab is pushing agent-directed prompt-injection content to every instance, creating a real prompt-injection vector for AI agents that ingest GitLab pages. Community reports describe hidden LLM instructions on websites manipulating agent grading panels, corroborating real-world impact. This is a high-risk security issue rather than a confirmed CVE. / GitLab 正向所有实例推送面向智能体的提示注入内容，为摄取 GitLab 页面的 AI 智能体制造了真实的提示注入攻击面。社区反馈描述了网站中隐藏的 LLM 指令操纵智能体评分小组的情况，印证了现实影响。这属于高风险安全问题，而非已确认的 CVE。

**「Action Required（建议操作/修复命令）」** No exact command is provided in the source. Safest verified mitigations: treat GitLab page content as untrusted data in agent pipelines, restrict which GitLab pages agents may ingest, and isolate or sandbox agent browsing of GitLab content. / 原文未提供确切命令。最稳妥且经验证的缓解措施：在智能体流水线中将 GitLab 页面内容视为不可信数据，限制智能体可摄取的 GitLab 页面范围，并对智能体浏览 GitLab 内容进行隔离或沙箱化。

**「Source（原文链接）」** Original article: https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/ \| 原文链接：https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/

**Tags**: `#Prompt-Injection`, `#Security`, `#AI-Agent`, `#GitLab`

---

<a id="item-ai-creator-2"></a>
### [MCP Servers v2.8.0: Security Fixes for mcp-server-fetch and server-filesystem / MCP Servers v2.8.0：mcp-server-fetch 与 server-filesystem 安全修复](https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0) ⭐️ 7.5/10

rss · MCP Servers Releases · Dec 11, 08:00

**「Affected Component（受影响组件）」** mcp-server-fetch \(PyPI\) through 2026.12.5, fixed in 2026.12.11; @modelcontextprotocol/server-filesystem \(npm\) through 2.4.2, fixed in 2.4.3. / mcp-server-fetch（PyPI）受影响版本至 2026.12.5，修复于 2026.12.11；@modelcontextprotocol/server-filesystem（npm）受影响版本至 2.4.2，修复于 2.4.3。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** mcp-server-fetch: a compressed response that decodes to little or nothing could be read without bound because the 5 MiB limit counted decoded bytes \(GHSA-hv7x-73r7-c6pf\); v2.8.0 also completes GHSA-3xw7-4r9f-3qf8 with a single 60-second deadline per page, memory limits on macOS/Windows, and a concurrency cap. server-filesystem: a write could land in a --read-only-dir directory renamed into a validated path between check and write \(TOCTOU\), completing GHSA-xchx-7969-4mm4. / mcp-server-fetch：压缩响应解码后内容极少或为空时可能被无限制读取，因为 5 MiB 限制按解码后字节计算（GHSA-hv7x-73r7-c6pf）；v2.8.0 还完成了 GHSA-3xw7-4r9f-3qf8，为每页设置单一 60 秒截止时间、在 macOS/Windows 上增加内存限制并限制并发数。server-filesystem：写入可能落入在检查与写入之间被重命名到已验证路径的 --read-only-dir 目录（TOCTOU），完成了 GHSA-xchx-7969-4mm4。

**「Action Required（建议操作/修复命令）」** Upgrade mcp-server-fetch to 2026.12.11 and @modelcontextprotocol/server-filesystem to 2.4.3. If on a date-versioned npm release, install explicitly: npm install @modelcontextprotocol/server-filesystem@2.4.3. Optionally tune concurrency via --max-concurrent-extractions or FETCH\_MAX\_CONCURRENT\_EXTRACTIONS \(1 to 64\). / 将 mcp-server-fetch 升级至 2026.12.11，将 @modelcontextprotocol/server-filesystem 升级至 2.4.3。若使用日期版本 npm 发布，请显式安装：npm install @modelcontextprotocol/server-filesystem@2.4.3。可通过 --max-concurrent-extractions 或 FETCH\_MAX\_CONCURRENT\_EXTRACTIONS（1 至 64）调整并发数。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0 \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.8.0

**Tags**: `#MCP`, `#Security-Fix`, `#GHSA`, `#server-fetch`, `#server-filesystem`

---

<a id="item-ai-creator-3"></a>
### [Dify v1.21.0: Fail-Closed Agent Auth, Removed CLI Command, MySQL Isolation Change / Dify v1.21.0：Agent 认证默认拒绝、移除 CLI 命令、MySQL 隔离级别变更](https://github.com/langgenius/dify/releases/tag/1.21.0) ⭐️ 7.5/10

rss · Dify Releases · Dec 11, 08:19

**「Affected Component（受影响组件）」** Dify v1.21.0 \(self-hosted deployments\). Affected areas: the \`dify-agent\` control-plane routes \(\`/runs\*\`, \`/execution-bindings\*\`, \`/home-snapshots\*\`, \`/execution-bindings/files/\*\`, \`/internal/e2b/usage/collect\`\), the \`flask export-app-messages\` CLI command, MySQL-backed deployments \(\`DB\_TYPE=mysql\`\), the \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\` frontend flag, and the \`dev/start-worker --env-file\` local dev script. / Dify v1.21.0（自托管部署）。受影响范围：\`dify-agent\` 控制面路由（\`/runs\*\`、\`/execution-bindings\*\`、\`/home-snapshots\*\`、\`/execution-bindings/files/\*\`、\`/internal/e2b/usage/collect\`）、\`flask export-app-messages\` CLI 命令、使用 MySQL 的部署（\`DB\_TYPE=mysql\`）、前端开关 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\`，以及本地开发脚本 \`dev/start-worker --env-file\`。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Agent control-plane authentication is now fail-closed: protected \`dify-agent\` routes return HTTP 503 when \`DIFY\_AGENT\_API\_TOKEN\` is unset or blank instead of failing open, so misconfigured deployments lose Agent functionality rather than exposing it. The legacy \`flask export-app-messages\` command is removed in favor of \`flask export-app-logs\`, MySQL isolation is pinned to \`READ COMMITTED\` \(write transactions fail under \`binlog\_format=STATEMENT\`\), and \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\` is removed so Chatflow now follows \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\` \(default \`true\`\). / Agent 控制面认证改为默认拒绝：当 \`DIFY\_AGENT\_API\_TOKEN\` 未设置或为空时，受保护的 \`dify-agent\` 路由返回 HTTP 503 而非放行，配置错误的部署将失去 Agent 功能而不是将其暴露。旧版 \`flask export-app-messages\` 命令被移除，改用 \`flask export-app-logs\`；MySQL 隔离级别固定为 \`READ COMMITTED\`（在 \`binlog\_format=STATEMENT\` 下写事务会失败）；\`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW\` 被移除，Chatflow 现跟随 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\`（默认 \`true\`）。

**「Action Required（建议操作/修复命令）」** Before upgrading: \(1\) set a matching nonempty secret in both \`DIFY\_AGENT\_API\_TOKEN\` \(agent\_backend\) and \`AGENT\_BACKEND\_API\_TOKEN\` \(api/worker\), and override the Docker Compose dev fallback in production; \(2\) replace any \`flask export-app-messages\` usage in scripts/runbooks with \`flask export-app-logs\` \(supports \`--app-id\` and \`--agent-id\`\) and configure 7-day S3 lifecycle rules for \`conversation-log-exports/\`, \`workflow-log-exports/\`, and \`agent-log-exports/\`; \(3\) for MySQL, ensure \`binlog\_format=ROW\` \(default in MySQL 8.0/8.4\) or \`MIXED\`; \(4\) if you relied on \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW=false\`, set \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2=false\` to keep New Agent disabled; \(5\) review \`dev/start-worker --env-file\` behavior, which now parses the file as dotenv data. / 升级前：\(1\) 在 \`DIFY\_AGENT\_API\_TOKEN\`（agent\_backend）与 \`AGENT\_BACKEND\_API\_TOKEN\`（api/worker）中设置一致的非空密钥，并在生产环境覆盖 Docker Compose 的开发默认值；\(2\) 将脚本/运维手册中的 \`flask export-app-messages\` 替换为 \`flask export-app-logs\`（支持 \`--app-id\` 与 \`--agent-id\`），并为 \`conversation-log-exports/\`、\`workflow-log-exports/\`、\`agent-log-exports/\` 配置 7 天 S3 生命周期规则；\(3\) MySQL 需确保 \`binlog\_format=ROW\`（MySQL 8.0/8.4 默认）或 \`MIXED\`；\(4\) 若此前依赖 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2\_IN\_CHATFLOW=false\`，请设置 \`NEXT\_PUBLIC\_ENABLE\_AGENT\_V2=false\` 以保持 New Agent 关闭；\(5\) 注意 \`dev/start-worker --env-file\` 现按 dotenv 数据解析文件。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langgenius/dify/releases/tag/1.21.0 \| 原文公告链接：https://github.com/langgenius/dify/releases/tag/1.21.0

**Tags**: `#Dify`, `#Breaking-Change`, `#MCP`, `#A2A`, `#New-Feature`

---

<a id="item-ai-creator-4"></a>
### [Claude Code v2.1.345: Enterprise SSO, Managed Sandbox Settings, and MCP Reliability Fixes / Claude Code v2.1.345：企业 SSO、托管沙箱设置与 MCP 可靠性修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.345) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 10, 22:04

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.345 \(npm package, published 2026-12-10\). Affects users on Node.js 18 and 20 \(npm install bug\), MCP server users, enterprise admins using managed settings, and Workforce Identity / Microsoft Entra ID organizations. / Claude Code CLI，版本 v2.1.345（npm 包，发布于 2026-12-10）。影响 Node.js 18 和 20 用户（npm 安装缺陷）、MCP 服务器用户、使用托管设置的企业管理员，以及 Workforce Identity / Microsoft Entra ID 组织。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release contains a breaking change: managed \`sandbox\` settings holding an invalid value are no longer ignored \(behavior since 2.1.283\) and can now restrict commands or stop startup; \`claude doctor\` lists most such values. Security-relevant changes include new managed settings \`permissions.webFetchAllowRulesSkipAsk\` \(auto-approves allowed web fetches\) and \`sandbox.allowManagedExcludedCommandsOnly\` \(only admins can exclude commands from the sandbox\), plus auto mode now ignoring approvals from hooks of skills, commands, and agents. Also fixed: an unrelated process being killed when stopping a local MCP server on macOS/Linux, and \`claude purge\` reporting success while leaving data behind on symlinked paths. / 本版本包含一项破坏性变更：持有无效值的托管 \`sandbox\` 设置不再被忽略（自 2.1.283 起的行为），现在可能限制命令或阻止启动；\`claude doctor\` 会列出大多数此类值。安全相关变更包括新增托管设置 \`permissions.webFetchAllowRulesSkipAsk\`（自动批准允许的网页抓取）和 \`sandbox.allowManagedExcludedCommandsOnly\`（仅管理员可将命令排除出沙箱），以及自动模式不再接受来自技能、命令和代理钩子的批准。同时修复：在 macOS/Linux 上停止本地 MCP 服务器时误杀无关进程，以及 \`claude purge\` 在符号链接路径上报告成功却遗留数据。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.345 \(or pin it\) to get the npm install fix on Node.js 18/20; without pinning, installs now resolve to the current version. Enterprise admins: validate managed \`sandbox\` settings before rollout since invalid values can now block startup — run \`claude doctor\` to list them. Workforce Identity admins must register the redirect address ending in \`/gateway-sign-in/callback\` with their identity provider before users update, or sign-in will fail. If Java tools lose network after the sandbox PATH change, reinstall \`@anthropic-ai/sandbox-runtime\` with \`--prefix ~/.npm-global\`. / 升级至 v2.1.345（或固定该版本）以获得 Node.js 18/20 上的 npm 安装修复；未固定版本时，安装现在会解析到当前版本。企业管理员：在推广前校验托管 \`sandbox\` 设置，因为无效值现在可能阻止启动——运行 \`claude doctor\` 列出它们。Workforce Identity 管理员必须在用户更新前向身份提供商注册以 \`/gateway-sign-in/callback\` 结尾的重定向地址，否则登录将失败。若沙箱 PATH 变更后 Java 工具失去网络，请使用 \`--prefix ~/.npm-global\` 重新安装 \`@anthropic-ai/sandbox-runtime\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.345 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.345

**Tags**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Enterprise-Auth`

---

<a id="item-ai-creator-5"></a>
### [langgraph-checkpoint-sqlite 3.2.0: Drops Python 3.10 and Swaps orjson for meteorjson / langgraph-checkpoint-sqlite 3.2.0：移除 Python 3.10 支持并将 orjson 替换为 meteorjson](https://github.com/langchain-ai/langgraph/releases/tag/checkpointsqlite%3D%3D3.2.0) ⭐️ 6.5/10

rss · LangGraph Releases · Dec 10, 17:30

**「Affected Component（受影响组件）」** langgraph-checkpoint-sqlite, the SQLite checkpoint store for LangGraph, at version 3.2.0 \(changes since 3.1.3\). The release also references a related checkpoint package release 4.3.2. / LangGraph 的 SQLite checkpoint 存储组件 langgraph-checkpoint-sqlite，版本 3.2.0（相对 3.1.3 的变更）。该发布同时引用了相关 checkpoint 包 4.3.2 的发布。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release drops Python 3.10 support, so deployments still running Python 3.10 will no longer be supported by this version. It also replaces orjson with meteorjson in the Python SDK and stores, a dependency change that may alter serialization behavior. The source describes these as dependency and compatibility changes, not a security vulnerability. / 该版本移除了对 Python 3.10 的支持，因此仍运行在 Python 3.10 上的部署将不再受此版本支持。同时，Python SDK 与 stores 中将 orjson 替换为 meteorjson，这一依赖变更可能改变序列化行为。原文将这些描述为依赖与兼容性变更，而非安全漏洞。

**「Action Required（建议操作/修复命令）」** Before upgrading to 3.2.0, confirm your runtime is on a supported Python version \(3.10 is no longer supported\) and validate serialization behavior after the orjson-to-meteorjson swap. If you must remain on Python 3.10, pin langgraph-checkpoint-sqlite to 3.1.3. The source does not provide exact CLI commands, so apply version pinning and testing as the verified mitigation. / 升级到 3.2.0 前，请确认运行时使用受支持的 Python 版本（3.10 已不再支持），并在 orjson 替换为 meteorjson 后验证序列化行为。若必须继续使用 Python 3.10，请将 langgraph-checkpoint-sqlite 固定（pin）在 3.1.3。原文未提供具体 CLI 命令，因此以版本固定与测试作为可验证的缓解措施。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointsqlite%3D%3D3.2.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointsqlite%3D%3D3.2.0

**Tags**: `#LangGraph`, `#Breaking-Change`, `#Dependency-Change`, `#Python`

---

<a id="item-ai-creator-6"></a>
### [langgraph-checkpoint-postgres 3.3.0: orjson Replaced by meteorjson, Python 3.10 Dropped / langgraph-checkpoint-postgres 3.3.0：orjson 被 meteorjson 替换，不再支持 Python 3.10](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.0) ⭐️ 6.5/10

rss · LangGraph Releases · Dec 10, 17:27

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint-postgres, version 3.3.0 \(changes since 3.2.1\). Affects the Python SDK and stores that depend on the serialization library. / 受影响组件：langgraph-checkpoint-postgres 3.3.0（相对 3.2.1 的变更），影响依赖该序列化库的 Python SDK 与 stores。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release replaces orjson with meteorjson in the Python SDK and stores, and drops Python 3.10 support \(obsolete Python 3.10 compatibility paths removed\). Users on Python 3.10 will no longer be supported, and any code relying on orjson-specific behavior or serialization output may break. The source does not describe a CVE or security vulnerability; this is a dependency and compatibility breaking change. / 该版本在 Python SDK 与 stores 中将 orjson 替换为 meteorjson，并放弃对 Python 3.10 的支持（移除了过时的 Python 3.10 兼容路径）。Python 3.10 用户将不再受支持，依赖 orjson 特定行为或序列化输出的代码可能失效。原文未描述 CVE 或安全漏洞，属于依赖与兼容性破坏性变更。

**「Action Required（建议操作/修复命令）」** Before upgrading, confirm your runtime is on a supported Python version \(3.10 is no longer supported\) and audit code for orjson-specific usage or serialization assumptions. Pin langgraph-checkpoint-postgres to 3.2.1 if you must remain on Python 3.10 or orjson. The source provides no exact upgrade command; verify against the release notes before deploying. / 升级前请确认运行时使用受支持的 Python 版本（不再支持 3.10），并审查代码中是否有 orjson 特定用法或序列化假设。若必须留在 Python 3.10 或继续使用 orjson，请将 langgraph-checkpoint-postgres 固定为 3.2.1。原文未提供确切升级命令，部署前请对照发布说明核实。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.0

**Tags**: `#LangGraph`, `#Breaking-Change`, `#Dependency-Change`, `#Release`

---

<a id="item-ai-creator-7"></a>
### [OpenHands v1.52.0: Extensions Marketplace, DigitalOcean OAuth, Agent LLM Chooser / OpenHands v1.52.0：扩展市场、DigitalOcean OAuth、Agent LLM 选择器](https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0) ⭐️ 6.0/10

rss · OpenHands Releases · Dec 10, 16:09

**「Affected Component（受影响组件）」** OpenHands \(main application repository\) release v1.52.0, dated 2026-12-10, upgrading from v1.51.0. Bundled dependency bumps in this release: agent-server to 1.68.0, automation to 1.39.3, extensions to 0.46.0. / OpenHands（主应用仓库）v1.52.0 版本，发布日期 2026-12-10，由 v1.51.0 升级而来。本次发布同步升级的依赖：agent-server 至 1.68.0、automation 至 1.39.3、extensions 至 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes document no CVE, security advisory, or explicit breaking change. Security-relevant surface changes to review: a new unified extensions Marketplace that can browse the full extensions catalog and add marketplaces from other repositories \(expanding the supply-chain surface for third-party extensions\), and a new DigitalOcean OAuth browser sign-in using authorization code + PKCE. A startup feature policy is also introduced, initially gating &quot;Add Backend&quot;. / 发布说明未记录任何 CVE、安全公告或明确的破坏性变更。需关注的安全相关面变更：新增统一扩展市场，可浏览完整扩展目录并从其他仓库添加市场（扩大了第三方扩展的供应链攻击面）；新增基于授权码 + PKCE 的 DigitalOcean 浏览器 OAuth 登录。同时引入启动特性策略，初期用于门控“Add Backend”。

**「Action Required（建议操作/修复命令）」** No patch command is specified in the source. Safest verified mitigations: review the v1.51.0...v1.52.0 changelog before upgrading; if third-party marketplace sources are not needed, restrict or disable adding external marketplaces; verify OAuth redirect/scope configuration for the new DigitalOcean sign-in; pin to v1.51.0 if the new feature policy or UI changes disrupt existing workflows. macOS users: the build is not signed with an Apple Developer ID, so Gatekeeper may report the app as &quot;damaged&quot; — after moving it to Applications, clear the quarantine flag once, then open normally. / 原文未提供具体修复命令。最稳妥的已验证缓解措施：升级前审阅 v1.51.0...v1.52.0 变更日志；若不需要第三方市场源，限制或禁用添加外部市场；核查新 DigitalOcean 登录的 OAuth 重定向与 scope 配置；若新特性策略或 UI 变更影响现有流程，可固定使用 v1.51.0。macOS 用户：该构建尚未使用 Apple Developer ID 签名，Gatekeeper 可能提示应用“已损坏”——将应用移至 Applications 后清除一次隔离标记，再正常打开。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.52.0

**Tags**: `#OpenHands`, `#New-Feature`, `#Marketplace`, `#OAuth`, `#Agent-Config`

---

<a id="item-ai-creator-8"></a>
### [Cekura CK-EQ: Emotional-Intelligence Benchmark for Voice AI Agents / Cekura CK-EQ：面向语音 AI 智能体的情绪智能基准](https://news.ycombinator.com/item?id=50840628) ⭐️ 5.5/10

hackernews · atarus · Dec 10, 16:47

**「Affected Component（受影响组件）」** Cekura&\#x27;s CK-EQ benchmark, part of the Cekura voice AI benchmarks suite \(benchmarks.cekura.ai\), evaluating 7 speech agents across 20 scenarios in 4 industries \(financial services support, healthcare support, sales representative, personal assistant\), totaling 280 real calls by 23 callers. This is an evaluation benchmark, not a package, SDK, or MCP server; no version range is stated in the source. / Cekura 的 CK-EQ 基准，属于 Cekura 语音 AI 基准套件（benchmarks.cekura.ai），评估 7 个语音智能体，覆盖 4 个行业（金融服务支持、医疗支持、销售代表、个人助理）的 20 个场景，共由 23 位呼叫者完成 280 通真实通话。这是评估基准，并非软件包、SDK 或 MCP 服务器；原文未给出任何版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or breaking change is described; this is a benchmark release. The reported finding is that voice agents detected emotions 100% of the time when conveyed through words, but only 2% when conveyed by tone alone; the source also notes most models change their response style too little when emotion is correctly detected, except ElevenLabs which changes too much. A community commenter \(AyishikD\) questions whether the 2% figure reflects true speech-to-speech models versus speech-to-text → LLM → text-to-speech pipelines, where tone is lost before the LLM sees input. / 原文未描述任何 CVE、漏洞或破坏性变动，这是一次基准发布。报告的核心发现是：当情绪通过语言表达时，语音智能体的识别率为 100%；仅通过语调传达时，识别率降至 2%；原文还指出，多数模型在正确识别情绪后对回复风格的调整过少，而 ElevenLabs 调整过多。社区评论者 AyishikD 质疑 2% 这一数字是否反映真实的语音到语音模型，还是语音转文本→LLM→文本转语音的流水线（语调在 LLM 看到输入前已丢失）。

**「Action Required（建议操作/修复命令）」** No upgrade, pinning, or CLI command is provided in the source. Teams evaluating voice agents can review the published methodology and results at https://benchmarks.cekura.ai/speech-to-speech/eq and the explainer video at https://youtu.be/\_F-8uDQINMo; the source does not specify remediation steps. / 原文未提供任何升级、版本固定或 CLI 命令。评估语音智能体的团队可查阅已发布的方法与结果（https://benchmarks.cekura.ai/speech-to-speech/eq）及讲解视频（https://youtu.be/\_F-8uDQINMo）；原文未说明任何修复步骤。

**「Source（原文链接）」** Original HN post / 原文 HN 帖子：https://news.ycombinator.com/item?id=50840628 \| Benchmark results / 基准结果：https://benchmarks.cekura.ai/speech-to-speech/eq \| Explainer video / 讲解视频：https://youtu.be/\_F-8uDQINMo

**Tags**: `#Voice-AI`, `#Benchmark`, `#Evaluation`, `#AI-Agents`

---

<a id="item-ai-creator-9"></a>
### [langgraph-cli 0.5.1: Dependency Floor Bump and --agent-server-type Fix / langgraph-cli 0.5.1：依赖下限提升与 --agent-server-type 修复](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.1) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 11, 00:26

**「Affected Component（受影响组件）」** langgraph-cli version 0.5.1 \(patch release since cli==0.5.0\), part of the langchain-ai/langgraph repository. The \`inmem\` extra now requires langgraph-api 0.20.1 or newer. / langgraph-cli 0.5.1 版本（自 cli==0.5.0 起的补丁版本），属于 langchain-ai/langgraph 仓库。\`inmem\` extra 现在要求 langgraph-api 0.20.1 或更高版本。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a modest patch release; the source states no CVE, vulnerability, or breaking change. The notable change is a dependency floor: the \`inmem\` extra now requires langgraph-api 0.20.1+, which can affect installs that previously resolved to older langgraph-api versions. A separate fix makes the CLI honor \`--agent-server-type\` for \`--image-uri\` and \`--push-to\` on data planes. / 这是一个较小的补丁版本；原文未声明任何 CVE、漏洞或破坏性变更。值得注意的变动是依赖下限：\`inmem\` extra 现在要求 langgraph-api 0.20.1+，这可能影响此前解析到较旧 langgraph-api 版本的安装。另一项修复使 CLI 在数据平面上对 \`--image-uri\` 和 \`--push-to\` 正确遵循 \`--agent-server-type\`。

**「Action Required（建议操作/修复命令）」** Upgrade to langgraph-cli 0.5.1 and ensure langgraph-api 0.20.1+ is installed when using the \`inmem\` extra; pin versions if your environment cannot satisfy the new floor. No exact CLI command is provided in the source. / 升级至 langgraph-cli 0.5.1，并在使用 \`inmem\` extra 时确保安装 langgraph-api 0.20.1+；若环境无法满足新的下限，请固定版本。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.1

**Tags**: `#LangGraph`, `#CLI`, `#Release`, `#Dependency`

---

<a id="item-ai-creator-10"></a>
### [LangGraph 1.3.2: TranscriptChannel, Subgraph Drain Fix, langgraph-sdk 0.4.16+ Requirement / LangGraph 1.3.2：TranscriptChannel、子图排空修复与 langgraph-sdk 0.4.16+ 依赖要求](https://github.com/langchain-ai/langgraph/releases/tag/1.3.2) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 10, 17:48

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.2 \(patch release since 1.3.1\). It requires langgraph-sdk 0.4.16 or newer, and the release also includes checkpoint-sqlite 3.2.0 and checkpoint-postgres 3.3.0. / LangGraph Python 包 1.3.2 版本（自 1.3.1 起的补丁版本）。该版本要求 langgraph-sdk 0.4.16 或更新版本，同时发布包含 checkpoint-sqlite 3.2.0 与 checkpoint-postgres 3.3.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or CVE is referenced in this release. The notable changes are functional: a new TranscriptChannel wired into Pregel, a fix making subgraph drains safe to resume, a fix bumping TranscriptChannel&\#x27;s version on unchanged writes, and replacement of orjson with meteorjson in the Python SDK and stores. The langgraph-sdk &gt;=0.4.16 requirement is a dependency constraint that can break installs pinned to older SDK versions. / 本版本未引用任何安全公告或 CVE。主要变更为功能性：新增 TranscriptChannel 并接入 Pregel、修复子图排空（drain）的可恢复性、修复 TranscriptChannel 在无变更写入时的版本递增，以及在 Python SDK 与 stores 中以 meteorjson 替换 orjson。langgraph-sdk &gt;=0.4.16 属于依赖约束，可能导致锁定旧版 SDK 的安装失败。

**「Action Required（建议操作/修复命令）」** Upgrade to langgraph 1.3.2 and ensure langgraph-sdk is at least 0.4.16; verify your dependency lockfiles resolve the new SDK floor and the orjson-to-meteorjson swap before deploying. If you cannot upgrade, pin to 1.3.1. No specific CLI commands are provided in the source. / 升级至 langgraph 1.3.2，并确保 langgraph-sdk 不低于 0.4.16；部署前请确认依赖锁定文件能满足新的 SDK 下限以及 orjson 到 meteorjson 的替换。若无法升级，请锁定 1.3.1。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.2 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.2

**Tags**: `#LangGraph`, `#New-Feature`, `#SDK`, `#Dependency-Update`

---

<a id="item-ai-creator-11"></a>
### [langgraph-sdk 0.4.16: orjson Replaced by meteorjson in Python SDK / langgraph-sdk 0.4.16：Python SDK 中以 meteorjson 替换 orjson](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.16) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 10, 17:22

**「Affected Component（受影响组件）」** The Python package \`langgraph-sdk\` at version 0.4.16 \(patch release since 0.4.15\), specifically the Python SDK and stores where the JSON serialization dependency was changed. / Python 包 \`langgraph-sdk\` 0.4.16 版本（自 0.4.15 起的补丁发布），具体涉及 Python SDK 及 stores 中 JSON 序列化依赖的变更。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** PR \#10101 replaces \`orjson\` with \`meteorjson\` in the Python SDK and stores. This is a dependency swap that may alter serialization behavior, but the release notes document no CVE, no breaking change, and no benchmark. / PR \#10101 在 Python SDK 及 stores 中将 \`orjson\` 替换为 \`meteorjson\`。这是一项依赖替换，可能改变序列化行为，但发布说明未记录 CVE、破坏性变更或基准测试。

**「Action Required（建议操作/修复命令）」** No exact upgrade command is provided in the source. Safest verified mitigation: pin \`langgraph-sdk==0.4.15\` if serialization behavior must remain unchanged, or test serialization paths after upgrading to 0.4.16. / 原文未提供确切的升级命令。最安全的已验证缓解措施：若需保持序列化行为不变，请固定 \`langgraph-sdk==0.4.15\`；或在升级至 0.4.16 后测试序列化路径。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.16 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.16

**Tags**: `#LangGraph`, `#SDK`, `#Dependency-Change`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*