---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-12 (ZH)"
date: 2026-12-12
lang: zh
---

> 从 6 条内容中筛选出 5 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top AI agent risks center on breaking changes and deprecations rather than active exploits: LangGraph 1.3.3 deprecates v3 event streaming and langgraph-sdk 0.4.17 deprecates client.threads.stream(), requiring teams to update integrations. Claude Code v2.1.346 and pydantic-ai v2.81.0 add sandboxing, path protection, and telemetry controls that teams should track for behavior changes.

今日主要风险集中在破坏性变更与弃用而非实际攻击：LangGraph 1.3.3 弃用 v3 事件流，langgraph-sdk 0.4.17 弃用 client.threads.stream()，团队需更新集成。Claude Code v2.1.346 与 pydantic-ai v2.81.0 新增沙箱、路径保护与遥测控制，需关注其行为变化。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Claude Code v2.1.346: Sandbox, OpenTelemetry and Behavior Changes / Claude Code v2.1.346：沙箱、OpenTelemetry 与行为变更](#item-ai-creator-1) ⭐️ 6.5/10
2. [LangGraph 1.3.3: v3 Event Streaming Deprecated / LangGraph 1.3.3：v3 事件流式传输被弃用](#item-ai-creator-2) ⭐️ 6.5/10
3. [crewAI 1.15.52: Feature Release Without Security Advisories / crewAI 1.15.52：无安全公告的功能版本发布](#item-ai-creator-3) ⭐️ 6.5/10
4. [pydantic-ai v2.81.0: New Sandbox and Security Controls / pydantic-ai v2.81.0：新增沙箱与安全控制](#item-ai-creator-4) ⭐️ 6.5/10
5. [langgraph-sdk 0.4.17: client.threads.stream\(\) Deprecation / langgraph-sdk 0.4.17：client.threads.stream\(\) 弃用](#item-ai-creator-5) ⭐️ 6.0/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.346: Sandbox, OpenTelemetry and Behavior Changes / Claude Code v2.1.346：沙箱、OpenTelemetry 与行为变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) ⭐️ 6.5/10

rss · Claude Code Releases · 12月11日 19:54

**「Affected Component（受影响组件）」** Claude Code CLI, Agent SDK, VS Code extension, and self-hosted runner at release v2.1.346 \(published 2026-12-11\). Affected areas include the macOS/Linux sandbox, OpenTelemetry span emission, \`claude mcp get\` output, \`claude -p\` exit codes, and background MCP tool result handling. / 受影响组件为 Claude Code CLI、Agent SDK、VS Code 扩展及自托管 runner 的 v2.1.346 版本（发布于 2026-12-11）。涉及 macOS/Linux 沙箱、OpenTelemetry span 输出、\`claude mcp get\` 输出、\`claude -p\` 退出码以及后台 MCP 工具结果处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release is not a CVE or high-risk vulnerability, but it contains behavior changes with security and observability impact: the Linux sandbox now starts the system \`bwrap\` and \`socat\` even if other binaries come first on \`PATH\` \(marked breaking\), the macOS/Linux sandbox keeps Claude Code&\#x27;s own program read-only, \`claude mcp get\` now redacts secret header and environment values as \`\[REDACTED\]\`, and failed turns in OpenTelemetry spans now carry status error, which can affect dashboards and alerts. Additionally, \`cc\_entrypoint\` is added to \`metadata.user\_id\` in gateway requests unless \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\` is set. / 本版本并非 CVE 或高危漏洞，但包含具有安全与可观测性影响的行为变更：Linux 沙箱现在会启动系统的 \`bwrap\` 和 \`socat\`，即使 \`PATH\` 中其他二进制排在前面（标记为破坏性）；macOS/Linux 沙箱将 Claude Code 自身程序保持为只读；\`claude mcp get\` 现在将秘密 header 和环境变量值脱敏为 \`\[REDACTED\]\`；OpenTelemetry span 中失败的轮次现在标记为 error 状态，可能影响仪表盘和告警。此外，网关请求的 \`metadata.user\_id\` 中新增 \`cc\_entrypoint\`，除非设置 \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\`。

**「Action Required（建议操作/修复命令）」** Review dashboards and alerts that count OpenTelemetry error status, since failed turns now report error. If your project installs Claude Code or the Agent SDK, run \`npm ci\` or update that package outside the sandbox because the sandbox now keeps Claude Code&\#x27;s own program read-only. Scripts parsing \`claude mcp get\` output must handle \`\[REDACTED\]\` values. Set \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\` to omit \`cc\_entrypoint\` from \`metadata.user\_id\`. On Linux, use managed \`sandbox.bwrapPath\` and \`sandbox.socatPath\` if you need non-system binaries. / 请检查统计 OpenTelemetry error 状态的仪表盘和告警，因为失败轮次现在报告 error。若项目安装了 Claude Code 或 Agent SDK，请在沙箱外运行 \`npm ci\` 或更新该包，因为沙箱现在将 Claude Code 自身程序保持为只读。解析 \`claude mcp get\` 输出的脚本需处理 \`\[REDACTED\]\` 值。设置 \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\` 可从 \`metadata.user\_id\` 中省略 \`cc\_entrypoint\`。在 Linux 上，如需非系统二进制，可使用受管理的 \`sandbox.bwrapPath\` 和 \`sandbox.socatPath\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.346 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.346

**标签**: `#Claude-Code`, `#New-Feature`, `#Observability`, `#MCP`, `#Reliability`

---

<a id="item-ai-creator-2"></a>
### [LangGraph 1.3.3: v3 Event Streaming Deprecated / LangGraph 1.3.3：v3 事件流式传输被弃用](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3) ⭐️ 6.5/10

rss · LangGraph Releases · 12月12日 00:30

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.3 \(changes since 1.3.2\). The CLI in-memory extra now requires langgraph-api &gt;= 0.20.1. / LangGraph Python 包 1.3.3 版本（相对 1.3.2 的变更）。CLI 的 inmem extra 现在要求 langgraph-api &gt;= 0.20.1。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** LangGraph 1.3.3 deprecates v3 event streaming \(PR \#10137\), an API change that teams consuming v3 event streams should track. It also ships reliability fixes: two runs on one TranscriptChannel thread can now both finish \(\#10109\), an async run stops once one of its saves has failed \(\#10139\), and only finalized AIMessages are projected into run.messages \(\#9226\). No CVE or hard removal is documented in the release notes. / LangGraph 1.3.3 弃用了 v3 事件流式传输（PR \#10137），使用 v3 事件流的团队需关注此 API 变更。该版本还包含可靠性修复：同一 TranscriptChannel 线程上的两个 run 现在都能完成（\#10109）；异步 run 在某个 save 失败后会停止（\#10139）；仅将已 finalize 的 AIMessage 投影到 run.messages（\#9226）。发布说明中未记录 CVE 或硬性移除。

**「Action Required（建议操作/修复命令）」** Review code paths that consume v3 event streaming and plan migration away from the deprecated API. If using the CLI inmem extra, ensure langgraph-api is pinned to &gt;= 0.20.1. Upgrade with: pip install langgraph==1.3.3 / 检查使用 v3 事件流式传输的代码路径，并规划从已弃用 API 迁移。若使用 CLI 的 inmem extra，请确保 langgraph-api 固定为 &gt;= 0.20.1。升级命令：pip install langgraph==1.3.3

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.3 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.3

**标签**: `#LangGraph`, `#Deprecation`, `#Breaking-Change`, `#Reliability`, `#SDK`

---

<a id="item-ai-creator-3"></a>
### [crewAI 1.15.52: Feature Release Without Security Advisories / crewAI 1.15.52：无安全公告的功能版本发布](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52) ⭐️ 6.5/10

rss · crewAI Releases · 12月11日 18:52

**「Affected Component（受影响组件）」** crewAI agent framework, release 1.15.52 \(published 2026-12-11\). Affects users of JevDecisionTool, conversational agents/agent projects, flow-state CLI and inspection, hosted tool search, and the serper/brave/serply/tavily search provider integrations. / crewAI 智能体框架 1.15.52 版本（发布于 2026-12-11）。涉及 JevDecisionTool、对话式智能体/智能体项目、flow 状态 CLI 与检查、托管工具搜索，以及 serper/brave/serply/tavily 搜索提供商集成。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list no CVEs, security advisories, or explicit breaking changes or migration notes. Notable behavior changes include conversational agents and agent projects graduating from experimental status, and search provider base URLs \(serper, brave, serply, tavily\) now being read from the environment, which changes configuration resolution. Bug fixes touch security-relevant paths such as streamed Responses function call hardening, HTML meta charset handling in URLReadTool, and non-UTF-8 eval config handling, but no vulnerability is disclosed. / 发布说明未列出任何 CVE、安全公告或明确的破坏性变更/迁移说明。值得注意的行为变化包括：对话式智能体与智能体项目从实验性状态转正，以及搜索提供商基础 URL（serper、brave、serply、tavily）改为从环境变量读取，从而改变配置解析方式。缺陷修复涉及与安全相关的路径，如流式 Responses 函数调用加固、URLReadTool 中的 HTML meta charset 处理、非 UTF-8 评估配置处理，但未披露具体漏洞。

**「Action Required（建议操作/修复命令）」** No patch command is specified in the source. Safest verified mitigation: review the release notes before upgrading, pin crewAI to 1.15.52 \(or hold the prior version\) if you depend on experimental conversational agent behavior, and audit environment variables for search provider base URLs to ensure they point to trusted endpoints. / 原文未给出具体修复命令。最稳妥的已验证缓解措施：升级前审阅发布说明；若依赖实验性对话式智能体行为，可将 crewAI 固定到 1.15.52（或暂留旧版本）；并审计搜索提供商基础 URL 的环境变量，确保指向可信端点。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.52 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.52

**标签**: `#crewAI`, `#New-Feature`, `#Agent-Framework`, `#CLI`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [pydantic-ai v2.81.0: New Sandbox and Security Controls / pydantic-ai v2.81.0：新增沙箱与安全控制](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · 12月11日 18:51

**「Affected Component（受影响组件）」** pydantic-ai v2.81.0 \(released 2026-12-11\), including the pydantic\_ai\_harness package and the Pax agent. New additions include BedrockAgentCoreSandbox, workspace.untrusted\_paths, protected\_paths on harness Permissions, ReportToolErrors, and a disabled browser built-in backed by PlaywrightBrowser. / pydantic-ai v2.81.0（2026-12-11 发布），包含 pydantic\_ai\_harness 包与 Pax agent。新增内容包括 BedrockAgentCoreSandbox、workspace.untrusted\_paths、harness Permissions 上的 protected\_paths、ReportToolErrors，以及由 PlaywrightBrowser 支持、默认禁用的 browser 内置功能。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release documents no CVE, breaking change, or migration requirement. It adds security-relevant controls: workspace.untrusted\_paths removes authority from vendored code and git submodules in a trusted Pax folder; protected\_paths makes the agent ask before changing Pax&\#x27;s own settings outside /permissions full; and CDPBrowser/PlaywrightBrowser connections are routed through a proxy that applies the private-address block. Under block\_high\_risk, a run now fails when semantic detection cannot classify a result. / 本版本未记录 CVE、破坏性变更或迁移要求。它新增了与安全相关的控制：workspace.untrusted\_paths 在受信任的 Pax 文件夹中取消 vendored 代码和 git 子模块的权限；protected\_paths 使 agent 在 /permissions full 之外修改 Pax 自身设置前先询问；CDPBrowser/PlaywrightBrowser 连接通过应用私有地址拦截的代理路由。在 block\_high\_risk 下，当语义检测无法对结果分类时，运行现在会失败。

**「Action Required（建议操作/修复命令）」** Upgrade to pydantic-ai v2.81.0 to obtain these controls. Review and adopt workspace.untrusted\_paths for trusted Pax folders containing vendored code or submodules, and configure protected\_paths on harness Permissions. Note that clai is deprecated in favor of Pax. No exact CLI commands are provided in the source. / 升级至 pydantic-ai v2.81.0 以获取这些控制。对于包含 vendored 代码或子模块的受信任 Pax 文件夹，审查并启用 workspace.untrusted\_paths，并在 harness Permissions 上配置 protected\_paths。注意 clai 已弃用，建议改用 Pax。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0

**标签**: `#pydantic-ai`, `#New-Feature`, `#Sandbox`, `#Security-Controls`, `#Agent-Framework`

---

<a id="item-ai-creator-5"></a>
### [langgraph-sdk 0.4.17: client.threads.stream\(\) Deprecation / langgraph-sdk 0.4.17：client.threads.stream\(\) 弃用](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17) ⭐️ 6.0/10

rss · LangGraph Releases · 12月12日 00:27

**「Affected Component（受影响组件）」** LangGraph Python SDK \(langgraph-sdk\) version 0.4.17, released as the successor to sdk==0.4.16. The release also references langgraph 1.3.3 and a langsmith dependency bump to 0.16.12. / LangGraph Python SDK（langgraph-sdk）0.4.17 版本，为 sdk==0.4.16 的后续版本。该发布同时涉及 langgraph 1.3.3 以及将 langsmith 依赖升级至 0.16.12。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The Python SDK deprecates client.threads.stream\(\) \(PR \#10138\), signaling a future API removal that will require migration for callers relying on this method. The release also bumps langsmith to 0.16.12 to drop orjson from the locks, a dependency change that may affect environments pinning orjson transitively. No CVE, credential leak, sandbox escape, or RCE is described in the source. / 该 Python SDK 弃用了 client.threads.stream\(\)（PR \#10138），表明该 API 未来将被移除，依赖此方法的调用方需要迁移。该发布还将 langsmith 升级至 0.16.12，以从锁文件中移除 orjson，这一依赖变动可能影响间接锁定 orjson 的环境。原文未描述任何 CVE、凭据泄露、沙箱逃逸或 RCE。

**「Action Required（建议操作/修复命令）」** Review code paths calling client.threads.stream\(\) and plan migration away from the deprecated method before removal; test against langgraph-sdk 0.4.17. Verify whether your environment depends on orjson transitively via langsmith and adjust pins accordingly. The source provides no exact CLI commands, so pin or upgrade via your package manager as appropriate. / 检查调用 client.threads.stream\(\) 的代码路径，并在移除前规划迁移；针对 langgraph-sdk 0.4.17 进行测试。确认环境是否通过 langsmith 间接依赖 orjson，并相应调整版本锁定。原文未提供具体 CLI 命令，请按需通过包管理器锁定或升级版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17

**标签**: `#LangGraph`, `#SDK`, `#Deprecation`, `#Breaking-Change`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*