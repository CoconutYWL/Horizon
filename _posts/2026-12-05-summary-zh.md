---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-05 (ZH)"
date: 2026-12-05
lang: zh
---

> 从 12 条内容中筛选出 9 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top AI agent and MCP risks center on breaking changes in major agent tooling: Claude Code v2.1.337 alters MCP built_in hook metadata and plugin install behavior, while n8n 2.50.7 switches its default expression engine to QuickJS and ships a request-target validation security fix. pydantic-ai v2.79.0 also introduces capability namespacing and durable-run changes that may break existing agent configurations.

今日主要 AI Agent 与 MCP 风险集中在主流工具的重大变更：Claude Code v2.1.337 调整了 MCP built_in hook 元数据与插件安装行为，n8n 2.50.7 将默认表达式引擎切换为 QuickJS 并修复请求目标校验安全问题。pydantic-ai v2.79.0 引入能力命名空间与持久化运行变更，可能破坏现有 Agent 配置。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Weavon v0.2.0: Rust Pandoc Replacement with Built-in MCP Server / Weavon v0.2.0：内置 MCP 服务器的 Rust 版 Pandoc 替代实现](#item-ai-creator-1) ⭐️ 6.5/10
2. [Claude Code v2.1.337: Git-Address Plugin Installs, MCP built\_in Hook Metadata, and 2.1.333 Tool-Flag Regression Fix / Claude Code v2.1.337：Git 地址插件安装、MCP built\_in 钩子元数据与 2.1.333 工具标志回归修复](#item-ai-creator-2) ⭐️ 6.5/10
3. [n8n 2.50.7: QuickJS Becomes Default Editor Expression Engine, Agent Core Changes / n8n 2.50.7：QuickJS 成为编辑器默认表达式引擎，Agent 核心变更](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 2.50.7: Request-Target Validation Security Fix and QuickJS Default Expression Engine / n8n 2.50.7：请求目标校验安全修复与 QuickJS 默认表达式引擎](#item-ai-creator-4) ⭐️ 6.5/10
5. [pydantic-ai v2.79.0: Feature Release with Capability and MCP Toolset Changes / pydantic-ai v2.79.0：包含能力与 MCP 工具集变更的功能版本](#item-ai-creator-5) ⭐️ 6.5/10
6. [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS as Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](#item-ai-creator-6) ⭐️ 6.0/10
7. [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](#item-ai-creator-7) ⭐️ 6.0/10
8. [n8n 3.4.4: QuickJS Becomes Default Editor Expression Engine, Tool Guardrails Gated Behind Approvals Module / n8n 3.4.4：QuickJS 成为编辑器默认表达式引擎，工具护栏被置于审批模块之后](#item-ai-creator-8) ⭐️ 5.5/10
9. [n8n 3.4.4: QuickJS Default Expression Engine &amp; Guardrails Gating / n8n 3.4.4：QuickJS 成为默认表达式引擎与工具护栏门控](#item-ai-creator-9) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Weavon v0.2.0: Rust Pandoc Replacement with Built-in MCP Server / Weavon v0.2.0：内置 MCP 服务器的 Rust 版 Pandoc 替代实现](https://github.com/weavon/weavon) ⭐️ 6.5/10

hackernews · deyvium · 12月4日 16:03 · [社区讨论](https://news.ycombinator.com/item?id=50762625)

**「Affected Component（受影响组件）」** Weavon v0.2.0, a self-described drop-in replacement for Pandoc 3.13 written in safe Rust, distributed as a single 9.3 MB stripped binary on macOS ARM64 with no runtime dependencies beyond libSystem. It claims support for all 52 Pandoc 3.13 input formats and 77 output formats, and adds built-in LSP and MCP servers, sandboxed WebAssembly filters, an embedded PDF engine, and Python/Node bindings. / Weavon v0.2.0 是作者自称的 Pandoc 3.13 直接替代实现，使用安全 Rust 编写，在 macOS ARM64 上以单个 9.3 MB 的 stripped 二进制分发，除 libSystem 外无运行时依赖。其声称支持 Pandoc 3.13 全部 52 种输入格式和 77 种输出格式，并新增内置 LSP 与 MCP 服务器、沙箱化 WebAssembly 过滤器、嵌入式 PDF 引擎以及 Python/Node 绑定。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or breaking change is reported in the source. The security-relevant surface is the newly added built-in MCP server and sandboxed WebAssembly filters, which expand the attack surface for agent integrations; however, the source provides no details on the MCP server&\#x27;s transport, authentication, or permission model, so its security posture cannot be assessed from the supplied material. All parity \(99.93% of 65,937 baseline tests\) and performance \(15.3x-49.7x faster, 5.6x-19.2x lower peak memory on 1 MB Apple Silicon benchmarks\) figures are self-reported by the author and are not independently verified. / 原文未报告任何 CVE、漏洞或破坏性变更。与安全相关的面是新增的内置 MCP 服务器和沙箱化 WebAssembly 过滤器，它们扩大了 Agent 集成的攻击面；但原文未说明 MCP 服务器的传输方式、认证或权限模型，因此无法依据所给材料评估其安全性。所有一致性数据（65,937 个基线测试中匹配 99.93%）和性能数据（在 Apple Silicon 上 1 MB 基准测试中快 15.3 至 49.7 倍、峰值内存低 5.6 至 19.2 倍）均为作者自报，未经独立验证。

**「Action Required（建议操作/修复命令）」** No patch or security fix is required by the source. If evaluating Weavon for agent/MCP use, treat the MCP server and WASM filter sandbox as untrusted until their permission and isolation model is documented; restrict network exposure and filesystem access of any MCP server instance accordingly. The source lists the install command \`curl -fsSL https://weavon.org/install.sh \| sh\` and a browser playground at https://weavon.org/playground for local testing; note that piping a remote script to a shell executes unverified code, so review the script before running it. / 原文不要求任何补丁或安全修复。若为 Agent/MCP 用途评估 Weavon，在其权限与隔离模型有文档说明之前，应将 MCP 服务器和 WASM 过滤器沙箱视为不可信，并相应限制任何 MCP 服务器实例的网络暴露与文件系统访问。原文给出的安装命令为 \`curl -fsSL https://weavon.org/install.sh \| sh\`，并提供浏览器 playground（https://weavon.org/playground）用于本地测试；注意将远程脚本直接管道给 shell 会执行未经验证的代码，运行前应先审查脚本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/weavon/weavon \| 原文公告链接：https://github.com/weavon/weavon

**标签**: `#MCP`, `#New-Feature`, `#Performance`, `#Rust`, `#Pandoc`

---

<a id="item-ai-creator-2"></a>
### [Claude Code v2.1.337: Git-Address Plugin Installs, MCP built\_in Hook Metadata, and 2.1.333 Tool-Flag Regression Fix / Claude Code v2.1.337：Git 地址插件安装、MCP built\_in 钩子元数据与 2.1.333 工具标志回归修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) ⭐️ 6.5/10

rss · Claude Code Releases · 12月4日 19:25

**「Affected Component（受影响组件）」** Claude Code CLI/terminal client, Desktop app, VS Code extension, cloud and Remote Control sessions, and self-hosted runners, released as v2.1.337. The release also fixes a regression introduced in v2.1.333 affecting launches with --allowedTools or --tools. / Claude Code CLI/终端客户端、桌面应用、VS Code 扩展、云会话与 Remote Control 会话以及自托管运行器，版本为 v2.1.337。本次发布同时修复了 v2.1.333 引入的回归问题，该问题影响使用 --allowedTools 或 --tools 的启动。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, breaking change, or protocol overhaul is reported in this release. Security-relevant changes include: a new built\_in field in the MCP server details that hooks receive \(Claude Desktop sets it on its own servers, some of which run commands or control the computer\), a fix for MCP server sign-in being deleted when another session had stored a still-working sign-in, and a fix for auto mode refusing actions when its safety check cannot run \(Claude now asks for approval instead\). / 本次发布未报告 CVE、破坏性变更或协议大改。与安全相关的变动包括：钩子接收的 MCP 服务器详情新增 built\_in 字段（Claude Desktop 会在其自有服务器上设置该字段，其中部分服务器可执行命令或控制计算机）；修复了另一会话已存储仍有效的登录信息时 MCP 服务器登录被删除的问题；修复了自动模式在安全检查无法运行时拒绝操作的问题（现在 Claude 会改为请求批准）。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.337 to obtain the 2.1.333 tool-flag regression fix and the listed reliability fixes. If you cannot upgrade immediately, avoid passing stale tool names or a bare &\#x27;\*&\#x27; in --allowedTools or --tools, since launches could stop. Review any hooks that consume MCP server details to account for the new built\_in field. No exact upgrade command is provided in the source. / 升级至 v2.1.337 以获得 2.1.333 工具标志回归修复及所列可靠性修复。若无法立即升级，请避免在 --allowedTools 或 --tools 中传入过时的工具名或裸 &\#x27;\*&\#x27;，否则启动可能中断。请检查消费 MCP 服务器详情的钩子，以适配新增的 built\_in 字段。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.337 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.337

**标签**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Bug-Fix`, `#Plugin`

---

<a id="item-ai-creator-3"></a>
### [n8n 2.50.7: QuickJS Becomes Default Editor Expression Engine, Agent Core Changes / n8n 2.50.7：QuickJS 成为编辑器默认表达式引擎，Agent 核心变更](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 6.5/10

rss · n8n Releases · 12月4日 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release 2.50.7 \(2026-12-04\), upgrading from 2.50.6. Affected areas include the editor expression engine, agent service accounts flag exposure, agent run host context passed to tool handlers, data redaction enforcement scope, and core request dispatch validation. / n8n 核心与编辑器，版本 2.50.7（2026-12-04），自 2.50.6 升级。涉及范围包括编辑器表达式引擎、Agent 服务账号标志暴露、Agent 运行向工具处理器传递的宿主上下文、数据脱敏执行范围，以及核心请求分发校验。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The editor now defaults to QuickJS as its expression engine, which may change expression evaluation behavior for existing workflows that relied on the previous engine. Core also adds validation of the resolved request target before dispatch \(a hardening fix\), exposes the agent service accounts flag to the editor, passes host context from agent runs to tool handlers, and allows managing the data redaction enforcement scope via an environment variable. The release notes contain no CVE, explicit breaking-change notice, or migration guide. / 编辑器现将 QuickJS 设为默认表达式引擎，依赖旧引擎的现有工作流其表达式求值行为可能发生变化。核心还新增了分发前对解析后请求目标的校验（一项加固修复），向编辑器暴露 Agent 服务账号标志，将 Agent 运行的宿主上下文传递给工具处理器，并允许通过环境变量管理数据脱敏执行范围。发布说明中未包含 CVE、明确的破坏性变更通知或迁移指南。

**「Action Required（建议操作/修复命令）」** Before upgrading to 2.50.7, test workflows that use expressions against the new QuickJS default engine and verify output parity; if behavior differs, review the expression engine setting in the editor. Review the new data redaction enforcement scope environment variable and the agent service accounts flag exposure to confirm they match your security posture. No exact CLI commands are provided in the source; the safest verified mitigation is to pin to 2.50.6 until expression behavior is validated. / 升级至 2.50.7 前，请针对新的 QuickJS 默认引擎测试使用表达式的工作流并核对输出一致性；若行为不同，请检查编辑器中的表达式引擎设置。请审查新增的数据脱敏执行范围环境变量及 Agent 服务账号标志暴露，确认符合你的安全策略。原文未提供确切 CLI 命令；最稳妥的已验证缓解措施是在表达式行为验证前固定使用 2.50.6。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**标签**: `#n8n`, `#New-Feature`, `#Agent`, `#Default-Change`, `#Bug-Fix`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.7: Request-Target Validation Security Fix and QuickJS Default Expression Engine / n8n 2.50.7：请求目标校验安全修复与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.7) ⭐️ 6.5/10

rss · n8n Releases · 12月4日 08:21

**「Affected Component（受影响组件）」** n8n core and editor, release n8n@2.50.7 \(2026-12-04\), compared against n8n@2.50.6. Affected areas include core request dispatch, core error transfer, core leader-key shutdown handling, agent service account flag exposure, data redaction enforcement scope, agent tool handler host context, and the editor expression engine. / 受影响组件为 n8n 核心与编辑器，版本 n8n@2.50.7（2026-12-04），对比基线为 n8n@2.50.6。涉及范围包括核心请求分发、核心错误传递、核心 leader key 关闭处理、agent 服务账号标志暴露、数据脱敏执行范围、agent 工具处理器 host context，以及编辑器表达式引擎。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release includes a core security-relevant fix: &quot;Validate the resolved request target before dispatch&quot; \(\#46080\), which addresses request-target handling prior to dispatch; the source does not state a CVE ID or explicitly label it SSRF. A notable behavior change is that QuickJS becomes the default expression engine of the editor \(\#46344\), which may alter expression evaluation behavior for existing workflows. Additional changes include managing data redaction enforcement scope via an environment variable \(\#46064\) and passing host context from an agent run to its tool handlers \(\#46264\). / 本次发布包含一项核心安全相关修复：“Validate the resolved request target before dispatch”（\#46080），在请求分发前校验解析后的请求目标；原文未给出 CVE 编号，也未明确标注为 SSRF。一项显著行为变更是 QuickJS 成为编辑器默认表达式引擎（\#46344），可能改变现有工作流的表达式求值行为。其他变更包括通过环境变量管理数据脱敏执行范围（\#46064），以及将 agent 运行的 host context 传递给其工具处理器（\#46264）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@2.50.7 to obtain the request-target validation fix. Before upgrading, review workflows that rely on expression evaluation, since QuickJS is now the editor&\#x27;s default expression engine, and verify any data redaction enforcement scope configuration affected by the new environment variable. The source provides no explicit migration commands; if immediate upgrade is not possible, pin to a known version and restrict outbound request targets at the network layer. / 升级至 n8n@2.50.7 以获取请求目标校验修复。升级前请检查依赖表达式求值的工作流，因为 QuickJS 现已成为编辑器默认表达式引擎，并核对受新环境变量影响的数据脱敏执行范围配置。原文未提供明确的迁移命令；若无法立即升级，请固定到已知版本，并在网络层限制出站请求目标。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.7 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.7

**标签**: `#n8n`, `#Security-Fix`, `#New-Feature`, `#Agent`, `#QuickJS`

---

<a id="item-ai-creator-5"></a>
### [pydantic-ai v2.79.0: Feature Release with Capability and MCP Toolset Changes / pydantic-ai v2.79.0：包含能力与 MCP 工具集变更的功能版本](https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · 12月4日 21:37

**「Affected Component（受影响组件）」** pydantic-ai Python agent framework/SDK, release v2.79.0 \(2026-12-04\). Affected surface includes FileSystem, ConvertFiles harness capability, CapabilityNamespace, ToolAnnotations on ToolDefinition, MCPToolset, durable-run capability handling, and Pax plugin/CLI components. / pydantic-ai Python 智能体框架/SDK，版本 v2.79.0（2026-12-04）。涉及范围包括 FileSystem、ConvertFiles harness 能力、CapabilityNamespace、ToolDefinition 上的 ToolAnnotations、MCPToolset、durable run 能力处理，以及 Pax 插件/CLI 组件。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes describe this as a feature release; no CVE, vulnerability, or explicit breaking change is stated in the supplied material. Notable behavior changes to review: Pax migrates \`.clai/\` paths, \`CLAI\_\*\` env vars, and the \`pydantic\_clai2\_plugins\` namespace to \`.pax/\`, \`PAX\_\*\`, and \`pax\_plugins\`; \`auto\` becomes the default permission mode in Pax; and \`DetectLoops\`/\`WrapUpAtLimits\` are enabled by default in \`Coder\`. These are configuration/behavior shifts rather than confirmed security fixes. / 发布说明将该版本描述为功能版本；所提供材料中未声明 CVE、漏洞或明确的破坏性变更。需关注的行为变化包括：Pax 将 \`.clai/\` 路径、\`CLAI\_\*\` 环境变量和 \`pydantic\_clai2\_plugins\` 命名空间迁移为 \`.pax/\`、\`PAX\_\*\` 和 \`pax\_plugins\`；Pax 默认权限模式改为 \`auto\`；\`Coder\` 中默认启用 \`DetectLoops\`/\`WrapUpAtLimits\`。这些属于配置/行为变化，而非已确认的安全修复。

**「Action Required（建议操作/修复命令）」** No security patch or exact remediation command is provided in the source. Safest verified mitigation: review the v2.79.0 release notes before upgrading, update any Pax configs referencing \`.clai/\`, \`CLAI\_\*\`, or \`pydantic\_clai2\_plugins\` to the new \`.pax/\`, \`PAX\_\*\`, \`pax\_plugins\` names, and explicitly set the Pax permission mode if \`auto\` default is not desired. Pin to a prior version if these behavior changes are incompatible. / 原文未提供安全补丁或确切修复命令。最稳妥的已验证缓解措施：升级前审阅 v2.79.0 发布说明，将引用 \`.clai/\`、\`CLAI\_\*\` 或 \`pydantic\_clai2\_plugins\` 的 Pax 配置更新为新的 \`.pax/\`、\`PAX\_\*\`、\`pax\_plugins\` 名称，并在不希望使用 \`auto\` 默认权限模式时显式设置 Pax 权限模式。若这些行为变化不兼容，可固定到先前版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.79.0

**标签**: `#New-Feature`, `#pydantic-ai`, `#Agent-Framework`, `#SDK-Update`

---

<a id="item-ai-creator-6"></a>
### [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS as Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3) ⭐️ 6.0/10

rss · n8n Releases · 12月4日 08:22

**「Affected Component（受影响组件）」** n8n core and editor, release n8n@3.5.3 \(2026-12-04\), patch release following n8n@3.5.2. Affects AI Agent workflows \(agent approvals, tool guardrails\) and the editor expression engine \(QuickJS default\). / n8n 核心与编辑器，版本 n8n@3.5.3（2026-12-04），为 n8n@3.5.2 之后的补丁版本。涉及 AI Agent 工作流（Agent 审批、工具护栏）以及编辑器表达式引擎（QuickJS 默认）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or explicit breaking-change/migration note is included in the release. Notable behavioral changes: QuickJS becomes the default editor expression engine \(\#46342\), which may alter expression evaluation behavior for existing workflows; agent approvals are enabled from the instance flag \(\#46319\) and tool guardrails are gated behind the approvals module \(\#46249\), changing how agent tool execution is governed. AI-builder fixes also change validation behavior \(credential/prompt checks no longer block existing credentials and unchanged nodes; deprecated catalog models no longer block builds\). / 该版本未包含 CVE、安全公告或明确的破坏性变更/迁移说明。值得注意的行为变化：QuickJS 成为编辑器默认表达式引擎（\#46342），可能改变现有工作流的表达式求值行为；Agent 审批通过实例标志启用（\#46319），工具护栏被置于审批模块之后（\#46249），改变了 Agent 工具执行的管控方式。AI-builder 修复也改变了校验行为（凭据/提示检查不再阻断已有凭据和未变更节点；已弃用的目录模型不再阻断构建）。

**「Action Required（建议操作/修复命令）」** No exact upgrade or mitigation commands are provided in the source. Safest verified steps: review the 3.5.2...3.5.3 diff before upgrading; test existing workflows that rely on expression evaluation after the QuickJS default switch; confirm whether the instance flag for agent approvals and the approvals module gating match your intended agent tool permissions; pin to n8n@3.5.2 if regressions appear. / 原文未提供确切的升级或缓解命令。最稳妥的已验证步骤：升级前审阅 3.5.2...3.5.3 差异；在 QuickJS 默认切换后测试依赖表达式求值的现有工作流；确认 Agent 审批的实例标志与审批模块门控符合预期的 Agent 工具权限；若出现回归可固定到 n8n@3.5.2。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.5.3

**标签**: `#n8n`, `#New-Feature`, `#AI-Agent`, `#Guardrails`, `#QuickJS`

---

<a id="item-ai-creator-7"></a>
### [n8n 3.5.3: Agent Approvals, Tool Guardrails, and QuickJS Default Expression Engine / n8n 3.5.3：Agent 审批、工具护栏与 QuickJS 默认表达式引擎](https://github.com/n8n-io/n8n/releases/tag/beta) ⭐️ 6.0/10

rss · n8n Releases · 12月4日 08:21

**「Affected Component（受影响组件）」** n8n core and editor, version 3.5.3 \(released 2026-12-04\), compared against n8n@3.5.2. Affected areas include the AI agent approvals/guardrails module in core and the editor expression engine. / n8n core 与 editor，版本 3.5.3（2026-12-04 发布），对比基线为 n8n@3.5.2。受影响范围包括 core 中的 AI Agent 审批/护栏模块以及 editor 表达式引擎。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a patch release with no CVE, security advisory, or explicit breaking-change/migration note in the supplied content. Notable changes: agent approvals can be enabled from the instance flag \(\#46319\), tool guardrails are gated behind the approvals module \(\#46249\), and QuickJS becomes the editor&\#x27;s default expression engine \(\#46342\). The QuickJS default switch may change expression evaluation behavior for existing workflows, and the approvals/guardrails gating changes how agent tool execution is controlled. / 该补丁版本在提供的内容中没有 CVE、安全公告或明确的破坏性变更/迁移说明。值得注意的变更包括：可通过实例标志启用 Agent 审批（\#46319），工具护栏被置于审批模块之后（\#46249），QuickJS 成为 editor 的默认表达式引擎（\#46342）。QuickJS 默认切换可能改变现有工作流的表达式求值行为，审批/护栏门控则改变了 Agent 工具执行的控制方式。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.5.3 to receive the fixes and features. Before upgrading, review existing workflows that rely on expression evaluation, since QuickJS is now the editor default, and verify agent approval/guardrail configuration if you use AI agent tools. No exact CLI command is provided in the source; use your standard n8n upgrade procedure. / 升级至 n8n 3.5.3 以获取修复与新功能。升级前请检查依赖表达式求值的现有工作流（QuickJS 现为 editor 默认引擎），并在使用 AI Agent 工具时确认审批/护栏配置。原文未提供具体 CLI 命令，请使用常规 n8n 升级流程。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/beta \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/beta

**标签**: `#n8n`, `#New-Feature`, `#AI-Agent`, `#Expression-Engine`

---

<a id="item-ai-creator-8"></a>
### [n8n 3.4.4: QuickJS Becomes Default Editor Expression Engine, Tool Guardrails Gated Behind Approvals Module / n8n 3.4.4：QuickJS 成为编辑器默认表达式引擎，工具护栏被置于审批模块之后](https://github.com/n8n-io/n8n/releases/tag/stable) ⭐️ 5.5/10

rss · n8n Releases · 12月4日 08:20

**「Affected Component（受影响组件）」** n8n core and editor, version 3.4.4 \(patch release, 2026-12-04\), compared against n8n@3.4.3. Affected areas include the editor expression engine, the AI builder, the Azure Cosmos DB node, SSO project role claim handling, and core error transfer. / 受影响组件为 n8n 核心与编辑器，版本 3.4.4（补丁版本，2026-12-04），对比基线为 n8n@3.4.3。涉及范围包括编辑器表达式引擎、AI builder、Azure Cosmos DB 节点、SSO 项目角色声明处理以及核心错误传递逻辑。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Two behavior changes are notable. First, the editor now uses QuickJS as its default expression engine \(\#46343\), which can change how existing expressions evaluate in the editor. Second, tool guardrails are now gated behind the approvals module \(\#46250\), meaning AI tool safety controls may not be active unless the approvals module is enabled. No CVE or confirmed breaking change is stated in the release notes. / 有两项值得注意的行为变动。第一，编辑器现在默认使用 QuickJS 作为表达式引擎（\#46343），这可能改变现有表达式在编辑器中的求值方式。第二，工具护栏现被置于审批模块之后（\#46250），这意味着除非启用审批模块，AI 工具的安全控制可能不会生效。发布说明中未提及 CVE 或已确认的破坏性变更。

**「Action Required（建议操作/修复命令）」** Review expressions in existing workflows for behavior differences under the QuickJS default engine before upgrading to 3.4.4. If you rely on AI tool guardrails, verify that the approvals module is enabled after upgrading, since guardrails are now gated behind it. The source does not provide exact upgrade commands; follow your standard n8n upgrade procedure and test in a staging instance first. / 在升级至 3.4.4 之前，请检查现有工作流中的表达式在 QuickJS 默认引擎下是否存在行为差异。若依赖 AI 工具护栏，请在升级后确认审批模块已启用，因为护栏现被置于该模块之后。原文未提供具体升级命令；请遵循常规 n8n 升级流程，并先在预发布实例中测试。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/stable \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/stable

**标签**: `#n8n`, `#Release`, `#AI-Agent`, `#Guardrails`, `#QuickJS`

---

<a id="item-ai-creator-9"></a>
### [n8n 3.4.4: QuickJS Default Expression Engine &amp; Guardrails Gating / n8n 3.4.4：QuickJS 成为默认表达式引擎与工具护栏门控](https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4) ⭐️ 5.5/10

rss · n8n Releases · 12月4日 08:22

**「Affected Component（受影响组件）」** n8n core and editor, released as n8n@3.4.4 \(2026-12-04\), a patch release following n8n@3.4.3. Affected areas include the editor expression engine, the AI-builder, the approvals module / tool guardrails, the Azure Cosmos DB node, and core SSO and error-transfer handling.

n8n 核心与编辑器，发布版本为 n8n@3.4.4（2026-12-04），是继 n8n@3.4.3 之后的补丁版本。涉及范围包括编辑器表达式引擎、AI-builder、审批模块/工具护栏、Azure Cosmos DB 节点，以及核心的 SSO 与错误传递处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or explicit breaking-change/migration notes are present in the release. Two behavior changes are notable: QuickJS is now the default expression engine of the editor \(\#46343\), which changes how expressions are evaluated and may affect expressions relying on engine-specific behavior; and tool guardrails are now gated behind the approvals module \(\#46250\), which affects where AI tool safety controls are available. The AI-builder fixes also stop credential and agent prompt checks from blocking existing credentials and unchanged nodes \(\#46127\).

该版本未包含 CVE、安全公告或明确的破坏性变更/迁移说明。有两项值得注意的行为变更：QuickJS 现已成为编辑器默认表达式引擎（\#46343），这会改变表达式的求值方式，可能影响依赖特定引擎行为的表达式；工具护栏现被置于审批模块之后进行门控（\#46250），这会影响 AI 工具安全控制的可使用位置。AI-builder 的修复还使凭据与 agent 提示检查不再阻塞已有凭据和未变更节点（\#46127）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@3.4.4 to receive the listed fixes. Before upgrading, review expressions that may depend on the previous expression engine behavior, since QuickJS is now the default editor expression engine; if issues arise, test expressions in a staging instance first. Confirm that tool guardrail configuration is compatible with the approvals module gating. No exact CLI commands are provided in the source.

升级至 n8n@3.4.4 以获取所列修复。升级前，请审查可能依赖旧表达式引擎行为的表达式，因为 QuickJS 现已成为编辑器默认表达式引擎；如出现问题，请先在预发布实例中测试表达式。确认工具护栏配置与审批模块门控兼容。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.4.4

**标签**: `#n8n`, `#New-Feature`, `#AI-Agent`, `#Guardrails`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*