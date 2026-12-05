---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-05 (EN)"
date: 2026-12-05
lang: en
---

> From 12 items, 9 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Today's top AI agent and MCP risks center on breaking changes in major agent tooling: Claude Code v2.1.337 alters MCP built_in hook metadata and plugin install behavior, while n8n 2.50.7 switches its default expression engine to QuickJS and ships a request-target validation security fix. pydantic-ai v2.79.0 also introduces capability namespacing and durable-run changes that may break existing agent configurations.

今日主要 AI Agent 与 MCP 风险集中在主流工具的重大变更：Claude Code v2.1.337 调整了 MCP built_in hook 元数据与插件安装行为，n8n 2.50.7 将默认表达式引擎切换为 QuickJS 并修复请求目标校验安全问题。pydantic-ai v2.79.0 引入能力命名空间与持久化运行变更，可能破坏现有 Agent 配置。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Weavon v0.2.0: Rust Pandoc Replacement with Built-in MCP Server / Weavon v0.2.0：内置 MCP 服务器的 Rust 版 Pandoc 替代实现](#item-ai-creator-1) ⭐️ 6.5/10
2. [Claude Code v2.1.337: Git-Address Plugin Installs, MCP built\_in Hook Metadata, Background Skills / Claude Code v2.1.337：Git 地址插件安装、MCP built\_in 钩子元数据、后台技能](#item-ai-creator-2) ⭐️ 6.5/10
3. [n8n 2.50.7: QuickJS Becomes Default Editor Expression Engine, Agent Context and Redaction Scope Changes / n8n 2.50.7：QuickJS 成为编辑器默认表达式引擎，Agent 上下文与脱敏范围变更](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 2.50.7: Request-Target Validation Fix and QuickJS Default Expression Engine / n8n 2.50.7：请求目标校验修复与 QuickJS 默认表达式引擎](#item-ai-creator-4) ⭐️ 6.5/10
5. [pydantic-ai v2.79.0: Feature Release with Capability and MCP Toolset Changes / pydantic-ai v2.79.0：包含能力与 MCP 工具集变更的功能版本](#item-ai-creator-5) ⭐️ 6.5/10
6. [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](#item-ai-creator-6) ⭐️ 6.0/10
7. [n8n 3.5.3: QuickJS Default Expression Engine and Agent Approvals Gating / n8n 3.5.3：QuickJS 成为默认表达式引擎与 Agent 审批门控](#item-ai-creator-7) ⭐️ 6.0/10
8. [n8n 3.4.4 Patch Release: QuickJS Default Expression Engine and Guardrails Gated Behind Approvals / n8n 3.4.4 补丁发布：QuickJS 成为默认表达式引擎，工具护栏移至审批模块之后](#item-ai-creator-8) ⭐️ 5.5/10
9. [n8n 3.4.4: QuickJS Default Expression Engine &amp; Guardrails Gating / n8n 3.4.4：QuickJS 成为默认表达式引擎与护栏门控](#item-ai-creator-9) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Weavon v0.2.0: Rust Pandoc Replacement with Built-in MCP Server / Weavon v0.2.0：内置 MCP 服务器的 Rust 版 Pandoc 替代实现](https://github.com/weavon/weavon) ⭐️ 6.5/10

hackernews · deyvium · Dec 4, 16:03 · [Discussion](https://news.ycombinator.com/item?id=50762625)

**「Affected Component（受影响组件）」** Weavon v0.2.0, a self-described drop-in replacement for Pandoc 3.13 written in Rust, distributed as a single 9.3 MB stripped binary on macOS ARM64. It claims support for all 52 Pandoc 3.13 input formats and 77 output formats, and ships built-in LSP and MCP servers, sandboxed WebAssembly filters, and Python/Node bindings. / Weavon v0.2.0 是作者自述的 Pandoc 3.13 直接替代实现，使用 Rust 编写，在 macOS ARM64 上以单个 9.3 MB 的 stripped 二进制分发。其声称支持 Pandoc 3.13 的全部 52 种输入格式和 77 种输出格式，并内置 LSP 与 MCP 服务器、沙箱化 WebAssembly 过滤器以及 Python/Node 绑定。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or breaking change is reported in the source. The relevant security surface is the newly added built-in MCP server and sandboxed WebAssembly filters, which expand the agent-facing attack surface of a document conversion tool; the source provides no details on MCP server authentication, transport, or permission scoping. All parity \(99.93% of 65,937 baseline tests\) and performance \(15.3x-49.7x faster, 5.6x-19.2x lower peak memory\) figures are self-reported by the author and not independently verified. / 原文未报告任何 CVE、漏洞或破坏性变更。相关安全面在于新增的内置 MCP 服务器与沙箱化 WebAssembly 过滤器，它们扩大了文档转换工具面向 Agent 的攻击面；原文未说明 MCP 服务器的认证、传输方式或权限范围。所有一致性数据（65,937 个基线测试中匹配 99.93%）与性能数据（快 15.3–49.7 倍、峰值内存低 5.6–19.2 倍）均为作者自报，未经独立验证。

**「Action Required（建议操作/修复命令）」** No patch or mitigation is specified in the source. If evaluating Weavon for agent pipelines, treat the MCP server and WASM filters as untrusted until their permission model is reviewed, and validate the self-reported parity and benchmark claims against your own workloads before replacing Pandoc. The source lists installation via \`curl -fsSL https://weavon.org/install.sh \| sh\` and a browser playground at https://weavon.org/playground; note that piping a remote script to a shell executes unreviewed code. / 原文未给出补丁或缓解措施。若在 Agent 流水线中评估 Weavon，在审查其权限模型之前应将 MCP 服务器与 WASM 过滤器视为不可信，并在替换 Pandoc 前用自身工作负载验证作者自报的一致性与基准数据。原文给出的安装方式为 \`curl -fsSL https://weavon.org/install.sh \| sh\`，并提供浏览器 playground（https://weavon.org/playground）；注意将远程脚本直接管道到 shell 会执行未经审查的代码。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/weavon/weavon \| 原文公告链接：https://github.com/weavon/weavon

**Tags**: `#MCP`, `#New-Feature`, `#Performance`, `#Rust`, `#Pandoc`

---

<a id="item-ai-creator-2"></a>
### [Claude Code v2.1.337: Git-Address Plugin Installs, MCP built\_in Hook Metadata, Background Skills / Claude Code v2.1.337：Git 地址插件安装、MCP built\_in 钩子元数据、后台技能](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 4, 19:25

**「Affected Component（受影响组件）」** Claude Code CLI/desktop/VS Code extension release v2.1.337 \(published 2026-12-04\), including the \`/plugin\` installer, MCP server details passed to hooks, and skill execution in Desktop, cloud, and Remote Control sessions. The release also fixes a regression introduced in v2.1.333 affecting \`--allowedTools\` / \`--tools\` handling. / Claude Code CLI/桌面端/VS Code 扩展版本 v2.1.337（发布于 2026-12-04），涉及 \`/plugin\` 安装器、传给钩子的 MCP 服务器详情，以及 Desktop、cloud 和 Remote Control 会话中的技能执行。该版本还修复了 v2.1.333 引入的、影响 \`--allowedTools\` / \`--tools\` 处理的回归问题。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, breaking change, or protocol overhaul is stated in the release notes. Security-relevant changes: MCP server details passed to hooks now include a \`built\_in\` flag, which Claude Desktop sets on its own servers, some of which run commands or control the computer; \`/plugin install &lt;git address&gt;\` allows installing plugins directly from \`git@\`, \`https://\`, or \`owner/repo\` addresses; and a fix prevents signing in to an MCP server from one client \(VS Code, Claude Desktop, Remote Control\) from deleting a still-working sign-in stored by another session. The v2.1.333 regression caused launches to stop when \`--allowedTools\` or \`--tools\` contained an old tool name or a bare \`\*\`. / 发布说明未声明 CVE、破坏性变更或协议大改。与安全相关的变动包括：传给钩子的 MCP 服务器详情新增 \`built\_in\` 标志，Claude Desktop 会为其自有服务器设置该标志，其中部分服务器可执行命令或控制计算机；\`/plugin install &lt;git address&gt;\` 支持直接从 \`git@\`、\`https://\` 或 \`owner/repo\` 地址安装插件；修复了从一个客户端（VS Code、Claude Desktop、Remote Control）登录 MCP 服务器时删除另一会话仍有效登录状态的问题。v2.1.333 的回归问题导致当 \`--allowedTools\` 或 \`--tools\` 包含旧工具名或裸 \`\*\` 时启动停止。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.337 to obtain the \`--allowedTools\` / \`--tools\` regression fix and the MCP sign-in and hook-related fixes. If you cannot upgrade immediately, avoid passing stale tool names or a bare \`\*\` in \`--allowedTools\` / \`--tools\` on v2.1.333. When using \`/plugin install &lt;git address&gt;\`, install only from repositories you trust, since the plugin is used immediately after install. Review any hooks that consume MCP server details and account for the new \`built\_in\` flag when deciding whether to trust a server that can run commands or control the computer. / 升级到 v2.1.337 以获得 \`--allowedTools\` / \`--tools\` 回归修复以及 MCP 登录和钩子相关修复。若无法立即升级，在 v2.1.333 上应避免在 \`--allowedTools\` / \`--tools\` 中传入过时工具名或裸 \`\*\`。使用 \`/plugin install &lt;git address&gt;\` 时仅从可信仓库安装，因为插件安装后立即启用。审查消费 MCP 服务器详情的钩子，并在判断是否信任可执行命令或控制计算机的服务器时考虑新增的 \`built\_in\` 标志。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.337 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.337

**Tags**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Plugin`

---

<a id="item-ai-creator-3"></a>
### [n8n 2.50.7: QuickJS Becomes Default Editor Expression Engine, Agent Context and Redaction Scope Changes / n8n 2.50.7：QuickJS 成为编辑器默认表达式引擎，Agent 上下文与脱敏范围变更](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 6.5/10

rss · n8n Releases · Dec 4, 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release 2.50.7 \(2026-12-04\), compared against n8n@2.50.6. Affected areas include the editor expression engine, agent run/tool handler context passing, agent service accounts flag exposure, data redaction enforcement scope, and core request dispatch validation. / n8n 核心与编辑器，版本 2.50.7（2026-12-04），对比基线为 n8n@2.50.6。涉及编辑器表达式引擎、Agent 运行到工具处理器的上下文传递、Agent 服务账号标志暴露、数据脱敏执行范围，以及核心请求分发校验。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The editor now defaults to QuickJS as its expression engine \(\#46344\), which can change expression evaluation behavior for existing workflows that relied on the previous default engine. Core also adds validation of the resolved request target before dispatch \(\#46080\), a hardening fix that may reject requests previously accepted. Agent runs now pass a host context to tool handlers \(\#46264\), and the data redaction enforcement scope is now managed via an environment variable \(\#46064\), both of which affect how agent tools receive context and how redaction is applied. No CVE or explicit migration notes are provided in the release. / 编辑器现将 QuickJS 设为默认表达式引擎（\#46344），可能改变依赖旧默认引擎的现有工作流的表达式求值行为。核心还在分发前增加对解析后请求目标的校验（\#46080），属于加固修复，可能拒绝此前被接受的请求。Agent 运行现在向工具处理器传递宿主上下文（\#46264），数据脱敏执行范围改由环境变量管理（\#46064），二者分别影响 Agent 工具获取上下文的方式和脱敏的应用范围。该发布未提供 CVE 或明确的迁移说明。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.7 or later, or pin to 2.50.6 if you need to defer the QuickJS default change. Before upgrading, test workflows that use expressions to confirm behavior under QuickJS, and review any environment variable controlling data redaction enforcement scope. Verify that agent tool handlers tolerate the newly passed host context. No exact CLI commands are provided in the source. / 升级至 n8n 2.50.7 或更高版本；若需推迟 QuickJS 默认变更，可固定到 2.50.6。升级前请测试使用表达式的现有工作流以确认 QuickJS 下的行为，并检查控制数据脱敏执行范围的环境变量。确认 Agent 工具处理器能兼容新传入的宿主上下文。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**Tags**: `#n8n`, `#New-Feature`, `#Agent`, `#Default-Change`, `#Bug-Fix`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.7: Request-Target Validation Fix and QuickJS Default Expression Engine / n8n 2.50.7：请求目标校验修复与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.7) ⭐️ 6.5/10

rss · n8n Releases · Dec 4, 08:21

**「Affected Component（受影响组件）」** n8n core and editor, release n8n@2.50.7 \(2026-12-04\), compared against n8n@2.50.6. The release includes core fixes \(\#46218, \#46044, \#46080\) and features \(\#46263, \#46064, \#46264, \#46344\). / n8n 核心与编辑器，版本 n8n@2.50.7（2026-12-04），对比基线为 n8n@2.50.6。该版本包含核心修复（\#46218、\#46044、\#46080）与功能（\#46263、\#46064、\#46264、\#46344）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list a core fix: &quot;Validate the resolved request target before dispatch&quot; \(\#46080\), which addresses request-target handling before requests are sent. No CVE ID, severity rating, or explicit SSRF/RCE classification is provided in the source. Separately, the editor now makes QuickJS the default expression engine \(\#46344\), a behavior change for expression evaluation; no migration notes or compatibility guarantees are stated. / 发布说明列出一项核心修复：“Validate the resolved request target before dispatch”（\#46080），在请求派发前校验解析后的请求目标。原文未提供 CVE 编号、严重等级或明确的 SSRF/RCE 分类。此外，编辑器将 QuickJS 设为默认表达式引擎（\#46344），属于表达式求值行为变更；原文未给出迁移说明或兼容性保证。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@2.50.7 to obtain the request-target validation fix and the other listed core fixes. Before upgrading, review workflows that rely on expression evaluation, since QuickJS is now the default editor expression engine \(\#46344\), and test them in a non-production instance. The source provides no exact CLI command, so use your standard n8n upgrade procedure and pin the version explicitly. / 升级至 n8n@2.50.7 以获取请求目标校验修复及其他核心修复。升级前请审查依赖表达式求值的工作流，因为 QuickJS 现已成为编辑器默认表达式引擎（\#46344），并在非生产实例中进行测试。原文未提供确切 CLI 命令，请使用常规 n8n 升级流程并显式固定版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.7 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.7

**Tags**: `#n8n`, `#Security-Fix`, `#New-Feature`, `#Agent`, `#QuickJS`

---

<a id="item-ai-creator-5"></a>
### [pydantic-ai v2.79.0: Feature Release with Capability and MCP Toolset Changes / pydantic-ai v2.79.0：包含能力与 MCP 工具集变更的功能版本](https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · Dec 4, 21:37

**「Affected Component（受影响组件）」** pydantic-ai \(Python agent framework/SDK\), release v2.79.0 \(2026-12-04\). Affected surfaces include FileSystem, ConvertFiles harness capability, ToolDefinition/ToolAnnotations, CapabilityNamespace, AbstractCapability durable-run handling, MCPToolset, BackgroundTools, CDPBrowser/CDPDriver, and Pax plugin paths/env vars. / pydantic-ai（Python Agent 框架/SDK）v2.79.0（2026-12-04）。涉及 FileSystem、ConvertFiles harness 能力、ToolDefinition/ToolAnnotations、CapabilityNamespace、AbstractCapability 持久化运行处理、MCPToolset、BackgroundTools、CDPBrowser/CDPDriver 以及 Pax 插件路径与环境变量。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes describe feature additions only; no CVE, vulnerability, or explicit breaking change is stated. Notable behavior changes to review: Pax migrates \`.clai/\` paths, \`CLAI\_\*\` env vars, and the \`pydantic\_clai2\_plugins\` namespace to \`.pax/\`, \`PAX\_\*\`, and \`pax\_plugins\`; \`DetectLoops\` and \`WrapUpAtLimits\` are enabled by default in \`Coder\`; \`auto\` becomes the default permission mode in Pax; and \`long\_running=True\` tools run in the background by default in \`BackgroundTools\`. / 发布说明仅描述功能新增，未声明 CVE、漏洞或明确的破坏性变更。需关注的行为变化：Pax 将 \`.clai/\` 路径、\`CLAI\_\*\` 环境变量和 \`pydantic\_clai2\_plugins\` 命名空间迁移为 \`.pax/\`、\`PAX\_\*\` 和 \`pax\_plugins\`；\`Coder\` 中默认启用 \`DetectLoops\` 与 \`WrapUpAtLimits\`；Pax 默认权限模式改为 \`auto\`；\`BackgroundTools\` 中标注 \`long\_running=True\` 的工具默认后台运行。

**「Action Required（建议操作/修复命令）」** No security patch or exact remediation command is provided in the source. Safest verified mitigations: review the release notes before upgrading, update any Pax configurations referencing \`.clai/\`, \`CLAI\_\*\`, or \`pydantic\_clai2\_plugins\` to the new \`.pax/\`, \`PAX\_\*\`, and \`pax\_plugins\` equivalents, and re-check permission-mode and background-tool defaults if your agents rely on prior behavior. Pin to v2.79.0 only after validating these behavior changes. / 原文未提供安全补丁或确切修复命令。最稳妥的已验证缓解措施：升级前审阅发布说明；将引用 \`.clai/\`、\`CLAI\_\*\` 或 \`pydantic\_clai2\_plugins\` 的 Pax 配置更新为 \`.pax/\`、\`PAX\_\*\` 和 \`pax\_plugins\`；若 Agent 依赖旧行为，请重新检查权限模式与后台工具默认值。在验证这些行为变化后再固定到 v2.79.0。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0

**Tags**: `#New-Feature`, `#pydantic-ai`, `#Agent-Framework`, `#SDK-Update`

---

<a id="item-ai-creator-6"></a>
### [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3) ⭐️ 6.0/10

rss · n8n Releases · Dec 4, 08:22

**「Affected Component（受影响组件）」** n8n core and editor, released as n8n@3.5.3 \(patch release, 2026-12-04\), upgrading from n8n@3.5.2. Affects AI Agent workflows \(agent approvals, tool guardrails\) and the editor expression engine \(QuickJS\). / n8n 核心与编辑器，发布版本为 n8n@3.5.3（补丁版本，2026-12-04），从 n8n@3.5.2 升级。影响 AI Agent 工作流（Agent 审批、工具护栏）以及编辑器表达式引擎（QuickJS）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or explicit breaking-change/migration note is provided in the release. Notable behavioral changes: agent approvals are now enabled from the instance flag, tool guardrails are gated behind the approvals module, and QuickJS becomes the default editor expression engine, which may change expression evaluation behavior for existing workflows. / 该发布未提供 CVE、安全公告或明确的破坏性变更/迁移说明。值得注意的行为变化：Agent 审批现可通过实例标志启用，工具护栏被置于审批模块之后，QuickJS 成为编辑器默认表达式引擎，可能改变现有工作流的表达式求值行为。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@3.5.3 and validate AI Agent workflows and expressions after the QuickJS default switch; review whether the instance flag for agent approvals and the approvals-module gating of tool guardrails match your intended configuration. No exact CLI command is provided in the source. / 升级至 n8n@3.5.3，并在 QuickJS 默认切换后验证 AI Agent 工作流与表达式；确认 Agent 审批的实例标志及工具护栏的审批模块门控符合预期配置。原文未提供确切 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3

**Tags**: `#n8n`, `#New-Feature`, `#AI-Agent`, `#Guardrails`, `#QuickJS`

---

<a id="item-ai-creator-7"></a>
### [n8n 3.5.3: QuickJS Default Expression Engine and Agent Approvals Gating / n8n 3.5.3：QuickJS 成为默认表达式引擎与 Agent 审批门控](https://github.com/n8n-io/n8n/releases/tag/beta) ⭐️ 6.0/10

rss · n8n Releases · Dec 4, 08:21

**「Affected Component（受影响组件）」** n8n core and editor, release 3.5.3 \(2026-12-04\), upgrading from 3.5.2. Affects AI agent workflows \(agent approvals, tool guardrails\) and the editor expression engine \(QuickJS\). / n8n 核心与编辑器，版本 3.5.3（2026-12-04），自 3.5.2 升级。影响 AI Agent 工作流（Agent 审批、工具护栏）以及编辑器表达式引擎（QuickJS）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or security advisory is referenced in the supplied release notes. The notable behavioral changes are: QuickJS becomes the editor&\#x27;s default expression engine \(\#46342\), which may alter expression evaluation behavior for existing workflows; agent approvals can be enabled via an instance flag \(\#46319\); and tool guardrails are gated behind the approvals module \(\#46249\), meaning guardrails are not active unless the approvals module is enabled. / 提供的发布说明中未引用任何 CVE 或安全公告。主要行为变更为：QuickJS 成为编辑器默认表达式引擎（\#46342），可能改变现有工作流的表达式求值行为；Agent 审批可通过实例标志启用（\#46319）；工具护栏被置于审批模块之后（\#46249），即未启用审批模块时护栏不生效。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.5.3 and validate existing workflows that rely on expressions, since QuickJS is now the default editor expression engine. If you depend on tool guardrails for AI agent safety, explicitly enable the approvals module/instance flag, as guardrails are gated behind it. No exact CLI command is provided in the source. / 升级至 n8n 3.5.3，并验证依赖表达式的现有工作流，因为 QuickJS 现已成为编辑器默认表达式引擎。若依赖工具护栏保障 AI Agent 安全，需显式启用审批模块/实例标志，因为护栏受其门控。原文未提供确切 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/beta \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/beta

**Tags**: `#n8n`, `#New-Feature`, `#AI-Agent`, `#Expression-Engine`

---

<a id="item-ai-creator-8"></a>
### [n8n 3.4.4 Patch Release: QuickJS Default Expression Engine and Guardrails Gated Behind Approvals / n8n 3.4.4 补丁发布：QuickJS 成为默认表达式引擎，工具护栏移至审批模块之后](https://github.com/n8n-io/n8n/releases/tag/stable) ⭐️ 5.5/10

rss · n8n Releases · Dec 4, 08:20

**「Affected Component（受影响组件）」** n8n core and editor, version 3.4.4 \(patch release, 2026-12-04\). Affected areas include the AI builder, Azure Cosmos DB node, SSO project role claim handling, error transfer handling, tool guardrails, and the editor expression engine. / n8n 核心与编辑器，版本 3.4.4（补丁发布，2026-12-04）。涉及 AI builder、Azure Cosmos DB 节点、SSO 项目角色声明处理、错误传递处理、工具护栏以及编辑器表达式引擎。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Two behavior changes are notable. First, tool guardrails are now gated behind the approvals module, so AI tool safety controls may not be active unless the approvals module is enabled. Second, QuickJS becomes the default expression engine of the editor, which is a meaningful behavior change for expression evaluation. No CVE or confirmed breaking change is stated in the release notes. / 有两项值得注意的行为变更。第一，工具护栏现在被置于审批模块之后，除非启用审批模块，否则 AI 工具安全控制可能不会生效。第二，QuickJS 成为编辑器的默认表达式引擎，这对表达式求值是一项有意义的行为变更。发布说明中未提及 CVE 或已确认的破坏性变更。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.4.4 to receive the listed bug fixes. If you rely on tool guardrails for AI tool safety, verify that the approvals module is enabled after upgrading. Test editor expressions against QuickJS behavior before relying on them in production. No exact CLI commands are provided in the source. / 升级至 n8n 3.4.4 以获取所列缺陷修复。若依赖工具护栏保障 AI 工具安全，请在升级后确认审批模块已启用。在生产环境依赖编辑器表达式前，请针对 QuickJS 行为进行测试。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/stable \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/stable

**Tags**: `#n8n`, `#Release`, `#AI-Agent`, `#Guardrails`, `#QuickJS`

---

<a id="item-ai-creator-9"></a>
### [n8n 3.4.4: QuickJS Default Expression Engine &amp; Guardrails Gating / n8n 3.4.4：QuickJS 成为默认表达式引擎与护栏门控](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4) ⭐️ 5.5/10

rss · n8n Releases · Dec 4, 08:22

**「Affected Component（受影响组件）」** n8n core and editor, released as n8n@3.4.4 \(2026-12-04\), a patch release following n8n@3.4.3. Affects the editor expression engine and the core tool-guardrails feature. / n8n 核心与编辑器，发布版本为 n8n@3.4.4（2026-12-04），是继 n8n@3.4.3 之后的补丁版本。涉及编辑器表达式引擎与核心工具护栏（tool guardrails）功能。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Two behavior changes: the editor now uses QuickJS as its default expression engine \(\#46343\), which can alter expression evaluation behavior for existing workflows; and tool guardrails are now gated behind the approvals module \(\#46250\), meaning guardrail controls may not be active unless the approvals module is enabled. No CVE, security advisory, or explicit breaking-change/migration notes are present in the release. / 两项行为变更：编辑器现将 QuickJS 设为默认表达式引擎（\#46343），可能改变现有工作流的表达式求值行为；工具护栏现被置于审批模块（approvals module）之后（\#46250），即未启用审批模块时护栏控制可能不生效。该发布中未包含 CVE、安全公告或明确的破坏性变更/迁移说明。

**「Action Required（建议操作/修复命令）」** Review workflows that rely on expression evaluation after upgrading, since QuickJS is now the default editor expression engine. Verify whether the approvals module is enabled if you depend on tool guardrails for AI tool safety. No exact upgrade or migration commands are provided in the source; pin to n8n@3.4.3 if these behavior changes are unacceptable until validated. / 升级后请检查依赖表达式求值的工作流，因为 QuickJS 现为默认编辑器表达式引擎。若依赖工具护栏保障 AI 工具安全，请确认审批模块是否已启用。原文未提供确切的升级或迁移命令；若在验证前无法接受这些行为变更，可固定至 n8n@3.4.3。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4

**Tags**: `#n8n`, `#New-Feature`, `#AI-Agent`, `#Guardrails`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*