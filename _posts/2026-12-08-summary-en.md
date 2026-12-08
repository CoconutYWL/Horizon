---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-08 (EN)"
date: 2026-12-08
lang: en
---

> From 6 items, 4 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.339 and OpenAI Agents SDK v1.0.0-alpha.5 introduce notable agent capability and safety changes, including new model support, guardrails, subagent handoffs, and warnings about the ending auto-mode safety check. langgraph-cli 0.5.0 drops Python 3.10 support, while Frostbyte connects to coding agents via MCP to manage task and decision data.

Claude Code v2.1.339 和 OpenAI Agents SDK v1.0.0-alpha.5 引入了重要的智能体能力与安全变更，包括新模型支持、护栏、子智能体交接，以及对结束自动模式安全检查的警告。langgraph-cli 0.5.0 放弃 Python 3.10 支持，Frostbyte 则通过 MCP 连接编码智能体以管理任务与决策数据。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Claude Code v2.1.339: Haiku 5.5, Account-Switch Prompts, Auto-Mode Safety Check Ending / Claude Code v2.1.339：Haiku 5.5、账户切换提示、自动模式安全检查即将终止](#item-ai-creator-1) ⭐️ 6.5/10
2. [OpenAI Agents SDK v1.0.0-alpha.5: Env Inheritance Default and Upgrade Notes / OpenAI Agents SDK v1.0.0-alpha.5：环境变量继承默认值与升级注意事项](#item-ai-creator-2) ⭐️ 6.5/10
3. [langgraph-cli 0.5.0: Python 3.10 Support Dropped / langgraph-cli 0.5.0：放弃 Python 3.10 支持](#item-ai-creator-3) ⭐️ 6.0/10
4. [Frostbyte: MCP-Connected Planning Tool for Claude Code and Codex / Frostbyte：面向 Claude Code 与 Codex 的 MCP 规划工具](#item-ai-creator-4) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.339: Haiku 5.5, Account-Switch Prompts, Auto-Mode Safety Check Ending / Claude Code v2.1.339：Haiku 5.5、账户切换提示、自动模式安全检查即将终止](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 7, 21:23

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.339 \(published 2026-12-07\). Affected surfaces include the /model selector \(Bedrock, Vertex, Foundry\), Code Mode \(Remote Control, /background, /fork\), the Mods API \($.model.complete / $.model.stream\), the self-hosted runner, and the VS Code extension. / 受影响组件：Claude Code CLI，版本 v2.1.339（发布于 2026-12-07）。涉及 /model 选择器（Bedrock、Vertex、Foundry）、Code Mode（Remote Control、/background、/fork）、Mods API（$.model.complete / $.model.stream）、自托管 runner 以及 VS Code 扩展。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or security advisory is stated in the release. The release does flag breaking changes for the self-hosted runner: \`--trust-workspace false\` behavior changes, read-only Kubernetes ConfigMap/Secret config is read differently, and wrapper scripts must now pass a fixed variable list including SESSION\_INGRESS\_URL, CLAUDE\_RUNNER\_API\_BASE\_URL and CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN. It also warns that auto mode&\#x27;s built-in safety check is ending for sessions connecting directly to Anthropic or through a gateway, with behavior changes for hooks that edit tool input, and that \`disableRemoteControl\` is now read differently. / 本次发布未声明任何 CVE 或安全公告。但明确标注了自托管 runner 的破坏性变更：\`--trust-workspace false\` 行为改变、以只读方式挂载的 Kubernetes ConfigMap/Secret 配置读取方式改变、包装脚本必须传递固定变量列表（含 SESSION\_INGRESS\_URL、CLAUDE\_RUNNER\_API\_BASE\_URL、CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN）。同时警告：对于直连 Anthropic 或经网关连接的会话，自动模式内置安全检查即将终止，编辑工具输入的 hooks 行为将改变；\`disableRemoteControl\` 的读取方式也已改变。

**「Action Required（建议操作/修复命令）」** Before updating self-hosted runners: put the allow rules, folders \(full paths\), sandbox hosts and model that sessions need into the host&\#x27;s settings.json; review settings, rules, hooks and env in read-only Kubernetes-mounted config; set hook scripts to \`defaultMode: 0755\`; and update wrapper scripts to pass SESSION\_INGRESS\_URL, CLAUDE\_RUNNER\_API\_BASE\_URL and CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN. To restore Remote Control where it is now off, remove \`disableRemoteControl: true\` from settings files. For HTTP hooks behind a company proxy with the Bash sandbox on, list each hook&\#x27;s host in \`sandbox.network.allowedDomains\`. On Linux/macOS ensure a stack limit of at least 540 KB. / 更新自托管 runner 前：将会话所需的 allow 规则、文件夹（完整路径）、沙箱主机和模型写入宿主的 settings.json；检查以只读方式挂载的 Kubernetes 配置中的 settings、规则、hooks 和 env；将 hook 脚本设为 \`defaultMode: 0755\`；更新包装脚本以传递 SESSION\_INGRESS\_URL、CLAUDE\_RUNNER\_API\_BASE\_URL 和 CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN。若需在已关闭处恢复 Remote Control，请从设置文件中移除 \`disableRemoteControl: true\`。在启用 Bash 沙箱且经公司代理发送 HTTP hooks 时，请在 \`sandbox.network.allowedDomains\` 中列出每个 hook 的主机。Linux/macOS 上确保栈限制至少 540 KB。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.339 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.339

**Tags**: `#Claude-Code`, `#New-Feature`, `#Model-Support`, `#Reliability`, `#MCP`

---

<a id="item-ai-creator-2"></a>
### [OpenAI Agents SDK v1.0.0-alpha.5: Env Inheritance Default and Upgrade Notes / OpenAI Agents SDK v1.0.0-alpha.5：环境变量继承默认值与升级注意事项](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · Dec 7, 19:05

**「Affected Component（受影响组件）」** Package: \`openai-agents\` \(Python\), pre-release version \`1.0.0-alpha.5\` \(wheel \`openai\_agents-1.0.0a5\`\). Affects applications using the \`Sandbox\` executor, sandbox commands/command hooks, and stdio MCP server environment configuration. Wheels target 64-bit CPython 3.10–3.14 on Linux x86-64/ARM64 \(glibc 2.28+\), macOS 11+ Apple Silicon, and Windows x64. / 包：\`openai-agents\`（Python），预发布版本 \`1.0.0-alpha.5\`（wheel \`openai\_agents-1.0.0a5\`）。影响使用 \`Sandbox\` 执行器、沙箱命令/命令钩子以及 stdio MCP 服务器环境配置的应用。wheel 支持 64 位 CPython 3.10–3.14，覆盖 Linux x86-64/ARM64（glibc 2.28+）、macOS 11+ Apple Silicon 和 Windows x64。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This alpha adds a security-relevant environment inheritance control: sandbox commands and command hooks can now read variables such as \`DOCKER\_HOST\` from the executor, and setting \`inherit\_env=&quot;all&quot;\` on \`Sandbox\` lets model-run commands inherit the executor&\#x27;s environment, which may expose the executor&\#x27;s tool credentials. The default remains \`&quot;core&quot;\`, which still limits inherited variables, and the SDK excludes reserved SDK and runtime variables; stdio MCP servers use separate environment settings. The upgrade note also states that \`DOCKER\_HOST\` must be set on the executor before starting \`codex exec-server\`, because setting it only on the Python client will not send it to a separate executor. No CVE or confirmed production breaking change is identified in the source. / 该 alpha 版本新增了与安全相关的环境继承控制：沙箱命令和命令钩子现在可以从执行器读取 \`DOCKER\_HOST\` 等变量，在 \`Sandbox\` 上设置 \`inherit\_env=&quot;all&quot;\` 会让模型运行的命令继承执行器环境，可能暴露执行器的工具凭据。默认值仍为 \`&quot;core&quot;\`，继续限制可继承的变量，且 SDK 会排除保留的 SDK 和运行时变量；stdio MCP 服务器使用独立的环境设置。升级说明还指出，必须在启动 \`codex exec-server\` 之前在执行器上设置 \`DOCKER\_HOST\`，仅在 Python 客户端设置不会将其发送到独立执行器。原文未提及 CVE 或已确认的生产环境破坏性变更。

**「Action Required（建议操作/修复命令）」** Keep the default \`inherit\_env=&quot;core&quot;\` unless model-run commands must read the executor&\#x27;s tool credentials; only opt in per run with \`replace\(sandbox, inherit\_env=&quot;all&quot;\)\` and supply the setting again when restoring the session. Set \`DOCKER\_HOST\` on the executor before starting \`codex exec-server\`. Install v1 in a separate virtual environment using the platform-specific pinned wheel command from the release \(pip verifies the SHA-256 digest\), and verify the runtime offline with \`python -I -m openai\_agents.codex\`, which should print \`0.172.0\`. For v0 applications, follow the v1 import mapping in MIGRATION.md. / 除非模型运行的命令必须读取执行器的工具凭据，否则保持默认 \`inherit\_env=&quot;core&quot;\`；仅在单次运行时通过 \`replace\(sandbox, inherit\_env=&quot;all&quot;\)\` 显式启用，并在恢复会话时再次提供该设置。在启动 \`codex exec-server\` 之前在执行器上设置 \`DOCKER\_HOST\`。在独立虚拟环境中使用发布页提供的对应平台固定 wheel 命令安装 v1（pip 会校验 SHA-256 摘要），并用 \`python -I -m openai\_agents.codex\` 离线验证运行时，应输出 \`0.172.0\`。v0 应用请遵循 MIGRATION.md 中的 v1 导入映射。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5

**Tags**: `#OpenAI-Agents-SDK`, `#New-Feature`, `#MCP`, `#Security-Config`, `#Alpha-Release`

---

<a id="item-ai-creator-3"></a>
### [langgraph-cli 0.5.0: Python 3.10 Support Dropped / langgraph-cli 0.5.0：放弃 Python 3.10 支持](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0) ⭐️ 6.0/10

rss · LangGraph Releases · Dec 7, 14:57

**「Affected Component（受影响组件）」** langgraph-cli, the LangGraph command-line tool published from the langchain-ai/langgraph repository \(libs/cli\). Version 0.5.0 is affected; the change is relative to cli==0.4.45. / langgraph-cli 是 langchain-ai/langgraph 仓库（libs/cli）发布的 LangGraph 命令行工具。受影响版本为 0.5.0，变更相对于 cli==0.4.45。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** langgraph-cli 0.5.0 drops Python 3.10 support and removes obsolete Python 3.10 compatibility paths, so environments still running Python 3.10 will no longer be supported by this CLI version. The release otherwise contains dependency bumps and a Hadolint warning fix; the source lists no CVE or security fix. / langgraph-cli 0.5.0 放弃对 Python 3.10 的支持，并移除了过时的 Python 3.10 兼容代码，因此仍运行 Python 3.10 的环境将不再受该 CLI 版本支持。该版本其余内容为依赖升级和 Hadolint 警告修复；来源中未列出任何 CVE 或安全修复。

**「Action Required（建议操作/修复命令）」** Upgrade the runtime to a Python version still supported by langgraph-cli 0.5.0 before upgrading the CLI, or pin to cli==0.4.45 to remain on Python 3.10. The source provides no exact upgrade command, so verify the supported Python range in the release notes before changing versions. / 在升级 CLI 之前，先将运行时升级到 langgraph-cli 0.5.0 仍支持的 Python 版本；若需继续使用 Python 3.10，则固定为 cli==0.4.45。来源未提供确切的升级命令，变更版本前请先在发布说明中确认支持的 Python 版本范围。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0

**Tags**: `#LangGraph`, `#Breaking-Change`, `#CLI`, `#Python-3.10`

---

<a id="item-ai-creator-4"></a>
### [Frostbyte: MCP-Connected Planning Tool for Claude Code and Codex / Frostbyte：面向 Claude Code 与 Codex 的 MCP 规划工具](https://getfrostbyte.dev/?via=hn) ⭐️ 5.5/10

hackernews · Skyfall106 · Dec 7, 23:38 · [Discussion](https://news.ycombinator.com/item?id=50802246)

**「Affected Component（受影响组件）」** Frostbyte, a commercial SaaS planning tool \(Linear-style\) that connects to coding agents via MCP, with plugins for Claude Code, Codex, Cursor, and other agents. No version numbers or SDK release identifiers are stated in the source. / Frostbyte 是一款商业 SaaS 规划工具（Linear 风格），通过 MCP 连接编码智能体，并提供 Claude Code、Codex、Cursor 等智能体插件。原文未给出任何版本号或 SDK 发布标识。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a new-product launch, not a vulnerability or breaking change; no CVE, advisory, or incompatible API/schema change is reported. The relevant security consideration is architectural: the agent reads and writes plan data \(active tasks, active release, decisions\) through MCP tools, and the author states Frostbyte never sees your code unless GitHub is connected to link pull requests and issues. The source provides no independent security audit or permission model details. / 这是新产品发布，并非漏洞或破坏性变更；原文未报告 CVE、安全公告或不兼容的 API/schema 变更。相关的安全考量属于架构层面：智能体通过 MCP 工具读写计划数据（活跃任务、当前发布、决策记录），作者称除非连接 GitHub 以关联 PR 和 issue，否则 Frostbyte 不会看到你的代码。原文未提供独立安全审计或权限模型细节。

**「Action Required（建议操作/修复命令）」** No upgrade or patch command applies. If evaluating Frostbyte, review what plan data the MCP tools can read/write before connecting a repository, and only link GitHub if PR/issue correlation is needed. The source states data can be exported or deleted at any time; verify this in-product before relying on it. / 不涉及升级或补丁命令。若评估 Frostbyte，请在连接代码仓库前确认 MCP 工具可读写哪些计划数据，仅在确需关联 PR/issue 时才连接 GitHub。原文称数据可随时导出或删除，使用前请在产品内自行核实。

**「Source（原文链接）」** Original Show HN / 原文 Show HN：https://getfrostbyte.dev/?via=hn

**Tags**: `#MCP`, `#New-Feature`, `#AI-Agent`, `#Project-Management`, `#Claude-Code`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*