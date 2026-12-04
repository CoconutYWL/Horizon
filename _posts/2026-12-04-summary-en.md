---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-04 (EN)"
date: 2026-12-04
lang: en
---

> From 10 items, 5 important content pieces were selected

---

## Executive TL;DR / 核心摘要

The most severe alert is OpenAI Agents SDK v1.0.0-alpha.4, which introduces breaking API/import changes alongside new MCP, A2A, and tracing capabilities. Claude Code v2.1.336 and n8n releases (2.50.7, 3.5.3, 3.4.4) bring MCP latency fixes, agent approval/guardrail features, and QuickJS as the default expression engine.

最严重的警报是 OpenAI Agents SDK v1.0.0-alpha.4，它引入了破坏性的 API/导入变更，同时新增 MCP、A2A 和追踪能力。Claude Code v2.1.336 与 n8n 各版本（2.50.7、3.5.3、3.4.4）带来了 MCP 延迟修复、Agent 审批/护栏功能，并将 QuickJS 设为默认表达式引擎。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [OpenAI Agents SDK v1.0.0-alpha.4: Breaking API/Import Changes and New MCP/A2A Capabilities / OpenAI Agents SDK v1.0.0-alpha.4：破坏性 API/导入变更及新增 MCP/A2A 能力](#item-ai-creator-1) ⭐️ 7.5/10
2. [Claude Code v2.1.336: Enterprise Managed Settings, Multi-Cloud Base URLs, MCP Latency Fix / Claude Code v2.1.336：企业托管设置、多云 Base URL、MCP 延迟修复](#item-ai-creator-2) ⭐️ 6.5/10
3. [n8n 2.50.7: QuickJS Default Expression Engine &amp; Agent Tool-Handler Host Context / n8n 2.50.7：QuickJS 成为默认表达式引擎，Agent 工具处理器获得宿主上下文](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS as Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](#item-ai-creator-4) ⭐️ 6.0/10
5. [n8n 3.4.4 Stable: QuickJS Default Expression Engine &amp; Guardrails Gated Behind Approvals / n8n 3.4.4 稳定版：QuickJS 成为默认表达式引擎，工具护栏受审批模块控制](#item-ai-creator-5) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.4: Breaking API/Import Changes and New MCP/A2A Capabilities / OpenAI Agents SDK v1.0.0-alpha.4：破坏性 API/导入变更及新增 MCP/A2A 能力](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · Dec 4, 03:46

**「Affected Component（受影响组件）」** The \`openai-agents\` Python package, release v1.0.0-alpha.4 \(wheel \`openai\_agents-1.0.0a4\`\), which bundles the Codex runtime version \`0.172.0\`. Affected are applications using the deprecated Codex \`Runner\`, \`RealtimeRunner\`, \`Agent.name\`, or the v0 \`agents\` import layout. / 受影响的组件是 \`openai-agents\` Python 包 v1.0.0-alpha.4 版本（wheel 包 \`openai\_agents-1.0.0a4\`），其内置 Codex 运行时版本为 \`0.172.0\`。受影响的是使用已弃用的 Codex \`Runner\`、\`RealtimeRunner\`、\`Agent.name\` 或 v0 \`agents\` 导入布局的应用程序。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This alpha release introduces breaking API and import changes: deprecated Codex \`Runner\` calls must be replaced with \`agent.run\(\)\`, \`RealtimeRunner\` with \`agent.start\(\)\`, and \`Agent.name\` is deprecated. For v0 applications, most \`agents\` imports move to \`openai\_agents.classic\` and Realtime imports to \`openai\_agents.realtime\`, requiring migration. It also adds MCP server connectivity \(including sandboxed stdio servers\), an A2A client, Redis session checkpoints, JSON Schema validation, and OpenTelemetry tracing; these are capability additions, not confirmed security vulnerabilities. / 此 alpha 版本引入了破坏性的 API 和导入变更：已弃用的 Codex \`Runner\` 调用必须替换为 \`agent.run\(\)\`，\`RealtimeRunner\` 替换为 \`agent.start\(\)\`，且 \`Agent.name\` 已弃用。对于 v0 应用程序，大多数 \`agents\` 导入需迁移至 \`openai\_agents.classic\`，Realtime 导入迁移至 \`openai\_agents.realtime\`。此外还新增了 MCP 服务器连接（包括沙箱中的 stdio 服务器）、A2A 客户端、Redis 会话检查点、JSON Schema 验证和 OpenTelemetry 追踪；这些是功能新增，并非已确认的安全漏洞。

**「Action Required（建议操作/修复命令）」** Replace deprecated Codex \`Runner\` calls with \`agent.run\(\)\`, omit the deprecated \`Agent.name\`, and replace \`RealtimeRunner\` with \`agent.start\(\)\`. For v0 applications, move most \`agents\` imports to \`openai\_agents.classic\` and Realtime imports to \`openai\_agents.realtime\` per the v1 import mapping. Upgrade all workers sharing a SQLite session database together. Install the compiled GitHub release wheel for your platform in a virtual environment, keeping v0 in a separate environment because both versions use the \`openai-agents\` package name. Example \(Linux x86-64\): \`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.4/openai\_agents-1.0.0a4-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=d2a45e49bae501d10a196b812ae3ba2b252be384e3e60891b9c51158fb7017e9&quot;\`. Verify offline with \`python -I -m openai\_agents.codex\` \(expect Codex runtime version \`0.172.0\`\). / 将已弃用的 Codex \`Runner\` 调用替换为 \`agent.run\(\)\`，省略已弃用的 \`Agent.name\`，并将 \`RealtimeRunner\` 替换为 \`agent.start\(\)\`。对于 v0 应用程序，按照 v1 导入映射将大多数 \`agents\` 导入移至 \`openai\_agents.classic\`，Realtime 导入移至 \`openai\_agents.realtime\`。共享 SQLite 会话数据库的所有 worker 需一起升级。在虚拟环境中为您的平台安装编译好的 GitHub 发布 wheel 包，由于两个版本都使用 \`openai-agents\` 包名，请将 v0 保留在单独的环境中。示例（Linux x86-64）：\`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.4/openai\_agents-1.0.0a4-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=d2a45e49bae501d10a196b812ae3ba2b252be384e3e60891b9c51158fb7017e9&quot;\`。使用 \`python -I -m openai\_agents.codex\` 进行离线验证（预期 Codex 运行时版本为 \`0.172.0\`）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4

**Tags**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#MCP`, `#New-Feature`, `#Migration`

---

<a id="item-ai-creator-2"></a>
### [Claude Code v2.1.336: Enterprise Managed Settings, Multi-Cloud Base URLs, MCP Latency Fix / Claude Code v2.1.336：企业托管设置、多云 Base URL、MCP 延迟修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 3, 20:16

**「Affected Component（受影响组件）」** Claude Code CLI/Desktop, Agent SDK, and cloud/Remote Control sessions at release v2.1.336 \(a follow-up to v2.1.335, which introduced a regression fixed here\). Affects organizations managed in Anthropic&\#x27;s Enterprise Admin Console, users of Amazon Bedrock / Mantle / Google Cloud Agent Platform / Microsoft Foundry connections, and users of HTTP MCP servers and plugins. / 受影响组件：Claude Code CLI/Desktop、Agent SDK 以及云/Remote Control 会话，版本为 v2.1.336（v2.1.335 引入的回归问题在此版本修复）。涉及 Anthropic Enterprise Admin Console 管理的组织、使用 Amazon Bedrock / Mantle / Google Cloud Agent Platform / Microsoft Foundry 连接的用户，以及使用 HTTP MCP 服务器和插件的用户。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or security advisory is stated in this release; the changes are feature additions and bug fixes. Security-relevant behavior changes: the new \`allowedAdminConsoleOrgUUIDs\` managed setting applies an Enterprise Admin Console organization&\#x27;s settings after sign-in while still permitting API keys and tokens \(unlike \`forceLoginOrgUUID\`\), and managed hooks/status line from the Admin Console are now applied, including hooks already saved in the console. \`claude plugin validate --strict\` now fails on plugins with files in their \`bin/\` folder, which claude.ai refuses. / 本版本未提及任何 CVE 或安全公告，变更均为功能新增与缺陷修复。与安全相关的行为变化：新增的 \`allowedAdminConsoleOrgUUIDs\` 托管设置在登录后应用 Enterprise Admin Console 组织设置，同时仍允许 API key 和 token（不同于 \`forceLoginOrgUUID\`）；Admin Console 中的托管 hooks/状态栏现会被应用，包括已保存在控制台中的 hooks。\`claude plugin validate --strict\` 现在会对 \`bin/\` 目录中含文件的插件报错失败（claude.ai 会拒绝此类插件）。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.336 to obtain the MCP HTTP tool-latency fix \(\#91414\), the v2.1.335 regression fix, and the plugin update HTTPS fallback \(\#103638\). For Bedrock proxy IdP sign-in, run \`/login\` after an admin registers the \`/gateway-sign-in/callback\` address. Run \`claude plugin validate\` \(or \`--strict\`\) before publishing plugins that contain a \`bin/\` folder. Review the new \`allowedAdminConsoleOrgUUIDs\` managed setting before enabling it, since it permits API keys and tokens. / 升级至 v2.1.336 以获得 MCP HTTP 工具延迟修复（\#91414）、v2.1.335 回归修复以及插件更新的 HTTPS 回退（\#103638）。对于 Bedrock 代理 IdP 登录，需管理员注册 \`/gateway-sign-in/callback\` 地址后运行 \`/login\`。发布含 \`bin/\` 目录的插件前，先运行 \`claude plugin validate\`（或 \`--strict\`）。启用新的 \`allowedAdminConsoleOrgUUIDs\` 托管设置前请先评估，因为它允许 API key 和 token。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.336 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.336

**Tags**: `#Claude-Code`, `#MCP`, `#Enterprise`, `#New-Feature`, `#Performance`

---

<a id="item-ai-creator-3"></a>
### [n8n 2.50.7: QuickJS Default Expression Engine &amp; Agent Tool-Handler Host Context / n8n 2.50.7：QuickJS 成为默认表达式引擎，Agent 工具处理器获得宿主上下文](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 6.5/10

rss · n8n Releases · Dec 4, 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release 2.50.7 \(2026-12-04\), upgrading from 2.50.6. Affected areas include the editor expression engine \(now QuickJS by default\), the agent runtime \(host context passed to tool handlers, agent service accounts flag\), and core request dispatch and data redaction scope handling. / 受影响组件为 n8n 核心与编辑器，版本 2.50.7（2026-12-04），自 2.50.6 升级。涉及范围包括编辑器表达式引擎（现默认使用 QuickJS）、Agent 运行时（向工具处理器传递宿主上下文、Agent 服务账号开关），以及核心请求分发与数据脱敏范围处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or explicitly documented breaking change is stated in the release notes. The notable default behavior change is that QuickJS becomes the default expression engine of the editor \(\#46344\), which may alter expression evaluation behavior for existing workflows. Security-adjacent core fixes include validating the resolved request target before dispatch \(\#46080\), only clearing the leader key on shutdown if the instance still holds it \(\#46044\), and catching throwing non-enumerable cause getters in Error transfer \(\#46218\); the release also adds an environment-variable-controlled data redaction enforcement scope \(\#46064\) and passes host context from agent runs to tool handlers \(\#46264\). / 发布说明中未声明 CVE 或明确的破坏性变更。值得注意的默认行为变更是 QuickJS 成为编辑器默认表达式引擎（\#46344），可能改变现有工作流的表达式求值行为。与安全相关的核心修复包括：在分发前校验解析后的请求目标（\#46080）、仅在实例仍持有 leader key 时才在关闭时清除（\#46044）、在 Error 传递中捕获会抛异常的非枚举 cause getter（\#46218）；此外新增由环境变量控制的数据脱敏强制执行范围（\#46064），并将 Agent 运行的宿主上下文传递给工具处理器（\#46264）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.7 to obtain the listed fixes and features; if you cannot upgrade immediately, pin to 2.50.6 to avoid the QuickJS default-engine change. Before upgrading, review workflows that rely on expression evaluation semantics, since QuickJS is now the editor default, and review the new data redaction enforcement scope environment variable if you depend on redaction behavior. No exact CLI commands are provided in the source. / 升级至 n8n 2.50.7 以获取上述修复与功能；若无法立即升级，可固定（pin）在 2.50.6 以规避 QuickJS 默认引擎变更。升级前请检查依赖表达式求值语义的工作流（QuickJS 现为编辑器默认），并在依赖脱敏行为时审查新增的数据脱敏强制执行范围环境变量。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**Tags**: `#n8n`, `#New-Feature`, `#Agent`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS as Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3) ⭐️ 6.0/10

rss · n8n Releases · Dec 4, 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release n8n@3.5.3 \(2026-12-04\), patch release following n8n@3.5.2. Affects the AI Agent approvals feature, tool guardrails, and the editor expression engine. / n8n 核心与编辑器，版本 n8n@3.5.3（2026-12-04），为 n8n@3.5.2 之后的补丁版本。涉及 AI Agent 审批功能、工具护栏以及编辑器表达式引擎。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or confirmed breaking change is documented in this release. Notable behavior changes: agent approvals can now be enabled from the instance flag \(\#46319\), tool guardrails are gated behind the approvals module \(\#46249\), and QuickJS becomes the default editor expression engine \(\#46342\), which may alter expression evaluation behavior for existing workflows. / 本版本未记录 CVE 或已确认的破坏性变更。值得注意的行为变化包括：可通过实例标志启用 Agent 审批（\#46319），工具护栏被置于审批模块之后（\#46249），QuickJS 成为编辑器默认表达式引擎（\#46342），这可能改变现有工作流的表达式求值行为。

**「Action Required（建议操作/修复命令）」** No exact upgrade command or migration note is provided in the source. Safest verified mitigation: review the release notes before upgrading, test existing workflows that rely on expression evaluation after QuickJS becomes the default, and confirm whether the instance flag and approvals module gating affect your agent approval and guardrail configuration. Pin to n8n@3.5.2 if regressions appear. / 原文未提供确切的升级命令或迁移说明。最稳妥的已验证缓解措施：升级前审阅发布说明，在 QuickJS 成为默认后测试依赖表达式求值的现有工作流，并确认实例标志与审批模块门控是否影响你的 Agent 审批与护栏配置。如出现回归，可固定回 n8n@3.5.2。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3

**Tags**: `#n8n`, `#AI-Agent`, `#New-Feature`, `#Release`

---

<a id="item-ai-creator-5"></a>
### [n8n 3.4.4 Stable: QuickJS Default Expression Engine &amp; Guardrails Gated Behind Approvals / n8n 3.4.4 稳定版：QuickJS 成为默认表达式引擎，工具护栏受审批模块控制](https://github.com/n8n-io/n8n/releases/tag/stable) ⭐️ 5.5/10

rss · n8n Releases · Dec 4, 08:20

**「Affected Component（受影响组件）」** n8n core and editor, stable release 3.4.4 \(2026-12-04\), upgrading from 3.4.3. Affects the editor expression engine and the tool guardrails feature in core. / n8n 核心与编辑器，稳定版 3.4.4（2026-12-04），自 3.4.3 升级。影响编辑器表达式引擎及核心中的工具护栏功能。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Two feature changes ship in this patch: QuickJS becomes the default editor expression engine \(\#46343\), which can change expression evaluation behavior for existing workflows, and tool guardrails are now gated behind the approvals module \(\#46250\), so guardrails may not apply unless approvals is enabled. No CVE or explicit migration/breaking-change notes are provided in the release. / 本次补丁包含两项功能变更：QuickJS 成为编辑器默认表达式引擎（\#46343），可能改变现有工作流的表达式求值行为；工具护栏现受审批模块控制（\#46250），若未启用审批模块，护栏可能不生效。发布说明未提供 CVE 或明确的迁移/破坏性变更说明。

**「Action Required（建议操作/修复命令）」** Review workflows that rely on expression evaluation before upgrading, and verify whether the approvals module is enabled if you depend on tool guardrails. If behavior changes are unacceptable, pin to 3.4.3 until validated. No exact upgrade command is provided in the source. / 升级前请审查依赖表达式求值的工作流，并确认若依赖工具护栏是否已启用审批模块。若无法接受行为变化，请固定到 3.4.3 直至验证完成。原文未提供具体升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/stable \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/stable

**Tags**: `#n8n`, `#Release`, `#New-Feature`, `#QuickJS`, `#AI-Agent`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*