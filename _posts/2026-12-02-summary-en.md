---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-02 (EN)"
date: 2026-12-02
lang: en
---

> From 16 items, 7 important content pieces were selected

---

## Executive TL;DR / 核心摘要

OpenAI Agents SDK v1.0.0-alpha.3 is the top risk (7.5/10): it makes the compiled Codex engine the default root API and removes the `agents` alias, forcing migration to `openai_agents.classic`/`realtime`. Also notable: openai-agents-python v0.26.2 patches a tool-approval bypass where previously rejected tool calls could execute after approval-default changes, and n8n 2.50.5 fixes a workflow redaction policy issue while enabling self-healing by default.

OpenAI Agents SDK v1.0.0-alpha.3 是今日最高风险（7.5/10）：它将编译版 Codex 引擎设为默认根 API 并移除 `agents` 别名，需迁移至 `openai_agents.classic`/`realtime`。此外，openai-agents-python v0.26.2 修复了工具审批绕过漏洞（此前被拒绝的调用在审批默认值变更后可能执行），n8n 2.50.5 修复工作流脱敏策略问题并默认启用自愈功能。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [OpenAI Agents SDK v1.0.0-alpha.3: Codex Engine Becomes Default Root API, \`agents\` Alias Removed / OpenAI Agents SDK v1.0.0-alpha.3：Codex 引擎成为默认根 API，移除 \`agents\` 别名](#item-ai-creator-1) ⭐️ 7.5/10
2. [GoModel Open-Source AI Gateway: MCP Proxy, Guardrails, and LiteLLM Migration / GoModel 开源 AI 网关：MCP 代理、护栏与 LiteLLM 迁移](#item-ai-creator-2) ⭐️ 6.5/10
3. [openai-agents-python v0.26.2: Tool-Approval Bypass Fix / openai-agents-python v0.26.2：工具审批绕过修复](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 2.50.5: Self-Healing and Workflow Suggestions Enabled by Default / n8n 2.50.5：自愈与工作流建议默认启用](#item-ai-creator-4) ⭐️ 6.0/10
5. [Claude Code v2.1.334: Routine Release, No Security Advisories / Claude Code v2.1.334：常规版本，无安全公告](#item-ai-creator-5) ⭐️ 5.5/10
6. [LangGraph 1.2.25: Tool Event Streaming and Message ID Fixes / LangGraph 1.2.25：工具事件流式传输与消息 ID 修复](#item-ai-creator-6) ⭐️ 5.5/10
7. [n8n 2.50.6: Credential Resolution Fix, CLI NODE\_ENV Default, and 2.x npm Deprecation Notice / n8n 2.50.6：凭据解析修复、CLI NODE\_ENV 默认值变更与 2.x npm 弃用通知](#item-ai-creator-7) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.3: Codex Engine Becomes Default Root API, \`agents\` Alias Removed / OpenAI Agents SDK v1.0.0-alpha.3：Codex 引擎成为默认根 API，移除 \`agents\` 别名](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · Dec 2, 08:37

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, release v1.0.0-alpha.3 \(GitHub-only prerelease, not published to PyPI\). Affected: the root \`openai\_agents\` namespace and the removed \`agents\` alias/provider switch. Wheels target 64-bit CPython 3.10–3.14 on Linux x86-64/ARM64 \(glibc 2.28+\), macOS 11+ Apple Silicon, and Windows x64. / OpenAI Agents SDK for Python 的 v1.0.0-alpha.3 版本（仅 GitHub 预发布，未发布到 PyPI）。受影响范围：根命名空间 \`openai\_agents\` 以及被移除的 \`agents\` 别名/提供者切换。wheel 面向 64 位 CPython 3.10–3.14，覆盖 Linux x86-64/ARM64（glibc 2.28+）、macOS 11+ Apple Silicon 和 Windows x64。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** \`from openai\_agents import Agent, Runner\` now selects a compiled Codex engine \(the same agent loop as the Codex CLI\) instead of the prior Python implementation, and the \`agents\` alias/provider switch at the root is removed. Existing workflows must migrate to \`openai\_agents.classic\` \(Python loop, Voice, Python model adapters\) or \`openai\_agents.realtime\` \(speech-to-speech\). Code and saved conversations do not migrate automatically, and Codex agents return \`result.output\_text\` instead of Classic&\#x27;s \`result.final\_output\`. / \`from openai\_agents import Agent, Runner\` 现在选择编译后的 Codex 引擎（与 Codex CLI 相同的 agent 循环），而非此前的 Python 实现，且根部的 \`agents\` 别名/提供者切换已被移除。现有工作流必须迁移到 \`openai\_agents.classic\`（Python 循环、Voice、Python 模型适配器）或 \`openai\_agents.realtime\`（语音到语音）。代码和已保存的对话不会自动迁移，Codex agent 返回 \`result.output\_text\` 而非 Classic 的 \`result.final\_output\`。

**「Action Required（建议操作/修复命令）」** Pin the wheel by URL and SHA-256 digest; an unpinned install by distribution name can select v0. Example \(Linux x86-64\): \`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`. To keep the Python loop, change \`from agents import Agent, Runner\` to \`from openai\_agents.classic import Agent, Runner\`; move Realtime imports to \`openai\_agents.realtime\`; for Codex, import \`Agent\`/\`Runner\` from \`openai\_agents\` and Codex tools from \`openai\_agents.codex\`. Test in a separate environment and keep existing conversations on their original loop until compatibility is verified. / 通过 URL 和 SHA-256 摘要固定 wheel；按发行版名称进行未固定版本的安装可能会选择 v0。示例（Linux x86-64）：\`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`。如需保留 Python 循环，将 \`from agents import Agent, Runner\` 改为 \`from openai\_agents.classic import Agent, Runner\`；将 Realtime 导入移至 \`openai\_agents.realtime\`；使用 Codex 时，从 \`openai\_agents\` 导入 \`Agent\`/\`Runner\`，从 \`openai\_agents.codex\` 导入 Codex 工具。请在独立环境中测试，并在验证兼容性之前将现有对话保留在原始循环上。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3

**Tags**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#Codex`, `#SDK-Release`, `#Migration`

---

<a id="item-ai-creator-2"></a>
### [GoModel Open-Source AI Gateway: MCP Proxy, Guardrails, and LiteLLM Migration / GoModel 开源 AI 网关：MCP 代理、护栏与 LiteLLM 迁移](https://gomodel.enterpilot.io/) ⭐️ 6.5/10

hackernews · santiago-pl · Dec 1, 14:24 · [Discussion](https://news.ycombinator.com/item?id=50715415)

**「Affected Component（受影响组件）」** GoModel, an open-source AI gateway by ENTERPILOT, positioned as a LiteLLM alternative. Shipped capabilities include an MCP proxy, guardrails, a plugin system, Anthropic-compatible \(messages\) API, rate limits, a LiteLLM migration command, and 25+ new providers. No specific version numbers or affected version ranges are stated in the source. / ENTERPILOT 开发的开源 AI 网关 GoModel，定位为 LiteLLM 的替代方案。已发布能力包括 MCP 代理、护栏、插件系统、Anthropic 兼容（messages）API、速率限制、LiteLLM 迁移命令以及 25+ 个新提供商。原文未给出具体版本号或受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release, not a CVE or advisory; no vulnerability IDs, affected versions, or confirmed security defects are provided. The post cites external context—LiteLLM being compromised twice, PortkeyAI stopping open-source maintenance after acquisition by Palo Alto Networks, and TensorZero ceasing operations—as motivation, but these are the author&\#x27;s claims without advisory identifiers. The benchmark \(17x smaller image, 26x lower p50 gateway overhead, 23x lower memory vs LiteLLM\) and adoption figures \(145K+ Docker pulls, 45+ contributors\) are self-reported and not independently verified. / 这是一次功能发布，并非 CVE 或安全公告；原文未提供漏洞编号、受影响版本或已确认的安全缺陷。文中引用外部背景——LiteLLM 两次被入侵、PortkeyAI 被 Palo Alto Networks 收购后停止维护开源项目、TensorZero 停止运营——作为动机，但这些是作者的说法，没有公告编号。基准测试（镜像小 17 倍、网关 p50 开销低 26 倍、内存占用低 23 倍，对比 LiteLLM）与采用数据（145K+ Docker 拉取、45+ 贡献者）均为自报，未经独立验证。

**「Action Required（建议操作/修复命令）」** No exact upgrade or mitigation commands are provided in the source. Teams evaluating GoModel should review the GitHub repository and the reproducible benchmark before production use, treat the performance and adoption claims as self-reported, and validate the MCP proxy and guardrail configuration against their own threat model. If migrating from LiteLLM, use the documented LiteLLM migration command referenced in the post and verify behavior in a staging environment first. / 原文未提供确切的升级或缓解命令。评估 GoModel 的团队应在生产使用前查看 GitHub 仓库与可复现基准测试，将性能与采用数据视为自报，并依据自身威胁模型验证 MCP 代理与护栏配置。若从 LiteLLM 迁移，请使用文中提到的 LiteLLM 迁移命令，并先在预发布环境验证行为。

**「Source（原文链接）」** Original post / 原文链接：https://gomodel.enterpilot.io/ \| GitHub: https://github.com/ENTERPILOT/GoModel/ \| April thread: https://news.ycombinator.com/item?id=47849097 \| Benchmark: https://github.com/ENTERPILOT/ai-gateway-reproducible-benchm...

**Tags**: `#AI-Gateway`, `#MCP`, `#New-Feature`, `#Performance`, `#Open-Source`

---

<a id="item-ai-creator-3"></a>
### [openai-agents-python v0.26.2: Tool-Approval Bypass Fix / openai-agents-python v0.26.2：工具审批绕过修复](https://github.com/openai/openai-agents-python/releases/tag/v0.26.2) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · Dec 1, 18:47

**「Affected Component（受影响组件）」** The \`openai-agents-python\` SDK \(OpenAI Agents SDK for Python\), release v0.26.2, which is a patch release compatible with the 0.26.1 public API. The tool-approval bypass fix applies to versions prior to v0.26.2 where a previously rejected tool call could be executed after a change to the tool&\#x27;s approval default. / \`openai-agents-python\` SDK（OpenAI Agents SDK for Python）v0.26.2 版本，该补丁版本与 0.26.1 公共 API 兼容。工具审批绕过修复适用于 v0.26.2 之前的版本，在这些版本中，工具审批默认值变更后，先前被拒绝的工具调用可能被执行。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** A security-relevant bug allowed a previously rejected tool call to run after the tool&\#x27;s approval default was changed, effectively bypassing per-call approval decisions. This was disclosed via a public report and fixed in PR \#6293 \(commit f59a089\), which preserves per-call decisions when changing tool approval defaults. No CVE ID or severity rating is stated in the source. / 一个安全相关缺陷允许在工具审批默认值变更后执行先前被拒绝的工具调用，从而绕过逐次调用的审批决策。该问题通过公开报告披露，并在 PR \#6293（提交 f59a089）中修复，该修复在更改工具审批默认值时保留逐次调用决策。源中未提供 CVE ID 或严重性评级。

**「Action Required（建议操作/修复命令）」** Upgrade to openai-agents-python v0.26.2 or later to obtain the tool-approval fix. The source does not provide an exact CLI command; the safest verified mitigation is to pin the SDK to v0.26.2+ and review any workflows that change tool approval defaults at runtime. Note that v0.26.2 writes schema 1.26 checkpoints, and v0.26.1 rejects 1.26 checkpoints before execution, so upgrade readers first or route 1.26 checkpoints to compatible workers during rollout. / 升级至 openai-agents-python v0.26.2 或更高版本以获取工具审批修复。源中未提供确切的 CLI 命令；最安全的已验证缓解措施是将 SDK 固定到 v0.26.2+，并审查任何在运行时更改工具审批默认值的工作流。注意 v0.26.2 写入 schema 1.26 检查点，而 v0.26.1 在执行前拒绝 1.26 检查点，因此应先升级读取方或在推广期间将 1.26 检查点路由到兼容的工作进程。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.26.2 \| Original report: https://github.com/openai/openai-agents-python/issues/6072 \| Fix PR: https://github.com/openai/openai-agents-python/pull/6293 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.26.2

**Tags**: `#Security`, `#Tool-Approval`, `#Agent-SDK`, `#OpenAI`, `#Patch-Release`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.5: Self-Healing and Workflow Suggestions Enabled by Default / n8n 2.50.5：自愈与工作流建议默认启用](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5) ⭐️ 6.0/10

rss · n8n Releases · Dec 2, 06:31

**「Affected Component（受影响组件）」** n8n core, release 2.50.5 \(published 2026-11-30\), the patch following 2.50.4. Affects self-hosted and instance-level deployments running the n8n core package. / n8n 核心组件，版本 2.50.5（发布于 2026-11-30），为 2.50.4 之后的补丁版本。影响运行 n8n 核心包的自托管及实例级部署。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This patch contains one core bug fix that raises a pulled workflow&\#x27;s redaction policy to the instance floor, and one behavior change: workflow suggestions and self-healing are now enabled by default. The default-on self-healing/suggestion capability changes out-of-the-box behavior for existing instances, but the release notes list no CVE, no explicit breaking change, and no migration notes. / 该补丁包含一项核心缺陷修复：将拉取的工作流脱敏策略提升至实例下限；以及一项行为变更：工作流建议与自愈功能现默认启用。默认开启的自愈/建议能力会改变现有实例的开箱行为，但发布说明未列出 CVE、未标注显式破坏性变更，也未提供迁移说明。

**「Action Required（建议操作/修复命令）」** Review the default-on workflow suggestions and self-healing behavior before upgrading to 2.50.5, and disable it at the instance level if your environment requires explicit opt-in. If you rely on workflow redaction policies, verify that pulled workflows are raised to the instance floor after upgrade. No exact CLI command is provided in the source; pin to 2.50.4 if the new default behavior is unacceptable until you have validated it. / 升级至 2.50.5 前，请评估默认开启的工作流建议与自愈行为；若环境要求显式启用，请在实例级别关闭该功能。若依赖工作流脱敏策略，升级后请确认拉取的工作流已被提升至实例下限。原文未提供确切 CLI 命令；若无法接受新的默认行为，可在验证前先固定（pin）在 2.50.4。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5

**Tags**: `#n8n`, `#New-Feature`, `#Default-Config`, `#Bug-Fix`

---

<a id="item-ai-creator-5"></a>
### [Claude Code v2.1.334: Routine Release, No Security Advisories / Claude Code v2.1.334：常规版本，无安全公告](https://github.com/anthropics/claude-code/releases/tag/v2.1.334) ⭐️ 5.5/10

rss · Claude Code Releases · Dec 1, 22:12

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.334 \(published 2026-12-01\). The release touches the CLI core, the /model, /config, /code-review, /design-sync, /context, /ide, /memory, /stats, /export, /branch, /cd, /plugin and /compact commands, the gateway \(claude gateway\), the self-hosted runner and orchestrator, Code Mode, MCP server handling, Vim mode, and Windows Arm /desktop support. / 受影响组件：Claude Code CLI，版本 v2.1.334（发布于 2026-12-01）。本次发布涉及 CLI 核心，以及 /model、/config、/code-review、/design-sync、/context、/ide、/memory、/stats、/export、/branch、/cd、/plugin、/compact 等命令，还包括 gateway（claude gateway）、自托管 runner 与 orchestrator、Code Mode、MCP 服务器处理、Vim 模式以及 Windows Arm 的 /desktop 支持。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisories or breaking changes are reported in this release. The changes are incremental and backward compatible: new modelPricing keys \(cacheWrite5m, cacheWrite1h, longPrompt\) and gateway pricing.overrides keys \(cache\_write\_5m, cache\_write\_1h, long\_prompt\) are additive, and old keys still work. The remaining items are UX additions and bug fixes, including fixes for mTLS certificate handling, sandboxed git certificate checks on macOS, and MCP servers causing high CPU use or memory growth on reconnect. / 本次发布未报告任何安全公告或破坏性变更。变更均为增量且向后兼容：新增的 modelPricing 键（cacheWrite5m、cacheWrite1h、longPrompt）与 gateway 的 pricing.overrides 键（cache\_write\_5m、cache\_write\_1h、long\_prompt）均为新增项，旧键仍然可用。其余条目为 UX 新增与缺陷修复，包括对 mTLS 证书处理、macOS 沙箱内 git 证书校验，以及 MCP 服务器在重连时导致高 CPU 占用或内存增长的修复。

**「Action Required（建议操作/修复命令）」** No mandatory action is required for security reasons. Standard practice: upgrade to v2.1.334 to receive the listed bug fixes, or pin to your current version if you need to defer. If you use gateway pricing overrides, existing keys remain valid; new keys are optional. If you disabled the replayed-thinking probe, note that CLAUDE\_CODE\_DISABLE\_REPLAYED\_THINKING\_PROBE=1 remains available to turn off the new silent-resend behavior for gateways that rewrite API errors. / 无需因安全原因采取强制操作。常规做法：升级至 v2.1.334 以获取所列缺陷修复，或如需推迟则固定当前版本。若使用 gateway 的 pricing.overrides，现有键仍然有效，新键为可选项。若你已禁用重放思考探测，请注意 CLAUDE\_CODE\_DISABLE\_REPLAYED\_THINKING\_PROBE=1 仍可用于关闭针对会重写 API 错误的 gateway 的新静默重发行为。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.334 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.334

**Tags**: `#Claude-Code`, `#Release`, `#Bug-Fix`, `#New-Feature`

---

<a id="item-ai-creator-6"></a>
### [LangGraph 1.2.25: Tool Event Streaming and Message ID Fixes / LangGraph 1.2.25：工具事件流式传输与消息 ID 修复](https://github.com/langchain-ai/langgraph/releases/tag/1.2.25) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 1, 15:43

**「Affected Component（受影响组件）」** The Python package \`langgraph\` \(LangGraph\), patch release 1.2.25, which follows 1.2.24. The changes affect \`add\_messages\` writes, \`StateGraph\` input message IDs, and the \`stream\_mode=&quot;tools&quot;\` streaming path, including the public \`StreamMode\` type. / Python 包 \`langgraph\`（LangGraph）补丁版本 1.2.25，基于 1.2.24。变更涉及 \`add\_messages\` 写入、\`StateGraph\` 输入消息 ID，以及 \`stream\_mode=&quot;tools&quot;\` 流式传输路径，包括公开的 \`StreamMode\` 类型。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security vulnerability or breaking change is indicated in the release notes. The release contains bug fixes: message IDs are now assigned to \`add\_messages\` writes and \`StateGraph\` input messages before they are saved, and tool events stream live when \`stream\_mode=&quot;tools&quot;\` is used alone. It also adds \`&quot;tools&quot;\` to the public \`StreamMode\` type and renames the \`\_\_root\_\_\` channel via a \`ROOT\` constant. / 发布说明未指出安全漏洞或破坏性变更。本次发布包含缺陷修复：在保存之前为 \`add\_messages\` 写入和 \`StateGraph\` 输入消息分配消息 ID；单独使用 \`stream\_mode=&quot;tools&quot;\` 时工具事件可实时流式传输。同时将 \`&quot;tools&quot;\` 加入公开的 \`StreamMode\` 类型，并通过 \`ROOT\` 常量重命名 \`\_\_root\_\_\` 通道。

**「Action Required（建议操作/修复命令）」** Upgrade to 1.2.25 to pick up the streaming and message-ID fixes, e.g. \`pip install -U langgraph==1.2.25\`. If you depend on the previous behavior of \`stream\_mode=&quot;tools&quot;\` or on message IDs being assigned at save time, test your streaming and message-handling paths after upgrading. No specific mitigation command is provided in the source. / 升级至 1.2.25 以获取流式传输与消息 ID 修复，例如 \`pip install -U langgraph==1.2.25\`。若依赖 \`stream\_mode=&quot;tools&quot;\` 的旧行为或依赖保存时才分配消息 ID 的行为，请在升级后测试流式传输与消息处理路径。原文未提供具体缓解命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.2.25 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.2.25

**Tags**: `#LangGraph`, `#Release`, `#Bug-Fix`, `#Streaming`

---

<a id="item-ai-creator-7"></a>
### [n8n 2.50.6: Credential Resolution Fix, CLI NODE\_ENV Default, and 2.x npm Deprecation Notice / n8n 2.50.6：凭据解析修复、CLI NODE\_ENV 默认值变更与 2.x npm 弃用通知](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.6) ⭐️ 5.5/10

rss · n8n Releases · Dec 2, 08:21

**「Affected Component（受影响组件）」** n8n core, released as version 2.50.6 \(2026-12-02\), the patch following 2.50.5. Affects the core credential resolution logic and the CLI&\#x27;s NODE\_ENV handling, and applies to the entire 2.x release line via an npm deprecation notice. / n8n 核心，发布版本为 2.50.6（2026-12-02），是 2.50.5 之后的补丁版本。涉及核心凭据解析逻辑与 CLI 的 NODE\_ENV 处理，并通过 npm 弃用通知覆盖整个 2.x 发布线。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Two core bug fixes: display value types are now checked when resolving active credentials \(\#45873\), and the CLI now defaults NODE\_ENV to production \(\#45867\). The NODE\_ENV default is a behavior change that can alter runtime behavior for deployments that previously relied on an unset or non-production value. Additionally, an npm deprecation notice is added to the 2.x release line \(\#45887\), signaling an ecosystem transition. No CVE, RCE, sandbox escape, or credential-leak vulnerability is identified in the source. / 两项核心缺陷修复：解析活动凭据时现在会检查显示值类型（\#45873），CLI 现在将 NODE\_ENV 默认设为 production（\#45867）。NODE\_ENV 默认值属于行为变更，可能影响此前依赖未设置或非 production 值的部署运行行为。此外，2.x 发布线新增 npm 弃用通知（\#45887），表明生态正在迁移。原文未指出任何 CVE、RCE、沙箱逃逸或凭据泄露漏洞。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.6 to receive both core fixes. Before upgrading, review deployments that depend on NODE\_ENV being unset or non-production, since the CLI now defaults it to production, and set NODE\_ENV explicitly where a different value is required. Note the 2.x npm deprecation notice when planning future upgrades. The source provides no exact CLI commands, so no commands are reproduced here. / 升级至 n8n 2.50.6 以获取两项核心修复。升级前请检查依赖 NODE\_ENV 未设置或非 production 值的部署，因为 CLI 现在默认将其设为 production；如需其他值，请显式设置 NODE\_ENV。规划后续升级时请注意 2.x 的 npm 弃用通知。原文未提供具体 CLI 命令，故此处不复制任何命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.6 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.6

**Tags**: `#n8n`, `#Bug-Fix`, `#Deprecation`, `#Config-Change`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*