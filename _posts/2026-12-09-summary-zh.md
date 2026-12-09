---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-09 (ZH)"
date: 2026-12-09
lang: zh
---

> 从 23 条内容中筛选出 9 条重要资讯。

---

## Executive TL;DR / 核心摘要

pydantic-ai v2.80.0 is the top risk (9.0/10), patching four CVEs including a browser egress-policy bypass, MCP App credential leakage to end users, and credential-abusing file URL handling; v1.107.12 separately fixes a medium-severity provider-storage file URL sanitization bypass. The OpenAI Agents SDK v1.0.0-alpha.6 introduces breaking changes by removing the default 10-call turn limit and altering MCP Guardian review and 401 handling, while MCP TypeScript SDK 2.5.0 and Claude Code v2.1.340 bring minor migration and reliability changes.

pydantic-ai v2.80.0 是今日最高风险（9.0/10），修复了四个 CVE，涉及浏览器出站策略绕过、MCP App 凭证泄露给终端用户以及滥用凭证的文件 URL 处理；v1.107.12 另修复了中危的 provider 存储文件 URL 净化绕过问题。OpenAI Agents SDK v1.0.0-alpha.6 带来破坏性变更，移除了默认 10 次调用上限并调整 MCP Guardian 审查与 401 处理，MCP TypeScript SDK 2.5.0 与 Claude Code v2.1.340 则涉及少量迁移与可靠性改进。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [pydantic-ai v2.80.0: Four CVEs Fixed \(SSRF/Egress Bypass, MCP Credential Leak\) / pydantic-ai v2.80.0：修复四个 CVE（SSRF/出口策略绕过、MCP 凭据泄露）](#item-ai-creator-1) ⭐️ 9.0/10
2. [OpenAI Agents SDK v1.0.0-alpha.6: Default Turn Limit Removed, MCP Guardian and 401 Handling Changed / OpenAI Agents SDK v1.0.0-alpha.6：默认轮次限制移除，MCP Guardian 与 401 处理变更](#item-ai-creator-2) ⭐️ 7.5/10
3. [pydantic-ai v1.107.12: Provider Storage File URL Sanitization Bypass / pydantic-ai v1.107.12：提供商存储文件 URL 净化绕过](#item-ai-creator-3) ⭐️ 7.5/10
4. [MCP TypeScript SDK v2.5.0: New OpenTelemetry Dependency and Stricter Validation / MCP TypeScript SDK v2.5.0：新增 OpenTelemetry 依赖与更严格校验](#item-ai-creator-4) ⭐️ 6.5/10
5. [Claude Code v2.1.340: Managed Settings, Gateway Controls, and MCP Reliability Fixes / Claude Code v2.1.340：托管设置、网关控制与 MCP 可靠性修复](#item-ai-creator-5) ⭐️ 6.5/10
6. [LangGraph 1.3.0: Drops Python 3.10 Support and Optimizes Streaming / LangGraph 1.3.0：放弃 Python 3.10 支持并优化流式性能](#item-ai-creator-6) ⭐️ 6.5/10
7. [Dify v1.20.0: OpenTelemetry Export, Malware Scanning, Default-On HITL / Dify v1.20.0：OpenTelemetry 导出、恶意文件扫描、默认启用 HITL](#item-ai-creator-7) ⭐️ 6.5/10
8. [n8n 3.5.4: Default-On Performance Features and Core Bug Fixes / n8n 3.5.4：默认启用性能特性与核心缺陷修复](#item-ai-creator-8) ⭐️ 6.0/10
9. [OpenHands v1.51.0: Project Creation from Conversations and Dependency Security Fixes / OpenHands v1.51.0：从对话创建项目及依赖安全修复](#item-ai-creator-9) ⭐️ 6.0/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [pydantic-ai v2.80.0: Four CVEs Fixed \(SSRF/Egress Bypass, MCP Credential Leak\) / pydantic-ai v2.80.0：修复四个 CVE（SSRF/出口策略绕过、MCP 凭据泄露）](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0) ⭐️ 9.0/10

rss · Pydantic AI Releases · 12月9日 04:05

**「Affected Component（受影响组件）」** pydantic-ai-harness 0.24.0–0.79.0 \(browser tools: PlaywrightBrowser, CDPBrowser\); pydantic-ai and pydantic-ai-slim 2.57.0–2.79.0 \(MCP App tool input via VercelAIAdapter/AGUIAdapter\); pydantic-ai-harness through 0.79.0 and pydantic-ai/pydantic-ai-slim 2.68.0–2.79.0 \(CodeMode/deferred tool results\); pydantic-ai and pydantic-ai-slim 2.0.0b6–2.79.0 and 1.106.0–1.107.11, plus pydantic-ai-harness 0.65.0–0.79.0 \(AskUser\) for the sanitize\_messages bypass. / 受影响组件：pydantic-ai-harness 0.24.0–0.79.0（浏览器工具 PlaywrightBrowser、CDPBrowser）；pydantic-ai 与 pydantic-ai-slim 2.57.0–2.79.0（经 VercelAIAdapter/AGUIAdapter 的 MCP App 工具输入）；pydantic-ai-harness 至 0.79.0 及 pydantic-ai/pydantic-ai-slim 2.68.0–2.79.0（CodeMode/延迟工具结果）；sanitize\_messages 绕过影响 pydantic-ai 与 pydantic-ai-slim 2.0.0b6–2.79.0 及 1.106.0–1.107.11，以及 pydantic-ai-harness 0.65.0–0.79.0（AskUser）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-148141 \(high, GHSA-7rc6-jpf2-2wcw\): a page opened by PlaywrightBrowser or CDPBrowser could make the browser reach loopback, private-network and link-local addresses refused by the egress policy—via redirects, worker traffic, speculation rules and custom refuse policies—and in most cases read the responses. CVE-2026-148142 \(medium, GHSA-h696-j8vf-685g\): a server-side credential added to an MCP App tool&\#x27;s arguments in a capability hook such as before\_tool\_execute or in a WrapperToolset was sent to the chat frontend as the tool input, reaching every end user who triggered the tool. GHSA-985j-fggj-xw7r \(medium\): CodeMode and deferred tool results could rebuild returned data as a file, causing the next model request to download a local-network URL or have the provider read an s3:// object or uploaded file with the application&\#x27;s credentials. CVE-2026-148247 \(medium, GHSA-hhg5-78fg-8wp7\): a client-submitted file URL naming a provider-storage file \(e.g., Gemini Files API or Cloud Storage\) passed sanitize\_messages and the UI adapters, so the provider read it with the application&\#x27;s credentials. / CVE-2026-148141（高危，GHSA-7rc6-jpf2-2wcw）：PlaywrightBrowser 或 CDPBrowser 打开的页面可借助重定向、worker 流量、speculation rules 及自定义 refuse 策略，使浏览器访问被出口策略拒绝的 loopback、私有网络和链路本地地址，且多数情况下可读取响应。CVE-2026-148142（中危，GHSA-h696-j8vf-685g）：在 before\_tool\_execute 等能力钩子或 WrapperToolset 中添加到 MCP App 工具参数的服务端凭据，会作为工具输入发送到聊天前端，泄露给每个触发该工具的终端用户。GHSA-985j-fggj-xw7r（中危）：CodeMode 与延迟工具结果可将返回数据重建为文件，导致下一次模型请求下载本地网络 URL，或让模型提供商以应用凭据读取 s3:// 对象或已上传文件。CVE-2026-148247（中危，GHSA-hhg5-78fg-8wp7）：客户端提交的、指向提供商存储文件（如 Gemini Files API 或 Cloud Storage）的文件 URL 可通过 sanitize\_messages 与 UI 适配器，使提供商以应用凭据读取该文件。

**「Action Required（建议操作/修复命令）」** Upgrade to pydantic-ai / pydantic-ai-slim 2.80.0 and pydantic-ai-harness 0.80.0; users on the 1.x line must upgrade to 1.107.12. For CVE-2026-148141, the advisory lists paths the fix does not cover and recommends a network-level mitigation—review that advisory and apply network egress controls. Rotate any credentials that may have been exposed via MCP App tool inputs. / 升级至 pydantic-ai / pydantic-ai-slim 2.80.0 与 pydantic-ai-harness 0.80.0；1.x 分支用户须升级至 1.107.12。针对 CVE-2026-148141，公告列出了修复未覆盖的路径并建议网络层缓解措施——请查阅该公告并实施网络出口管控。轮换可能已通过 MCP App 工具输入泄露的凭据。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0 \| Advisories: https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-7rc6-jpf2-2wcw, https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-h696-j8vf-685g, https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-985j-fggj-xw7r, https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7 \| 1.x fix: https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0

**标签**: `#CVE`, `#Security`, `#MCP`, `#pydantic-ai`, `#SSRF`

---

<a id="item-ai-creator-2"></a>
### [OpenAI Agents SDK v1.0.0-alpha.6: Default Turn Limit Removed, MCP Guardian and 401 Handling Changed / OpenAI Agents SDK v1.0.0-alpha.6：默认轮次限制移除，MCP Guardian 与 401 处理变更](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · 12月9日 05:58

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, release v1.0.0-alpha.6 \(alpha channel\). Affects agents and sessions using \`run\(\)\` / \`stream\(\)\`, \`Agent\(guardian=True\)\` with \`mcp\_tools\(\)\`, fixed-API-key 401 handling, local workspace cache paths, \`ModelRequest\` serialization, and saved session snapshots. / OpenAI Agents SDK for Python，版本 v1.0.0-alpha.6（alpha 通道）。影响使用 \`run\(\)\` / \`stream\(\)\` 的 agent 与 session、配合 \`mcp\_tools\(\)\` 的 \`Agent\(guardian=True\)\`、固定 API key 的 401 处理、本地工作区缓存路径、\`ModelRequest\` 序列化，以及已保存的 session 快照。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Alpha.5 limited each run to 10 model calls by default; alpha.6 sets \`max\_turns=None\`, so a tool or handoff loop can keep running and adding cost. With \`Agent\(guardian=True\)\`, Guardian now reviews each call to a tool discovered by \`mcp\_tools\(\)\`, including read-only tools, adding a model request per review and potentially blocking calls. A 401 with a fixed API key now ends the run without a \`RunRetrying\` event, and \`ModelRequest\` now includes tool schemas and settings that may contain sensitive data such as cache keys. / Alpha.5 默认将每次运行限制为 10 次模型调用；alpha.6 将 \`max\_turns\` 设为 \`None\`，工具或 handoff 循环可能持续运行并增加成本。启用 \`Agent\(guardian=True\)\` 时，Guardian 现在会审查 \`mcp\_tools\(\)\` 发现的每个工具调用（包括只读工具），每次审查增加一次模型请求并可能阻止调用。固定 API key 下的 401 现在会直接结束运行且不产生 \`RunRetrying\` 事件；\`ModelRequest\` 现在包含可能含有缓存键等敏感数据的工具 schema 与设置。

**「Action Required（建议操作/修复命令）」** To retain the alpha.5 limit, pass \`max\_turns=10\` on every \`run\(\)\` or \`stream\(\)\` call, e.g. change \`await agent.run\(prompt\)\` to \`await agent.run\(prompt, max\_turns=10\)\`; set a finite limit for untrusted prompts. To exempt a trusted MCP tool from Guardian review, use its original name in \`mcp\_tools\(..., guardian=\{&quot;lookup&quot;: False\}\)\`. Also catch \`RunError\` alongside connection errors and \`MaxTurnsExceeded\`; for 401, check \`err.code == &quot;unauthorized&quot;\`, \`err.http\_status\_code == 401\`, \`err.retryable == False\`. Fix cache symlinks or move the cache outside agent-writable directories \(on Linux check \`XDG\_CACHE\_HOME\` and its parents\), update strict serializers and log only needed fields, back up shared session data, and upgrade all readers/writers before enabling new settings. / 如需保留 alpha.5 的限制，在每次 \`run\(\)\` 或 \`stream\(\)\` 调用时传入 \`max\_turns=10\`，例如将 \`await agent.run\(prompt\)\` 改为 \`await agent.run\(prompt, max\_turns=10\)\`；对不可信提示设置有限上限。如需让受信任的 MCP 工具免于 Guardian 审查，在 \`mcp\_tools\(..., guardian=\{&quot;lookup&quot;: False\}\)\` 中使用其原始名称。同时捕获 \`RunError\`（与连接错误和 \`MaxTurnsExceeded\` 一并处理）；对 401 检查 \`err.code == &quot;unauthorized&quot;\`、\`err.http\_status\_code == 401\`、\`err.retryable == False\`。修复缓存符号链接或将缓存移出 agent 可写目录（Linux 上检查 \`XDG\_CACHE\_HOME\` 及其父目录），更新严格序列化器并仅记录所需字段，备份共享 session 数据，并在启用新设置前升级所有读写方。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.6

**标签**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#MCP`, `#Security`, `#Release`

---

<a id="item-ai-creator-3"></a>
### [pydantic-ai v1.107.12: Provider Storage File URL Sanitization Bypass / pydantic-ai v1.107.12：提供商存储文件 URL 净化绕过](https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12) ⭐️ 7.5/10

rss · Pydantic AI Releases · 12月9日 04:05

**「Affected Component（受影响组件）」** Affected packages: \`pydantic-ai\` and \`pydantic-ai-slim\` versions 2.0.0b6 through 2.79.0 and 1.106.0 through 1.107.11; \`pydantic-ai-harness\` versions 0.65.0 through 0.79.0 \(the \`AskUser\` component\). Fixed in 1.107.12 on the v1 line and 2.80.0 on the v2 line.
受影响组件：\`pydantic-ai\` 与 \`pydantic-ai-slim\` 的 2.0.0b6 至 2.79.0 以及 1.106.0 至 1.107.11 版本；\`pydantic-ai-harness\` 的 0.65.0 至 0.79.0 版本（\`AskUser\` 组件）。v1 线在 1.107.12 修复，v2 线在 2.80.0 修复。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-148247 \(GHSA-hhg5-78fg-8wp7, medium severity\): a client-submitted file URL naming a file in the model provider&\#x27;s storage \(e.g., a Gemini Files API or Cloud Storage URL\) passed \`sanitize\_messages\` and the UI adapters, so the provider read that file using the application&\#x27;s credentials. This is a credential/SSRF-style data exposure that lets untrusted client input cause the application to access provider-stored files.
CVE-2026-148247（GHSA-hhg5-78fg-8wp7，中危）：客户端提交的文件 URL 若指向模型提供商存储中的文件（例如 Gemini Files API 或 Cloud Storage URL），可绕过 \`sanitize\_messages\` 与 UI 适配器，导致提供商使用应用凭据读取该文件。这属于凭据/SSRF 型数据暴露，使不可信的客户端输入能够促使应用访问提供商存储的文件。

**「Action Required（建议操作/修复命令）」** Upgrade to pydantic-ai / pydantic-ai-slim 1.107.12 \(v1\) or 2.80.0 \(v2\), and pydantic-ai-harness to a version at or above the fixed release. If immediate upgrade is not possible, pin to a fixed version and restrict or validate client-supplied file URLs before they reach \`sanitize\_messages\` and the UI adapters; rotate any provider credentials that may have been exposed.
升级至 pydantic-ai / pydantic-ai-slim 1.107.12（v1）或 2.80.0（v2），并将 pydantic-ai-harness 升级至修复版本或更高版本。若无法立即升级，请固定到已修复版本，并在客户端提交的文件 URL 进入 \`sanitize\_messages\` 与 UI 适配器之前对其进行限制或校验；轮换可能已暴露的提供商凭据。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12 \| GHSA-hhg5-78fg-8wp7: https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7 \| v2 fix: https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0
原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v1.107.12 \| GHSA-hhg5-78fg-8wp7：https://github.com/pydantic/pydantic-ai/security/advisories/GHSA-hhg5-78fg-8wp7 \| v2 修复：https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0

**标签**: `#Security`, `#CVE`, `#pydantic-ai`, `#Data-Exposure`, `#Patch`

---

<a id="item-ai-creator-4"></a>
### [MCP TypeScript SDK v2.5.0: New OpenTelemetry Dependency and Stricter Validation / MCP TypeScript SDK v2.5.0：新增 OpenTelemetry 依赖与更严格校验](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0) ⭐️ 6.5/10

rss · MCP TypeScript SDK Releases · 12月8日 15:44

**「Affected Component（受影响组件）」** Affected packages at version 2.5.0: \`@modelcontextprotocol/client\`, \`@modelcontextprotocol/server\`, \`@modelcontextprotocol/core\`, \`@modelcontextprotocol/server-legacy\`, and \`@modelcontextprotocol/codemod\`. The \`@modelcontextprotocol/node\`, \`express\`, \`hono\`, and \`fastify\` packages are unchanged in this release. / 受影响且版本为 2.5.0 的包：\`@modelcontextprotocol/client\`、\`@modelcontextprotocol/server\`、\`@modelcontextprotocol/core\`、\`@modelcontextprotocol/server-legacy\`、\`@modelcontextprotocol/codemod\`。本次发布中 \`@modelcontextprotocol/node\`、\`express\`、\`hono\`、\`fastify\` 包未变更。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a minor release with behavior changes rather than a severe vulnerability fix. \`@opentelemetry/api\` \(~1.9.0\) becomes a new dependency of the client and server; telemetry is off by default. A tool result containing \`structuredContent\` but no \`content\` now receives an auto-generated text block with serialized JSON, and \`x-mcp-header\` arguments are validated more strictly, returning \`400\` / \`-32020\` for object/array values or out-of-safe-range integers. The bundled Ajv validator uses fast-uri 3.1.9, which rejects certain \`$id\`/\`$ref\` URI forms and no longer resolves dot-segment-only \`$ref\` to the root schema. / 这是一个带有行为变更的次要版本，而非严重漏洞修复。\`@opentelemetry/api\`（~1.9.0）成为 client 和 server 的新依赖，但遥测默认关闭。仅含 \`structuredContent\` 而无 \`content\` 的工具结果现在会自动附加一个包含序列化 JSON 的文本块；\`x-mcp-header\` 参数校验更严格，对象/数组值或超出安全范围的整数会返回 \`400\` / \`-32020\`。内置 Ajv 校验器使用 fast-uri 3.1.9，会拒绝某些 \`$id\`/\`$ref\` URI 形式，且仅含点段的 \`$ref\` 不再解析到根 schema。

**「Action Required（建议操作/修复命令）」** Upgrade the affected packages to 2.5.0 and review the migration notes. To preserve the previous tool-result shape, return \`content: \[\]\` alongside \`structuredContent\`. If you already trace MCP, leave \`openTelemetry\` off or remove duplicate integrations \(e.g., Sentry&\#x27;s \`McpServer\` integration\) to avoid duplicate spans; register \`W3CTraceContextPropagator\` alone if you do not want baggage propagated to peers. Servers validating custom method params with strict schemas should add an optional \`\_meta\` member. No exact CLI commands are provided in the source. / 将受影响包升级至 2.5.0 并查阅迁移说明。如需保留原有工具结果结构，请在返回 \`structuredContent\` 的同时返回 \`content: \[\]\`。若已对 MCP 进行追踪，请保持 \`openTelemetry\` 关闭或移除重复集成（如 Sentry 的 \`McpServer\` 集成）以避免重复 span；若不希望 baggage 传播给对端，仅注册 \`W3CTraceContextPropagator\`。使用严格 schema 校验自定义方法参数的服务器应添加可选的 \`\_meta\` 成员。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0

**标签**: `#MCP`, `#SDK`, `#New-Feature`, `#OpenTelemetry`, `#Breaking-Change`

---

<a id="item-ai-creator-5"></a>
### [Claude Code v2.1.340: Managed Settings, Gateway Controls, and MCP Reliability Fixes / Claude Code v2.1.340：托管设置、网关控制与 MCP 可靠性修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) ⭐️ 6.5/10

rss · Claude Code Releases · 12月8日 22:05

**「Affected Component（受影响组件）」** Claude Code CLI and desktop/VSCode/web clients, release v2.1.340. This release also affects the self-hosted runner \(breaking change to session cloud provider/sign-in handling\) and gateway managed-settings behavior. / Claude Code CLI 及桌面端、VSCode、Web 客户端，版本 v2.1.340。本次发布还影响自托管 runner（会话云服务商/登录处理为破坏性变更）以及网关托管设置行为。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE is referenced in this release. The notable breaking change is in the self-hosted runner: sessions now use the cloud provider and sign-in command defined in \`managed-settings.json\`, billed to your cloud account, so any unwanted entries there should be deleted before updating. Additional security-relevant changes: gateway \`managed.require\_loaded\_settings\` refuses requests from clients that have not loaded organization settings; auto mode now blocks browser/simulator actions from MCP servers \(e.g., Playwright clicks\) when its safety check flags them even if a rule allows them; accept-edits mode now asks before every \`mv\`, and headless/background/scheduled runs in that mode require an allow rule such as \`Bash\(mv \*\)\`; and Claude Desktop stops accepting four settings \(e.g., \`chatTabEnabled\`\) on December 17, 2026, with startup warnings added. / 本次发布未引用任何 CVE。主要破坏性变更在自托管 runner：会话现在使用 \`managed-settings.json\` 中定义的云服务商与登录命令，并计入你的云账单，因此更新前应删除其中不需要的条目。其他与安全相关的变更包括：网关 \`managed.require\_loaded\_settings\` 会拒绝未加载组织设置的客户端请求；自动模式在安全检查标记时阻止 MCP 服务器的浏览器/模拟器操作（如 Playwright 点击），即使规则允许；接受编辑模式现在每次 \`mv\` 前都会询问，该模式下的无头/后台/定时运行需要类似 \`Bash\(mv \*\)\` 的允许规则；Claude Desktop 将于 2026 年 12 月 17 日停止接受四项设置（如 \`chatTabEnabled\`），并已添加启动警告。

**「Action Required（建议操作/修复命令）」** Before updating, review and delete unwanted cloud provider/sign-in entries in \`managed-settings.json\` for self-hosted runner deployments. Add allow rules such as \`Bash\(mv \*\)\` for headless, background, or scheduled runs using accept-edits mode. Remove or migrate the four settings Claude Desktop stops accepting before December 17, 2026 \(e.g., \`chatTabEnabled\`\). Administrators can use \`lockedEffortLevel\` and \`managed.require\_loaded\_settings\` to enforce organization policy. No exact upgrade command is provided in the source. / 更新前，请审查并删除自托管 runner 部署中 \`managed-settings.json\` 里不需要的云服务商/登录条目。为使用接受编辑模式的无头、后台或定时运行添加类似 \`Bash\(mv \*\)\` 的允许规则。在 2026 年 12 月 17 日前移除或迁移 Claude Desktop 将停止接受的四项设置（如 \`chatTabEnabled\`）。管理员可使用 \`lockedEffortLevel\` 和 \`managed.require\_loaded\_settings\` 强制执行组织策略。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.340 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.340

**标签**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Enterprise-Auth`, `#Bug-Fix`

---

<a id="item-ai-creator-6"></a>
### [LangGraph 1.3.0: Drops Python 3.10 Support and Optimizes Streaming / LangGraph 1.3.0：放弃 Python 3.10 支持并优化流式性能](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0) ⭐️ 6.5/10

rss · LangGraph Releases · 12月8日 22:33

**「Affected Component（受影响组件）」** LangGraph 1.3.0 \(release since 1.2.25\), affecting the langgraph package plus sdk-py, prebuilt, and cli, all of which drop Python 3.10 support in this release. / LangGraph 1.3.0（自 1.2.25 起的版本），影响 langgraph 包以及 sdk-py、prebuilt、cli，这些组件在本版本中均放弃对 Python 3.10 的支持。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a compatibility breaking change, not a security advisory: Python 3.10 support is removed across langgraph, sdk-py, prebuilt, and cli, and obsolete Python 3.10 compatibility paths are deleted, so environments pinned to 3.10 will no longer be supported. The release also includes streaming performance optimizations \(StreamMessagesHandler, subgraph, v2 streaming, stream\_mode=messages\) and minor fixes such as forwarding cancel messages through the v3 run stream; no CVEs or high-severity security issues are reported in the source. / 这是兼容性破坏性变更而非安全公告：langgraph、sdk-py、prebuilt 和 cli 均移除对 Python 3.10 的支持，并删除了过时的 Python 3.10 兼容代码路径，因此固定在 3.10 的环境将不再受支持。该版本还包含流式性能优化（StreamMessagesHandler、subgraph、v2 streaming、stream\_mode=messages）以及若干小修复（如通过 v3 run stream 转发取消消息）；原文未报告任何 CVE 或高危安全问题。

**「Action Required（建议操作/修复命令）」** If you are on Python 3.10, either upgrade your runtime to a supported Python version before adopting 1.3.0, or pin to the prior 1.2.25 release to stay on 3.10. Validate streaming behavior after upgrading given the streaming path changes. The source does not provide exact CLI commands, so use your standard package manager to pin or upgrade \(e.g., pin langgraph==1.2.25 or install 1.3.0 on a supported Python\). / 若仍使用 Python 3.10，请在采用 1.3.0 前将运行时升级到受支持的 Python 版本，或固定到之前的 1.2.25 版本以继续使用 3.10。由于流式路径有变更，升级后请验证流式行为。原文未提供确切 CLI 命令，请使用常规包管理器进行固定或升级（例如固定 langgraph==1.2.25，或在受支持的 Python 上安装 1.3.0）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.0

**标签**: `#LangGraph`, `#Breaking-Change`, `#Performance`, `#Python-3.10`, `#Release`

---

<a id="item-ai-creator-7"></a>
### [Dify v1.20.0: OpenTelemetry Export, Malware Scanning, Default-On HITL / Dify v1.20.0：OpenTelemetry 导出、恶意文件扫描、默认启用 HITL](https://github.com/langgenius/dify/releases/tag/1.20.0) ⭐️ 6.5/10

rss · Dify Releases · 12月9日 01:26

**「Affected Component（受影响组件）」** Dify \(langgenius/dify\) release 1.20.0, including the bundled plugin daemon upgraded to 0.6.15-local, the dify-agent-runtime component, and runtime images. / Dify（langgenius/dify）1.20.0 版本，包含升级至 0.6.15-local 的捆绑插件守护进程、dify-agent-runtime 组件以及运行时镜像。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release with configuration and integration changes rather than a confirmed CVE-driven breaking change. Langfuse Cloud retired its legacy ingestion endpoint on November 16, 2026, and self-hosted Langfuse v4 rejects events sent to it, so older Dify versions will stop delivering traces to those deployments; the release also notes configuration changes and database migrations requiring the upgrade guide. Security-relevant additions include opt-in malware scanning of knowledge uploads \(FILE\_SCAN\_ENABLED=true\), a new HITL approval system enabled by default \(NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true\), personal access tokens for OpenAPI access, and dependency fixes: github.com/klauspost/compress in dify-agent-runtime updated for CVE-2026-116591 and Node.js in runtime images updated to security release 24.22.3. / 这是一个包含配置与集成变更的功能版本，而非已确认 CVE 驱动的破坏性变更。Langfuse Cloud 已于 2026 年 11 月 16 日停用旧版摄取端点，自托管 Langfuse v4 也会拒绝发送到该端点的事件，因此旧版 Dify 将无法再向这些部署投递追踪数据；该版本还包含需要参照升级指南处理的配置变更与数据库迁移。与安全相关的改动包括：可选启用的知识库上传恶意文件扫描（FILE\_SCAN\_ENABLED=true）、默认启用的新 HITL 审批系统（NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true）、用于 OpenAPI 访问的个人访问令牌，以及依赖修复：dify-agent-runtime 中的 github.com/klauspost/compress 已针对 CVE-2026-116591 升级，运行时镜像中的 Node.js 已升级至安全版本 24.22.3。

**「Action Required（建议操作/修复命令）」** Upgrade to 1.20.0 to keep trace delivery to Langfuse Cloud and self-hosted Langfuse v4, and follow the release&\#x27;s Upgrade Guide for configuration changes and database migrations before deploying. Review the new default-on HITL setting \(NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true\) and decide whether to keep it enabled; enable FILE\_SCAN\_ENABLED=true and configure a scanner under Integrations → File Security Scan if knowledge uploads need malware protection. Scope and set expiration on any personal access tokens created for OpenAPI automation, and rotate or revoke them as needed. / 升级至 1.20.0 以继续向 Langfuse Cloud 及自托管 Langfuse v4 投递追踪数据，并在部署前按照该版本的升级指南处理配置变更与数据库迁移。评估新默认启用的 HITL 设置（NEXT\_PUBLIC\_ENABLE\_HITL\_IM=true）并决定是否保留启用；若知识库上传需要恶意文件防护，请设置 FILE\_SCAN\_ENABLED=true 并在 Integrations → File Security Scan 中配置扫描器。为 OpenAPI 自动化创建的个人访问令牌应限定作用域并设置过期时间，必要时轮换或吊销。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langgenius/dify/releases/tag/1.20.0 \| 原文公告链接：https://github.com/langgenius/dify/releases/tag/1.20.0

**标签**: `#Dify`, `#New-Feature`, `#Observability`, `#Security`, `#HITL`

---

<a id="item-ai-creator-8"></a>
### [n8n 3.5.4: Default-On Performance Features and Core Bug Fixes / n8n 3.5.4：默认启用性能特性与核心缺陷修复](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4) ⭐️ 6.0/10

rss · n8n Releases · 12月8日 10:29

**「Affected Component（受影响组件）」** n8n core, release 3.5.4 \(published 2026-12-07\), compared against n8n@3.5.3. Affects self-hosted and cloud n8n deployments running the core package. / n8n 核心组件，版本 3.5.4（发布于 2026-12-07），对比基线为 n8n@3.5.3。影响运行核心包的自托管与云端 n8n 部署。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or documented breaking change is included in this release. The notable change is that lazy isolate acquisition, native expression evaluation, and the compile cache are now enabled by default, which alters execution behavior and performance characteristics; three core bug fixes address Always Output Data output counting, Docker deployment notice links, and trigger connection leaks after runtime failure. / 本版本未包含 CVE、安全公告或已记录的破坏性变更。值得注意的变动是默认启用惰性 isolate 获取、原生表达式求值与编译缓存，这会改变执行行为与性能特征；三项核心缺陷修复分别涉及 Always Output Data 的输出计数、Docker 部署提示链接，以及运行时失败后触发器连接泄漏。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.5.4 to obtain the bug fixes. Because the performance features are now default-on, validate workflow execution behavior in a staging environment before rolling out to production; if regressions appear, pin to n8n@3.5.3 until verified. No specific CLI command is provided in the source. / 升级至 n8n 3.5.4 以获取缺陷修复。由于性能特性现已默认启用，建议先在预发布环境验证工作流执行行为再上线生产；若出现回归，可暂时固定至 n8n@3.5.3 直至验证完成。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.4

**标签**: `#n8n`, `#Release`, `#Performance`, `#Bug-Fix`

---

<a id="item-ai-creator-9"></a>
### [OpenHands v1.51.0: Project Creation from Conversations and Dependency Security Fixes / OpenHands v1.51.0：从对话创建项目及依赖安全修复](https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0) ⭐️ 6.0/10

rss · OpenHands Releases · 12月8日 14:55

**「Affected Component（受影响组件）」** OpenHands agent platform, release v1.51.0 \(compare range v1.50.0...v1.51.0\). Bundled component bumps: agent-server to 1.67.0, automation to 1.39.1, extensions to 0.45.0. / OpenHands 智能体平台，版本 v1.51.0（变更范围 v1.50.0...v1.51.0）。随附组件升级：agent-server 至 1.67.0、automation 至 1.39.1、extensions 至 0.45.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No breaking changes are indicated in the release notes. Security-relevant items are limited to dependency-level fixes: advancing the Debian snapshot for OpenSSL fixes in the Canvas image \(\#20434\) and requiring a patched filelock in the Canvas image \(\#19878\). No CVE IDs, severity ratings, or affected version ranges are provided in the source, so the concrete vulnerability scope cannot be verified from this material. / 发布说明未标明破坏性变更。与安全相关的条目仅限于依赖层面的修复：在 Canvas 镜像中推进 Debian 快照以包含 OpenSSL 修复（\#20434），以及在 Canvas 镜像中要求使用已修补的 filelock（\#19878）。原文未提供 CVE 编号、严重等级或受影响版本范围，因此无法依据现有材料核实具体漏洞影响范围。

**「Action Required（建议操作/修复命令）」** Upgrade to v1.51.0 to pick up the OpenSSL and filelock fixes in the Canvas image; no exact upgrade command is given in the source. macOS users: the build is not yet signed with an Apple Developer ID, so Gatekeeper may report the app as &quot;damaged&quot; — after moving it to Applications, clear the quarantine flag once with the command from the release notes: xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;. Signing and notarization is tracked in issue \#16774. / 升级至 v1.51.0 以获取 Canvas 镜像中的 OpenSSL 与 filelock 修复；原文未给出具体升级命令。macOS 用户：该构建尚未使用 Apple Developer ID 签名，Gatekeeper 可能将应用报告为“已损坏”——将应用移至 Applications 后，使用发布说明中的命令清除一次隔离标记：xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;。签名与公证工作跟踪于 issue \#16774。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.51.0

**标签**: `#OpenHands`, `#New-Feature`, `#Release`, `#Agent-Platform`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*