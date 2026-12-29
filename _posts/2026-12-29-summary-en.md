---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-29 (EN)"
date: 2026-12-29
lang: en
---

> From 4 items, 3 important content pieces were selected

---

## Executive TL;DR / 核心摘要

FastAPI's new FastMCP-powered MCP server support is the top risk: community warnings stress that FastAPI auth dependencies do not automatically protect exposed MCP tools, so tool-level authorization must be added explicitly. Breaking changes include pydantic-ai v2.85.0's new lifecycle/state APIs and run-scoped state persistence, plus langgraph-checkpoint-postgres 3.3.1's thread pruning for DeltaChannel threads.

FastAPI 新增基于 FastMCP 的 MCP 服务器支持是今日最大风险：社区警告 FastAPI 的认证依赖不会自动保护暴露的 MCP 工具，必须显式添加工具级授权。破坏性变更包括 pydantic-ai v2.85.0 新增的生命周期/状态 API 与运行级状态持久化，以及 langgraph-checkpoint-postgres 3.3.1 针对 DeltaChannel 线程的线程清理功能。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [FastAPI Adds MCP Support via FastMCP: Auth Dependencies Do Not Protect MCP Tools / FastAPI 通过 FastMCP 新增 MCP 支持：认证依赖不会保护 MCP 工具](#item-ai-creator-1) ⭐️ 6.5/10
2. [pydantic-ai v2.85.0: Deferred MCP Skills, Run-Scoped State, and Lifecycle APIs / pydantic-ai v2.85.0：延迟加载 MCP 技能、运行级状态与生命周期 API](#item-ai-creator-2) ⭐️ 6.5/10
3. [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning / langgraph-checkpoint-postgres 3.3.1：DeltaChannel 线程清理](#item-ai-creator-3) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [FastAPI Adds MCP Support via FastMCP: Auth Dependencies Do Not Protect MCP Tools / FastAPI 通过 FastMCP 新增 MCP 支持：认证依赖不会保护 MCP 工具](https://fastapi.tiangolo.com/tutorial/mcp/) ⭐️ 6.5/10

hackernews · tiangolo · Dec 28, 12:43 · [Discussion](https://news.ycombinator.com/item?id=51086720)

**「Affected Component（受影响组件）」** FastAPI&\#x27;s new MCP server support, powered by FastMCP, as documented in the FastAPI tutorial &quot;FastAPI now supports MCP&quot;. No specific FastAPI or FastMCP version range is stated in the supplied material. / FastAPI 新增的 MCP 服务器支持（由 FastMCP 驱动），见 FastAPI 教程《FastAPI now supports MCP》。所提供材料未给出具体的 FastAPI 或 FastMCP 版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Community discussion warns that FastAPI dependencies, including global dependencies, do not apply to MCP tools: a route protected by an auth dependency can still leave the corresponding MCP tool open to MCP clients. Additionally, a parameter declared only with FastAPI&\#x27;s Depends\(\) may be exposed by FastMCP as an argument the MCP client can supply, which could let a client provide a value intended to come from a dependency such as the current user. This is a documentation/tutorial announcement with no CVE, advisory, or confirmed breaking change in the supplied material. / 社区讨论警告称，FastAPI 依赖（包括全局依赖）不会作用于 MCP 工具：受认证依赖保护的路由，其对应的 MCP 工具仍可能对 MCP 客户端开放。此外，仅用 FastAPI 的 Depends\(\) 声明的参数可能被 FastMCP 暴露为 MCP 客户端可提供的参数，从而让客户端提供本应由依赖（例如当前用户）提供的值。所提供材料显示这是文档/教程公告，没有 CVE、安全公告或已确认的破坏性变更。

**「Action Required（建议操作/修复命令）」** No exact command is provided in the source. Verify that every exposed MCP tool enforces authentication and authorization independently of FastAPI route dependencies, and audit tool signatures so that Depends\(\)-only parameters \(such as current-user lookups\) are not exposed as client-supplied arguments. If you already depend on FastAPI and FastMCP, note the community observation that this release packages the FastMCP dependency into FastAPI, so no change is needed unless you want FastAPI to control the version. / 原文未提供确切命令。请确认每个暴露的 MCP 工具都独立于 FastAPI 路由依赖执行认证与授权，并审计工具签名，确保仅用 Depends\(\) 声明的参数（如当前用户查询）不会被暴露为客户端可提供的参数。若你已依赖 FastAPI 和 FastMCP，社区指出本次发布只是将 FastMCP 依赖打包进 FastAPI，除非希望由 FastAPI 控制版本，否则无需改动。

**「Source（原文链接）」** Original Tutorial / 原文教程：https://fastapi.tiangolo.com/tutorial/mcp/

**Tags**: `#MCP`, `#FastAPI`, `#New-Feature`, `#Security-Risk`, `#Auth`

---

<a id="item-ai-creator-2"></a>
### [pydantic-ai v2.85.0: Deferred MCP Skills, Run-Scoped State, and Lifecycle APIs / pydantic-ai v2.85.0：延迟加载 MCP 技能、运行级状态与生命周期 API](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · Dec 28, 17:07

**「Affected Component（受影响组件）」** pydantic-ai v2.85.0 \(released 2026-12-28\), including the MCP integration \(\`MCP\(include\_skills=True\)\`\), \`DurableTraits\`, \`RunContext\`, \`DynamicWorkflow\`, \`RepoContext\`, \`SubAgents\`, \`Memory\`, \`ConversationSearch\`, \`SqlitePeerNetwork\`, \`SqliteStepStore\`, \`BedrockAgentCoreSandboxBackend\`, \`Agent37Sandbox\`, and the Pax harness. / pydantic-ai v2.85.0（2026-12-28 发布），涉及 MCP 集成（\`MCP\(include\_skills=True\)\`）、\`DurableTraits\`、\`RunContext\`、\`DynamicWorkflow\`、\`RepoContext\`、\`SubAgents\`、\`Memory\`、\`ConversationSearch\`、\`SqlitePeerNetwork\`、\`SqliteStepStore\`、\`BedrockAgentCoreSandboxBackend\`、\`Agent37Sandbox\` 以及 Pax harness。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list no security advisories and no explicit breaking changes. The notable security-relevant changes are hardening and trust-boundary items: \`SqlitePeerNetwork\` now refuses a sticky shared directory such as \`/tmp\` and a sidecar file owned by another user \(PR \#19710\); disk sub-agents in an untrusted folder are offered via \`list\_repository\_agents\` and run only with a person&\#x27;s approval \(PR \#19724\); and MCP server skills can now be exposed as deferred capabilities via \`MCP\(include\_skills=True\)\` \(PR \#18628\), which expands the surface of on-demand capability loading. / 发布说明未列出安全公告，也未标明明确的破坏性变更。与安全相关的重点为加固与信任边界改动：\`SqlitePeerNetwork\` 现在拒绝 \`/tmp\` 这类粘滞共享目录以及由其他用户拥有的 sidecar 文件（PR \#19710）；不受信任目录中的磁盘子代理通过 \`list\_repository\_agents\` 列出，且仅在人工批准后运行（PR \#19724）；MCP 服务器技能可通过 \`MCP\(include\_skills=True\)\` 作为延迟能力暴露（PR \#18628），这扩大了按需加载能力的攻击面。

**「Action Required（建议操作/修复命令）」** No upgrade command or migration step is specified in the source. Teams adopting v2.85.0 should review the new deferred-capability and state APIs \(\`DurableTraits.deferred\_replay\_patches\`, \`RunContext.run\_error\`, \`lifetime=&\#x27;run&\#x27;\` state persistence across compaction\) before enabling them, and should treat \`MCP\(include\_skills=True\)\` as a trust decision: only enable it for MCP servers you trust, since it exposes server-provided skills as deferred capabilities. If you rely on \`SqlitePeerNetwork\`, verify your peer directories are not sticky shared paths such as \`/tmp\`. / 原文未给出升级命令或迁移步骤。采用 v2.85.0 的团队在启用新的延迟能力与状态 API（\`DurableTraits.deferred\_replay\_patches\`、\`RunContext.run\_error\`、跨压缩保留的 \`lifetime=&\#x27;run&\#x27;\` 状态）前应先评估；并将 \`MCP\(include\_skills=True\)\` 视为信任决策：仅对可信 MCP 服务器启用，因为它会把服务器提供的技能作为延迟能力暴露。若使用 \`SqlitePeerNetwork\`，请确认对等目录不是 \`/tmp\` 这类粘滞共享路径。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0

**Tags**: `#MCP`, `#New-Feature`, `#pydantic-ai`, `#Agent-Capabilities`, `#Performance`

---

<a id="item-ai-creator-3"></a>
### [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning / langgraph-checkpoint-postgres 3.3.1：DeltaChannel 线程清理](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 29, 05:17

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint-postgres, version 3.3.1 \(changes since 3.3.0\). The release also references related releases: checkpoint 4.4.0, 4.4.1, 4.4.2; checkpoint-conformance 0.0.3; and langgraph 1.3.6. / 受影响组件：langgraph-checkpoint-postgres 3.3.1（相对 3.3.0 的变更）。该发布同时引用了相关版本：checkpoint 4.4.0、4.4.1、4.4.2；checkpoint-conformance 0.0.3；以及 langgraph 1.3.6。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security fixes or breaking changes are indicated in the supplied release notes. The functional change is a new capability to prune threads that use a DeltaChannel, alongside routine dependency bumps \(httpx2 2.3.0 to 2.12.0; langsmith to 0.16.12 to drop orjson from the locks\). / 所提供发布说明未显示安全修复或破坏性变更。功能变更是新增清理使用 DeltaChannel 的线程的能力，同时包含常规依赖升级（httpx2 从 2.3.0 升至 2.12.0；langsmith 升至 0.16.12 以从锁文件中移除 orjson）。

**「Action Required（建议操作/修复命令）」** No urgent action is required based on the supplied notes. Teams using Postgres checkpointing with DeltaChannel-based threads can upgrade to 3.3.1 to access thread pruning; otherwise, pin the version and review the dependency bumps \(httpx2, langsmith\) for compatibility. / 根据所提供说明无需紧急操作。使用 Postgres checkpointing 且线程基于 DeltaChannel 的团队可升级至 3.3.1 以使用线程清理功能；否则请固定版本，并检查依赖升级（httpx2、langsmith）的兼容性。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1

**Tags**: `#LangGraph`, `#Checkpoint-Postgres`, `#New-Feature`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*