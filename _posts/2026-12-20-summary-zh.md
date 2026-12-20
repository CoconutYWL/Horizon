---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-20 (ZH)"
date: 2026-12-20
lang: zh
---

> 从 3 条内容中筛选出 2 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top risks center on breaking changes: mcp 2.4.0 introduces a full OAuth client, provisional Agent Skills and extension/middleware APIs, but drops Python 3.10 and deprecates OAuthClientProvider, requiring migration planning. Meanwhile, pydantic-ai 2.83.0 adds durable human-in-the-loop waits, workspace file reading, and model-assisted permission review, expanding agent autonomy and file access that warrant permission and data-exposure review.

今日主要风险集中在破坏性变更：mcp 2.4.0 新增完整 OAuth 客户端、试验性 Agent Skills 及扩展/中间件 API，但移除 Python 3.10 支持并弃用 OAuthClientProvider，需提前规划迁移。pydantic-ai 2.83.0 新增持久化人工介入等待、工作区文件读取和模型辅助权限审查，扩大了智能体自主性与文件访问范围，需重点审查权限控制与数据暴露风险。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [MCP Python SDK v2.4.0: New OAuth Client, Skills, Extensions API, Middleware / MCP Python SDK v2.4.0：新增 OAuth 客户端、Skills、扩展 API 与中间件](#item-ai-creator-1) ⭐️ 7.5/10
2. [pydantic-ai v2.83.0: Durable HITL Waits, Workspace File Reading, Model-Assisted Permission Review / pydantic-ai v2.83.0：持久化人工介入等待、工作区文件读取与模型辅助权限审查](#item-ai-creator-2) ⭐️ 6.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [MCP Python SDK v2.4.0: New OAuth Client, Skills, Extensions API, Middleware / MCP Python SDK v2.4.0：新增 OAuth 客户端、Skills、扩展 API 与中间件](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0) ⭐️ 7.5/10

rss · MCP Python SDK Releases · 12月19日 12:58

**「Affected Component（受影响组件）」** The \`mcp\` Python SDK \(Model Context Protocol Python SDK\) at version 2.4.0. This release requires Python 3.11+ \(Python 3.15 is supported\) and drops Python 3.10 support; pip and uv on Python 3.10 will continue installing 2.3.0. It also deprecates \`OAuthClientProvider\` in \`mcp.client.auth\` in favor of the new \`mcp.client.oauth\` module. / 受影响组件为 \`mcp\` Python SDK（Model Context Protocol Python SDK）2.4.0 版本。该版本要求 Python 3.11+（支持 Python 3.15），不再支持 Python 3.10；在 Python 3.10 上，pip 和 uv 将继续安装 2.3.0。同时，\`mcp.client.auth\` 中的 \`OAuthClientProvider\` 已被弃用，改用新的 \`mcp.client.oauth\` 模块。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Breaking changes: Python 3.10 is no longer supported; \`OAuthClientProvider\` in \`mcp.client.auth\` is deprecated; \`MCPServer\` now serializes non-string tool/resource/prompt text as compact JSON without \`indent=2\`, omits generated schema titles, and emits a \`\[\]\` text block for empty structured lists; Host/Origin validation is stricter \(wildcard \`:\*\` entries require a numeric port, allowlist comparisons are case-insensitive, and duplicate \`Host\` \(421\) or \`Origin\` \(403\) headers are rejected\). Security-relevant additions: the new \`mcp.client.oauth\` client provides browser login, token refresh, scope step-up, and token storage \(\`FileOAuthStore\` or custom \`OAuthStore\`\), and the provisional Agent Skills extension verifies downloaded file sizes and SHA-256 digests via \`SkillsClientExtension\`. / 破坏性变动：不再支持 Python 3.10；\`mcp.client.auth\` 中的 \`OAuthClientProvider\` 被弃用；\`MCPServer\` 现在将非字符串的工具/资源/提示文本序列化为不带 \`indent=2\` 的紧凑 JSON，省略自动生成的 schema 标题，并在结构化工具返回空列表时输出 \`\[\]\` 文本块；Host/Origin 校验更严格（通配符 \`:\*\` 条目必须带数字端口，白名单比较不区分大小写，重复的 \`Host\`（421）或 \`Origin\`（403）请求头会被拒绝）。安全相关新增：新的 \`mcp.client.oauth\` 客户端提供浏览器登录、令牌刷新、scope 升级和令牌存储（\`FileOAuthStore\` 或自定义 \`OAuthStore\`），临时的 Agent Skills 扩展通过 \`SkillsClientExtension\` 校验下载文件的大小和 SHA-256 摘要。

**「Action Required（建议操作/修复命令）」** Upgrade with \`pip install --upgrade mcp==2.4.0\` on a Python 3.11+ environment. Migrate from the deprecated \`OAuthClientProvider\` to \`mcp.client.oauth\` \(\`BrowserAuth\`, \`OAuthApp\`, \`ClientCredentialsAuth\`, or \`BearerAuth\`\) and, on Windows and macOS, use \`truststore&gt;=0.10.5\`. Install \`mcp\[skills\]\` if you need the provisional Agent Skills extension. Review Host/Origin allowlists for wildcard \`:\*\` entries and case sensitivity, and re-test clients that depend on pretty-printed JSON or generated schema titles. / 在 Python 3.11+ 环境中执行 \`pip install --upgrade mcp==2.4.0\` 进行升级。从已弃用的 \`OAuthClientProvider\` 迁移到 \`mcp.client.oauth\`（\`BrowserAuth\`、\`OAuthApp\`、\`ClientCredentialsAuth\` 或 \`BearerAuth\`），并在 Windows 和 macOS 上使用 \`truststore&gt;=0.10.5\`。如需临时的 Agent Skills 扩展，请安装 \`mcp\[skills\]\`。检查 Host/Origin 白名单中的通配符 \`:\*\` 条目和大小写敏感性，并重新测试依赖格式化 JSON 或自动生成 schema 标题的客户端。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0

**标签**: `#MCP`, `#SDK`, `#OAuth`, `#Breaking-Change`, `#New-Feature`

---

<a id="item-ai-creator-2"></a>
### [pydantic-ai v2.83.0: Durable HITL Waits, Workspace File Reading, Model-Assisted Permission Review / pydantic-ai v2.83.0：持久化人工介入等待、工作区文件读取与模型辅助权限审查](https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · 12月19日 13:25

**「Affected Component（受影响组件）」** pydantic-ai v2.83.0 \(released 2026-12-19\), including the Pax coding agent harness, Hatchet durable task integration, GoogleModel / GoogleInteractionsModel, and the Workspace / capability / telemetry subsystems. / pydantic-ai v2.83.0（2026-12-19 发布），涉及 Pax 编码代理 harness、Hatchet 持久化任务集成、GoogleModel / GoogleInteractionsModel，以及 Workspace、capability 与遥测子系统。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list only features and no security advisory or breaking change. Security-relevant additions include model-assisted permission review for tool calls the rules leave undecided \(Permissions\(review=...\)\), guidance for the auto permission reviewer to flag DNS exfiltration and infrastructure deletes, a no-authority note on rendered capability data parts, and expanded tracing spans for guardrails, permissions, PlanMode, PromptInjectionDefender, and workspace operations. / 发布说明仅列出新功能，未提及安全公告或破坏性变更。与安全相关的改动包括：对规则未决的工具调用引入模型辅助权限审查（Permissions\(review=...\)）、引导 auto 权限审查器标记 DNS 外泄与基础设施删除、在渲染的 capability 数据部分附加无权限说明，以及为 guardrails、权限、PlanMode、PromptInjectionDefender 和工作区操作扩展追踪 span。

**「Action Required（建议操作/修复命令）」** No mandatory action is indicated. Teams relying on Pax auto permissions should review the new model-based permission review behavior and the DNS exfiltration / infrastructure delete guidance before enabling it; teams using durable engines should note the new warning when CodeMode&\#x27;s max\_duration\_seconds is ignored. Upgrade to v2.83.0 via your normal package manager \(e.g., pip install -U pydantic-ai\) and validate telemetry span changes in your tracing pipeline. / 未指示必须采取的操作。依赖 Pax auto 权限的团队在启用前应审查新的基于模型的权限审查行为及 DNS 外泄/基础设施删除指引；使用持久化引擎的团队应注意 CodeMode 的 max\_duration\_seconds 被忽略时新增的警告。通过常规包管理器升级到 v2.83.0（例如 pip install -U pydantic-ai），并在追踪管道中验证遥测 span 变更。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.83.0

**标签**: `#pydantic-ai`, `#New-Feature`, `#Agent-Framework`, `#Telemetry`, `#Durable-Execution`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*