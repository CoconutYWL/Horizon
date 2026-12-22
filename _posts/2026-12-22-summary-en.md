---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-22 (EN)"
date: 2026-12-22
lang: en
---

> From 8 items, 4 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.354 is the top risk, making Opus 5.6 and Sonnet 5.6 default models across most plans/providers and introducing configuration and deployment changes plus new connector file-transfer and sandbox permission features. MCP 2.4.1 and MCP Python SDK v1.30.1 harden JSON parsing, OAuth token binding, logging, and error handling, while openai-agents-python v0.29.0 adds cooperative cancellation and A2A validation fixes.

Claude Code v2.1.354 是今日最高风险，将 Opus 5.6 和 Sonnet 5.6 设为多数套餐/提供商的默认模型，并带来配置与部署变更及新的连接器文件传输和沙箱权限功能。MCP 2.4.1 与 MCP Python SDK v1.30.1 加固了 JSON 解析、OAuth 令牌绑定、日志与错误处理，openai-agents-python v0.29.0 则新增协作式取消与 A2A 校验修复。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [MCP Python SDK v2.4.1: Bounded JSON Decoding, Elicitation List Caps, and Rich Logging Limits / MCP Python SDK v2.4.1：有界 JSON 解码、Elicitation 列表上限与 Rich 日志限制](#item-ai-creator-1) ⭐️ 6.5/10
2. [MCP Python SDK v1.30.1: OAuth Token Binding, Error Leak, and Logging Hardening / MCP Python SDK v1.30.1：OAuth 令牌绑定、错误泄露与日志加固](#item-ai-creator-2) ⭐️ 6.5/10
3. [openai-agents-python v0.29.0: Optional A2A Executor, Cooperative Cancellation, and A2A Validation Hardening / openai-agents-python v0.29.0：可选 A2A 执行器、协作式取消与 A2A 校验加固](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 2.50.17: API Streaming Fix and Git Node Soft Exclude / n8n 2.50.17：API 流式修复与 Git 节点软排除](#item-ai-creator-4) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [MCP Python SDK v2.4.1: Bounded JSON Decoding, Elicitation List Caps, and Rich Logging Limits / MCP Python SDK v2.4.1：有界 JSON 解码、Elicitation 列表上限与 Rich 日志限制](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1) ⭐️ 6.5/10

rss · MCP Python SDK Releases · Dec 21, 13:21

**「Affected Component（受影响组件）」** The \`mcp\` Python SDK \(Model Context Protocol Python SDK\) on the \`2.x\` line, specifically release \`2.4.1\` \(upgrading from \`2.4.0\`\). The changes affect the \`2026-07-28\` Streamable HTTP transport request decoding path, \`ElicitResult.content\` wire validation, and \`configure\_logging\(\)\` / \`RichHandler\` logging configuration. / 受影响组件为 \`2.x\` 系列的 \`mcp\` Python SDK（Model Context Protocol Python SDK），具体为 \`2.4.1\` 版本（自 \`2.4.0\` 升级）。变更涉及 \`2026-07-28\` Streamable HTTP 传输的请求解码路径、\`ElicitResult.content\` 的传输层校验，以及 \`configure\_logging\(\)\` / \`RichHandler\` 日志配置。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release is a hardening update rather than a breaking change: no CVE, incompatible API change, or migration is indicated in the release notes. Modern Streamable HTTP request bodies are now decoded with \`pydantic\_core.from\_json\(\)\` instead of \`json.loads\(\)\`, rejecting overly nested JSON before Pydantic model validation runs while preserving \`recover\_request\_id\(\)\` on \`PARSE\_ERROR\`. Multi-select \`list\[str\]\` values in \`ElicitResult.content\` are capped at 1,000 items at the wire input layer, and \`configure\_logging\(\)\` now passes \`keywords=\[\]\` to \`RichHandler\` and formats messages with \`%\(message\).4096s\` so oversized log lines cannot stall the event loop. / 本次发布属于加固更新而非破坏性变更：发布说明中未标明 CVE、不兼容 API 变更或迁移要求。现代 Streamable HTTP 请求体现在改用 \`pydantic\_core.from\_json\(\)\` 而非 \`json.loads\(\)\` 解码，在 Pydantic 模型校验之前即拒绝过度嵌套的 JSON，同时在 \`PARSE\_ERROR\` 时保留 \`recover\_request\_id\(\)\`。\`ElicitResult.content\` 中的多选 \`list\[str\]\` 值在传输输入层被限制为最多 1,000 项；\`configure\_logging\(\)\` 现向 \`RichHandler\` 传入 \`keywords=\[\]\`，并使用 \`%\(message\).4096s\` 格式化消息，使超长日志行无法阻塞事件循环。

**「Action Required（建议操作/修复命令）」** Upgrade to \`2.4.1\` on the \`2.x\` line: \`pip install --upgrade mcp==2.4.1\`. No migration steps are indicated by the release notes; note that multi-select \`ElicitResult.content\` lists exceeding 1,000 items will now fail wire validation, and log messages are truncated at 4,096 characters with keyword highlighting disabled. / 在 \`2.x\` 系列上升级至 \`2.4.1\`：\`pip install --upgrade mcp==2.4.1\`。发布说明未标明迁移步骤；需注意超过 1,000 项的多选 \`ElicitResult.content\` 列表现在将无法通过传输层校验，且日志消息会被截断至 4,096 个字符并禁用关键字高亮。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1

**Tags**: `#MCP`, `#Python-SDK`, `#Security-Hardening`, `#Reliability`, `#Release`

---

<a id="item-ai-creator-2"></a>
### [MCP Python SDK v1.30.1: OAuth Token Binding, Error Leak, and Logging Hardening / MCP Python SDK v1.30.1：OAuth 令牌绑定、错误泄露与日志加固](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1) ⭐️ 6.5/10

rss · MCP Python SDK Releases · Dec 21, 13:21

**「Affected Component（受影响组件）」** The \`mcp\` Python SDK, version 1.30.1, a maintenance release of the \`1.x\` line \(\`2.x\` is the current stable line; \`1.x\` docs live at https://py.sdk.modelcontextprotocol.io/v1/\). The release covers protocol models, OAuth metadata models, generated FastMCP tool argument models, \`ElicitResult.content\`, FastMCP prompt/resource wrappers, \`OAuthToken\`, \`OAuthClientInformationFull.validate\_scope\(\)\`, \`RegistrationHandler\`, and \`configure\_logging\(\)\`. / 受影响组件为 \`mcp\` Python SDK 1.30.1，属于 \`1.x\` 维护版本（\`2.x\` 为当前稳定线；\`1.x\` 文档位于 https://py.sdk.modelcontextprotocol.io/v1/）。本次发布涉及协议模型、OAuth 元数据模型、生成的 FastMCP 工具参数模型、\`ElicitResult.content\`、FastMCP prompt/resource 包装器、\`OAuthToken\`、\`OAuthClientInformationFull.validate\_scope\(\)\`、\`RegistrationHandler\` 以及 \`configure\_logging\(\)\`。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or confirmed breaking change is stated in the release. Security-relevant hardening: stored \`OAuthToken\` instances now record \`bound\_issuer\` and \`bound\_client\_id\`, refresh requests are withheld unless both match the current authorization server, and mismatched stored tokens are discarded across authorization server switches even for portable CIMD credentials \(\#4189\). Unexpected exceptions escaping server request handlers now return generic \`-32603\` \`&quot;Internal server error&quot;\` instead of forwarding \`str\(err\)\` on the wire, while the full traceback is logged server-side \(\#4187\). FastMCP logging is bounded: \`configure\_logging\(\)\` disables Rich regex and keyword highlighting \(\`NullHighlighter\(\)\`, \`keywords=\[\]\`\), removes \`rich\_tracebacks=True\`, and truncates formatted log messages to 4,096 characters; rejected \`Host\`/\`Origin\` headers \(256 chars\) and invalid SSE \`session\_id\` values \(64 chars\) are truncated before logging \(\#4186\). / 发布说明未声明 CVE 或已确认的破坏性变更。安全相关加固包括：存储的 \`OAuthToken\` 实例现在记录 \`bound\_issuer\` 与 \`bound\_client\_id\`，仅当两者均与当前授权服务器匹配时才发送刷新请求，且在切换授权服务器时丢弃不匹配的已存令牌（即使使用可移植 CIMD 凭据）（\#4189）。服务器请求处理器中未捕获的异常现在返回通用 \`-32603\` \`&quot;Internal server error&quot;\`，不再在传输层转发 \`str\(err\)\`，同时在服务端记录完整堆栈（\#4187）。FastMCP 日志被限制：\`configure\_logging\(\)\` 禁用 Rich 正则与关键字高亮（\`NullHighlighter\(\)\`、\`keywords=\[\]\`），移除 \`rich\_tracebacks=True\`，并将格式化日志消息截断至 4,096 字符；被拒绝的 \`Host\`/\`Origin\` 头（256 字符）与无效 SSE \`session\_id\` 值（64 字符）在记录前截断（\#4186）。

**「Action Required（建议操作/修复命令）」** Upgrade or pin to the release: \`pip install --upgrade mcp==1.30.1\`. Teams still on the \`1.x\` line should review the OAuth token binding behavior \(\#4189\) for any workflow that switches authorization servers, and review error-handling changes \(\#4187\) if clients depend on exception message text. Also included: fail-fast collection validation and a 1,000-item cap on \`ElicitResult.content\` multi-select string lists \(\#4188\), faster OAuth scope validation with normalized registered scopes \(\#4185\), and a fix for server crashes when cancellation races a response \(\#4059\). / 升级或固定到该版本：\`pip install --upgrade mcp==1.30.1\`。仍使用 \`1.x\` 的团队应检查 OAuth 令牌绑定行为（\#4189）对切换授权服务器流程的影响，并在客户端依赖异常消息文本时检查错误处理变更（\#4187）。此外还包括：集合校验快速失败及 \`ElicitResult.content\` 多选字符串列表 1,000 项上限（\#4188）、更快的 OAuth scope 校验与注册 scope 规范化（\#4185），以及取消与响应竞态导致服务器崩溃的修复（\#4059）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1 \| Full changelog: https://github.com/modelcontextprotocol/python-sdk/compare/v1.30.0...v1.30.1 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v1.30.1 \| 完整变更日志：https://github.com/modelcontextprotocol/python-sdk/compare/v1.30.0...v1.30.1

**Tags**: `#MCP`, `#SDK`, `#OAuth`, `#Security-Hardening`, `#Bug-Fix`

---

<a id="item-ai-creator-3"></a>
### [openai-agents-python v0.29.0: Optional A2A Executor, Cooperative Cancellation, and A2A Validation Hardening / openai-agents-python v0.29.0：可选 A2A 执行器、协作式取消与 A2A 校验加固](https://github.com/openai/openai-agents-python/releases/tag/v0.29.0) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · Dec 21, 21:16

**「Affected Component（受影响组件）」** openai-agents-python SDK, release v0.29.0 \(2026-12-21\), compared against v0.28.0. The release adds an optional A2A Agent executor, cooperative cancellation for non-streaming Runner tasks, and fixes across A2A, MCP, apply-diff, computer, realtime, memory, sandbox, and run-state components. / openai-agents-python SDK，版本 v0.29.0（2026-12-21），对比 v0.28.0。该版本新增可选 A2A Agent 执行器、非流式 Runner 任务的协作式取消，并修复 A2A、MCP、apply-diff、computer、realtime、memory、sandbox 与 run-state 等组件的问题。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No confirmed CVE or explicit breaking change is stated in the release notes. Security-relevant hardening includes rejecting malformed agent card entries before RPC dispatch \(\#6870\) and rejecting oversized continuations before remote reads \(\#6879\), plus fixes that block resume after an unconfirmed streamed input write \(\#6894\), prevent approved realtime tool calls from starting after stream end \(\#6868\), and guard local sources when resuming Daytona sessions \(\#6874\). / 发布说明未确认 CVE 或明确的破坏性变更。与安全相关的加固包括：在 RPC 分发前拒绝格式错误的 agent card 条目（\#6870）、在远程读取前拒绝过大的 continuation（\#6879），以及阻止在未确认的流式输入写入后恢复（\#6894）、防止已批准的 realtime 工具调用在流结束后启动（\#6868）、在恢复 Daytona 会话时保护本地源（\#6874）。

**「Action Required（建议操作/修复命令）」** Upgrade to openai-agents-python v0.29.0 to receive the A2A validation hardening and the listed correctness fixes; if you cannot upgrade immediately, pin to v0.28.0 and review A2A agent card and continuation handling. The source does not provide an exact install command, so use your normal package manager workflow. / 升级到 openai-agents-python v0.29.0 以获取 A2A 校验加固及所列正确性修复；若无法立即升级，请固定到 v0.28.0 并审查 A2A agent card 与 continuation 处理。原文未提供确切安装命令，请使用常规包管理器流程。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.29.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.29.0

**Tags**: `#SDK`, `#A2A`, `#New-Feature`, `#Bug-Fix`, `#Agents`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.17: API Streaming Fix and Git Node Soft Exclude / n8n 2.50.17：API 流式修复与 Git 节点软排除](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 5.5/10

rss · n8n Releases · Dec 21, 08:22

**「Affected Component（受影响组件）」** n8n release 2.50.17 \(2026-12-21\), covering the API, core, and editor components. / n8n 2.50.17 版本（2026-12-21），涉及 API、core 与 editor 组件。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a patch release with no CVE or breaking change identified in the source. The API fix streams executions with run data so the main thread is not blocked, and a new core feature allows disabling or blocking the Git node via node soft exclude, which is a security-hardening control. / 这是一个补丁版本，来源中未标明 CVE 或破坏性变更。API 修复通过流式传输带运行数据的执行记录避免主线程阻塞；新增的 core 功能可通过节点软排除禁用或阻止 Git 节点，属于安全加固控制。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.17 to receive the API streaming fix and the Git node soft-exclude option. If the Git node is not needed, consider disabling or blocking it via node soft exclude; no exact configuration command is provided in the source. / 升级至 n8n 2.50.17 以获取 API 流式修复与 Git 节点软排除选项。若不需要 Git 节点，可考虑通过节点软排除将其禁用或阻止；来源中未提供具体配置命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**Tags**: `#n8n`, `#Bug-Fix`, `#Performance`, `#Security-Hardening`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*