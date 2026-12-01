---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-01 (ZH)"
date: 2026-12-01
lang: zh
---

> 从 10 条内容中筛选出 5 条重要资讯。

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.333 significantly expands its mod/plugin API surface (session control, streaming HTTP, UI render sites, OpenTelemetry export), raising new attack-surface and data-exposure concerns for agent tooling. n8n 2.50.5 enables self-healing workflow suggestions by default and fixes a redaction policy flaw, while n8n 3.4.1 hardens outbound request guards and adds MCP schema caching and execution-data size limits. LangGraph 1.2.25 patches message id assignment and tool event streaming, and practitioner reports highlight MCP server process and RAM overhead when scaling to agent teams.

Claude Code v2.1.333 大幅扩展 mod/plugin API（会话控制、流式 HTTP、UI 渲染点、OpenTelemetry 导出），为 Agent 工具链带来新的攻击面与数据暴露风险。n8n 2.50.5 默认启用自愈式工作流建议并修复脱敏策略缺陷，n8n 3.4.1 强化出站请求防护并新增 MCP schema 缓存与执行数据大小限制。LangGraph 1.2.25 修复消息 ID 分配与工具事件流，实践者反馈扩展为 Agent 团队时 MCP 服务进程与内存开销突出。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Claude Code v2.1.333: Major Mod/Plugin API Expansion and REVIEW.md Support / Claude Code v2.1.333：Mod/插件 API 大幅扩展与 REVIEW.md 支持](#item-ai-creator-1) ⭐️ 6.5/10
2. [n8n 2.50.5: Workflow Suggestions &amp; Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](#item-ai-creator-2) ⭐️ 6.0/10
3. [n8n 3.4.1 Stable: MCP Schema Caching, Execution-Data Limits, Outbound Guard Hardening / n8n 3.4.1 稳定版：MCP Schema 缓存、执行数据大小限制、出站请求防护加固](#item-ai-creator-3) ⭐️ 6.0/10
4. [From One Claude Code Session to a Team of Agents: MCP Process and RAM Overhead / 从单个 Claude Code 会话到多智能体团队：MCP 进程与内存开销](#item-ai-creator-4) ⭐️ 5.5/10
5. [LangGraph 1.2.25 Patch Release: Message ID Assignment and Tool Event Streaming Fixes / LangGraph 1.2.25 补丁版本：消息 ID 分配与工具事件流式传输修复](#item-ai-creator-5) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.333: Major Mod/Plugin API Expansion and REVIEW.md Support / Claude Code v2.1.333：Mod/插件 API 大幅扩展与 REVIEW.md 支持](https://github.com/anthropics/claude-code/releases/tag/v2.1.333) ⭐️ 6.5/10

rss · Claude Code Releases · 11月30日 22:30

**「Affected Component（受影响组件）」** Claude Code CLI v2.1.333 \(release tag v2.1.333\), including the mod/plugin API surface, the \`/code-review\` command, \`claude plugin validate\`, \`/plugin\`, and the OpenTelemetry plugin event export. / Claude Code CLI v2.1.333（发布标签 v2.1.333），涉及 mod/插件 API 接口、\`/code-review\` 命令、\`claude plugin validate\`、\`/plugin\` 以及 OpenTelemetry 插件事件导出。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes contain no CVE, security advisory, or explicitly declared breaking change. However, the release substantially expands the mod/plugin API surface: mods gain \`$.session.load\` \(resume, clear, branch, rewind\), \`$.http.stream\`, \`$.process\` with \`terminal\` and \`sandbox\` options, \`$.fs.write\`/\`remove\`/\`rename\`/\`copy\` with compare-and-set, \`$.model.stream\`, \`$.ui.render\`, and OpenTelemetry event export as \`claude\_code.plugin\_event\`. One documented compatibility note: \`next.origin\` on a mod&\#x27;s own \`$\` calls now includes \`pluginId\` \(and \`isOfficial\` where applicable\), so mod tests that compare that origin exactly need the new fields. / 发布说明中未包含 CVE、安全公告或明确声明的破坏性变更。但本次发布大幅扩展了 mod/插件 API 接口：mod 获得 \`$.session.load\`（恢复、清空、分支、回退）、\`$.http.stream\`、带 \`terminal\` 与 \`sandbox\` 选项的 \`$.process\`、带比较并设置（compare-and-set）的 \`$.fs.write\`/\`remove\`/\`rename\`/\`copy\`、\`$.model.stream\`、\`$.ui.render\`，以及以 \`claude\_code.plugin\_event\` 形式导出 OpenTelemetry 事件。一处已记录的兼容性说明：mod 自身 \`$\` 调用上的 \`next.origin\` 现在包含 \`pluginId\`（在适用时还包含 \`isOfficial\`），因此对该 origin 做精确比较的 mod 测试需要适配新字段。

**「Action Required（建议操作/修复命令）」** No security patch or mitigation command is specified in the source. Recommended verified steps: review the expanded mod/plugin API permissions \(session control, filesystem writes, process/sandbox options, HTTP streaming, OpenTelemetry export\) before enabling third-party mods; update mod tests that compare \`next.origin\` exactly to account for the new \`pluginId\` and \`isOfficial\` fields; and run \`claude plugin validate\` \(optionally with \`--json\`\) to inspect the new \`Runs\` list and registered names. / 原文未给出安全补丁或缓解命令。建议的已验证操作：在启用第三方 mod 前，审查扩展后的 mod/插件 API 权限（会话控制、文件系统写入、进程/沙箱选项、HTTP 流式传输、OpenTelemetry 导出）；更新对 \`next.origin\` 做精确比较的 mod 测试以适配新增的 \`pluginId\` 与 \`isOfficial\` 字段；运行 \`claude plugin validate\`（可选加 \`--json\`）以查看新增的 \`Runs\` 列表与已注册名称。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.333 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.333

**标签**: `#Claude-Code`, `#New-Feature`, `#Plugin-API`, `#SDK-Update`, `#Observability`

---

<a id="item-ai-creator-2"></a>
### [n8n 2.50.5: Workflow Suggestions &amp; Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5) ⭐️ 6.0/10

rss · n8n Releases · 11月30日 17:03

**「Affected Component（受影响组件）」** n8n core, release 2.50.5 \(2026-11-30\), patch release following 2.50.4. Affects the core workflow suggestion and self-healing capability and the core pulled-workflow redaction policy. / n8n 核心组件，版本 2.50.5（2026-11-30），为 2.50.4 之后的补丁版本。涉及核心的工作流建议与自愈能力，以及核心的拉取工作流脱敏策略。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release enables workflow suggestions and self-healing by default in core \(\#45796\), a capability change that alters default agent behavior without an explicit opt-in. It also fixes a core issue by raising a pulled workflow&\#x27;s redaction policy to the instance floor \(\#45685\), tightening redaction of pulled workflows. No CVE or breaking API/schema change is documented in the source. / 本版本在核心中默认启用工作流建议与自愈功能（\#45796），该能力变更会在未显式开启的情况下改变默认的 Agent 行为。同时修复了一个核心问题，将拉取工作流的脱敏策略提升至实例下限（\#45685），收紧了对拉取工作流的脱敏处理。原文未记录 CVE 或破坏性 API/Schema 变更。

**「Action Required（建议操作/修复命令）」** Review the new default-on workflow suggestions and self-healing behavior before upgrading, and confirm it matches your instance&\#x27;s automation and permission expectations; if not desired, verify whether it can be disabled in your deployment. Validate that the raised redaction policy for pulled workflows does not break existing workflow imports. Upgrade to 2.50.5 to receive the redaction fix. No exact CLI command is provided in the source. / 升级前请评估新默认启用的工作流建议与自愈行为，确认其符合实例的自动化与权限预期；若不希望启用，请核实部署中是否可将其关闭。验证提升后的拉取工作流脱敏策略不会破坏现有工作流导入。升级至 2.50.5 以获得脱敏修复。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5

**标签**: `#n8n`, `#New-Feature`, `#Core`, `#Self-Healing`, `#Release`

---

<a id="item-ai-creator-3"></a>
### [n8n 3.4.1 Stable: MCP Schema Caching, Execution-Data Limits, Outbound Guard Hardening / n8n 3.4.1 稳定版：MCP Schema 缓存、执行数据大小限制、出站请求防护加固](https://github.com/n8n-io/n8n/releases/tag/stable) ⭐️ 6.0/10

rss · n8n Releases · 12月1日 08:59

**「Affected Component（受影响组件）」** n8n \(self-hosted workflow automation platform\) stable release 3.4.1, dated 2026-11-26, compared against n8n@2.50.0. Relevant surfaces: the MCP Server Trigger Node, MCP get\_workflow\_execution tool, the core MCP tool-schema layer, the outbound request guard, and the ai-builder / agent runtime \(OpenRouter reasoning effort, agent tool-call cancellation\). / n8n（自托管工作流自动化平台）稳定版 3.4.1，发布日期 2026-11-26，对比基线为 n8n@2.50.0。相关组件包括：MCP Server Trigger 节点、MCP get\_workflow\_execution 工具、核心 MCP 工具 Schema 层、出站请求防护（outbound request guard），以及 ai-builder / Agent 运行时（OpenRouter reasoning effort、Agent 工具调用取消）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a bug-fix release with no CVE or declared breaking change. Security-relevant items: the default blocked IP ranges for the outbound request guard are expanded \(\#38912\), and the Custom Endpoint Chat Model Node no longer returns credential values in a gateway&\#x27;s response \(\#44964\). MCP/agent-relevant items: MCP tool schemas are now cached instead of rebuilt per request \(\#44702\), execution data size limits are applied in MCP get\_workflow\_execution \(\#45097\), downstream MCP tool errors are passed to clients \(\#45043\), and tool calls of a failed agent run are cancelled \(\#44881\). / 本次为缺陷修复版本，未包含 CVE，也未声明破坏性变更。与安全相关的改动：扩大出站请求防护的默认封禁 IP 段（\#38912）；Custom Endpoint Chat Model 节点不再在网关响应中返回凭据值（\#44964）。与 MCP/Agent 相关的改动：MCP 工具 Schema 改为缓存，不再每次请求重建（\#44702）；在 MCP get\_workflow\_execution 中应用执行数据大小限制（\#45097）；将下游 MCP 工具错误传递给客户端（\#45043）；取消失败 Agent 运行的工具调用（\#44881）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.4.1 to obtain these fixes; the source does not provide an exact upgrade command, so follow your existing deployment method \(e.g., container image tag or package manager\) and pin to 3.4.1. After upgrading, verify that MCP clients receive downstream tool errors as expected and that workflows relying on outbound requests to previously allowed IP ranges still function under the expanded blocklist. / 升级至 n8n 3.4.1 以获取上述修复；原文未提供具体升级命令，请沿用现有部署方式（如容器镜像标签或包管理器）并固定到 3.4.1。升级后请验证 MCP 客户端能按预期收到下游工具错误，并确认依赖访问此前允许 IP 段的出站请求工作流在扩大后的封禁列表下仍可正常运行。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/stable \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/stable

**标签**: `#n8n`, `#MCP`, `#Performance`, `#Security-Hardening`, `#AI-Agent`

---

<a id="item-ai-creator-4"></a>
### [From One Claude Code Session to a Team of Agents: MCP Process and RAM Overhead / 从单个 Claude Code 会话到多智能体团队：MCP 进程与内存开销](https://rjcorwin.github.io/blog/from-one-claude-code-session-to-a-team-of-agents.html) ⭐️ 5.5/10

hackernews · staticvar · 12月1日 02:30 · [社区讨论](https://news.ycombinator.com/item?id=50710011)

**「Affected Component（受影响组件）」** Claude Code sessions and the MCP servers each session spawns, as described in a practitioner blog post and Hacker News discussion. No specific package version, SDK release, or MCP server implementation is named in the supplied material. / 受影响组件为 Claude Code 会话及其每个会话所启动的 MCP 服务器，来源为一篇实践者博客文章及 Hacker News 讨论。所提供材料中未指明具体软件包版本、SDK 发布版本或 MCP 服务器实现。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is not a CVE, advisory, or breaking change; it is an ecosystem experience report on scaling from one Claude Code session to orchestrated multi-agent teams. The concrete operational risk reported is resource exhaustion: one commenter states that 9 concurrent Claude Code sessions on a 16 GB MacBook each run their own MCP servers, producing over a hundred Node.js processes and roughly 8 GB of RAM, while agents also ran tests in several sessions simultaneously. / 这不是 CVE、安全公告或破坏性变更，而是一份关于从单个 Claude Code 会话扩展到编排式多智能体团队的生态经验报告。所报告的具体运行风险是资源耗尽：一位评论者称，在 16 GB 内存的 MacBook 上同时运行 9 个 Claude Code 会话，每个会话各自运行 MCP 服务器，产生了超过一百个 Node.js 进程、约 8 GB 内存占用，同时多个会话中的智能体还在并行运行测试。

**「Action Required（建议操作/修复命令）」** No exact commands or patches are provided in the source. The safest verified mitigations implied by the reported experience are to limit the number of concurrent Claude Code sessions per machine, account for per-session MCP server process and RAM overhead when planning capacity, and avoid running heavy test suites in multiple sessions simultaneously. / 来源中未提供确切命令或补丁。根据所报告的经验，最稳妥且可验证的缓解措施是：限制单台机器上并发 Claude Code 会话的数量，在规划容量时计入每个会话的 MCP 服务器进程与内存开销，并避免在多个会话中同时运行重型测试套件。

**「Source（原文链接）」** Original Post / 原文链接：https://rjcorwin.github.io/blog/from-one-claude-code-session-to-a-team-of-agents.html

**标签**: `#Claude-Code`, `#MCP`, `#Multi-Agent`, `#Orchestration`, `#Ecosystem`

---

<a id="item-ai-creator-5"></a>
### [LangGraph 1.2.25 Patch Release: Message ID Assignment and Tool Event Streaming Fixes / LangGraph 1.2.25 补丁版本：消息 ID 分配与工具事件流式传输修复](https://github.com/langchain-ai/langgraph/releases/tag/1.2.25) ⭐️ 5.5/10

rss · LangGraph Releases · 12月1日 15:43

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.2.25 \(patch release; changes since 1.2.24\). / LangGraph Python 包，版本 1.2.25（补丁版本；变更基于 1.2.24）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a routine patch release with no security advisory, CVE, or breaking change identified in the source. It fixes message id assignment for add\_messages writes and StateGraph input messages before saving, enables live tool event streaming with stream\_mode=&quot;tools&quot; alone, and adds &quot;tools&quot; to the public StreamMode type. / 这是一个常规补丁版本，源内容中未提及安全公告、CVE 或破坏性变更。该版本修复了 add\_messages 写入及 StateGraph 输入消息在保存前的消息 ID 分配问题，使仅使用 stream\_mode=&quot;tools&quot; 即可实时流式传输工具事件，并将 &quot;tools&quot; 加入公开的 StreamMode 类型。

**「Action Required（建议操作/修复命令）」** Upgrade to 1.2.25 if you rely on message id assignment or tool event streaming via stream\_mode=&quot;tools&quot;. No exact CLI command is provided in the source; use your standard package upgrade process \(e.g., update the pinned langgraph version to 1.2.25\). / 若依赖消息 ID 分配或通过 stream\_mode=&quot;tools&quot; 进行工具事件流式传输，建议升级至 1.2.25。源内容未提供具体 CLI 命令；请使用常规包升级流程（例如将锁定的 langgraph 版本更新为 1.2.25）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.2.25 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.2.25

**标签**: `#LangGraph`, `#Release`, `#Streaming`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*