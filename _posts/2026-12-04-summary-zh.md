---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-04 (ZH)"
date: 2026-12-04
lang: zh
---

> 从 10 条内容中筛选出 5 条重要资讯。

---

## Executive TL;DR / 核心摘要

The most severe alert is OpenAI Agents SDK v1.0.0-alpha.4, which introduces breaking API/import changes alongside new MCP, A2A, and tracing capabilities. Claude Code v2.1.336 and n8n releases (2.50.7, 3.5.3, 3.4.4) bring MCP latency fixes, agent approval/guardrail features, and QuickJS as the default expression engine.

最严重的警报是 OpenAI Agents SDK v1.0.0-alpha.4，它引入了破坏性的 API/导入变更，同时新增 MCP、A2A 和追踪能力。Claude Code v2.1.336 与 n8n 各版本（2.50.7、3.5.3、3.4.4）带来了 MCP 延迟修复、Agent 审批/护栏功能，并将 QuickJS 设为默认表达式引擎。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [OpenAI Agents SDK v1.0.0-alpha.4: Breaking API/Import Changes and New MCP/A2A Capabilities / OpenAI Agents SDK v1.0.0-alpha.4：破坏性 API/导入变更与新增 MCP/A2A 能力](#item-ai-creator-1) ⭐️ 7.5/10
2. [Claude Code v2.1.336: Enterprise Managed Settings, Multi-Cloud Base URLs, MCP Latency Fix / Claude Code v2.1.336：企业托管设置、多云 Base URL 与 MCP 延迟修复](#item-ai-creator-2) ⭐️ 6.5/10
3. [n8n 2.50.7: QuickJS Becomes Default Expression Engine, Agent Tool-Handler Host Context / n8n 2.50.7：QuickJS 成为默认表达式引擎，Agent 工具处理器获得宿主上下文](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS as Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](#item-ai-creator-4) ⭐️ 6.0/10
5. [n8n 3.4.4: QuickJS Becomes Default Editor Expression Engine / n8n 3.4.4：QuickJS 成为编辑器默认表达式引擎](#item-ai-creator-5) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.4: Breaking API/Import Changes and New MCP/A2A Capabilities / OpenAI Agents SDK v1.0.0-alpha.4：破坏性 API/导入变更与新增 MCP/A2A 能力](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · 12月4日 03:46

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, release v1.0.0-alpha.4 \(package name \`openai-agents\`, wheel version \`1.0.0a4\`\). Affected are applications using deprecated Codex \`Runner\` calls, \`RealtimeRunner\`, \`Agent.name\`, or the v0 \`agents\` import layout. / OpenAI Agents SDK for Python 的 v1.0.0-alpha.4 版本（包名 \`openai-agents\`，wheel 版本 \`1.0.0a4\`）。受影响的是使用已弃用的 Codex \`Runner\` 调用、\`RealtimeRunner\`、\`Agent.name\` 或 v0 \`agents\` 导入布局的应用。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This alpha release introduces breaking API and import changes: deprecated Codex \`Runner\` calls must be replaced with \`agent.run\(\)\`, \`RealtimeRunner\` with \`agent.start\(\)\`, and \`Agent.name\` is deprecated. The v0 \`agents\` import layout is replaced by \`openai\_agents.classic\` and \`openai\_agents.realtime\`, requiring migration. Custom instructions now replace the Codex base prompt unless \`instructions\_mode=&quot;codex&quot;\` is set. / 该 alpha 版本引入了破坏性 API 与导入变更：已弃用的 Codex \`Runner\` 调用需替换为 \`agent.run\(\)\`，\`RealtimeRunner\` 需替换为 \`agent.start\(\)\`，\`Agent.name\` 已弃用。v0 的 \`agents\` 导入布局被 \`openai\_agents.classic\` 与 \`openai\_agents.realtime\` 取代，需要迁移。自定义 instructions 现在会替换 Codex 基础提示词，除非设置 \`instructions\_mode=&quot;codex&quot;\`。

**「Action Required（建议操作/修复命令）」** Replace deprecated Codex \`Runner\` calls with \`agent.run\(\)\`, omit \`Agent.name\`, and replace \`RealtimeRunner\` with \`agent.start\(\)\`. For v0 applications, move most \`agents\` imports to \`openai\_agents.classic\` and Realtime imports to \`openai\_agents.realtime\` per the v1 import mapping. Upgrade all workers sharing a SQLite session database together. Install the compiled wheel for your platform in a virtual environment separate from v0, since both use the \`openai-agents\` package name. Verify offline with \`python -I -m openai\_agents.codex\` \(expect Codex runtime version \`0.172.0\`\). / 将已弃用的 Codex \`Runner\` 调用替换为 \`agent.run\(\)\`，省略 \`Agent.name\`，并将 \`RealtimeRunner\` 替换为 \`agent.start\(\)\`。对于 v0 应用，按 v1 导入映射将大部分 \`agents\` 导入移至 \`openai\_agents.classic\`，将 Realtime 导入移至 \`openai\_agents.realtime\`。共享同一 SQLite 会话数据库的所有 worker 需一起升级。在与 v0 隔离的虚拟环境中安装对应平台的编译 wheel，因为两者使用相同的 \`openai-agents\` 包名。使用 \`python -I -m openai\_agents.codex\` 离线验证（预期 Codex 运行时版本 \`0.172.0\`）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4

**标签**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#MCP`, `#New-Feature`, `#Migration`

---

<a id="item-ai-creator-2"></a>
### [Claude Code v2.1.336: Enterprise Managed Settings, Multi-Cloud Base URLs, MCP Latency Fix / Claude Code v2.1.336：企业托管设置、多云 Base URL 与 MCP 延迟修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) ⭐️ 6.5/10

rss · Claude Code Releases · 12月3日 20:16

**「Affected Component（受影响组件）」** Claude Code CLI and Claude Code Desktop, release v2.1.336 \(published 2026-12-03\). The release also touches the Agent SDK and cloud sessions \(new BASH\_DEFAULT\_BACKGROUND\_TIMEOUT\_MS behavior\), plugin tooling \(claude plugin validate / update / eval\), and HTTP MCP server integration. / Claude Code CLI 与 Claude Code Desktop，版本 v2.1.336（发布于 2026-12-03）。该版本同时涉及 Agent SDK 与云会话（新增 BASH\_DEFAULT\_BACKGROUND\_TIMEOUT\_MS 行为）、插件工具链（claude plugin validate / update / eval）以及 HTTP MCP 服务器集成。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or explicit breaking change is stated in the release notes. Security-relevant changes are behavioral: the new allowedAdminConsoleOrgUUIDs managed setting applies an Enterprise Admin Console organization&\#x27;s settings after sign-in while still permitting API keys and tokens \(unlike forceLoginOrgUUID\), and hooks plus a status line can now be applied from the Enterprise Admin Console, including hooks already saved there. Plugin validation now warns \(and fails under --strict\) for plugins with files in bin/, which claude.ai refuses. / 发布说明中未提及安全公告或明确的破坏性变更。与安全相关的改动属于行为层面：新增的 allowedAdminConsoleOrgUUIDs 托管设置会在登录后应用 Enterprise Admin Console 组织的设置，同时仍允许 API 密钥与令牌（不同于 forceLoginOrgUUID）；hooks 与状态行现在可由 Enterprise Admin Console 下发，包括已保存在控制台中的 hooks。插件校验现在会对 bin/ 目录中含文件的插件发出警告（在 --strict 下直接失败），因为 claude.ai 会拒绝此类插件。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.336 to obtain the MCP tool-latency fix \(\#91414\) and the listed freeze/hang fixes. Administrators using the Enterprise Admin Console should review the new allowedAdminConsoleOrgUUIDs setting and any console-managed hooks before rollout, since these now apply automatically after sign-in. Plugin authors with files in bin/ should run claude plugin validate \(and --strict in CI\) and relocate those files. Bedrock proxy users must have an admin register the /gateway-sign-in/callback address before running /login. / 升级至 v2.1.336 以获取 MCP 工具延迟修复（\#91414）及所列卡死/挂起修复。使用 Enterprise Admin Console 的管理员应在推广前审查新增的 allowedAdminConsoleOrgUUIDs 设置及控制台托管的 hooks，因为这些内容现在会在登录后自动生效。bin/ 目录中含文件的插件作者应运行 claude plugin validate（CI 中加 --strict）并迁移这些文件。Bedrock 代理用户需先由管理员注册 /gateway-sign-in/callback 地址，再运行 /login。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.336 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.336

**标签**: `#Claude-Code`, `#MCP`, `#Enterprise`, `#New-Feature`, `#Performance`

---

<a id="item-ai-creator-3"></a>
### [n8n 2.50.7: QuickJS Becomes Default Expression Engine, Agent Tool-Handler Host Context / n8n 2.50.7：QuickJS 成为默认表达式引擎，Agent 工具处理器获得宿主上下文](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 6.5/10

rss · n8n Releases · 12月4日 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release 2.50.7 \(2026-12-04\), upgrading from 2.50.6. Affected areas include the editor expression engine \(now QuickJS by default\), the agent runtime \(host context passed to tool handlers, agent service accounts flag exposed to the editor\), and core request dispatch and leader-key shutdown logic. / n8n 核心与编辑器，版本 2.50.7（2026-12-04），自 2.50.6 升级。涉及范围包括编辑器表达式引擎（现默认使用 QuickJS）、Agent 运行时（向工具处理器传递宿主上下文、向编辑器暴露 Agent 服务账号开关），以及核心请求分发与 leader key 关闭逻辑。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or explicitly documented breaking change is listed in this release. The notable default behavior change is that QuickJS becomes the default expression engine of the editor, which may alter expression evaluation semantics for existing workflows. Security-adjacent core fixes validate the resolved request target before dispatch and only clear the leader key on shutdown if the instance still holds it; the data redaction enforcement scope is now managed via an environment variable. / 本版本未列出 CVE，也未明确记录破坏性变更。值得注意的默认行为变更是 QuickJS 成为编辑器默认表达式引擎，可能改变现有工作流的表达式求值语义。与安全相关的核心修复包括：在分发前校验解析后的请求目标，以及仅在本实例仍持有 leader key 时才在关闭时清除；数据脱敏执行范围现通过环境变量管理。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.7 to obtain the listed fixes and features. Before upgrading, test existing workflows that rely on expression evaluation, since QuickJS is now the default editor expression engine. Review the new environment variable controlling the data redaction enforcement scope and confirm the agent service accounts flag exposure matches your access policy. No exact CLI commands are provided in the source. / 升级至 n8n 2.50.7 以获取上述修复与功能。升级前请测试依赖表达式求值的现有工作流，因为 QuickJS 现已成为编辑器默认表达式引擎。请检查控制数据脱敏执行范围的新环境变量，并确认 Agent 服务账号开关的暴露符合你的访问策略。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**标签**: `#n8n`, `#New-Feature`, `#Agent`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS as Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3) ⭐️ 6.0/10

rss · n8n Releases · 12月4日 08:22

**「Affected Component（受影响组件）」** n8n core and editor, released as version 3.5.3 \(2026-12-04\), a patch release following 3.5.2. Affects the AI-builder, core agent approvals/guardrails modules, and the editor expression engine. / n8n 核心与编辑器，版本 3.5.3（2026-12-04），为 3.5.2 之后的补丁版本。涉及 AI-builder、核心 Agent 审批/护栏模块以及编辑器表达式引擎。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or confirmed security vulnerability is referenced in this release. Notable behavior changes: agent approvals can now be enabled from the instance flag \(\#46319\), tool guardrails are gated behind the approvals module \(\#46249\), and QuickJS becomes the default editor expression engine \(\#46342\), which may change expression evaluation behavior for existing workflows. The release notes contain no migration notes or explicit breaking-change declarations. / 本版本未引用任何 CVE 或已确认的安全漏洞。值得注意的行为变化：Agent 审批可通过实例标志启用（\#46319），工具护栏被置于审批模块之后（\#46249），QuickJS 成为编辑器默认表达式引擎（\#46342），这可能改变现有工作流的表达式求值行为。发布说明未包含迁移说明或明确的破坏性变更声明。

**「Action Required（建议操作/修复命令）」** Review the release diff \(n8n@3.5.2...n8n@3.5.3\) before upgrading. Test existing workflows that rely on expression evaluation, since QuickJS is now the default editor expression engine, and verify agent approval/guardrail behavior if those modules are enabled. If stability is required, pin to 3.5.2 until validation completes. No specific CLI commands are provided in the source. / 升级前请审阅发布差异（n8n@3.5.2...n8n@3.5.3）。由于 QuickJS 现为编辑器默认表达式引擎，请测试依赖表达式求值的现有工作流；若启用了审批/护栏模块，请验证其行为。如需稳定性，可在验证完成前固定使用 3.5.2。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3

**标签**: `#n8n`, `#AI-Agent`, `#New-Feature`, `#Release`

---

<a id="item-ai-creator-5"></a>
### [n8n 3.4.4: QuickJS Becomes Default Editor Expression Engine / n8n 3.4.4：QuickJS 成为编辑器默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/stable) ⭐️ 5.5/10

rss · n8n Releases · 12月4日 08:20

**「Affected Component（受影响组件）」** n8n core and editor, stable release 3.4.4 \(2026-12-04\), upgrading from 3.4.3. The editor expression engine default changes to QuickJS; tool guardrails are now gated behind the approvals module. / n8n 核心与编辑器，稳定版 3.4.4（2026-12-04），自 3.4.3 升级。编辑器表达式引擎默认切换为 QuickJS；工具护栏（tool guardrails）现被置于 approvals 模块之后。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a patch release with no CVE or explicit migration notes in the source. The notable default change is that QuickJS becomes the editor&\#x27;s default expression engine, which may alter expression evaluation behavior for existing workflows; additionally, tool guardrails are now gated behind the approvals module, meaning guardrail behavior depends on that module being enabled. / 该补丁版本在原文中未提及 CVE 或明确的迁移说明。值得注意的默认变更是 QuickJS 成为编辑器默认表达式引擎，可能改变现有工作流的表达式求值行为；此外工具护栏现被置于 approvals 模块之后，其行为取决于该模块是否启用。

**「Action Required（建议操作/修复命令）」** No exact upgrade command is provided in the source. Safest verified mitigation: review the 3.4.3...3.4.4 diff before upgrading, test existing workflows&\#x27; expressions under the QuickJS default, and confirm whether the approvals module is enabled if you rely on tool guardrails. / 原文未提供确切的升级命令。最稳妥的已验证缓解措施：升级前审阅 3.4.3...3.4.4 差异，在 QuickJS 默认下测试现有工作流表达式，若依赖工具护栏请确认 approvals 模块是否已启用。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/stable \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/stable

**标签**: `#n8n`, `#Release`, `#New-Feature`, `#QuickJS`, `#AI-Agent`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*