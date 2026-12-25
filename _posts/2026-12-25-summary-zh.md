---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-25 (ZH)"
date: 2026-12-25
lang: zh
---

> 从 10 条内容中筛选出 3 条重要资讯。

---

## Executive TL;DR / 核心摘要

Dify 1.21.1 is the top risk today, adding MCP agent access controls but shipping breaking changes to workflow checkpoint compatibility, Web deployment commands, and OpenAPI behavior. Lower-severity items include an n8n 3.8.2 SSO fix for project access not being revoked when the roles claim is absent, and OpenAI Agents Python SDK v0.30.0 fixes for guardrail input format, RunState/handoff resume, and session-history compaction.

今日最高风险为 Dify 1.21.1，新增 MCP 智能体访问控制，但对工作流检查点兼容性、Web 部署命令和 OpenAPI 行为引入了破坏性变更。较低风险项包括 n8n 3.8.2 修复角色声明缺失时项目访问未撤销的 SSO 缺陷，以及 OpenAI Agents Python SDK v0.30.0 对护栏输入格式、RunState/交接恢复和会话历史压缩的修复。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Dify v1.21.1: Breaking Changes to Workflow Checkpoints, Web Deployment, OpenAPI, and KnowledgeFS / Dify v1.21.1：工作流检查点、Web 部署、OpenAPI 与 KnowledgeFS 破坏性变更](#item-ai-creator-1) ⭐️ 7.5/10
2. [n8n@3.8.2: SSO Project Access Fix / n8n@3.8.2：SSO 项目访问权限修复](#item-ai-creator-2) ⭐️ 5.5/10
3. [OpenAI Agents Python SDK v0.30.0: Guardrail Input Format, RunState/Handoff Fixes, MCP 2.3.0 Bump / OpenAI Agents Python SDK v0.30.0：Guardrail 输入格式、RunState/Handoff 修复与 MCP 2.3.0 升级](#item-ai-creator-3) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Dify v1.21.1: Breaking Changes to Workflow Checkpoints, Web Deployment, OpenAPI, and KnowledgeFS / Dify v1.21.1：工作流检查点、Web 部署、OpenAPI 与 KnowledgeFS 破坏性变更](https://github.com/langgenius/dify/releases/tag/1.21.1) ⭐️ 7.5/10

rss · Dify Releases · 12月25日 04:21

**「Affected Component（受影响组件）」** Dify v1.21.1 \(self-hosted Community Edition\), including workflow resume workers \(Graphon 0.10.0\), the Dify Web frontend, the OpenAPI endpoints for published apps and DSL imports, and the legacy KnowledgeFS Compose profiles. / Dify v1.21.1（自托管社区版），涉及工作流恢复 worker（Graphon 0.10.0）、Dify Web 前端、已发布应用的 OpenAPI 端点与 DSL 导入，以及旧版 KnowledgeFS Compose profiles。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Graphon 0.10.0 reads older reply checkpoints but writes v4 when a run pauses, and workers on 1.21.0 cannot read v4, so a rolling deployment can strand paused runs unless old consumers are drained first. Dify Web now runs as a Vite single-page app with React Router v8 and a Hono server, requiring new build/start commands and literal \`.env\*\` values. OpenAPI behavior also changes: streams omit node, loop and iteration inputs/outputs and token usage, \`stop.task\` returns 404 for missing or foreign replies, \`invite\_url\` can be null, linked DSLs are limited to 10 MiB, non-Start nodes reject unused inputs and \`\#env.\*\#\` overrides with 400, and unpublished Workflow/Chatflow runs return 409 \`app\_not\_published\`. Legacy KnowledgeFS Compose profiles are removed, and security hardening now masks draft secrets, preserves untouched credentials, requires re-entering MCP provider headers after URL changes, and requires a browser session for device login and MCP consent. / Graphon 0.10.0 可读取旧回复检查点，但在运行暂停时写入 v4，而 1.21.0 的 worker 无法读取 v4，因此滚动部署若不先排空旧消费者，可能导致暂停的运行无法恢复。Dify Web 现为基于 Vite 的单页应用，使用 React Router v8 与 Hono 服务器，需要新的构建/启动命令，且生产服务器按字面读取 \`.env\*\` 值。OpenAPI 行为亦有变化：流式响应省略节点、循环与迭代的输入/输出及 token 用量，\`stop.task\` 对缺失或属于其他调用方的回复返回 404，\`invite\_url\` 可能为 null，链接 DSL 限制为 10 MiB，非 Start 节点对未使用输入和 \`\#env.\*\#\` 覆盖返回 400，未发布的 Workflow/Chatflow 运行返回 409 \`app\_not\_published\`。旧版 KnowledgeFS Compose profiles 被移除；安全加固包括草稿密钥掩码、保留未改动凭据、MCP provider URL 变更后需重新输入 headers，以及设备登录和 MCP 授权需浏览器会话。

**「Action Required（建议操作/修复命令）」** Upgrade workflow resume workers first and roll them back last; drain old consumers before any upgraded component can save a pause. Replace Next.js or vinext launch scripts with \`pnpm -C web run build\` and \`pnpm -C web run start\`, keep \`NEXT\_PUBLIC\_\*\` settings including \`NEXT\_PUBLIC\_BASE\_PATH\`, and resolve \`$\{VAR\}\` references before deployment. Review OpenAPI clients for omitted stream fields, 400/404/409 responses, the 10 MiB DSL limit, and null \`invite\_url\`. Remove \`knowledge-fs\`, \`knowledge-fs-celery\` and \`knowledge-fs-unstructured\` from \`COMPOSE\_PROFILES\`, drop \`knowledge-fs-unstructured-sandbox.compose.yaml\` from custom Compose commands, and back up existing services before transitioning. / 先升级工作流恢复 worker，最后回滚它们；在任何升级组件保存暂停前排空旧消费者。用 \`pnpm -C web run build\` 和 \`pnpm -C web run start\` 替换 Next.js 或 vinext 启动脚本，保留 \`NEXT\_PUBLIC\_\*\` 设置（含 \`NEXT\_PUBLIC\_BASE\_PATH\`），并在部署前解析 \`$\{VAR\}\` 引用。检查 OpenAPI 客户端对省略的流字段、400/404/409 响应、10 MiB DSL 限制及 null \`invite\_url\` 的处理。从 \`COMPOSE\_PROFILES\` 移除 \`knowledge-fs\`、\`knowledge-fs-celery\` 和 \`knowledge-fs-unstructured\`，从自定义 Compose 命令中删除 \`knowledge-fs-unstructured-sandbox.compose.yaml\`，并在迁移前备份现有服务。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langgenius/dify/releases/tag/1.21.1 \| 原文公告链接：https://github.com/langgenius/dify/releases/tag/1.21.1

**标签**: `#Dify`, `#Breaking-Change`, `#MCP`, `#New-Feature`, `#Deployment`

---

<a id="item-ai-creator-2"></a>
### [n8n@3.8.2: SSO Project Access Fix / n8n@3.8.2：SSO 项目访问权限修复](https://github.com/n8n-io/n8n/releases/tag/n8n%403.8.2) ⭐️ 5.5/10

rss · n8n Releases · 12月24日 08:22

**「Affected Component（受影响组件）」** n8n core, release n8n@3.8.2 \(2026-12-24\), which fixes an SSO project access issue introduced or present in earlier releases; the release notes do not state an explicit affected version range. / n8n 核心，版本 n8n@3.8.2（2026-12-24），修复了此前版本中存在或引入的 SSO 项目访问问题；发布说明未给出明确的受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** n8n 3.8.2 fixes a core SSO bug where project access was not revoked when the project roles claim was absent, closing a potential privilege-retention gap. No CVE, GHSA advisory, or severity rating is provided in the release notes. / n8n 3.8.2 修复了一个核心 SSO 缺陷：当 project roles claim 缺失时，项目访问权限未被撤销，从而关闭了潜在的权限残留缺口。发布说明未提供 CVE、GHSA 公告或严重性评级。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@3.8.2 or later to obtain the SSO project access fix; the release notes do not include an exact upgrade command. If upgrading is not immediately possible, review SSO users whose project roles claim may be missing and verify their project access manually. / 升级至 n8n@3.8.2 或更高版本以获取该 SSO 项目访问修复；发布说明未提供具体升级命令。若无法立即升级，请检查 project roles claim 可能缺失的 SSO 用户，并手动核验其项目访问权限。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.8.2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.8.2

**标签**: `#n8n`, `#Security`, `#SSO`, `#Access-Control`, `#Patch-Release`

---

<a id="item-ai-creator-3"></a>
### [OpenAI Agents Python SDK v0.30.0: Guardrail Input Format, RunState/Handoff Fixes, MCP 2.3.0 Bump / OpenAI Agents Python SDK v0.30.0：Guardrail 输入格式、RunState/Handoff 修复与 MCP 2.3.0 升级](https://github.com/openai/openai-agents-python/releases/tag/v0.30.0) ⭐️ 5.5/10

rss · OpenAI Agents Python Releases · 12月24日 08:36

**「Affected Component（受影响组件）」** OpenAI Agents Python SDK \(\`openai-agents-python\`\) v0.30.0, released 2026-12-24, compared against v0.29.0. The release bumps the \`mcp\` dependency from 1.30.0 to 2.3.0, \`pydantic\` from 2.14.3 to 2.14.4, and \`python-multipart\` from 0.0.31 to 0.0.32; example-only dependency updates in \`/examples/realtime/twilio\_sip\` raise \`fastapi\` to &gt;=0.168.1, \`openai\` to &gt;=3.69.1,&lt;4, and \`uvicorn\` to &gt;=0.57.0.
OpenAI Agents Python SDK（\`openai-agents-python\`）v0.30.0，发布于 2026-12-24，对比版本为 v0.29.0。该版本将 \`mcp\` 依赖从 1.30.0 升级至 2.3.0，\`pydantic\` 从 2.14.3 升级至 2.14.4，\`python-multipart\` 从 0.0.31 升级至 0.0.32；\`/examples/realtime/twilio\_sip\` 示例中的依赖更新将 \`fastapi\` 提升至 &gt;=0.168.1、\`openai\` 提升至 &gt;=3.69.1,&lt;4、\`uvicorn\` 提升至 &gt;=0.57.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes describe no security advisory, CVE, or explicitly declared breaking change. The notable change is the \`mcp\` dependency jump from 1.30.0 to 2.3.0, which is a major-version bump and should be treated as a potential compatibility risk for MCP integrations. Security-adjacent fixes include marking hosted MCP WebSocket send/receive timeouts as replay-unsafe \(\#6973\), preserving encrypted session history when pop authentication fails \(\#6996\), preserving unreadable encrypted messages during compaction \(\#6989\), escaping terminal controls in LangChain citation example output \(\#6916\), and preserving TLS while draining Docker uploads \(\#6912\).
发布说明未描述安全公告、CVE 或明确声明的破坏性变更。值得注意的变动是 \`mcp\` 依赖从 1.30.0 跳升至 2.3.0，属于主版本升级，应视为 MCP 集成的潜在兼容性风险。与安全相关的修复包括：将托管 MCP WebSocket 发送/接收超时标记为不可重放（\#6973）、在 pop 认证失败时保留加密会话历史（\#6996）、在压缩期间保留不可读的加密消息（\#6989）、在 LangChain 引用示例输出中转义终端控制字符（\#6916），以及在排空 Docker 上传时保留 TLS（\#6912）。

**「Action Required（建议操作/修复命令）」** Upgrade to v0.30.0 if you rely on the fixed RunState/handoff resume, session-history compaction, or sandbox behaviors. Because \`mcp\` moves from 1.30.0 to 2.3.0, pin and test MCP server integrations before rolling out to production; if compatibility issues appear, pin \`mcp\` to a known-good version in your dependency constraints. No exact CLI command is provided in the source, so use your standard package manager upgrade flow \(e.g., \`pip install -U openai-agents==0.30.0\`\) and verify against your lockfile.
如果你依赖已修复的 RunState/handoff 恢复、会话历史压缩或沙箱行为，请升级至 v0.30.0。由于 \`mcp\` 从 1.30.0 升至 2.3.0，请在投产前固定并测试 MCP 服务器集成；如出现兼容性问题，请在依赖约束中将 \`mcp\` 固定到已知可用版本。原文未提供确切 CLI 命令，请使用常规包管理器升级流程（例如 \`pip install -U openai-agents==0.30.0\`）并对照锁文件进行验证。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.30.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.30.0

**标签**: `#SDK`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Dependency-Update`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*