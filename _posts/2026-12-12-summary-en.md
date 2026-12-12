---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-12 (EN)"
date: 2026-12-12
lang: en
---

> From 6 items, 5 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Today's top AI agent risks center on breaking changes and deprecations rather than active exploits: LangGraph 1.3.3 deprecates v3 event streaming and langgraph-sdk 0.4.17 deprecates client.threads.stream(), requiring teams to update integrations. Claude Code v2.1.346 and pydantic-ai v2.81.0 add sandboxing, path protection, and telemetry controls that teams should track for behavior changes.

今日主要风险集中在破坏性变更与弃用而非实际攻击：LangGraph 1.3.3 弃用 v3 事件流，langgraph-sdk 0.4.17 弃用 client.threads.stream()，团队需更新集成。Claude Code v2.1.346 与 pydantic-ai v2.81.0 新增沙箱、路径保护与遥测控制，需关注其行为变化。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Claude Code v2.1.346: Sandbox, OpenTelemetry, and MCP Behavior Changes / Claude Code v2.1.346：沙箱、OpenTelemetry 与 MCP 行为变更](#item-ai-creator-1) ⭐️ 6.5/10
2. [LangGraph 1.3.3: v3 Event Streaming Deprecated / LangGraph 1.3.3：v3 事件流式传输弃用](#item-ai-creator-2) ⭐️ 6.5/10
3. [crewAI 1.15.52: Feature Release with No Security Advisories / crewAI 1.15.52：功能发布，无安全公告](#item-ai-creator-3) ⭐️ 6.5/10
4. [pydantic-ai v2.81.0: New Sandbox, Untrusted Path Controls, and Tool Error Reporting / pydantic-ai v2.81.0：新增沙箱、不可信路径控制与工具错误上报](#item-ai-creator-4) ⭐️ 6.5/10
5. [langgraph-sdk 0.4.17: client.threads.stream\(\) Deprecated / langgraph-sdk 0.4.17：client.threads.stream\(\) 已弃用](#item-ai-creator-5) ⭐️ 6.0/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.346: Sandbox, OpenTelemetry, and MCP Behavior Changes / Claude Code v2.1.346：沙箱、OpenTelemetry 与 MCP 行为变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.346) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 11, 19:54

**「Affected Component（受影响组件）」** Claude Code CLI, Agent SDK, VS Code extension, and self-hosted runner at release v2.1.346. The release also touches MCP server tool-list refresh behavior and sandbox configuration on macOS and Linux. / Claude Code CLI、Agent SDK、VS Code 扩展及自托管 runner 的 v2.1.346 版本。该版本还涉及 MCP 服务器工具列表刷新行为以及 macOS 和 Linux 上的沙箱配置。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Linux sandbox behavior is marked breaking: the sandbox now starts the system&\#x27;s \`bwrap\` and \`socat\` even if other binaries come first on \`PATH\`; managed \`sandbox.bwrapPath\` and \`sandbox.socatPath\` can select alternatives. The macOS/Linux sandbox now keeps Claude Code&\#x27;s own program read-only, so projects that install Claude Code or the Agent SDK must run \`npm ci\` or update that package outside the sandbox. Telemetry changes affect monitoring: failed turns now have OpenTelemetry status error, \`error.type\`, request settings, and tool names are added to spans, and \`cc\_entrypoint\` is added to \`metadata.user\_id\` unless \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\` is set. / Linux 沙箱行为被标记为破坏性变更：即使 \`PATH\` 中其他二进制排在前面，沙箱现在也会启动系统的 \`bwrap\` 和 \`socat\`；可通过受管理的 \`sandbox.bwrapPath\` 和 \`sandbox.socatPath\` 选择其他路径。macOS/Linux 沙箱现在将 Claude Code 自身程序保持为只读，因此安装了 Claude Code 或 Agent SDK 的项目必须在沙箱外运行 \`npm ci\` 或更新该包。遥测变更影响监控：失败轮次现在具有 OpenTelemetry 状态 error，span 中新增 \`error.type\`、请求设置和工具名称，并且除非设置 \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\`，否则 \`cc\_entrypoint\` 会被加入 \`metadata.user\_id\`。

**「Action Required（建议操作/修复命令）」** Review dashboards and alerts that count OpenTelemetry error status, since failed turns are now marked as error. If you rely on custom \`bwrap\`/\`socat\` binaries on \`PATH\`, set managed \`sandbox.bwrapPath\` and \`sandbox.socatPath\`. If your project installs Claude Code or the Agent SDK, run \`npm ci\` or update that package outside the sandbox. To omit \`cc\_entrypoint\` from \`metadata.user\_id\`, set \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\`. To keep system prompts out of OpenTelemetry spans, leave \`OTEL\_LOG\_SYSTEM\_PROMPTS\` off \(default\). / 请检查统计 OpenTelemetry error 状态的仪表盘和告警，因为失败轮次现在会被标记为 error。如果依赖 \`PATH\` 中的自定义 \`bwrap\`/\`socat\` 二进制，请设置受管理的 \`sandbox.bwrapPath\` 和 \`sandbox.socatPath\`。如果项目安装了 Claude Code 或 Agent SDK，请在沙箱外运行 \`npm ci\` 或更新该包。若要从 \`metadata.user\_id\` 中省略 \`cc\_entrypoint\`，请设置 \`CLAUDE\_CODE\_ATTRIBUTION\_HEADER=0\`。若要不将系统提示写入 OpenTelemetry span，请保持 \`OTEL\_LOG\_SYSTEM\_PROMPTS\` 关闭（默认）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.346 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.346

**Tags**: `#Claude-Code`, `#New-Feature`, `#Observability`, `#MCP`, `#Reliability`

---

<a id="item-ai-creator-2"></a>
### [LangGraph 1.3.3: v3 Event Streaming Deprecated / LangGraph 1.3.3：v3 事件流式传输弃用](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3) ⭐️ 6.5/10

rss · LangGraph Releases · Dec 12, 00:30

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.3 \(changes since 1.3.2\). The CLI inmem extra now requires langgraph-api &gt;= 0.20.1. / LangGraph Python 包 1.3.3 版本（相对 1.3.2 的变更）。CLI 的 inmem extra 现在要求 langgraph-api &gt;= 0.20.1。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** LangGraph 1.3.3 deprecates v3 event streaming \(PR \#10137\), an API change that teams consuming v3 event streams should track; no hard removal is documented in this release. It also ships reliability fixes: async runs now stop once a save has failed \(\#10139\), two runs on one TranscriptChannel thread can both finish \(\#10109\), and only finalized AIMessages are projected into run.messages \(\#9226\). No CVE or security vulnerability is documented in the source. / LangGraph 1.3.3 弃用 v3 事件流式传输（PR \#10137），使用 v3 事件流的团队需关注该 API 变更；本次发布未记录硬性移除。同时包含可靠性修复：异步运行在保存失败后即停止（\#10139）、同一 TranscriptChannel 线程上的两个运行均可完成（\#10109）、仅将已定稿的 AIMessage 投影到 run.messages（\#9226）。原文未记录任何 CVE 或安全漏洞。

**「Action Required（建议操作/修复命令）」** Review any code consuming v3 event streaming and plan migration away from the deprecated API. If using the CLI inmem extra, ensure langgraph-api &gt;= 0.20.1 is installed to satisfy the new dependency floor. Pin langgraph==1.3.3 if you need these reliability fixes. / 检查所有使用 v3 事件流式传输的代码，并规划从已弃用 API 迁移。若使用 CLI 的 inmem extra，请确保安装 langgraph-api &gt;= 0.20.1 以满足新的依赖下限。如需这些可靠性修复，可固定 langgraph==1.3.3。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.3 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.3

**Tags**: `#LangGraph`, `#Deprecation`, `#Breaking-Change`, `#Reliability`, `#SDK`

---

<a id="item-ai-creator-3"></a>
### [crewAI 1.15.52: Feature Release with No Security Advisories / crewAI 1.15.52：功能发布，无安全公告](https://github.com/crewAIInc/crewAI/releases/tag/1.15.52) ⭐️ 6.5/10

rss · crewAI Releases · Dec 11, 18:52

**「Affected Component（受影响组件）」** crewAI agent framework, release 1.15.52 \(Python package \`crewai\`\). The release notes do not state a specific affected version range beyond this tag. / crewAI 智能体框架 1.15.52 版本（Python 包 \`crewai\`）。发布说明未给出该标签之外的具体受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list no CVEs, security advisories, or explicit breaking changes or migration notes. Notable changes include graduating conversational agents and agent projects from experimental status, adding native async execution to JevDecisionTool, adding a \`crewai flow states\` CLI command and read-only inspection of persisted flow states, adding hosted tool search with async tool execution on Responses, and reading base URLs for serper, brave, serply, and tavily from the environment. Bug fixes include hardening streamed Responses function calls and honoring an HTML page&\#x27;s meta charset in URLReadTool. / 发布说明未列出任何 CVE、安全公告或明确的破坏性变更/迁移说明。值得注意的变更包括：会话式智能体与智能体项目从实验性状态毕业、JevDecisionTool 新增原生异步执行、新增 \`crewai flow states\` CLI 命令及对持久化流程状态的只读检查、在 Responses 上新增托管工具搜索与异步工具执行，以及从环境变量读取 serper、brave、serply、tavily 的基础 URL。缺陷修复包括加固流式 Responses 函数调用，以及在 URLReadTool 中遵循 HTML 页面的 meta charset。

**「Action Required（建议操作/修复命令）」** No security patch or migration command is specified in the source. Teams adopting this release should review the graduated conversational agent/project APIs and the new environment-based base URL configuration for search providers before upgrading, and pin the version if stability is required. / 原文未指定安全补丁或迁移命令。采用此版本的团队应在升级前审查已毕业的会话式智能体/项目 API 以及新的基于环境变量的搜索提供商基础 URL 配置；如需稳定性，请固定版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.52 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.52

**Tags**: `#crewAI`, `#New-Feature`, `#Agent-Framework`, `#CLI`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [pydantic-ai v2.81.0: New Sandbox, Untrusted Path Controls, and Tool Error Reporting / pydantic-ai v2.81.0：新增沙箱、不可信路径控制与工具错误上报](https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · Dec 11, 18:51

**「Affected Component（受影响组件）」** pydantic-ai \(Python package\) release v2.81.0, published 2026-12-11. Affected surface includes the Pax agent/harness, the Workspace facade and its backends \(LocalWorkspace, ModalSandbox, Daytona, boxd\), the new BedrockAgentCoreSandbox, CDPBrowser/PlaywrightBrowser, FileSystem/Shell/Coder capabilities, and pydantic\_ai\_harness exports. / pydantic-ai（Python 包）v2.81.0 版本，发布于 2026-12-11。涉及范围包括 Pax agent/harness、Workspace 门面及其后端（LocalWorkspace、ModalSandbox、Daytona、boxd）、新增的 BedrockAgentCoreSandbox、CDPBrowser/PlaywrightBrowser、FileSystem/Shell/Coder 能力，以及 pydantic\_ai\_harness 的导出项。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release; the source documents no CVE, no breaking change, and no migration requirement. Security-relevant additions include \`workspace.untrusted\_paths\` \(vendored code and git submodules get no authority in a trusted Pax folder\), \`protected\_paths\` on harness \`Permissions\` \(agent must ask before changing Pax&\#x27;s own settings outside \`/permissions full\`\), routing CDPBrowser and launched PlaywrightBrowser connections through a proxy that applies the private-address block, and failing the run when semantic detection cannot classify a result under \`block\_high\_risk\`. Note that \`clai\` is deprecated in favour of Pax, and \`CompactionPart.encrypted\_content\` is promoted out of \`provider\_details\` with a new \`CompactionPart.kind\` field, which may affect code reading those structures. / 本次为功能版本，原文未记录任何 CVE、破坏性变更或迁移要求。与安全相关的改动包括：\`workspace.untrusted\_paths\`（在受信任的 Pax 目录中，vendored 代码与 git 子模块不获得权限）、harness \`Permissions\` 上的 \`protected\_paths\`（在 \`/permissions full\` 之外，agent 修改 Pax 自身设置前必须先询问）、将 CDPBrowser 与启动的 PlaywrightBrowser 连接经由应用私有地址拦截的代理路由，以及在 \`block\_high\_risk\` 下语义检测无法分类结果时使运行失败。另需注意：\`clai\` 已被弃用并由 Pax 取代；\`CompactionPart.encrypted\_content\` 从 \`provider\_details\` 中提升出来，并新增 \`CompactionPart.kind\` 字段，可能影响读取这些结构的代码。

**「Action Required（建议操作/修复命令）」** No patch or migration command is specified in the source. Safest verified steps: review the release notes before upgrading, pin to v2.81.0 \(or hold your current version\) if you depend on \`clai\` or on \`CompactionPart.encrypted\_content\` living inside \`provider\_details\`, and audit any code that reads those structures. If you adopt the new controls, explicitly configure \`workspace.untrusted\_paths\` and \`protected\_paths\` for your Pax deployments. / 原文未给出补丁或迁移命令。最稳妥的已验证做法：升级前先阅读发布说明；若依赖 \`clai\` 或依赖 \`CompactionPart.encrypted\_content\` 位于 \`provider\_details\` 内，请固定到 v2.81.0（或暂留当前版本），并审查读取这些结构的代码。若采用新增控制项，请为你的 Pax 部署显式配置 \`workspace.untrusted\_paths\` 与 \`protected\_paths\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.81.0

**Tags**: `#pydantic-ai`, `#New-Feature`, `#Sandbox`, `#Security-Controls`, `#Agent-Framework`

---

<a id="item-ai-creator-5"></a>
### [langgraph-sdk 0.4.17: client.threads.stream\(\) Deprecated / langgraph-sdk 0.4.17：client.threads.stream\(\) 已弃用](https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17) ⭐️ 6.0/10

rss · LangGraph Releases · Dec 12, 00:27

**「Affected Component（受影响组件）」** The Python package \`langgraph-sdk\` version 0.4.17 \(released as \`sdk==0.4.17\`\), which is part of the LangGraph repository. The change affects users of the Python SDK client, specifically the \`client.threads.stream\(\)\` method. The release also bumps the \`langsmith\` dependency to 0.16.12 to drop \`orjson\` from the locks. / Python 包 \`langgraph-sdk\` 版本 0.4.17（发布标签为 \`sdk==0.4.17\`），属于 LangGraph 仓库。此变更影响 Python SDK 客户端用户，特别是 \`client.threads.stream\(\)\` 方法。该版本还将 \`langsmith\` 依赖升级至 0.16.12，以从锁文件中移除 \`orjson\`。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release deprecates \`client.threads.stream\(\)\` in the Python SDK, signaling that the method will be removed in a future version and requiring users to migrate to an alternative streaming API. The dependency bump to \`langsmith\` 0.16.12 removes \`orjson\` from the lock files, which may affect environments that relied on \`orjson\` being installed transitively. No security vulnerability or CVE is associated with this release. / 此版本弃用了 Python SDK 中的 \`client.threads.stream\(\)\`，表明该方法将在未来版本中移除，用户需迁移至替代的流式 API。依赖升级至 \`langsmith\` 0.16.12 从锁文件中移除了 \`orjson\`，可能影响依赖 \`orjson\` 作为传递依赖安装的环境。此版本未关联任何安全漏洞或 CVE。

**「Action Required（建议操作/修复命令）」** Review code that calls \`client.threads.stream\(\)\` and plan migration to the recommended streaming interface before the method is removed. If your environment depends on \`orjson\` being present transitively, add it as an explicit dependency or pin \`langgraph-sdk\` to 0.4.16 until migration is complete. No exact CLI commands are provided in the source. / 检查调用 \`client.threads.stream\(\)\` 的代码，并在该方法移除前规划迁移至推荐的流式接口。若环境依赖 \`orjson\` 作为传递依赖，请将其添加为显式依赖，或在迁移完成前将 \`langgraph-sdk\` 固定为 0.4.16。源中未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/sdk%3D%3D0.4.17

**Tags**: `#LangGraph`, `#SDK`, `#Deprecation`, `#Breaking-Change`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*