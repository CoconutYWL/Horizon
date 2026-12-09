---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-09 (EN)"
date: 2026-12-09
lang: en
---

> From 23 items, 9 important content pieces were selected

---

## Executive TL;DR / 核心摘要

pydantic-ai v2.80.0 is the top risk (9.0/10), patching four CVEs including a browser egress-policy bypass, MCP App credential leakage to end users, and credential-abusing file URL handling; v1.107.12 separately fixes a medium-severity provider-storage file URL sanitization bypass. The OpenAI Agents SDK v1.0.0-alpha.6 introduces breaking changes by removing the default 10-call turn limit and altering MCP Guardian review and 401 handling, while MCP TypeScript SDK 2.5.0 and Claude Code v2.1.340 bring minor migration and reliability changes.

pydantic-ai v2.80.0 是今日最高风险（9.0/10），修复了四个 CVE，涉及浏览器出站策略绕过、MCP App 凭证泄露给终端用户以及滥用凭证的文件 URL 处理；v1.107.12 另修复了中危的 provider 存储文件 URL 净化绕过问题。OpenAI Agents SDK v1.0.0-alpha.6 带来破坏性变更，移除了默认 10 次调用上限并调整 MCP Guardian 审查与 401 处理，MCP TypeScript SDK 2.5.0 与 Claude Code v2.1.340 则涉及少量迁移与可靠性改进。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [pydantic-ai v2.80.0: Four CVE Fixes \(Browser Egress Bypass, MCP App Credential Leak\) / pydantic-ai v2.80.0：修复四个 CVE（浏览器出口策略绕过、MCP App 凭据泄露）](#item-ai-creator-1) ⭐️ 9.0/10
2. [OpenAI Agents SDK v1.0.0-alpha.6: Default Turn Limit Removed, MCP Guardian and 401 Handling Changed / OpenAI Agents SDK v1.0.0-alpha.6：默认轮次限制移除，MCP Guardian 与 401 处理变更](#item-ai-creator-2) ⭐️ 7.5/10
3. [pydantic-ai v1.107.12: Provider-Storage File URL Sanitization Bypass \(CVE-2026-148247\) / pydantic-ai v1.107.12：提供商存储文件 URL 净化绕过（CVE-2026-148247）](#item-ai-creator-3) ⭐️ 7.5/10
4. [MCP TypeScript SDK v2.5.0: New Dependencies, Stricter Validation, Opt-in Telemetry / MCP TypeScript SDK v2.5.0：新增依赖、更严格校验、可选遥测](#item-ai-creator-4) ⭐️ 6.5/10
5. [Claude Code v2.1.340: Managed Settings, Gateway Controls, and MCP Reliability Fixes / Claude Code v2.1.340：托管设置、网关控制与 MCP 可靠性修复](#item-ai-creator-5) ⭐️ 6.5/10
6. [LangGraph 1.3.0: Python 3.10 Support Dropped / LangGraph 1.3.0：移除 Python 3.10 支持](#item-ai-creator-6) ⭐️ 6.5/10
7. [Dify v1.20.0: OpenTelemetry Export, Malware Scanning, Default-On HITL / Dify v1.20.0：OpenTelemetry 导出、恶意软件扫描、默认启用 HITL](#item-ai-creator-7) ⭐️ 6.5/10
8. [n8n 3.5.4: Default-On Execution Performance Changes and Core Bug Fixes / n8n 3.5.4：默认启用的执行性能变更与核心缺陷修复](#item-ai-creator-8) ⭐️ 6.0/10
9. [OpenHands v1.51.0: Project Creation from Conversations, OpenSSL/filelock Fixes / OpenHands v1.51.0：从对话创建项目，OpenSSL/filelock 修复](#item-ai-creator-9) ⭐️ 6.0/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [pydantic-ai v2.80.0: Four CVE Fixes \(Browser Egress Bypass, MCP App Credential Leak\) / pydantic-ai v2.80.0：修复四个 CVE（浏览器出口策略绕过、MCP App 凭据泄露）](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0) ⭐️ 9.0/10

rss · Pydantic AI Releases · Dec 9, 04:05

**「Affected Component（受影响组件）」** pydantic-ai-harness 0.24.0–0.79.0 \(browser tools: PlaywrightBrowser, CDPBrowser\); pydantic-ai and pydantic-ai-slim 2.57.0–2.79.0 \(MCP App tool input via VercelAIAdapter/AGUIAdapter\); pydantic-ai-harness through 0.79.0 and pydantic-ai/pydantic-ai-slim 2.68.0–2.79.0 \(CodeMode and deferred tool results\); pydantic-ai/pydantic-ai-slim 2.0.0b6–2.79.0 and 1.106.0–1.107.11, plus pydantic-ai-harness 0.65.0–0.79.0 \(AskUser\) for sanitize\_messages bypass. / 受影响组件：pydantic-ai-harness 0.24.0–0.79.0（浏览器工具 PlaywrightBrowser、CDPBrowser）；pydantic-ai 与 pydantic-ai-slim 2.57.0–2.79.0（经 VercelAIAdapter/AGUIAdapter 的 MCP App 工具输入）；pydantic-ai-harness 至 0.79.0 及 pydantic-ai/pydantic-ai-slim 2.68.0–2.79.0（CodeMode 与延迟工具结果）；pydantic-ai/pydantic-ai-slim 2.0.0b6–2.79.0 与 1.106.0–1.107.11，以及 pydantic-ai-harness 0.65.0–0.79.0（AskUser）涉及 sanitize\_messages 绕过。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-148141 \(high, GHSA-7rc6-jpf2-2wcw\): a page opened by PlaywrightBrowser or CDPBrowser could reach loopback, private-network, and link-local addresses refused by the egress policy—via redirects, worker traffic, speculation rules, and custom refuse policies—and in most cases read the responses. CVE-2026-148142 \(medium, GHSA-h696-j8vf-685g\): a server-side credential added to an MCP App tool&\#x27;s arguments in a capability hook \(e.g., before\_tool\_execute\) or WrapperToolset was sent to the chat frontend as the tool input, reaching every end user who triggered the tool through VercelAIAdapter or AGUIAdapter. GHSA-985j-fggj-xw7r \(medium\): CodeMode and deferred tool results could rebuild tool-returned or external-answer data as a file, causing the next model request to download a local-network URL or have the provider read an s3:// object or uploaded file with the application&\#x27;s credentials. CVE-2026-148247 \(medium, GHSA-hhg5-78fg-8wp7\): a client-submitted file URL naming a provider-storage file \(e.g., Gemini Files API or Cloud Storage\) passed sanitize\_messages and UI adapters, so the provider read that file with the application&\#x27;s credentials. / CVE-2026-148141（高危，GHSA-7rc6-jpf2-2wcw）：PlaywrightBrowser 或 CDPBrowser 打开的页面可通过重定向、worker 流量、推测规则和自定义 refuse 策略访问被出口策略拒绝的 loopback、私有网络和链路本地地址，且多数情况下可读取响应。CVE-2026-148142（中危，GHSA-h696-j8vf-685g）：在能力钩子（如 before\_tool\_execute）或 WrapperToolset 中添加到 MCP App 工具参数的服务端凭据被作为工具输入发送到聊天前端，触达通过 VercelAIAdapter 或 AGUIAdapter 触发该工具的每个最终用户。GHSA-985j-fggj-xw7r（中危）：CodeMode 与延迟工具结果可将工具返回或外部答案数据重建为文件，使下一次模型请求下载本地网络 URL，或让模型提供商使用应用凭据读取 s3:// 对象或已上传文件。CVE-2026-148247（中危，GHSA-hhg5-78fg-8wp7）：客户端提交的、指向提供商存储文件（如 Gemini Files API 或 Cloud Storage）的文件 URL 通过了 sanitize\_messages 与 UI 适配器，导致提供商使用应用凭据读取该文件。

**「Action Required（建议操作/修复命令）」** Upgrade to pydantic-ai 2.80.0, pydantic-ai-slim 2.80.0, and pydantic-ai-harness 0.80.0; users on the 1.x line must upgrade to 1.107.12. For CVE-2026-148141, the advisory lists paths the fix does not cover and recommends a network-level mitigation; apply that egress control in addition to upgrading. Rotate any server-side credentials that were passed into MCP App tool arguments via capability hooks or WrapperToolset, since they may have been exposed to end users. / 升级至 pydantic-ai 2.80.0、pydantic-ai-slim 2.80.0 与 pydantic-ai-harness 0.80.0；1.x 分支用户须升级至 1.107.12。针对 CVE-2026-148141，公告列出了修复未覆盖的路径并建议网络层缓解措施，除升级外还应实施该出口控制。轮换任何曾通过能力钩子或 WrapperToolset 传入 MCP App 工具参数的服务端凭据，因其可能已暴露给最终用户。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0 \| Advisories: https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw, https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h696-j8vf-685g, https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r, https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0

**Tags**: `#CVE`, `#Security`, `#MCP`, `#pydantic-ai`, `#SSRF`

---

<a id="item-ai-creator-2"></a>
### [OpenAI Agents SDK v1.0.0-alpha.6: Default Turn Limit Removed, MCP Guardian and 401 Handling Changed / OpenAI Agents SDK v1.0.0-alpha.6：默认轮次限制移除，MCP Guardian 与 401 处理变更](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · Dec 9, 05:58

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python \(openai-agents-python\), release v1.0.0-alpha.6. Affected behavior spans Agent.run\(\)/stream\(\)/session\(\) turn limits, Agent\(guardian=True\) MCP tool review via mcp\_tools\(\), HTTP 401 error handling, local workspace cache path checks, ModelRequest serialization, and saved session snapshot compatibility with alpha.5. / OpenAI Agents SDK for Python（openai-agents-python）v1.0.0-alpha.6 版本。受影响范围包括 Agent.run\(\)/stream\(\)/session\(\) 的轮次限制、通过 mcp\_tools\(\) 的 Agent\(guardian=True\) MCP 工具审查、HTTP 401 错误处理、本地工作区缓存路径检查、ModelRequest 序列化，以及与 alpha.5 的已保存会话快照兼容性。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Alpha.5 limited each run to 10 model calls by default; alpha.6 sets max\_turns=None, so a tool or handoff loop can keep running and adding to costs. With Agent\(guardian=True\), Guardian now reviews each call to a tool discovered by mcp\_tools\(\), including read-only tools, adding a model request per review and potentially blocking calls. A 401 with a fixed API key now ends the run without a RunRetrying event, and ModelRequest now includes tool schemas and settings that can contain sensitive data such as cache keys. / Alpha.5 默认将每次运行限制为 10 次模型调用；alpha.6 将 max\_turns 设为 None，因此工具或 handoff 循环可能持续运行并增加成本。使用 Agent\(guardian=True\) 时，Guardian 现在会审查通过 mcp\_tools\(\) 发现的每个工具调用（包括只读工具），每次审查增加一次模型请求并可能阻止调用。使用固定 API key 时，401 现在会直接结束运行且不产生 RunRetrying 事件；ModelRequest 现在包含可能含有敏感数据（如缓存键）的工具 schema 和设置。

**「Action Required（建议操作/修复命令）」** To retain the alpha.5 limit, pass max\_turns=10 on every run\(\)/stream\(\) call, e.g. change await agent.run\(prompt\) to await agent.run\(prompt, max\_turns=10\); set a finite limit for untrusted prompts. To exempt a trusted MCP tool from Guardian review, use its original name in mcp\_tools\(..., guardian=\{&quot;lookup&quot;: False\}\). Also catch RunError alongside connection errors and MaxTurnsExceeded; for 401, err.code == &quot;unauthorized&quot;, err.http\_status\_code == 401, err.retryable == False. Fix cache symlinks or move the cache outside agent-writable directories \(on Linux check XDG\_CACHE\_HOME and its parents\), and update strict serializers to log only needed ModelRequest fields. Back up shared session data and upgrade all readers and writers before enabling new settings; before rollback, check snapshot version because alpha.5 rejects snapshots requiring settings versions 11-13 and can discard cache, handoff, and tool output settings on re-save. / 如需保留 alpha.5 的限制，请在每次 run\(\)/stream\(\) 调用时传入 max\_turns=10，例如将 await agent.run\(prompt\) 改为 await agent.run\(prompt, max\_turns=10\)；对不可信提示设置有限上限。如需让受信任的 MCP 工具免于 Guardian 审查，请在 mcp\_tools\(..., guardian=\{&quot;lookup&quot;: False\}\) 中使用其原始名称。同时捕获 RunError 以及连接错误和 MaxTurnsExceeded；对于 401，err.code == &quot;unauthorized&quot;、err.http\_status\_code == 401、err.retryable == False。修复缓存符号链接或将缓存移出 agent 可写目录（Linux 上检查 XDG\_CACHE\_HOME 及其父目录），并更新严格序列化器，仅记录所需的 ModelRequest 字段。在启用新设置前备份共享会话数据并升级所有读写方；回滚前检查快照版本，因为 alpha.5 会拒绝需要设置版本 11-13 的快照，且重新保存时可能丢弃缓存、handoff 和工具输出设置。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6

**Tags**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#MCP`, `#Security`, `#Release`

---

<a id="item-ai-creator-3"></a>
### [pydantic-ai v1.107.12: Provider-Storage File URL Sanitization Bypass \(CVE-2026-148247\) / pydantic-ai v1.107.12：提供商存储文件 URL 净化绕过（CVE-2026-148247）](https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12) ⭐️ 7.5/10

rss · Pydantic AI Releases · Dec 9, 04:05

**「Affected Component（受影响组件）」** Affected packages: \`pydantic-ai\` and \`pydantic-ai-slim\` versions 2.0.0b6 through 2.79.0 and 1.106.0 through 1.107.11; \`pydantic-ai-harness\` versions 0.65.0 through 0.79.0 \(the \`AskUser\` component\). Fixed in \`pydantic-ai\` 1.107.12 on the v1 line and 2.80.0 on the v2 line. / 受影响包：\`pydantic-ai\` 与 \`pydantic-ai-slim\` 的 2.0.0b6 至 2.79.0 以及 1.106.0 至 1.107.11 版本；\`pydantic-ai-harness\` 的 0.65.0 至 0.79.0 版本（\`AskUser\` 组件）。已在 v1 线的 \`pydantic-ai\` 1.107.12 和 v2 线的 2.80.0 中修复。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-148247 \(GHSA-hhg5-78fg-8wp7, medium severity\): a client-submitted file URL naming a file in the model provider&\#x27;s storage \(e.g., a Gemini Files API or Cloud Storage URL\) passed \`sanitize\_messages\` and the UI adapters, causing the provider to read that file using the application&\#x27;s credentials. This is a credential/SSRF-style data exposure requiring a specific URL pattern. / CVE-2026-148247（GHSA-hhg5-78fg-8wp7，中危）：客户端提交的、指向模型提供商存储中文件的 URL（例如 Gemini Files API 或 Cloud Storage URL）通过了 \`sanitize\_messages\` 和 UI 适配器，导致提供商使用应用凭据读取该文件。这属于需要特定 URL 模式的凭据/SSRF 类数据暴露。

**「Action Required（建议操作/修复命令）」** Upgrade to \`pydantic-ai\` 1.107.12 \(v1 line\) or 2.80.0 \(v2 line\), and to the corresponding fixed \`pydantic-ai-slim\` / \`pydantic-ai-harness\` releases. If immediate upgrade is not possible, pin to a fixed version and restrict which client-supplied file URLs are accepted before they reach \`sanitize\_messages\` or the UI adapters. The source does not provide exact CLI commands. / 升级到 \`pydantic-ai\` 1.107.12（v1 线）或 2.80.0（v2 线），以及对应的已修复 \`pydantic-ai-slim\` / \`pydantic-ai-harness\` 版本。若无法立即升级，请固定到已修复版本，并在客户端提交的文件 URL 进入 \`sanitize\_messages\` 或 UI 适配器之前限制可接受的 URL。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12 \| Advisory: https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12

**Tags**: `#Security`, `#CVE`, `#pydantic-ai`, `#Data-Exposure`, `#Patch`

---

<a id="item-ai-creator-4"></a>
### [MCP TypeScript SDK v2.5.0: New Dependencies, Stricter Validation, Opt-in Telemetry / MCP TypeScript SDK v2.5.0：新增依赖、更严格校验、可选遥测](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0) ⭐️ 6.5/10

rss · MCP TypeScript SDK Releases · Dec 8, 15:44

**「Affected Component（受影响组件）」** Packages at version 2.5.0: \`@modelcontextprotocol/client\`, \`@modelcontextprotocol/server\`, \`@modelcontextprotocol/core\`, \`@modelcontextprotocol/server-legacy\`, and \`@modelcontextprotocol/codemod\`. The \`@modelcontextprotocol/node\`, \`express\`, \`hono\`, and \`fastify\` packages are unchanged. / 版本为 2.5.0 的包：\`@modelcontextprotocol/client\`、\`@modelcontextprotocol/server\`、\`@modelcontextprotocol/core\`、\`@modelcontextprotocol/server-legacy\` 和 \`@modelcontextprotocol/codemod\`。\`@modelcontextprotocol/node\`、\`express\`、\`hono\` 和 \`fastify\` 包未变更。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release introduces behavior changes that may require minor migration: \`@opentelemetry/api\` \(~1.9.0\) is a new dependency of the client and server; a tool result with \`structuredContent\` and no \`content\` now gets a text block with serialized JSON \(return \`content: \[\]\` to keep the old result\); \`x-mcp-header\` arguments are validated more strictly, with the server returning \`400\` / \`-32020\` for object/array arguments or integers outside the safe range; and the bundled Ajv validator uses fast-uri 3.1.9, rejecting certain \`$id\`/\`$ref\` values and no longer resolving a \`$ref\` of only dot segments to the root schema. Opt-in OpenTelemetry, when enabled, propagates W3C trace context and baggage \(if the propagator includes it\) through \`params.\_meta\` to peers, including third-party servers; spans record JSON-RPC error messages, handler exception messages, and resource URIs, but not tool arguments, tool results, or prompt arguments. / 此版本引入了可能需要小幅迁移的行为变更：\`@opentelemetry/api\`（~1.9.0）成为客户端和服务端的新依赖；带有 \`structuredContent\` 且无 \`content\` 的工具结果现在会获得一个包含序列化 JSON 的文本块（返回 \`content: \[\]\` 可保留旧结果）；\`x-mcp-header\` 参数校验更严格，服务端对对象/数组参数或超出安全范围的整数返回 \`400\` / \`-32020\`；捆绑的 Ajv 验证器使用 fast-uri 3.1.9，拒绝某些 \`$id\`/\`$ref\` 值，且仅由点段组成的 \`$ref\` 不再解析到根模式。启用可选的 OpenTelemetry 后，W3C 跟踪上下文和 baggage（若传播器包含）会通过 \`params.\_meta\` 传播到对等方，包括第三方服务器；span 记录 JSON-RPC 错误消息、处理程序异常消息和资源 URI，但不记录工具参数、工具结果或提示参数。

**「Action Required（建议操作/修复命令）」** Review the upgrade notes before updating. If you rely on tool results with \`structuredContent\` and no \`content\`, return \`content: \[\]\` to preserve the previous behavior. Ensure \`x-mcp-header\` arguments are not objects/arrays and integers are within the safe range. Validate that your JSON schemas do not use \`$id\`/\`$ref\` values rejected by fast-uri 3.1.9. If enabling OpenTelemetry, register an OpenTelemetry SDK and pass \`openTelemetry: true\`; avoid duplicate spans if you already trace MCP \(e.g., remove Sentry&\#x27;s \`McpServer\` integration\). To send only trace context, register \`W3CTraceContextPropagator\` alone. Servers validating custom method params with strict schemas need an optional \`\_meta\` member. / 更新前请查看升级说明。如果依赖带有 \`structuredContent\` 且无 \`content\` 的工具结果，请返回 \`content: \[\]\` 以保持原有行为。确保 \`x-mcp-header\` 参数不是对象/数组，且整数在安全范围内。验证 JSON 模式未使用被 fast-uri 3.1.9 拒绝的 \`$id\`/\`$ref\` 值。若启用 OpenTelemetry，请注册 OpenTelemetry SDK 并传入 \`openTelemetry: true\`；如果已跟踪 MCP，请避免重复 span（例如移除 Sentry 的 \`McpServer\` 集成）。若仅发送跟踪上下文，请单独注册 \`W3CTraceContextPropagator\`。使用严格模式验证自定义方法参数的服务端需要可选的 \`\_meta\` 成员。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0

**Tags**: `#MCP`, `#SDK`, `#New-Feature`, `#OpenTelemetry`, `#Breaking-Change`

---

<a id="item-ai-creator-5"></a>
### [Claude Code v2.1.340: Managed Settings, Gateway Controls, and MCP Reliability Fixes / Claude Code v2.1.340：托管设置、网关控制与 MCP 可靠性修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 8, 22:05

**「Affected Component（受影响组件）」** Claude Code CLI/desktop/VSCode extension, release v2.1.340 \(also references a regression introduced in v2.1.339\). Affects MCP client behavior, managed-settings handling, gateway audit events, self-hosted runner, and Claude Desktop settings compatibility. / Claude Code CLI/桌面端/VSCode 扩展，版本 v2.1.340（同时涉及 v2.1.339 引入的回归问题）。影响 MCP 客户端行为、托管设置处理、网关审计事件、自托管 runner 以及 Claude Desktop 设置兼容性。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE is cited. Notable breaking/behavioral changes: self-hosted runner sessions now use the cloud provider and sign-in command in managed-settings.json \(billed to your cloud account\); accept-edits mode now prompts before every \`mv\` and headless/background/scheduled runs require an allow rule such as \`Bash\(mv \*\)\`; auto mode now blocks MCP browser/simulator actions \(e.g., Playwright clicks\) when its safety check flags them even if a rule allows them; skills/commands/agents with frontmatter over 64 KB no longer load; Claude Desktop stops accepting four settings \(e.g., \`chatTabEnabled\`\) on December 17, 2026. / 未引用任何 CVE。值得注意的破坏性/行为变更：自托管 runner 会话现在使用 managed-settings.json 中的云服务商与登录命令（计入你的云账单）；accept-edits 模式现在每次 \`mv\` 前都会询问，无头/后台/定时运行需要类似 \`Bash\(mv \*\)\` 的允许规则；auto 模式在其安全检查标记时现在会阻止 MCP 浏览器/模拟器操作（如 Playwright 点击），即使规则允许；frontmatter 超过 64 KB 的 skills/commands/agents 不再加载；Claude Desktop 将于 2026 年 12 月 17 日起停止接受四项设置（如 \`chatTabEnabled\`）。

**「Action Required（建议操作/修复命令）」** Before updating: review and delete any unwanted cloud provider/sign-in entries in managed-settings.json for self-hosted runner sessions. Add allow rules \(e.g., \`Bash\(mv \*\)\`\) for headless/background/scheduled accept-edits runs. Migrate away from the four Claude Desktop settings \(e.g., \`chatTabEnabled\`\) before December 17, 2026. Verify MCP remote-server flows and multi-image results after upgrade. No exact upgrade command is provided in the source. / 更新前：检查并删除 managed-settings.json 中自托管 runner 会话不需要的云服务商/登录条目。为无头/后台/定时 accept-edits 运行添加允许规则（如 \`Bash\(mv \*\)\`）。在 2026 年 12 月 17 日前迁移弃用 Claude Desktop 的四项设置（如 \`chatTabEnabled\`）。升级后验证 MCP 远程服务器流程与多图结果。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.340 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.340

**Tags**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Enterprise-Auth`, `#Bug-Fix`

---

<a id="item-ai-creator-6"></a>
### [LangGraph 1.3.0: Python 3.10 Support Dropped / LangGraph 1.3.0：移除 Python 3.10 支持](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0) ⭐️ 6.5/10

rss · LangGraph Releases · Dec 8, 22:33

**「Affected Component（受影响组件）」** LangGraph 1.3.0 \(release since 1.2.25\), affecting the \`langgraph\` package plus \`sdk-py\`, \`prebuilt\`, and \`cli\` components, all of which drop Python 3.10 support in this release. / LangGraph 1.3.0（自 1.2.25 起的版本），影响 \`langgraph\` 包以及 \`sdk-py\`、\`prebuilt\`、\`cli\` 组件，这些组件在本版本中均移除了对 Python 3.10 的支持。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a compatibility breaking change, not a security advisory: Python 3.10 support is dropped across langgraph, sdk-py, prebuilt, and cli, and obsolete Python 3.10 compatibility paths were removed. Environments still running Python 3.10 will no longer be supported by these packages. The release also includes streaming performance optimizations \(StreamMessagesHandler, subgraph, v2 streaming, stream\_mode=messages\) and minor fixes; no CVEs or high-severity security issues are identified in the supplied material. / 这是兼容性破坏性变更，而非安全公告：langgraph、sdk-py、prebuilt 和 cli 均移除了 Python 3.10 支持，并删除了过时的 Python 3.10 兼容代码路径。仍运行 Python 3.10 的环境将不再受这些包支持。该版本还包含流式性能优化（StreamMessagesHandler、subgraph、v2 streaming、stream\_mode=messages）及若干小修复；所提供材料中未发现 CVE 或高危安全问题。

**「Action Required（建议操作/修复命令）」** Before upgrading to 1.3.0, migrate affected environments to a supported Python version \(3.11 or newer\) since Python 3.10 is no longer supported. If you must remain on Python 3.10, pin to the prior release line \(1.2.25\) to avoid the dropped-support change. No exact upgrade command is provided in the source. / 升级到 1.3.0 前，请将受影响环境迁移到受支持的 Python 版本（3.11 或更高），因为 Python 3.10 已不再受支持。若必须继续使用 Python 3.10，请固定到上一版本线（1.2.25）以规避移除支持的变更。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.0

**Tags**: `#LangGraph`, `#Breaking-Change`, `#Performance`, `#Python-3.10`, `#Release`

---

<a id="item-ai-creator-7"></a>
### [Dify v1.20.0: OpenTelemetry Export, Malware Scanning, Default-On HITL / Dify v1.20.0：OpenTelemetry 导出、恶意软件扫描、默认启用 HITL](https://github.com/langgenius/dify/releases/tag/1.20.0) ⭐️ 6.5/10

rss · Dify Releases · Dec 9, 01:26

**「Affected Component（受影响组件）」** Dify self-hosted platform, release v1.20.0 \(langgenius/dify\). The bundled plugin daemon is upgraded to 0.6.15-local. Affected integrations include Langfuse tracing \(legacy ingestion endpoint retired November 16, 2026; self-hosted Langfuse v4 rejects events sent to it\) and the dify-agent-runtime dependency github.com/klauspost/compress. / Dify 自托管平台，版本 v1.20.0（langgenius/dify）。内置插件守护进程升级至 0.6.15-local。受影响的集成包括 Langfuse 追踪（旧版摄取端点已于 2026 年 11 月 16 日退役；自托管 Langfuse v4 会拒绝发送给它的旧格式事件）以及 dify-agent-runtime 依赖 github.com/klauspost/compress。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No confirmed CVE or hard breaking change is described for the release itself, but several changes carry operational and security impact. Langfuse Cloud retired its legacy ingestion endpoint on November 16, 2026, and self-hosted Langfuse v4 rejects events sent to it, so older Dify versions will stop delivering traces to those deployments. The new HITL approval system is enabled by default \(NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true\), and the release includes security fixes: sandboxed inline SVG previews, signature verification before renewing expired file links, OAuth callback reuse prevention, member-role permission enforcement, scoped vector deletion, and a dependency upgrade addressing CVE-2026-116591 in dify-agent-runtime. / 该版本本身未描述已确认的 CVE 或硬性破坏性变更，但若干改动具有运维与安全影响。Langfuse Cloud 已于 2026 年 11 月 16 日退役旧版摄取端点，自托管 Langfuse v4 会拒绝旧格式事件，因此旧版 Dify 将无法再向这些部署投递追踪数据。新的 HITL 审批系统默认启用（NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true），且该版本包含多项安全修复：内联 SVG 预览沙箱化、续期过期文件链接前验证原始签名、防止 OAuth 回调复用、强制成员角色权限、限定向量删除范围，以及修复 dify-agent-runtime 中 CVE-2026-116591 的依赖升级。

**「Action Required（建议操作/修复命令）」** Upgrade to Dify 1.20.0 to keep delivering traces to Langfuse Cloud and self-hosted Langfuse v4 deployments. Review the release&\#x27;s Configuration and Integration Changes and Database Migrations sections and follow the Upgrade Guide before deploying, since the release notes state configuration changes and DB migrations are required. Note that HITL is enabled by default via NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true; set it to false if you do not want the feature active. Optionally enable knowledge-file malware scanning with FILE\_SCAN\_ENABLED=true and configure scanners under Integrations → File Security Scan. / 升级至 Dify 1.20.0 以继续向 Langfuse Cloud 及自托管 Langfuse v4 部署投递追踪数据。部署前请查阅该版本的“配置与集成变更”和“数据库迁移”章节并遵循升级指南，因为发布说明指出需要配置变更与数据库迁移。注意 HITL 通过 NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true 默认启用；如不希望启用该功能，请将其设为 false。可选地通过 FILE\_SCAN\_ENABLED=true 启用知识库文件恶意软件扫描，并在“集成 → 文件安全扫描”中配置扫描器。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langgenius/dify/releases/tag/1.20.0 \| 原文公告链接：https://github.com/langgenius/dify/releases/tag/1.20.0

**Tags**: `#Dify`, `#New-Feature`, `#Observability`, `#Security`, `#HITL`

---

<a id="item-ai-creator-8"></a>
### [n8n 3.5.4: Default-On Execution Performance Changes and Core Bug Fixes / n8n 3.5.4：默认启用的执行性能变更与核心缺陷修复](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4) ⭐️ 6.0/10

rss · n8n Releases · Dec 8, 10:29

**「Affected Component（受影响组件）」** n8n core, release n8n@3.5.4 \(2026-12-07\), the patch release following n8n@3.5.3. Affects self-hosted and cloud n8n deployments upgrading to or running 3.5.4. / n8n 核心，版本 n8n@3.5.4（2026-12-07），即 n8n@3.5.3 之后的补丁版本。影响升级至或运行 3.5.4 的自托管与云端 n8n 部署。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or documented breaking change is included in this release. The notable change is that lazy isolate acquisition, native expression evaluation, and the compile cache are now enabled by default \(PR \#46483\), which alters default execution behavior and performance characteristics; operators relying on prior default execution semantics should validate workflows after upgrading. Three core bug fixes address Always Output Data output counting \(\#46363\), Docker deployment notice links \(\#46474\), and trigger connection leaks after a runtime failure \(\#46386\). / 本版本未包含 CVE、安全公告或已记录的破坏性变更。值得注意的变更是惰性 isolate 获取、原生表达式求值与编译缓存现已默认启用（PR \#46483），这会改变默认执行行为与性能特征；依赖原有默认执行语义的运维人员应在升级后验证工作流。三项核心缺陷修复分别涉及 Always Output Data 的输出计数（\#46363）、Docker 部署提示链接（\#46474）以及运行时失败后触发器连接泄漏（\#46386）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@3.5.4 to obtain the core bug fixes, and re-test workflows that depend on expression evaluation or isolate behavior since those features are now on by default. If default-on execution changes are undesirable, pin to n8n@3.5.3 until validated; no specific rollback flag is documented in the source. / 升级至 n8n@3.5.4 以获取核心缺陷修复，并重新测试依赖表达式求值或 isolate 行为的工作流，因为这些特性现已默认开启。若不希望采用默认启用的执行变更，可在验证前固定使用 n8n@3.5.3；原文未记录具体的回滚开关。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4

**Tags**: `#n8n`, `#Release`, `#Performance`, `#Bug-Fix`

---

<a id="item-ai-creator-9"></a>
### [OpenHands v1.51.0: Project Creation from Conversations, OpenSSL/filelock Fixes / OpenHands v1.51.0：从对话创建项目，OpenSSL/filelock 修复](https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0) ⭐️ 6.0/10

rss · OpenHands Releases · Dec 8, 14:55

**「Affected Component（受影响组件）」** OpenHands agent platform, release v1.51.0 \(previous release v1.50.0\). Bundled component bumps in this release: agent-server 1.67.0, automation 1.39.1, extensions 0.45.0. The macOS desktop build is distributed as &quot;OpenHands Agent Canvas.app&quot; and is not yet signed with an Apple Developer ID. / OpenHands 智能体平台 v1.51.0 版本（上一版本为 v1.50.0）。本次发布同步升级的组件包括：agent-server 1.67.0、automation 1.39.1、extensions 0.45.0。macOS 桌面版以 &quot;OpenHands Agent Canvas.app&quot; 形式分发，尚未使用 Apple Developer ID 签名。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No breaking changes are indicated in the release notes. Security-relevant items are limited to maintenance fixes: the Canvas image now requires a patched filelock dependency, and the Debian snapshot is advanced for OpenSSL fixes. The release notes provide no CVE IDs, severity ratings, or affected version ranges for these fixes, so their risk level cannot be assessed from the source. The macOS build remains unsigned and notarized, so Gatekeeper may flag downloaded builds as &quot;damaged&quot;. / 发布说明未标明任何破坏性变更。与安全相关的条目仅为维护性修复：Canvas 镜像现在要求使用已修补的 filelock 依赖，并推进 Debian 快照以包含 OpenSSL 修复。发布说明未提供这些修复的 CVE 编号、严重等级或受影响版本范围，因此无法依据原文评估其风险等级。macOS 构建仍未签名和公证，Gatekeeper 可能将下载的构建标记为“已损坏”。

**「Action Required（建议操作/修复命令）」** Upgrade to v1.51.0 to pick up the patched filelock requirement and the advanced Debian snapshot for OpenSSL fixes; no specific CVE-driven command is provided in the source. For macOS, after moving the app to Applications, clear the quarantine flag once and then open normally: \`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`. Signing and notarization is tracked in issue \#16774. / 升级至 v1.51.0 以获取已修补的 filelock 依赖要求以及包含 OpenSSL 修复的 Debian 快照；原文未提供针对具体 CVE 的命令。macOS 用户将应用移至 Applications 后，可一次性清除隔离标记，然后正常打开：\`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`。签名与公证工作跟踪于 issue \#16774。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0

**Tags**: `#OpenHands`, `#New-Feature`, `#Release`, `#Agent-Platform`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*