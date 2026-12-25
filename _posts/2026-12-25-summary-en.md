---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-25 (EN)"
date: 2026-12-25
lang: en
---

> From 10 items, 3 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Dify 1.21.1 is the top risk today, adding MCP agent access controls but shipping breaking changes to workflow checkpoint compatibility, Web deployment commands, and OpenAPI behavior. Lower-severity items include an n8n 3.8.2 SSO fix for project access not being revoked when the roles claim is absent, and OpenAI Agents Python SDK v0.30.0 fixes for guardrail input format, RunState/handoff resume, and session-history compaction.

今日最高风险为 Dify 1.21.1，新增 MCP 智能体访问控制，但对工作流检查点兼容性、Web 部署命令和 OpenAPI 行为引入了破坏性变更。较低风险项包括 n8n 3.8.2 修复角色声明缺失时项目访问未撤销的 SSO 缺陷，以及 OpenAI Agents Python SDK v0.30.0 对护栏输入格式、RunState/交接恢复和会话历史压缩的修复。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Dify v1.21.1: Breaking Changes to Workflow Checkpoints, Web Deployment, OpenAPI, and KnowledgeFS / Dify v1.21.1：工作流检查点、Web 部署、OpenAPI 与 KnowledgeFS 破坏性变更](#item-ai-creator-1) ⭐️ 7.5/10
2. [n8n 3.8.2: SSO Project Access Fix / n8n 3.8.2：SSO 项目访问权限修复](#item-ai-creator-2) ⭐️ 5.5/10
3. [OpenAI Agents Python SDK v0.30.0: Guardrail Input Format, RunState/Handoff Fixes, MCP 2.3.0 Bump / OpenAI Agents Python SDK v0.30.0：Guardrail 输入格式、RunState/Handoff 修复与 MCP 2.3.0 升级](#item-ai-creator-3) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Dify v1.21.1: Breaking Changes to Workflow Checkpoints, Web Deployment, OpenAPI, and KnowledgeFS / Dify v1.21.1：工作流检查点、Web 部署、OpenAPI 与 KnowledgeFS 破坏性变更](https://github.com/langgenius/dify/releases/tag/1.21.1) ⭐️ 7.5/10

rss · Dify Releases · Dec 25, 04:21

**「Affected Component（受影响组件）」** Dify v1.21.1 \(self-hosted Community Edition and custom deployments\). Affected areas: workflow resume workers \(Graphon 0.10.0 checkpoint format\), custom Web deployments \(Next.js/vinext replaced by a Vite SPA with React Router v8 and a Hono server\), OpenAPI consumers of published apps, and legacy KnowledgeFS Compose profiles. / Dify v1.21.1（自托管社区版及自定义部署）。受影响范围：工作流恢复 worker（Graphon 0.10.0 检查点格式）、自定义 Web 部署（Next.js/vinext 被 Vite SPA + React Router v8 + Hono 服务替代）、已发布应用的 OpenAPI 调用方，以及旧版 KnowledgeFS Compose profiles。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Graphon 0.10.0 reads older reply checkpoints and writes v4 when a run pauses, but workers on 1.21.0 cannot read v4, so a mixed-version rolling deployment can break paused workflow resumes. Custom Web deployments must replace Next.js/vinext launch scripts with \`pnpm -C web run build\` and \`pnpm -C web run start\`, and the production server reads \`.env\*\` values literally, so \`$\{VAR\}\` references must be resolved before deployment. OpenAPI behavior also changes: streams omit node/loop/iteration inputs, outputs and token usage plus annotation replies; \`stop.task\` returns 404 for a missing or other-caller-owned reply; \`invite\_url\` can be null; linked DSLs are limited to 10 MiB; non-Start nodes reject unused inputs and \`\#env.\*\#\` overrides with 400; and unpublished Workflow/Chatflow runs return 409 \`app\_not\_published\`. Legacy KnowledgeFS Compose profiles \(\`knowledge-fs\`, \`knowledge-fs-celery\`, \`knowledge-fs-unstructured\`\) are removed from Community Edition, with existing data left in place. / Graphon 0.10.0 可读取旧版回复检查点，并在运行暂停时写入 v4，但 1.21.0 的 worker 无法读取 v4，因此混合版本的滚动部署可能破坏暂停工作流的恢复。自定义 Web 部署必须用 \`pnpm -C web run build\` 和 \`pnpm -C web run start\` 替换 Next.js/vinext 启动脚本，且生产服务器按字面读取 \`.env\*\` 值，部署前需解析 \`$\{VAR\}\` 引用。OpenAPI 行为亦有变化：流式响应省略节点/循环/迭代的输入、输出与 token 用量以及标注回复；\`stop.task\` 对缺失或属于其他调用方的回复返回 404；\`invite\_url\` 可能为 null；链接 DSL 限制为 10 MiB；非 Start 节点对未使用输入和 \`\#env.\*\#\` 覆盖返回 400；未发布的 Workflow/Chatflow 运行返回 409 \`app\_not\_published\`。社区版移除旧版 KnowledgeFS Compose profiles（\`knowledge-fs\`、\`knowledge-fs-celery\`、\`knowledge-fs-unstructured\`），现有数据保留。

**「Action Required（建议操作/修复命令）」** Upgrade workflow resume workers first and roll them back last; drain old consumers before any upgraded component can save a pause. For custom Web deployments, replace Next.js/vinext launch scripts with \`pnpm -C web run build\` and \`pnpm -C web run start\`, keep \`NEXT\_PUBLIC\_\*\` settings including \`NEXT\_PUBLIC\_BASE\_PATH\`, and resolve \`$\{VAR\}\` references before deployment \(the official Web image handles the new entry point\). Review OpenAPI clients for the changed stream fields, 400/404/409 responses, null \`invite\_url\`, and the 10 MiB DSL limit. Remove \`knowledge-fs\`, \`knowledge-fs-celery\` and \`knowledge-fs-unstructured\` from \`COMPOSE\_PROFILES\` and drop \`knowledge-fs-unstructured-sandbox.compose.yaml\` from custom Compose commands; back up existing services and plan their transition separately. / 先升级工作流恢复 worker，最后回滚它们；在任何已升级组件保存暂停前先排空旧消费者。自定义 Web 部署用 \`pnpm -C web run build\` 和 \`pnpm -C web run start\` 替换 Next.js/vinext 启动脚本，保留 \`NEXT\_PUBLIC\_\*\` 设置（含 \`NEXT\_PUBLIC\_BASE\_PATH\`），并在部署前解析 \`$\{VAR\}\` 引用（官方 Web 镜像已处理新入口）。检查 OpenAPI 客户端对变更的流字段、400/404/409 响应、null \`invite\_url\` 及 10 MiB DSL 限制的兼容性。从 \`COMPOSE\_PROFILES\` 移除 \`knowledge-fs\`、\`knowledge-fs-celery\` 和 \`knowledge-fs-unstructured\`，并从自定义 Compose 命令中删除 \`knowledge-fs-unstructured-sandbox.compose.yaml\`；备份现有服务并单独规划迁移。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langgenius/dify/releases/tag/1.21.1 \| 原文公告链接：https://github.com/langgenius/dify/releases/tag/1.21.1

**Tags**: `#Dify`, `#Breaking-Change`, `#MCP`, `#New-Feature`, `#Deployment`

---

<a id="item-ai-creator-2"></a>
### [n8n 3.8.2: SSO Project Access Fix / n8n 3.8.2：SSO 项目访问权限修复](https://github.com/n8n-io/n8n/releases/tag/n8n%403.8.2) ⭐️ 5.5/10

rss · n8n Releases · Dec 24, 08:22

**「Affected Component（受影响组件）」** n8n core, release 3.8.2 \(2026-12-24\), which fixes an SSO project access issue introduced or present in earlier releases; the release notes do not state the full affected version range. / n8n 核心，版本 3.8.2（2026-12-24），修复了此前版本中存在或引入的 SSO 项目访问问题；发布说明未给出完整的受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The patch fixes a core SSO bug where project access was not revoked when the project roles claim was absent, leaving a potential privilege-retention gap for users whose SSO claims no longer grant project roles. No CVE, GHSA, or severity rating is provided in the release notes. / 该补丁修复了核心 SSO 缺陷：当 project roles claim 缺失时，项目访问权限未被撤销，导致 SSO claim 不再授予项目角色的用户可能保留原有权限。发布说明未提供 CVE、GHSA 或严重性评级。

**「Action Required（建议操作/修复命令）」** Upgrade n8n to 3.8.2 or later. The release notes provide no specific CLI command; verify the upgrade through your standard n8n deployment process and confirm that SSO users without a project roles claim no longer retain project access. / 将 n8n 升级至 3.8.2 或更高版本。发布说明未提供具体 CLI 命令；请通过常规 n8n 部署流程完成升级，并确认缺少 project roles claim 的 SSO 用户不再保留项目访问权限。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.8.2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.8.2

**Tags**: `#n8n`, `#Security`, `#SSO`, `#Access-Control`, `#Patch-Release`

---

<a id="item-ai-creator-3"></a>
### [OpenAI Agents Python SDK v0.30.0: Guardrail Input Format, RunState/Handoff Fixes, MCP 2.3.0 Bump / OpenAI Agents Python SDK v0.30.0：Guardrail 输入格式、RunState/Handoff 修复与 MCP 2.3.0 升级](https://github.com/openai/openai-agents-python/releases/tag/v0.30.0) ⭐️ 5.5/10

rss · OpenAI Agents Python Releases · Dec 24, 08:36

**「Affected Component（受影响组件）」** OpenAI Agents Python SDK \(\`openai-agents-python\`\) release v0.30.0, published 2026-12-24. The release bumps the \`mcp\` dependency from 1.30.0 to 2.3.0, \`pydantic\` from 2.14.3 to 2.14.4, and \`python-multipart\` from 0.0.31 to 0.0.32; example-only requirements in \`/examples/realtime/twilio\_sip\` are also updated \(fastapi &gt;=0.168.1, openai &gt;=3.69.1,&lt;4, uvicorn &gt;=0.57.0\). / OpenAI Agents Python SDK（\`openai-agents-python\`）v0.30.0 版本，发布于 2026-12-24。该版本将 \`mcp\` 依赖从 1.30.0 升级至 2.3.0，\`pydantic\` 从 2.14.3 升级至 2.14.4，\`python-multipart\` 从 0.0.31 升级至 0.0.32；同时更新了 \`/examples/realtime/twilio\_sip\` 示例中的依赖要求（fastapi &gt;=0.168.1、openai &gt;=3.69.1,&lt;4、uvicorn &gt;=0.57.0）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes describe no security advisory and no explicitly declared breaking change. The notable risk surface is the major-version jump of the \`mcp\` dependency from 1.30.0 to 2.3.0, which may introduce incompatible MCP client/server behavior for projects relying on the previous MCP API. Several fixes touch security-relevant paths: escaping terminal controls in LangChain citation output \(\#6916\), preserving TLS while draining Docker uploads \(\#6912\), protecting mounted storage during sandbox snapshots/resume/cleanup \(\#6897\), preserving encrypted session history when pop authentication fails \(\#6996\), and marking hosted MCP WebSocket send/receive timeouts as replay-unsafe \(\#6973\). / 发布说明未描述任何安全公告，也未明确声明破坏性变更。主要风险面在于 \`mcp\` 依赖从 1.30.0 跨主版本升级至 2.3.0，可能对依赖旧版 MCP API 的项目造成不兼容的 MCP 客户端/服务端行为。多项修复涉及安全相关路径：LangChain 引用输出中的终端控制字符转义（\#6916）、Docker 上传排空时保持 TLS（\#6912）、沙箱快照/恢复/清理期间保护挂载存储（\#6897）、pop 认证失败时保留加密会话历史（\#6996），以及将托管 MCP WebSocket 发送/接收超时标记为不可重放（\#6973）。

**「Action Required（建议操作/修复命令）」** Upgrade to v0.30.0 and verify MCP integration compatibility against the \`mcp\` 2.3.0 API before deploying to production; if your project pins \`mcp\` 1.x behavior, pin the SDK to v0.29.0 until MCP compatibility is validated. Review the guardrail input-format configuration change \(\#6951\) and the RunState/handoff resume fixes \(\#6957, \#6962\) if you persist or resume agent state. No exact CLI command is provided in the source; use your standard package manager to install the pinned release. / 升级至 v0.30.0，并在部署到生产环境前针对 \`mcp\` 2.3.0 API 验证 MCP 集成兼容性；若项目依赖 \`mcp\` 1.x 行为，请在验证 MCP 兼容性前将 SDK 固定为 v0.29.0。若你持久化或恢复 agent 状态，请审查 guardrail 输入格式配置变更（\#6951）以及 RunState/handoff 恢复修复（\#6957、\#6962）。原文未提供确切 CLI 命令；请使用常规包管理器安装固定版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.30.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.30.0

**Tags**: `#SDK`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Dependency-Update`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*