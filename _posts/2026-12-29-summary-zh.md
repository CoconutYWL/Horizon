---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-29 (ZH)"
date: 2026-12-29
lang: zh
---

> 从 4 条内容中筛选出 3 条重要资讯。

---

## Executive TL;DR / 核心摘要

FastAPI's new FastMCP-powered MCP server support is the top risk: community warnings stress that FastAPI auth dependencies do not automatically protect exposed MCP tools, so tool-level authorization must be added explicitly. Breaking changes include pydantic-ai v2.85.0's new lifecycle/state APIs and run-scoped state persistence, plus langgraph-checkpoint-postgres 3.3.1's thread pruning for DeltaChannel threads.

FastAPI 新增基于 FastMCP 的 MCP 服务器支持是今日最大风险：社区警告 FastAPI 的认证依赖不会自动保护暴露的 MCP 工具，必须显式添加工具级授权。破坏性变更包括 pydantic-ai v2.85.0 新增的生命周期/状态 API 与运行级状态持久化，以及 langgraph-checkpoint-postgres 3.3.1 针对 DeltaChannel 线程的线程清理功能。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [FastAPI Adds MCP Support via FastMCP: Auth Dependencies Do Not Protect MCP Tools / FastAPI 通过 FastMCP 支持 MCP：认证依赖不会自动保护 MCP 工具](#item-ai-creator-1) ⭐️ 6.5/10
2. [pydantic-ai v2.85.0: Deferred MCP Skills, Run-Scoped State, and Lifecycle APIs / pydantic-ai v2.85.0：延迟加载 MCP 技能、运行级状态与生命周期 API](#item-ai-creator-2) ⭐️ 6.5/10
3. [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning / langgraph-checkpoint-postgres 3.3.1：DeltaChannel 线程清理](#item-ai-creator-3) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [FastAPI Adds MCP Support via FastMCP: Auth Dependencies Do Not Protect MCP Tools / FastAPI 通过 FastMCP 支持 MCP：认证依赖不会自动保护 MCP 工具](https://fastapi.tiangolo.com/tutorial/mcp/) ⭐️ 6.5/10

hackernews · tiangolo · 12月28日 12:43 · [社区讨论](https://news.ycombinator.com/item?id=51086720)

**「Affected Component（受影响组件）」** FastAPI&\#x27;s new MCP server support, powered by FastMCP, as documented in the FastAPI MCP tutorial. The announcement does not specify a version range; a community commenter notes that the release packages the FastMCP dependency into FastAPI, so projects already current on FastAPI and FastMCP may see no functional change beyond version control. / FastAPI 新增的 MCP 服务器支持（由 FastMCP 驱动），见 FastAPI MCP 教程文档。公告未给出具体版本范围；有社区评论指出该发布只是把 FastMCP 依赖打包进 FastAPI，因此已使用最新 FastAPI 与 FastMCP 的项目除版本控制权外可能没有功能变化。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a documentation/tutorial announcement with no CVE, advisory, or confirmed breaking change. The concrete risk surfaced in discussion: FastAPI dependencies, including global dependencies, do not apply to MCP tools, so an endpoint protected by an auth dependency \(e.g., GET /items/\{item\}/stock\) can still leave the corresponding MCP tool \(e.g., get\_stock\) open to MCP clients. Additionally, a parameter declared only with FastAPI&\#x27;s Depends\(\) may be exposed by FastMCP as a client-supplied argument, which could let an MCP client supply values intended to come from a dependency such as current-user resolution. / 这是一则文档/教程类公告，没有 CVE、安全公告或已确认的破坏性变更。讨论中暴露的具体风险是：FastAPI 依赖（包括全局依赖）不会作用于 MCP 工具，因此受认证依赖保护的端点（如 GET /items/\{item\}/stock）对应的 MCP 工具（如 get\_stock）仍可能对 MCP 客户端开放。此外，仅用 FastAPI 的 Depends\(\) 声明的参数可能被 FastMCP 暴露为客户端可提供的参数，从而让 MCP 客户端自行传入本应由依赖（如当前用户解析）提供的值。

**「Action Required（建议操作/修复命令）」** No exact command is provided in the source. Verified mitigations: audit every MCP tool exposed via FastAPI and confirm it enforces authentication/authorization independently of FastAPI route dependencies, since global and route-level dependencies do not carry over. Review any tool parameter declared with Depends\(\) to ensure it is not exposed as a client-supplied argument, and avoid relying on dependency-injected identity for MCP tool authorization. Community suggestions include short-lived, tightly scoped credentials obtained via token exchange rather than long-lived agent tokens. / 原文未提供具体命令。可验证的缓解措施：逐一审计通过 FastAPI 暴露的每个 MCP 工具，确认其在 FastAPI 路由依赖之外独立实施认证与授权，因为全局与路由级依赖不会自动生效。检查所有使用 Depends\(\) 声明的工具参数，确保其不会被暴露为客户端可提供的参数，并避免依赖注入的身份信息用于 MCP 工具授权。社区建议包括通过令牌交换获取短期、细粒度凭据，而非让 Agent 持有长期令牌。

**「Source（原文链接）」** Original Tutorial / 原文教程：https://fastapi.tiangolo.com/tutorial/mcp/

**标签**: `#MCP`, `#FastAPI`, `#New-Feature`, `#Security-Risk`, `#Auth`

---

<a id="item-ai-creator-2"></a>
### [pydantic-ai v2.85.0: Deferred MCP Skills, Run-Scoped State, and Lifecycle APIs / pydantic-ai v2.85.0：延迟加载 MCP 技能、运行级状态与生命周期 API](https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · 12月28日 17:07

**「Affected Component（受影响组件）」** pydantic-ai v2.85.0 \(released 2026-12-28\), including the MCP integration \(\`MCP\(include\_skills=True\)\`\), \`DurableTraits\`, \`RunContext\`, \`DynamicWorkflow\`, \`RepoContext\`, \`SubAgents\`, \`Memory\`, \`ConversationSearch\`, \`SqliteStepStore\`, \`BedrockAgentCoreSandboxBackend\`, \`BedrockConverseModel\`, and the Pax harness. / pydantic-ai v2.85.0（2026-12-28 发布），涉及 MCP 集成（\`MCP\(include\_skills=True\)\`）、\`DurableTraits\`、\`RunContext\`、\`DynamicWorkflow\`、\`RepoContext\`、\`SubAgents\`、\`Memory\`、\`ConversationSearch\`、\`SqliteStepStore\`、\`BedrockAgentCoreSandboxBackend\`、\`BedrockConverseModel\` 以及 Pax harness。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list no security advisories and no explicit breaking changes; the changes are feature additions and bug fixes. Security-relevant items include MCP server skills now exposed as deferred capabilities via \`MCP\(include\_skills=True\)\`, deferred replay patches requested at run start, \`RunContext.run\_error\` exposed to \`on\_deactivate\`, and a fix that refuses a sticky shared directory such as \`/tmp\` and a sidecar file owned by another user in \`SqlitePeerNetwork\`. / 发布说明未列出安全公告，也未标明破坏性变更，内容为功能新增与缺陷修复。与安全相关的条目包括：MCP 服务器技能可通过 \`MCP\(include\_skills=True\)\` 作为延迟能力暴露；运行开始时请求延迟重放补丁；\`RunContext.run\_error\` 向 \`on\_deactivate\` 暴露；以及修复 \`SqlitePeerNetwork\` 拒绝 \`/tmp\` 等粘滞共享目录和他人拥有的 sidecar 文件。

**「Action Required（建议操作/修复命令）」** No upgrade command or migration step is specified in the source. Teams adopting the new MCP skill exposure should review which MCP servers are configured with \`include\_skills=True\` and restrict their permissions accordingly; teams using \`SqlitePeerNetwork\` should verify the shared-directory and sidecar-file ownership checks after upgrading. Pin to v2.85.0 only after validating these new capabilities in your environment. / 原文未给出升级命令或迁移步骤。启用新 MCP 技能暴露的团队应审查哪些 MCP 服务器配置了 \`include\_skills=True\` 并相应限制其权限；使用 \`SqlitePeerNetwork\` 的团队升级后应验证共享目录与 sidecar 文件所有权检查。建议在环境中验证这些新能力后再固定到 v2.85.0。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.85.0

**标签**: `#MCP`, `#New-Feature`, `#pydantic-ai`, `#Agent-Capabilities`, `#Performance`

---

<a id="item-ai-creator-3"></a>
### [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning / langgraph-checkpoint-postgres 3.3.1：DeltaChannel 线程清理](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1) ⭐️ 5.5/10

rss · LangGraph Releases · 12月29日 05:17

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint-postgres, version 3.3.1 \(release since 3.3.0\). The release also references related checkpoint releases \(checkpoint 4.4.0, 4.4.1, 4.4.2; checkpoint-conformance 0.0.3; langgraph 1.3.6\) and dependency bumps \(httpx2 2.3.0 -&gt; 2.12.0, langsmith -&gt; 0.16.12\). / 受影响组件：langgraph-checkpoint-postgres 3.3.1 版本（相对 3.3.0 的发布）。该发布同时涉及相关 checkpoint 版本（checkpoint 4.4.0、4.4.1、4.4.2；checkpoint-conformance 0.0.3；langgraph 1.3.6）以及依赖升级（httpx2 2.3.0 -&gt; 2.12.0，langsmith -&gt; 0.16.12）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security fixes or breaking changes are indicated in the supplied release notes. The main functional change is a new capability to prune threads that use a DeltaChannel \(PR \#10351\), alongside routine dependency bumps. / 所提供的发布说明中未显示安全修复或破坏性变更。主要功能变更是新增清理使用 DeltaChannel 的线程的能力（PR \#10351），其余为常规依赖升级。

**「Action Required（建议操作/修复命令）」** No urgent action is required based on the supplied material. Teams using Postgres checkpointing with DeltaChannel-based threads may upgrade to 3.3.1 to gain thread pruning; otherwise pin the current version and review the dependency bumps \(httpx2, langsmith\) for compatibility. No exact upgrade command is provided in the source. / 根据所提供材料，无需紧急操作。使用 Postgres checkpointing 且线程基于 DeltaChannel 的团队可升级至 3.3.1 以获得线程清理能力；否则可固定当前版本，并检查依赖升级（httpx2、langsmith）的兼容性。原文未提供具体升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1

**标签**: `#LangGraph`, `#Checkpoint-Postgres`, `#New-Feature`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*