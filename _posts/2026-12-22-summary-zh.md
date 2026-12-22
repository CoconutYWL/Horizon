---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-22 (ZH)"
date: 2026-12-22
lang: zh
---

> 从 8 条内容中筛选出 4 条重要资讯。

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.354 is the top risk, making Opus 5.6 and Sonnet 5.6 default models across most plans/providers and introducing configuration and deployment changes plus new connector file-transfer and sandbox permission features. MCP 2.4.1 and MCP Python SDK v1.30.1 harden JSON parsing, OAuth token binding, logging, and error handling, while openai-agents-python v0.29.0 adds cooperative cancellation and A2A validation fixes.

Claude Code v2.1.354 是今日最高风险，将 Opus 5.6 和 Sonnet 5.6 设为多数套餐/提供商的默认模型，并带来配置与部署变更及新的连接器文件传输和沙箱权限功能。MCP 2.4.1 与 MCP Python SDK v1.30.1 加固了 JSON 解析、OAuth 令牌绑定、日志与错误处理，openai-agents-python v0.29.0 则新增协作式取消与 A2A 校验修复。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [MCP Python SDK v2.4.1: Bounded JSON Decoding, Elicitation Lists, and Rich Logging / MCP Python SDK v2.4.1：有界 JSON 解码、Elicitation 列表与 Rich 日志](#item-ai-creator-1) ⭐️ 6.5/10
2. [MCP Python SDK v1.30.1: OAuth Token Binding, Error Leak Fixes, and Logging Hardening / MCP Python SDK v1.30.1：OAuth 令牌绑定、错误信息泄露修复与日志加固](#item-ai-creator-2) ⭐️ 6.5/10
3. [openai-agents-python v0.29.0: Optional A2A Executor, Cooperative Cancellation, and A2A Validation Hardening / openai-agents-python v0.29.0：可选 A2A 执行器、协作式取消与 A2A 校验加固](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 2.50.17: API Streaming Fix and Git Node Soft Exclude / n8n 2.50.17：API 流式修复与 Git 节点软排除](#item-ai-creator-4) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [MCP Python SDK v2.4.1: Bounded JSON Decoding, Elicitation Lists, and Rich Logging / MCP Python SDK v2.4.1：有界 JSON 解码、Elicitation 列表与 Rich 日志](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1) ⭐️ 6.5/10

rss · MCP Python SDK Releases · 12月21日 13:21

**「Affected Component（受影响组件）」** The \`mcp\` Python SDK on the \`2.x\` line, specifically release v2.4.1 \(upgrade from v2.4.0\). Affected areas: Streamable HTTP request decoding for the \`2026-07-28\` transport, \`ElicitResult.content\` wire validation, and \`configure\_logging\(\)\` / \`RichHandler\` logging. / 受影响组件为 \`mcp\` Python SDK 的 \`2.x\` 分支，具体为 v2.4.1 版本（自 v2.4.0 升级）。涉及范围：\`2026-07-28\` 传输的 Streamable HTTP 请求解码、\`ElicitResult.content\` 的线层校验，以及 \`configure\_logging\(\)\` / \`RichHandler\` 日志处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release is a hardening update with no CVE, breaking change, or migration indicated. Modern Streamable HTTP request decoding now uses \`pydantic\_core.from\_json\(\)\` instead of \`json.loads\(\)\`, rejecting overly nested JSON before Pydantic model validation runs while preserving \`recover\_request\_id\(\)\` on \`PARSE\_ERROR\`; \`ElicitResult.content\` multi-select \`list\[str\]\` values are capped at 1,000 items at the wire input layer via \`Annotated\[list\[str\], Field\(max\_length=1000\)\]\`; and \`configure\_logging\(\)\` passes \`keywords=\[\]\` to \`RichHandler\` and formats messages with \`%\(message\).4096s\` so oversized log lines cannot stall the event loop. / 本次发布为加固更新，未标明 CVE、破坏性变更或迁移要求。现代 Streamable HTTP 请求解码改用 \`pydantic\_core.from\_json\(\)\` 替代 \`json.loads\(\)\`，在 Pydantic 模型校验前拒绝过度嵌套的 JSON，同时在 \`PARSE\_ERROR\` 时保留 \`recover\_request\_id\(\)\`；\`ElicitResult.content\` 中的多选 \`list\[str\]\` 值通过 \`Annotated\[list\[str\], Field\(max\_length=1000\)\]\` 在线层输入处限制为 1,000 项；\`configure\_logging\(\)\` 向 \`RichHandler\` 传入 \`keywords=\[\]\` 并使用 \`%\(message\).4096s\` 格式化消息，避免超长日志行阻塞事件循环。

**「Action Required（建议操作/修复命令）」** Upgrade to the patched release: \`pip install --upgrade mcp==2.4.1\`. No migration steps are indicated in the release notes; if you rely on multi-select \`ElicitResult.content\` lists exceeding 1,000 items or on untruncated Rich log output, review those behaviors after upgrading. / 升级至修复版本：\`pip install --upgrade mcp==2.4.1\`。发布说明未标明迁移步骤；若依赖超过 1,000 项的多选 \`ElicitResult.content\` 列表或未截断的 Rich 日志输出，请在升级后复核相关行为。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1

**标签**: `#MCP`, `#Python-SDK`, `#Security-Hardening`, `#Reliability`, `#Release`

---

<a id="item-ai-creator-2"></a>
### [MCP Python SDK v1.30.1: OAuth Token Binding, Error Leak Fixes, and Logging Hardening / MCP Python SDK v1.30.1：OAuth 令牌绑定、错误信息泄露修复与日志加固](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1) ⭐️ 6.5/10

rss · MCP Python SDK Releases · 12月21日 13:21

**「Affected Component（受影响组件）」** The \`mcp\` Python SDK, version 1.30.1, a maintenance release of the 1.x line \(2.x is the current stable line; 1.x docs are at https://py.sdk.modelcontextprotocol.io/v1/\). Affected areas include OAuth token storage and refresh handling, FastMCP server error handling and logging, protocol/OAuth metadata validation, and server session cancellation handling. / 受影响组件为 \`mcp\` Python SDK 1.30.1，属于 1.x 维护版本（2.x 为当前稳定线；1.x 文档见 https://py.sdk.modelcontextprotocol.io/v1/）。涉及 OAuth 令牌存储与刷新处理、FastMCP 服务端错误处理与日志、协议/OAuth 元数据校验，以及服务端会话取消处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release contains security hardening rather than a confirmed breaking change or CVE. Stored \`OAuthToken\` instances now record \`bound\_issuer\` and \`bound\_client\_id\`; refresh requests are withheld unless both match the current authorization server, and mismatched stored tokens are discarded across authorization server switches even for portable CIMD credentials. Unhandled server handler exceptions now return a generic \`-32603\` &quot;Internal server error&quot; instead of forwarding \`str\(err\)\` on the wire \(full traceback is still logged server-side\), and FastMCP logging is bounded: \`configure\_logging\(\)\` disables Rich regex/keyword highlighting, removes \`rich\_tracebacks=True\`, and truncates formatted messages to 4,096 characters, with rejected \`Host\`/\`Origin\` headers \(256 chars\) and invalid SSE \`session\_id\` values \(64 chars\) truncated before logging. / 本版本属于安全加固，未确认破坏性变更或 CVE。存储的 \`OAuthToken\` 现记录 \`bound\_issuer\` 与 \`bound\_client\_id\`，仅当两者与当前授权服务器匹配时才发起刷新请求；在授权服务器切换时，即使使用可移植的 CIMD 凭据，不匹配的已存令牌也会被丢弃。未处理的服务端处理器异常现返回通用 \`-32603\` &quot;Internal server error&quot;，不再在传输层转发 \`str\(err\)\`（完整堆栈仍在服务端记录）；FastMCP 日志被限制：\`configure\_logging\(\)\` 禁用 Rich 正则/关键字高亮、移除 \`rich\_tracebacks=True\`，并将格式化日志消息截断至 4,096 字符，被拒绝的 \`Host\`/\`Origin\` 头（256 字符）与无效 SSE \`session\_id\`（64 字符）在记录前截断。

**「Action Required（建议操作/修复命令）」** Upgrade to 1.30.1 with the command provided in the release: \`pip install --upgrade mcp==1.30.1\`. If you remain on the 1.x line, pin to 1.30.1 or later; note that 2.x is the current stable line. Review any client code that relied on receiving raw exception strings from server handlers, since those are now replaced by a generic \`-32603\` error. / 使用发布说明中的命令升级至 1.30.1：\`pip install --upgrade mcp==1.30.1\`。若继续使用 1.x 线，请固定到 1.30.1 或更高版本；注意 2.x 为当前稳定线。请检查依赖服务端处理器返回原始异常字符串的客户端代码，因为这些内容现已被通用 \`-32603\` 错误替代。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1

**标签**: `#MCP`, `#SDK`, `#OAuth`, `#Security-Hardening`, `#Bug-Fix`

---

<a id="item-ai-creator-3"></a>
### [openai-agents-python v0.29.0: Optional A2A Executor, Cooperative Cancellation, and A2A Validation Hardening / openai-agents-python v0.29.0：可选 A2A 执行器、协作式取消与 A2A 校验加固](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · 12月21日 21:16

**「Affected Component（受影响组件）」** openai-agents-python SDK, release v0.29.0 \(2026-12-21\), compared against v0.28.0. The release adds an optional A2A Agent executor, cooperative cancellation for non-streaming Runner tasks, and multiple A2A, MCP, apply-diff, computer, realtime, memory, and sandbox fixes. / openai-agents-python SDK，版本 v0.29.0（2026-12-21），对比 v0.28.0。该版本新增可选 A2A Agent 执行器、非流式 Runner 任务的协作式取消，并包含多项 A2A、MCP、apply-diff、computer、realtime、memory 与 sandbox 修复。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No confirmed CVE, breaking change, or benchmarked performance gain is stated in the release notes. The security-relevant changes are A2A input-validation hardening: malformed agent card entries are rejected before RPC dispatch \(\#6870\), and oversized continuations are rejected before remote reads \(\#6879\). Additional reliability fixes cover ambiguous apply-diff matches, unconfirmed streamed input writes, hosted MCP retry metadata isolation, and realtime tool dispatch after stream end. / 发布说明未确认任何 CVE、破坏性变更或经基准测试的性能提升。与安全相关的改动是 A2A 输入校验加固：在 RPC 分发前拒绝格式错误的 agent card 条目（\#6870），并在远程读取前拒绝过大的 continuation（\#6879）。其他可靠性修复涉及 apply-diff 歧义匹配、未确认的流式输入写入、托管 MCP 重试元数据隔离，以及流结束后 realtime 工具分发。

**「Action Required（建议操作/修复命令）」** Upgrade to openai-agents-python v0.29.0 if you use A2A, MCP, apply-diff, computer tools, realtime, or sandbox features. The source does not provide an exact install command; use your normal package manager to pin v0.29.0. If you cannot upgrade immediately, restrict A2A agent card inputs and continuation sizes at your boundary and review apply-diff and MCP retry behavior. / 若使用 A2A、MCP、apply-diff、computer 工具、realtime 或 sandbox 功能，请升级至 openai-agents-python v0.29.0。原文未提供确切安装命令；请使用常规包管理器将版本固定为 v0.29.0。若无法立即升级，请在边界处限制 A2A agent card 输入与 continuation 大小，并审查 apply-diff 与 MCP 重试行为。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.29.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.29.0

**标签**: `#SDK`, `#A2A`, `#New-Feature`, `#Bug-Fix`, `#Agents`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.17: API Streaming Fix and Git Node Soft Exclude / n8n 2.50.17：API 流式修复与 Git 节点软排除](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 5.5/10

rss · n8n Releases · 12月21日 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release 2.50.17 \(2026-12-21\), compared against n8n@2.50.16. The release includes an API fix for streaming executions with run data, editor credential/execution-list fixes, and a new core option to disable or block the Git node via node soft exclude. / n8n 核心与编辑器，版本 2.50.17（2026-12-21），对比 n8n@2.50.16。该版本包含 API 流式返回带运行数据的执行记录修复、编辑器凭据与执行列表修复，以及通过节点软排除禁用或阻止 Git 节点的新核心选项。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, breaking change, or major capability release is identified in the supplied release notes. The notable reliability change is an API fix that streams executions with run data so the main thread is not blocked; the notable security-hardening change is a core option to disable or block the Git node via node soft exclude. / 所提供发布说明中未发现 CVE、破坏性变更或重大能力发布。值得关注的可靠性变更是 API 修复：流式返回带运行数据的执行记录，避免主线程被阻塞；值得关注的安全加固变更是核心选项：通过节点软排除禁用或阻止 Git 节点。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.17 to receive the API streaming fix and the Git node soft-exclude option. If the Git node is not required in your deployment, evaluate enabling the new core option to disable or block it; the supplied release notes do not include an exact configuration command, so verify the option name and syntax in the n8n documentation before applying it. / 升级至 n8n 2.50.17 以获取 API 流式修复和 Git 节点软排除选项。如果部署中不需要 Git 节点，可评估启用该新核心选项将其禁用或阻止；所提供发布说明未包含确切配置命令，应用前请在 n8n 文档中核实选项名称与语法。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**标签**: `#n8n`, `#Bug-Fix`, `#Performance`, `#Security-Hardening`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*