---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-10 (ZH)"
date: 2026-12-10
lang: zh
---

> 从 13 条内容中筛选出 5 条重要资讯。

---

## Executive TL;DR / 核心摘要

Top risks today center on breaking changes in agent tooling: LangGraph Python SDK 0.4.15 drops Python 3.10 support and bumps websockets to a new major version, while Claude Code v2.1.341 adds a customHeadersHelper for gateway tokens and fixes remote MCP re-auth and a Vertex credential regression. OpenAI Agents Python v0.27.0 fixes reverse-order closing of sequential MCP connections after retry, and n8n 2.50.9 adds a configurable OpenTelemetry sampler.

今日主要风险集中在智能体工具的破坏性变更：LangGraph Python SDK 0.4.15 不再支持 Python 3.10，并将 websockets 升级至新主版本；Claude Code v2.1.341 新增用于网关令牌的 customHeadersHelper，并修复远程 MCP 重新认证及 Vertex 凭据回归问题。OpenAI Agents Python v0.27.0 修复了重试后顺序 MCP 连接逆序关闭的问题，n8n 2.50.9 新增可配置的 OpenTelemetry 采样器。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Claude Code v2.1.341: customHeadersHelper, MCP Re-auth Fixes, Sandbox Credential Defaults / Claude Code v2.1.341：customHeadersHelper、MCP 重认证修复与沙箱凭据默认值变更](#item-ai-creator-1) ⭐️ 6.5/10
2. [langgraph-sdk 0.4.15: Python 3.10 Support Dropped, websockets Major Bump / langgraph-sdk 0.4.15：移除 Python 3.10 支持，websockets 主版本升级](#item-ai-creator-2) ⭐️ 6.0/10
3. [LangGraph 1.3.1: Message-Handling Performance Patch, No Security Fixes / LangGraph 1.3.1：消息处理性能补丁，无安全修复](#item-ai-creator-3) ⭐️ 5.5/10
4. [n8n 2.50.9: Configurable OpenTelemetry Sampler via OTEL\_TRACES\_SAMPLER / n8n 2.50.9：通过 OTEL\_TRACES\_SAMPLER 配置 OpenTelemetry 采样器](#item-ai-creator-4) ⭐️ 5.5/10
5. [OpenAI Agents Python v0.27.0: Realtime Call IDs, Tracing Opt-in, MCP Connection Fix / OpenAI Agents Python v0.27.0：实时调用 ID、追踪可选启用、MCP 连接修复](#item-ai-creator-5) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.341: customHeadersHelper, MCP Re-auth Fixes, Sandbox Credential Defaults / Claude Code v2.1.341：customHeadersHelper、MCP 重认证修复与沙箱凭据默认值变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.341) ⭐️ 6.5/10

rss · Claude Code Releases · 12月9日 20:25

**「Affected Component（受影响组件）」** Claude Code CLI, desktop app, VS Code extension, and self-hosted runner, release v2.1.341 \(published 2026-12-09\). The release also references a regression introduced in v2.1.340 affecting Vertex requests. / Claude Code CLI、桌面应用、VS Code 扩展及自托管 runner，版本 v2.1.341（发布于 2026-12-09）。该版本同时提及 v2.1.340 引入的 Vertex 请求回归问题。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE is cited in the release. Security-relevant changes: sandboxed commands no longer read saved SSH, cloud, and similar logins by default \(opt in per path via \`sandbox.filesystem.allowRead\`, or restore all with \`sandbox.credentials.preset\` set to \`&quot;none&quot;\`\); Claude Desktop admins must set \`sandbox.credentials.preset\` to \`&quot;none&quot;\` in managed settings to keep access, and without \`parentSettingsBehavior: &quot;merge&quot;\` any setting there turns the sandbox off. On Windows, Bash now refuses most commands whose backslashes a \`PreToolUse\` hook doubled — such hooks should be removed, since since 2.1.340 they are unnecessary and can make \`rm\` delete the wrong files. Behavioral changes that may break scripts: dialog key hints are now lower case \(e.g., \`enter to confirm\`\), \`claude -p\` stops before continuing another account&\#x27;s or API key&\#x27;s session unless \`--allow-account-switch\` or \`CLAUDE\_CODE\_DISABLE\_ACCOUNT\_DIALOG=1\` is set, and self-hosted runner git wrappers must allow new commands such as \`symbolic-ref\`, \`for-each-ref\`, \`version\`, and fetches into \`refs/worktree/\`. / 该发布未引用任何 CVE。安全相关变更：沙箱命令默认不再读取已保存的 SSH、云服务等登录凭据（可通过 \`sandbox.filesystem.allowRead\` 按路径放行，或将 \`sandbox.credentials.preset\` 设为 \`&quot;none&quot;\` 恢复全部）；Claude Desktop 管理员需在托管设置中将 \`sandbox.credentials.preset\` 设为 \`&quot;none&quot;\` 以保留访问权限，且若未设置 \`parentSettingsBehavior: &quot;merge&quot;\`，该处的任何设置都会关闭沙箱。Windows 上，Bash 现在会拒绝大多数反斜杠被 \`PreToolUse\` 钩子加倍的命令——应移除此类钩子，因为自 2.1.340 起已无必要，且可能导致 \`rm\` 删除错误文件。可能破坏脚本的行为变更：对话框按键提示改为小写（如 \`enter to confirm\`）；\`claude -p\` 在继续其他账户或 API 密钥的会话前会停止，除非设置 \`--allow-account-switch\` 或 \`CLAUDE\_CODE\_DISABLE\_ACCOUNT\_DIALOG=1\`；自托管 runner 的 git 包装器必须允许新命令，如 \`symbolic-ref\`、\`for-each-ref\`、\`version\` 以及向 \`refs/worktree/\` 的 fetch。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.341. If Vertex requests are still refused after upgrading, set \`CLAUDE\_CODE\_GOOGLE\_CREDENTIAL\_HOSTS\` to the host of your token service in the environment. Review sandbox credential settings: add \`sandbox.filesystem.allowRead\` entries for required credential paths, or set \`sandbox.credentials.preset\` to \`&quot;none&quot;\` where full access is intended; Desktop admins should also set \`parentSettingsBehavior: &quot;merge&quot;\` if managed settings must not disable the sandbox. Remove any \`PreToolUse\` hook that doubles backslashes on Windows. Update scripts that match the old capitalized dialog key hints. For self-hosted runners, update git wrappers to permit the new commands and ensure wrapper scripts pass \`--session-args-file\`, \`--sdk-url\`, and \`CLAUDE\_CONFIG\_DIR\`. / 升级至 v2.1.341。若升级后 Vertex 请求仍被拒绝，请在环境中将 \`CLAUDE\_CODE\_GOOGLE\_CREDENTIAL\_HOSTS\` 设置为令牌服务的主机。审查沙箱凭据设置：为所需凭据路径添加 \`sandbox.filesystem.allowRead\` 条目，或在需要完全访问时设置 \`sandbox.credentials.preset\` 为 \`&quot;none&quot;\`；Desktop 管理员若希望托管设置不关闭沙箱，还应设置 \`parentSettingsBehavior: &quot;merge&quot;\`。移除 Windows 上任何加倍反斜杠的 \`PreToolUse\` 钩子。更新匹配旧版大写对话框按键提示的脚本。对于自托管 runner，更新 git 包装器以允许新命令，并确保包装脚本传递 \`--session-args-file\`、\`--sdk-url\` 和 \`CLAUDE\_CONFIG\_DIR\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.341 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.341

**标签**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Reliability`

---

<a id="item-ai-creator-2"></a>
### [langgraph-sdk 0.4.15: Python 3.10 Support Dropped, websockets Major Bump / langgraph-sdk 0.4.15：移除 Python 3.10 支持，websockets 主版本升级](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15) ⭐️ 6.0/10

rss · LangGraph Releases · 12月10日 00:54

**「Affected Component（受影响组件）」** LangGraph Python SDK \(sdk-py\) version 0.4.15, released as part of the langgraph repository. The same release train also drops Python 3.10 support across the langgraph, prebuilt, and cli packages \(per PRs \#9976–\#9979\). Affected version range: sdk-py 0.4.15 and the associated langgraph 1.3.0 release. / LangGraph Python SDK（sdk-py）0.4.15 版本，随 langgraph 仓库一同发布。同一发布批次中，langgraph、prebuilt 与 cli 包也一并移除了 Python 3.10 支持（见 PR \#9976–\#9979）。受影响版本范围：sdk-py 0.4.15 及关联的 langgraph 1.3.0 版本。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release drops Python 3.10 support across sdk-py, prebuilt, langgraph, and cli, so environments still running Python 3.10 will no longer be supported. It also bumps websockets from 16.1.1 to 17.4 \(a major version jump\) and langchain-core from 1.8.5 to 1.9.0, which may introduce incompatible API or behavior changes. No CVE or security advisory is referenced in the release notes; the impact is compatibility and dependency-related rather than a disclosed vulnerability. / 本次发布在 sdk-py、prebuilt、langgraph 与 cli 中移除了 Python 3.10 支持，仍运行 Python 3.10 的环境将不再受支持。同时将 websockets 从 16.1.1 升级至 17.4（主版本跃升），并将 langchain-core 从 1.8.5 升级至 1.9.0，可能引入不兼容的 API 或行为变更。发布说明中未引用任何 CVE 或安全公告；其影响属于兼容性与依赖层面，而非已披露的漏洞。

**「Action Required（建议操作/修复命令）」** Upgrade your runtime to Python 3.11 or newer before adopting sdk-py 0.4.15, and pin langgraph-sdk to a version compatible with your Python interpreter if you must remain on 3.10. Review the websockets 17.x and langchain-core 1.9.0 changelogs for incompatible changes, and test streaming integrations since typed stream events were added. No exact CLI commands are provided in the source. / 在采用 sdk-py 0.4.15 前，请将运行时升级至 Python 3.11 或更高版本；若必须停留在 3.10，请将 langgraph-sdk 固定（pin）到与解释器兼容的版本。请查阅 websockets 17.x 与 langchain-core 1.9.0 的变更日志以确认不兼容项，并测试流式集成，因为本次新增了带类型的流事件。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.15

**标签**: `#LangGraph`, `#SDK`, `#Breaking-Change`, `#New-Feature`, `#Dependency`

---

<a id="item-ai-creator-3"></a>
### [LangGraph 1.3.1: Message-Handling Performance Patch, No Security Fixes / LangGraph 1.3.1：消息处理性能补丁，无安全修复](https://github.com/langchain-ai/langgraph/releases/tag/1.3.1) ⭐️ 5.5/10

rss · LangGraph Releases · 12月10日 01:28

**「Affected Component（受影响组件）」** LangGraph \(Python package \`langgraph\`\), version 1.3.1, a patch release following 1.3.0. / LangGraph（Python 包 \`langgraph\`）1.3.1 版本，为 1.3.0 之后的补丁版本。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a minor patch release containing two message-handling performance optimizations \(avoiding copying already-stamped message writes, and maintaining a message ID index across supersteps\) plus a test pin on langchain-core 1.9. No security fixes, CVEs, breaking changes, or removed flags are described in the release notes. / 这是一个小型补丁版本，包含两项消息处理性能优化（避免复制已打戳的消息写入，以及在 supersteps 之间维护消息 ID 索引），并针对 langchain-core 1.9 增加了一个测试固定项。发布说明中未描述任何安全修复、CVE、破坏性变更或移除的 flag。

**「Action Required（建议操作/修复命令）」** No security-driven action is required by this release. Teams tracking LangGraph may upgrade to 1.3.1 to obtain the performance improvements; if stability is preferred, pin to the current version and validate message-ID behavior against langchain-core 1.9 before upgrading. / 本次发布不要求采取安全相关的操作。跟踪 LangGraph 的团队可升级至 1.3.1 以获得性能改进；若优先考虑稳定性，可固定当前版本，并在升级前针对 langchain-core 1.9 验证消息 ID 行为。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.1

**标签**: `#LangGraph`, `#Performance`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.9: Configurable OpenTelemetry Sampler via OTEL\_TRACES\_SAMPLER / n8n 2.50.9：通过 OTEL\_TRACES\_SAMPLER 配置 OpenTelemetry 采样器](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 5.5/10

rss · n8n Releases · 12月10日 08:13

**「Affected Component（受影响组件）」** n8n core, patch release 2.50.9 \(released 2026-12-10\), building on 2.50.8. The change affects the OpenTelemetry tracing configuration path in n8n core; no specific package version range beyond the 2.50.9 release is stated in the source.

n8n 核心组件，补丁版本 2.50.9（发布于 2026-12-10），基于 2.50.8。该变更涉及 n8n 核心中的 OpenTelemetry 追踪配置路径；原文未给出 2.50.9 之外的具体包版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a routine patch release with no CVE, no breaking change, and no migration requirement stated in the source. The notable addition is support for the OTEL\_TRACES\_SAMPLER environment variable to choose the OpenTelemetry sampler, which is an observability configuration feature rather than a security fix. Other items are bug fixes: dependency bumps \(mysql2, alasql, brace-expansion, domutils, markdown-it\), project-owner cache invalidation on global role changes, releasing a Postgres connection when session setup fails, and several editor UI adjustments.

这是一个常规补丁版本，原文未提及 CVE、破坏性变更或迁移要求。值得注意的新增功能是支持通过 OTEL\_TRACES\_SAMPLER 环境变量选择 OpenTelemetry 采样器，属于可观测性配置功能，而非安全修复。其余为缺陷修复：依赖升级（mysql2、alasql、brace-expansion、domutils、markdown-it）、全局角色变更时使项目所有者缓存失效、会话初始化失败时释放 Postgres 连接，以及若干编辑器界面调整。

**「Action Required（建议操作/修复命令）」** No mandatory action is stated in the source. Operators who rely on OpenTelemetry tracing may upgrade to 2.50.9 to gain OTEL\_TRACES\_SAMPLER configurability; those not needing it can treat this as a routine patch. The source does not provide exact upgrade commands, so follow your standard n8n upgrade procedure and review the release diff before deploying.

原文未给出强制操作要求。依赖 OpenTelemetry 追踪的运维人员可升级至 2.50.9 以获得 OTEL\_TRACES\_SAMPLER 配置能力；无需该功能的用户可将其视为常规补丁。原文未提供具体升级命令，请按既有 n8n 升级流程操作，并在部署前审阅发布差异。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**标签**: `#n8n`, `#OpenTelemetry`, `#Observability`, `#Patch-Release`

---

<a id="item-ai-creator-5"></a>
### [OpenAI Agents Python v0.27.0: Realtime Call IDs, Tracing Opt-in, MCP Connection Fix / OpenAI Agents Python v0.27.0：实时调用 ID、追踪可选启用、MCP 连接修复](https://github.com/openai/openai-agents-python/releases/tag/v0.27.0) ⭐️ 5.5/10

rss · OpenAI Agents Python Releases · 12月9日 18:30

**「Affected Component（受影响组件）」** OpenAI Agents Python SDK \(openai-agents-python\), release v0.27.0 \(2026-12-09\), upgrading from v0.26.2. Affects realtime tool event handling, tracing processors, and sequential MCP connection lifecycle. / OpenAI Agents Python SDK（openai-agents-python）v0.27.0 版本（2026-12-09），自 v0.26.2 升级。涉及实时工具事件处理、追踪处理器以及顺序 MCP 连接生命周期。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a minor feature release with no CVE or security advisory. Features: realtime tool start/end events now include the call ID \(\#6450\), and tracing processors can opt in to function tool call IDs \(\#6526\). Bug fixes include closing sequential MCP connections in reverse order after a retry \(\#6512\), keeping HTTP sessions usable after same-origin redirects \(\#6396\), keeping request data out of transport errors, omitting transport exception details from initialization warnings \(\#6333\), skipping reconnect when server cleanup fails \(\#6397\), escaping terminal control characters in run error details \(\#6395\), redacting mixed provider payloads and handled tool failures in SDK logs \(\#6605\), and multiple sandbox hardening fixes \(ZIP member limits, workspace-anchored snapshot hydration, Docker cleanup\). / 这是一个次要功能版本，无 CVE 或安全公告。新功能：实时工具开始/结束事件现在包含调用 ID（\#6450），追踪处理器可选择启用函数工具调用 ID（\#6526）。修复包括：重试后按逆序关闭顺序 MCP 连接（\#6512）、同源重定向后保持 HTTP 会话可用（\#6396）、避免请求数据进入传输错误、从初始化警告中省略传输异常细节（\#6333）、服务器清理失败时跳过重连（\#6397）、转义运行错误详情中的终端控制字符（\#6395）、在 SDK 日志中脱敏混合提供商负载及已处理的工具失败（\#6605），以及多项沙箱加固修复（ZIP 成员限制、快照恢复锚定工作区、Docker 清理）。

**「Action Required（建议操作/修复命令）」** Upgrade to v0.27.0 to obtain the MCP connection-close ordering fix and the log-redaction and sandbox hardening fixes. If you cannot upgrade immediately, pin to v0.26.2 and review MCP retry/cleanup paths and SDK log output for potential leakage of request data or provider payloads. No exact CLI command is provided in the source. / 升级至 v0.27.0 以获取 MCP 连接关闭顺序修复以及日志脱敏和沙箱加固修复。若无法立即升级，请固定到 v0.26.2，并审查 MCP 重试/清理路径及 SDK 日志输出，防止请求数据或提供商负载泄露。原文未提供确切 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.27.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.27.0

**标签**: `#MCP`, `#New-Feature`, `#SDK`, `#Realtime`, `#Tracing`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*