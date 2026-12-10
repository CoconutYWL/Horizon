---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-10 (EN)"
date: 2026-12-10
lang: en
---

> From 13 items, 5 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Top risks today center on breaking changes in agent tooling: LangGraph Python SDK 0.4.15 drops Python 3.10 support and bumps websockets to a new major version, while Claude Code v2.1.341 adds a customHeadersHelper for gateway tokens and fixes remote MCP re-auth and a Vertex credential regression. OpenAI Agents Python v0.27.0 fixes reverse-order closing of sequential MCP connections after retry, and n8n 2.50.9 adds a configurable OpenTelemetry sampler.

今日主要风险集中在智能体工具的破坏性变更：LangGraph Python SDK 0.4.15 不再支持 Python 3.10，并将 websockets 升级至新主版本；Claude Code v2.1.341 新增用于网关令牌的 customHeadersHelper，并修复远程 MCP 重新认证及 Vertex 凭据回归问题。OpenAI Agents Python v0.27.0 修复了重试后顺序 MCP 连接逆序关闭的问题，n8n 2.50.9 新增可配置的 OpenTelemetry 采样器。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Claude Code v2.1.341: customHeadersHelper for Gateway Tokens, MCP Re-Auth and Sandbox Credential Changes / Claude Code v2.1.341：网关令牌 customHeadersHelper、MCP 重新认证与沙箱凭据变更](#item-ai-creator-1) ⭐️ 6.5/10
2. [langgraph-sdk 0.4.15: Python 3.10 Support Dropped, websockets Major Bump / langgraph-sdk 0.4.15：移除 Python 3.10 支持，websockets 主版本升级](#item-ai-creator-2) ⭐️ 6.0/10
3. [LangGraph 1.3.1: Message-Handling Performance Patch / LangGraph 1.3.1：消息处理性能补丁](#item-ai-creator-3) ⭐️ 5.5/10
4. [n8n 2.50.9 Patch Release: OTEL\_TRACES\_SAMPLER Support and Routine Fixes / n8n 2.50.9 补丁版本：支持 OTEL\_TRACES\_SAMPLER 及常规修复](#item-ai-creator-4) ⭐️ 5.5/10
5. [OpenAI Agents Python v0.27.0: Realtime Call IDs, Tracing Opt-In, MCP Close-Order Fix / OpenAI Agents Python v0.27.0：实时调用 ID、追踪可选加入、MCP 关闭顺序修复](#item-ai-creator-5) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.341: customHeadersHelper for Gateway Tokens, MCP Re-Auth and Sandbox Credential Changes / Claude Code v2.1.341：网关令牌 customHeadersHelper、MCP 重新认证与沙箱凭据变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.341) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 9, 20:25

**「Affected Component（受影响组件）」** Claude Code CLI, desktop app, VS Code extension, and self-hosted runner, release v2.1.341 \(published 2026-12-09\). The release also references a regression introduced in v2.1.340 affecting Vertex requests. / Claude Code CLI、桌面应用、VS Code 扩展及自托管 runner，版本 v2.1.341（发布于 2026-12-09）。该版本还提及 v2.1.340 引入的 Vertex 请求回归问题。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE is cited in the source. Behavior changes with security impact: sandboxed commands no longer read saved SSH, cloud, and similar logins by default \(opt in via sandbox.filesystem.allowRead or sandbox.credentials.preset set to &quot;none&quot;\); Claude Desktop admins must set sandbox.credentials.preset to &quot;none&quot; in managed settings to keep access, and without parentSettingsBehavior: &quot;merge&quot; any setting there turns the sandbox off. On Windows, Bash now refuses most commands whose backslashes a PreToolUse hook doubled, and such a hook can make rm delete the wrong files. claude -p now stops before continuing another account&\#x27;s or API key&\#x27;s session unless --allow-account-switch or CLAUDE\_CODE\_DISABLE\_ACCOUNT\_DIALOG=1 is set. Dialog key hints changed to lower case, so scripts matching the old text must be updated. / 原文未引用任何 CVE。具有安全影响的行为变更包括：沙箱命令默认不再读取已保存的 SSH、云服务等登录凭据（可通过 sandbox.filesystem.allowRead 或 sandbox.credentials.preset 设为 &quot;none&quot; 放行）；Claude Desktop 管理员需在托管设置中将 sandbox.credentials.preset 设为 &quot;none&quot; 以保留访问权限，且若未设置 parentSettingsBehavior: &quot;merge&quot;，该处的任何设置都会关闭沙箱。Windows 上 Bash 现在会拒绝大多数被 PreToolUse 钩子重复反斜杠的命令，此类钩子可能导致 rm 删除错误文件。claude -p 现在会在继续其他账户或 API key 的会话前停止，除非设置 --allow-account-switch 或 CLAUDE\_CODE\_DISABLE\_ACCOUNT\_DIALOG=1。对话框按键提示改为小写，依赖旧文本的脚本需更新。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.341 to obtain the remote MCP re-auth fix, the large-file memory growth fix, and the Vertex credential regression fix. If Vertex requests are still refused after upgrading, set CLAUDE\_CODE\_GOOGLE\_CREDENTIAL\_HOSTS to the host of your token service in the environment. Review sandbox credential settings \(sandbox.filesystem.allowRead, sandbox.credentials.preset\) before rollout, and remove any PreToolUse hook that doubles backslashes on Windows. Update scripts that match dialog key hint text. / 升级至 v2.1.341 以获得远程 MCP 重新认证修复、大文件内存增长修复及 Vertex 凭据回归修复。若升级后 Vertex 请求仍被拒绝，请在环境中将 CLAUDE\_CODE\_GOOGLE\_CREDENTIAL\_HOSTS 设置为令牌服务的主机。上线前请审查沙箱凭据设置（sandbox.filesystem.allowRead、sandbox.credentials.preset），并在 Windows 上移除任何重复反斜杠的 PreToolUse 钩子。更新匹配对话框按键提示文本的脚本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.341 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.341

**Tags**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Reliability`

---

<a id="item-ai-creator-2"></a>
### [langgraph-sdk 0.4.15: Python 3.10 Support Dropped, websockets Major Bump / langgraph-sdk 0.4.15：移除 Python 3.10 支持，websockets 主版本升级](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15) ⭐️ 6.0/10

rss · LangGraph Releases · Dec 10, 00:54

**「Affected Component（受影响组件）」** langgraph-sdk \(sdk-py\) version 0.4.15, released as part of the LangGraph repository. The same release train also drops Python 3.10 support across the langgraph, prebuilt, and cli packages \(per PRs \#9976–\#9979\). / langgraph-sdk（sdk-py）0.4.15 版本，随 LangGraph 仓库一同发布。同一发布批次中，langgraph、prebuilt 和 cli 包也一并移除了对 Python 3.10 的支持（见 PR \#9976–\#9979）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release drops Python 3.10 support across sdk-py, prebuilt, langgraph, and cli, so environments still on Python 3.10 will no longer be supported. It also bumps websockets from 16.1.1 to 17.4 \(a major version jump\) and langchain-core from 1.8.5 to 1.9.0, which may introduce incompatibilities for code relying on prior websockets or langchain-core behavior. No CVE or security advisory is referenced in the release notes. / 本次发布在 sdk-py、prebuilt、langgraph 和 cli 中移除了对 Python 3.10 的支持，仍运行在 Python 3.10 的环境将不再受支持。同时将 websockets 从 16.1.1 升级到 17.4（主版本跃升），并将 langchain-core 从 1.8.5 升级到 1.9.0，依赖旧版 websockets 或 langchain-core 行为的代码可能出现不兼容。发布说明中未提及任何 CVE 或安全公告。

**「Action Required（建议操作/修复命令）」** Upgrade your runtime to Python 3.11+ before adopting langgraph-sdk 0.4.15, and pin langgraph-sdk to 0.4.14 if you must remain on Python 3.10. Validate compatibility with websockets 17.x and langchain-core 1.9.0 in a staging environment before rolling out. No exact CLI commands are provided in the source. / 在采用 langgraph-sdk 0.4.15 前，请将运行时升级到 Python 3.11+；若必须继续使用 Python 3.10，请将 langgraph-sdk 固定（pin）在 0.4.14。上线前请在预发布环境中验证与 websockets 17.x 和 langchain-core 1.9.0 的兼容性。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15

**Tags**: `#LangGraph`, `#SDK`, `#Breaking-Change`, `#New-Feature`, `#Dependency`

---

<a id="item-ai-creator-3"></a>
### [LangGraph 1.3.1: Message-Handling Performance Patch / LangGraph 1.3.1：消息处理性能补丁](https://github.com/langchain-ai/langgraph/releases/tag/1.3.1) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 10, 01:28

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.1 \(patch release following 1.3.0\). Changes are scoped to langgraph message-handling internals and a test pin against langchain-core 1.9. / LangGraph Python 包，版本 1.3.1（继 1.3.0 之后的补丁版本）。变更范围限于 langgraph 的消息处理内部逻辑，以及针对 langchain-core 1.9 的测试版本固定。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No breaking changes or security fixes are described in this release. The two substantive changes are performance optimizations: avoiding copying of already-stamped message writes \(\#10080\) and maintaining a message ID index across supersteps \(\#10071\). A test-only change pins message ID behavior on langchain-core 1.9 \(\#10084\). / 本版本未描述任何破坏性变更或安全修复。两项实质性变更为性能优化：避免复制已打戳的消息写入（\#10080），以及在跨 superstep 时维护消息 ID 索引（\#10071）。另有一项仅涉及测试的变更，用于在 langchain-core 1.9 上固定消息 ID 行为（\#10084）。

**「Action Required（建议操作/修复命令）」** No security-driven action is required. Teams tracking LangGraph may upgrade to 1.3.1 to pick up the message-handling performance improvements; if you depend on exact message ID behavior, verify compatibility with your langchain-core version \(the release includes a test pin on langchain-core 1.9\). No specific CLI command is provided in the source. / 无需因安全原因采取操作。跟踪 LangGraph 的团队可升级至 1.3.1 以获得消息处理性能改进；若依赖精确的消息 ID 行为，请验证与所用 langchain-core 版本的兼容性（该版本包含针对 langchain-core 1.9 的测试固定）。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.1

**Tags**: `#LangGraph`, `#Performance`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.9 Patch Release: OTEL\_TRACES\_SAMPLER Support and Routine Fixes / n8n 2.50.9 补丁版本：支持 OTEL\_TRACES\_SAMPLER 及常规修复](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 5.5/10

rss · n8n Releases · Dec 10, 08:13

**「Affected Component（受影响组件）」** n8n \(self-hosted workflow automation platform\), release 2.50.9, published 2026-12-10. The release is a patch on top of 2.50.8 and affects the core runtime \(OpenTelemetry tracing configuration, project-owner cache, Postgres session handling\) and the editor UI. / n8n（自托管工作流自动化平台）2.50.9 版本，发布于 2026-12-10。该版本是在 2.50.8 基础上的补丁版本，涉及核心运行时（OpenTelemetry 追踪配置、项目所有者缓存、Postgres 会话处理）以及编辑器 UI。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, no breaking change, and no migration requirement is documented in this release. The notable change is a new feature: the core now supports the OTEL\_TRACES\_SAMPLER environment variable to choose the OpenTelemetry sampler, which is an observability configuration addition rather than a security fix. Bug fixes include dependency bumps \(mysql2, alasql, brace-expansion, domutils, markdown-it\), project-owner cache invalidation on global role changes, releasing a Postgres connection when session setup fails, and several editor UI adjustments. / 本版本未记录 CVE、破坏性变更或迁移要求。值得注意的是一项新功能：核心现已支持通过 OTEL\_TRACES\_SAMPLER 环境变量选择 OpenTelemetry 采样器，这属于可观测性配置增强，而非安全修复。缺陷修复包括依赖升级（mysql2、alasql、brace-expansion、domutils、markdown-it）、全局角色变更时使项目所有者缓存失效、会话初始化失败时释放 Postgres 连接，以及若干编辑器 UI 调整。

**「Action Required（建议操作/修复命令）」** No security-driven action is required by this release. Operators who want to control OpenTelemetry sampling can set the OTEL\_TRACES\_SAMPLER environment variable in their n8n deployment configuration; the source does not document accepted values, so consult the OpenTelemetry specification for valid sampler names before applying. Otherwise, upgrade to 2.50.9 through your normal release channel to pick up the listed bug fixes and dependency bumps. / 本版本不要求采取安全驱动的操作。希望控制 OpenTelemetry 采样的运维人员可在 n8n 部署配置中设置 OTEL\_TRACES\_SAMPLER 环境变量；原文未记录可接受取值，应用前请查阅 OpenTelemetry 规范以确认有效采样器名称。除此之外，可通过常规发布渠道升级至 2.50.9 以获取所列缺陷修复与依赖升级。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**Tags**: `#n8n`, `#OpenTelemetry`, `#Observability`, `#Patch-Release`

---

<a id="item-ai-creator-5"></a>
### [OpenAI Agents Python v0.27.0: Realtime Call IDs, Tracing Opt-In, MCP Close-Order Fix / OpenAI Agents Python v0.27.0：实时调用 ID、追踪可选加入、MCP 关闭顺序修复](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0) ⭐️ 5.5/10

rss · OpenAI Agents Python Releases · Dec 9, 18:30

**「Affected Component（受影响组件）」** The \`openai-agents-python\` SDK, release v0.27.0 \(compared against v0.26.2\). Affected areas include the realtime tool event payloads, tracing processors, and sequential MCP connection lifecycle handling. / \`openai-agents-python\` SDK，版本 v0.27.0（对比 v0.26.2）。涉及实时工具事件负载、追踪处理器以及顺序 MCP 连接生命周期处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a minor feature release with no CVE, security advisory, or declared breaking change. Realtime tool start/end events now include the call ID, and tracing processors can opt in to function tool call IDs; a bug fix closes sequential MCP connections in reverse order after a retry. The release also includes multiple MCP and sandbox hardening fixes \(e.g., keeping request data out of transport errors, omitting transport exception details from initialization warnings, enforcing ZIP member limits, anchoring snapshot hydration to the workspace\), but the source does not label any of these as a security advisory. / 这是一个次要功能版本，没有 CVE、安全公告或声明的破坏性变更。实时工具开始/结束事件现在包含调用 ID，追踪处理器可选择加入函数工具调用 ID；一个缺陷修复在重试后按相反顺序关闭顺序 MCP 连接。该版本还包含多项 MCP 和沙箱加固修复（例如将请求数据排除在传输错误之外、从初始化警告中省略传输异常详情、强制执行 ZIP 成员限制、将快照水合锚定到工作区），但源未将其中任何一项标记为安全公告。

**「Action Required（建议操作/修复命令）」** Upgrade to v0.27.0 if you rely on realtime tool event correlation, tracing processor call IDs, or sequential MCP connections that may retry. No exact CLI command is provided in the source; use your normal package manager to install \`openai-agents==0.27.0\` \(or the equivalent pin\) and review the release notes for the MCP and sandbox fixes. / 如果你依赖实时工具事件关联、追踪处理器调用 ID 或可能重试的顺序 MCP 连接，请升级到 v0.27.0。源中未提供确切的 CLI 命令；请使用常规包管理器安装 \`openai-agents==0.27.0\`（或等效固定版本），并查看发布说明中的 MCP 和沙箱修复。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.27.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.27.0

**Tags**: `#MCP`, `#New-Feature`, `#SDK`, `#Realtime`, `#Tracing`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*