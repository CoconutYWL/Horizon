---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-01 (EN)"
date: 2026-12-01
lang: en
---

> From 10 items, 5 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.333 significantly expands its mod/plugin API surface (session control, streaming HTTP, UI render sites, OpenTelemetry export), raising new attack-surface and data-exposure concerns for agent tooling. n8n 2.50.5 enables self-healing workflow suggestions by default and fixes a redaction policy flaw, while n8n 3.4.1 hardens outbound request guards and adds MCP schema caching and execution-data size limits. LangGraph 1.2.25 patches message id assignment and tool event streaming, and practitioner reports highlight MCP server process and RAM overhead when scaling to agent teams.

Claude Code v2.1.333 大幅扩展 mod/plugin API（会话控制、流式 HTTP、UI 渲染点、OpenTelemetry 导出），为 Agent 工具链带来新的攻击面与数据暴露风险。n8n 2.50.5 默认启用自愈式工作流建议并修复脱敏策略缺陷，n8n 3.4.1 强化出站请求防护并新增 MCP schema 缓存与执行数据大小限制。LangGraph 1.2.25 修复消息 ID 分配与工具事件流，实践者反馈扩展为 Agent 团队时 MCP 服务进程与内存开销突出。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Claude Code v2.1.333: REVIEW.md Reviews, Per-Agent Workflow Cancellation, Expanded Mod/Plugin API / Claude Code v2.1.333：REVIEW.md 代码审查、单 Agent 工作流取消、扩展的 Mod/Plugin API](#item-ai-creator-1) ⭐️ 6.5/10
2. [n8n 2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](#item-ai-creator-2) ⭐️ 6.0/10
3. [n8n 3.4.1 Stable: MCP Schema Caching, Execution-Data Limits, Outbound Guard Hardening / n8n 3.4.1 稳定版：MCP Schema 缓存、执行数据限制、出站请求防护加固](#item-ai-creator-3) ⭐️ 6.0/10
4. [Claude Code Multi-Agent Orchestration: MCP Server Process and RAM Overhead / Claude Code 多智能体编排：MCP 服务器进程与内存开销](#item-ai-creator-4) ⭐️ 5.5/10
5. [LangGraph 1.2.25: Patch Release Fixes Message ID Assignment and Tool Event Streaming / LangGraph 1.2.25：补丁版本修复消息 ID 分配与工具事件流式传输](#item-ai-creator-5) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.333: REVIEW.md Reviews, Per-Agent Workflow Cancellation, Expanded Mod/Plugin API / Claude Code v2.1.333：REVIEW.md 代码审查、单 Agent 工作流取消、扩展的 Mod/Plugin API](https://github.com/anthropics/claude-code/releases/tag/v2.1.333) ⭐️ 6.5/10

rss · Claude Code Releases · Nov 30, 22:30

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.333 \(published 2026-11-30\). Affects the /code-review command, workflow agent control, the mod/plugin API surface \($.session, $.http, $.ui, $.fs, $.store, $.model, $.process, $.state, $.prompt, $.command, $.tool, $.agent\), the claude plugin validate tooling, and OpenTelemetry plugin event export. / Claude Code CLI，版本 v2.1.333（发布于 2026-11-30）。涉及 /code-review 命令、工作流 Agent 控制、mod/plugin API 接口（$.session、$.http、$.ui、$.fs、$.store、$.model、$.process、$.state、$.prompt、$.command、$.tool、$.agent）、claude plugin validate 工具以及 OpenTelemetry 插件事件导出。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes contain no CVE, security advisory, or explicitly flagged breaking change. However, several API-surface changes can break existing mods: next.origin on a mod&\#x27;s own $ calls now includes pluginId and isOfficial, so mod tests that compare that origin exactly need the new fields; existing \* and session.\* hooks will start receiving the new session.load and session.state events; and new capabilities \(session.load resume/clear/branch/rewind with veto, $.http.stream, $.fs write/remove/rename/copy, $.process terminal/sandbox options, ui.key key interception, OpenTelemetry plugin\_event export\) materially widen what a plugin can do and observe, so plugin trust and permission scoping deserve review. / 发布说明中未包含 CVE、安全公告或明确标注的破坏性变更。但若干 API 接口变动可能破坏现有 mod：mod 自身 $ 调用上的 next.origin 现在包含 pluginId 和 isOfficial，精确比较该 origin 的 mod 测试需要适配新字段；现有的 \* 和 session.\* 钩子将开始接收新的 session.load 与 session.state 事件；同时新增能力（带否决权的 session.load 恢复/清空/分支/回退、$.http.stream、$.fs 写入/删除/重命名/复制、$.process 的 terminal/sandbox 选项、ui.key 按键拦截、OpenTelemetry plugin\_event 导出）显著扩大了插件可执行与可观测的范围，因此应重新审视插件信任与权限边界。

**「Action Required（建议操作/修复命令）」** No exact upgrade command is given in the source. Safest verified steps: review the v2.1.333 release notes before upgrading; update mod tests that compare next.origin exactly to account for pluginId and isOfficial; audit hooks on \* or session.\* for handling of the new session.load and session.state events; review plugins that use new $.fs, $.process, $.http.stream, ui.key, or OpenTelemetry export capabilities and restrict plugin permissions accordingly; use claude plugin validate \(including --json\) to inspect registered names and Runs before enabling plugins. / 原文未给出确切的升级命令。最稳妥的已验证步骤：升级前先阅读 v2.1.333 发布说明；更新精确比较 next.origin 的 mod 测试以适配 pluginId 与 isOfficial；审查 \* 或 session.\* 钩子对新 session.load 与 session.state 事件的处理；审查使用新增 $.fs、$.process、$.http.stream、ui.key 或 OpenTelemetry 导出能力的插件并相应收紧插件权限；启用插件前使用 claude plugin validate（含 --json）检查已注册名称与 Runs。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.333 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.333

**Tags**: `#Claude-Code`, `#New-Feature`, `#Plugin-API`, `#SDK-Update`, `#Observability`

---

<a id="item-ai-creator-2"></a>
### [n8n 2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5) ⭐️ 6.0/10

rss · n8n Releases · Nov 30, 17:03

**「Affected Component（受影响组件）」** n8n core, release 2.50.5 \(2026-11-30\), patch release following 2.50.4. Affects the core workflow suggestion/self-healing capability and the core pulled-workflow redaction policy. / n8n 核心组件，版本 2.50.5（2026-11-30），为 2.50.4 之后的补丁版本。涉及核心的工作流建议/自愈能力，以及核心的拉取工作流脱敏策略。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a patch release with no CVE or breaking-change evidence in the source. Two notable changes: workflow suggestions and self-healing are now enabled by default in core \(\#45796\), which changes default agent behavior without explicit opt-in; and a core fix raises a pulled workflow&\#x27;s redaction policy to the instance floor \(\#45685\), tightening redaction handling for pulled workflows. / 该版本为补丁发布，来源中无 CVE 或破坏性变更证据。两项值得注意的变动：工作流建议与自愈功能现已在核心中默认启用（\#45796），在未显式开启的情况下改变了默认代理行为；另一项核心修复将拉取工作流的脱敏策略提升至实例下限（\#45685），收紧了拉取工作流的脱敏处理。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.5 to obtain the redaction policy fix. Because workflow suggestions and self-healing are now on by default, review instance settings after upgrading and disable these features if your environment requires explicit opt-in. No exact CLI command is provided in the source. / 升级至 n8n 2.50.5 以获取脱敏策略修复。由于工作流建议与自愈功能现已默认开启，升级后请检查实例设置，若环境要求显式开启，请关闭这些功能。来源中未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5

**Tags**: `#n8n`, `#New-Feature`, `#Core`, `#Self-Healing`, `#Release`

---

<a id="item-ai-creator-3"></a>
### [n8n 3.4.1 Stable: MCP Schema Caching, Execution-Data Limits, Outbound Guard Hardening / n8n 3.4.1 稳定版：MCP Schema 缓存、执行数据限制、出站请求防护加固](https://github.com/n8n-io/n8n/releases/tag/stable) ⭐️ 6.0/10

rss · n8n Releases · Dec 1, 08:59

**「Affected Component（受影响组件）」** n8n core \(release 3.4.1, dated 2026-11-26, compared against n8n@2.50.0\), including the MCP Server Trigger Node, the MCP get\_workflow\_execution path, the outbound request guard, the ai-builder/agent runtime, and the Custom Endpoint Chat Model Node. / n8n 核心（3.4.1 版本，发布日期 2026-11-26，对比基线 n8n@2.50.0），涉及 MCP Server Trigger 节点、MCP get\_workflow\_execution 路径、出站请求防护、ai-builder/Agent 运行时以及 Custom Endpoint Chat Model 节点。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a bug-fix release with no CVE or declared breaking change. Security-relevant items: the default blocked IP ranges for the outbound request guard are expanded \(\#38912\), execution data size limits are now applied in MCP get\_workflow\_execution \(\#45097\), and credential values are removed from a gateway&\#x27;s response in the Custom Endpoint Chat Model Node \(\#44964\). Agent/MCP reliability fixes include caching MCP tool schemas instead of rebuilding them per request \(\#44702\), cancelling tool calls of a failed agent run \(\#44881\), and passing downstream MCP tool errors to clients \(\#45043\). / 这是一个缺陷修复版本，未包含 CVE 或明确声明的破坏性变更。与安全相关的改动包括：扩大出站请求防护的默认封禁 IP 段（\#38912）、在 MCP get\_workflow\_execution 中应用执行数据大小限制（\#45097）、在 Custom Endpoint Chat Model 节点中从网关响应里移除凭据值（\#44964）。Agent/MCP 可靠性修复包括：缓存 MCP 工具 schema 而非每次请求重建（\#44702）、取消失败 Agent 运行的工具调用（\#44881）、将下游 MCP 工具错误传递给客户端（\#45043）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.4.1 to pick up the outbound request guard and MCP execution-data limit changes. The source does not provide exact upgrade commands; use your standard n8n upgrade path \(e.g., update the n8n package/image to 3.4.1\) and verify that any custom outbound allowlists still work with the expanded default blocked IP ranges. If you cannot upgrade immediately, review MCP get\_workflow\_execution exposure and outbound request guard configuration manually. / 升级到 n8n 3.4.1 以获取出站请求防护与 MCP 执行数据限制的改动。原文未提供确切的升级命令；请使用常规 n8n 升级方式（例如将 n8n 包/镜像更新至 3.4.1），并验证自定义出站白名单在扩大后的默认封禁 IP 段下仍可正常工作。若无法立即升级，请手动审查 MCP get\_workflow\_execution 的暴露面与出站请求防护配置。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/stable \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/stable

**Tags**: `#n8n`, `#MCP`, `#Performance`, `#Security-Hardening`, `#AI-Agent`

---

<a id="item-ai-creator-4"></a>
### [Claude Code Multi-Agent Orchestration: MCP Server Process and RAM Overhead / Claude Code 多智能体编排：MCP 服务器进程与内存开销](https://rjcorwin.github.io/blog/from-one-claude-code-session-to-a-team-of-agents.html) ⭐️ 5.5/10

hackernews · staticvar · Dec 1, 02:30 · [Discussion](https://news.ycombinator.com/item?id=50710011)

**「Affected Component（受影响组件）」** Claude Code sessions used in multi-agent orchestration setups, specifically the MCP servers spawned per session. The item does not name a specific package version, SDK release, or MCP server implementation; it describes practitioner experience running multiple concurrent Claude Code sessions, each spawning its own MCP servers. / 受影响组件为用于多智能体编排场景的 Claude Code 会话，尤其是每个会话各自启动的 MCP 服务器。原文未指明具体包版本、SDK 发布版本或 MCP 服务器实现，仅描述同时运行多个 Claude Code 会话、每个会话各自启动 MCP 服务器的实践经验。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, advisory, or breaking change is reported. The item documents operational risk: per-session MCP server processes accumulate under multi-agent orchestration. One commenter reports 9 Claude Code sessions on a 16 GB MacBook producing over a hundred Node.js processes and roughly 8 GB of RAM, compounded by agents running tests concurrently in several sessions. / 原文未报告任何 CVE、安全公告或破坏性变更。该文记录的是运维风险：在多智能体编排下，每个会话的 MCP 服务器进程会不断累积。一位评论者称，在 16 GB 内存的 MacBook 上运行 9 个 Claude Code 会话，产生了超过一百个 Node.js 进程、占用约 8 GB 内存，且多个会话中的智能体同时运行测试，进一步加剧了资源压力。

**「Action Required（建议操作/修复命令）」** No exact commands or patches are provided in the source. Verified mitigations from the described experience: limit the number of concurrent Claude Code sessions per machine, reduce or share MCP servers across sessions where possible, and avoid running test suites simultaneously in multiple sessions to control process and RAM pressure. / 原文未提供具体命令或补丁。基于所述经验的可行缓解措施：限制单机并发 Claude Code 会话数量，尽可能减少或在会话间共享 MCP 服务器，并避免在多个会话中同时运行测试套件，以控制进程数与内存压力。

**「Source（原文链接）」** Original Post / 原文链接：https://rjcorwin.github.io/blog/from-one-claude-code-session-to-a-team-of-agents.html

**Tags**: `#Claude-Code`, `#MCP`, `#Multi-Agent`, `#Orchestration`, `#Ecosystem`

---

<a id="item-ai-creator-5"></a>
### [LangGraph 1.2.25: Patch Release Fixes Message ID Assignment and Tool Event Streaming / LangGraph 1.2.25：补丁版本修复消息 ID 分配与工具事件流式传输](https://github.com/langchain-ai/langgraph/releases/tag/1.2.25) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 1, 15:43

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.2.25 \(patch release; changes since 1.2.24\). / LangGraph Python 包，版本 1.2.25（补丁版本；相对 1.2.24 的变更）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory, CVE, or breaking change is identified in this release. It contains bug fixes: message ids are now assigned to add\_messages writes and StateGraph input messages before they are saved, tool events stream live with stream\_mode=&quot;tools&quot; alone, and &quot;tools&quot; is added to the public StreamMode type; remaining items are a refactor naming the \_\_root\_\_ channel with a ROOT constant and a dependency bump. / 本版本未发现安全公告、CVE 或破坏性变更。其内容为缺陷修复：add\_messages 写入和 StateGraph 输入消息在保存前即分配消息 ID；仅使用 stream\_mode=&quot;tools&quot; 即可实时流式传输工具事件；并将 &quot;tools&quot; 加入公开的 StreamMode 类型；其余为使用 ROOT 常量命名 \_\_root\_\_ 通道的重构以及依赖升级。

**「Action Required（建议操作/修复命令）」** No security-driven action is required. Teams relying on the fixed behaviors \(message id assignment before save, live tool event streaming via stream\_mode=&quot;tools&quot;, or the public StreamMode type including &quot;tools&quot;\) should upgrade to 1.2.25; otherwise pinning to the current version remains acceptable. The source does not provide an exact upgrade command. / 无需因安全原因采取操作。依赖已修复行为的团队（保存前分配消息 ID、通过 stream\_mode=&quot;tools&quot; 实时流式传输工具事件，或包含 &quot;tools&quot; 的公开 StreamMode 类型）应升级至 1.2.25；否则继续固定当前版本亦可。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.2.25 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.2.25

**Tags**: `#LangGraph`, `#Release`, `#Streaming`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*