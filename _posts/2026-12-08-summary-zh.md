---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-08 (ZH)"
date: 2026-12-08
lang: zh
---

> 从 6 条内容中筛选出 4 条重要资讯。

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.339 and OpenAI Agents SDK v1.0.0-alpha.5 introduce notable agent capability and safety changes, including new model support, guardrails, subagent handoffs, and warnings about the ending auto-mode safety check. langgraph-cli 0.5.0 drops Python 3.10 support, while Frostbyte connects to coding agents via MCP to manage task and decision data.

Claude Code v2.1.339 和 OpenAI Agents SDK v1.0.0-alpha.5 引入了重要的智能体能力与安全变更，包括新模型支持、护栏、子智能体交接，以及对结束自动模式安全检查的警告。langgraph-cli 0.5.0 放弃 Python 3.10 支持，Frostbyte 则通过 MCP 连接编码智能体以管理任务与决策数据。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Claude Code v2.1.339: Haiku 5.5 Support, Account-Switch Dialog, and Self-Hosted Runner Breaking Changes / Claude Code v2.1.339：Haiku 5.5 支持、账户切换对话框与自托管 Runner 破坏性变更](#item-ai-creator-1) ⭐️ 6.5/10
2. [OpenAI Agents SDK v1.0.0-alpha.5: Env Inheritance Defaults and New Agent Features / OpenAI Agents SDK v1.0.0-alpha.5：环境变量继承默认值与新增 Agent 能力](#item-ai-creator-2) ⭐️ 6.5/10
3. [langgraph-cli 0.5.0: Drops Python 3.10 Support / langgraph-cli 0.5.0：放弃 Python 3.10 支持](#item-ai-creator-3) ⭐️ 6.0/10
4. [Frostbyte: MCP-Connected Planning Tool for Claude Code and Codex / Frostbyte：面向 Claude Code 与 Codex 的 MCP 规划工具](#item-ai-creator-4) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.339: Haiku 5.5 Support, Account-Switch Dialog, and Self-Hosted Runner Breaking Changes / Claude Code v2.1.339：Haiku 5.5 支持、账户切换对话框与自托管 Runner 破坏性变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) ⭐️ 6.5/10

rss · Claude Code Releases · 12月7日 21:23

**「Affected Component（受影响组件）」** Claude Code CLI v2.1.339 \(release tag v2.1.339\), including its Code Mode, Remote Control, Mods API \($.model.complete / $.model.stream\), VSCode extension, and Self-hosted runner components. / Claude Code CLI v2.1.339（发布标签 v2.1.339），涵盖其 Code Mode、Remote Control、Mods API（$.model.complete / $.model.stream）、VSCode 扩展以及自托管 Runner 组件。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or security advisory is stated in this release. However, several changes carry operational and security-relevant impact: auto mode&\#x27;s built-in safety check is ending, with warnings about behavior changes for hooks that edit tool input; auto mode now asks in more cases \(about actions and new hosts reached by sandboxed commands\) when its safety check cannot run; HTTP hooks behind a company proxy with the Bash sandbox on now require each hook&\#x27;s host to be listed in sandbox.network.allowedDomains; and the Self-hosted runner has breaking changes to --trust-workspace false, read-only Kubernetes ConfigMap/Secret config handling, and required wrapper-script variables \(SESSION\_INGRESS\_URL, CLAUDE\_RUNNER\_API\_BASE\_URL, CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN\). / 本版本未声明 CVE 或安全公告。但多项变更具有运维与安全影响：auto mode 的内置安全检查即将终止，并警告会改变编辑工具输入的 hooks 行为；当安全检查无法运行时，auto mode 会在更多情况下询问（涉及操作以及沙箱命令尝试访问的新主机）；在启用 Bash 沙箱且位于公司代理之后的 HTTP hooks，现在要求将每个 hook 的主机列入 sandbox.network.allowedDomains；自托管 Runner 对 --trust-workspace false、只读 Kubernetes ConfigMap/Secret 配置读取方式以及包装脚本必须传递的变量（SESSION\_INGRESS\_URL、CLAUDE\_RUNNER\_API\_BASE\_URL、CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN）存在破坏性变更。

**「Action Required（建议操作/修复命令）」** Before updating: for Self-hosted runner, put the allow rules, folders \(full paths\), sandbox hosts and model that sessions need into the host&\#x27;s settings.json before updating past --trust-workspace false; review settings, rules, hooks and env for read-only Kubernetes-mounted config, set hook scripts to defaultMode: 0755, and ensure the wrapper script passes SESSION\_INGRESS\_URL, CLAUDE\_RUNNER\_API\_BASE\_URL and CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN. For HTTP hooks behind a proxy with the Bash sandbox on, list each hook&\#x27;s host in sandbox.network.allowedDomains. To restore Remote Control where it is now off, remove disableRemoteControl: true from settings files; admins can enable it at startup via remoteControlAtStartup in MDM or managed-settings.json. To disable the account-switch dialog, set CLAUDE\_CODE\_DISABLE\_ACCOUNT\_DIALOG=1. Note the new runtime requirements: Linux/macOS need a stack limit of at least 540 KB, and startup may fail with vm.overcommit\_memory=2 or some ulimit -d values under 7 GB. / 更新前：对于自托管 Runner，在升级越过 --trust-workspace false 之前，将会话所需的允许规则、文件夹（完整路径）、沙箱主机和模型写入主机的 settings.json；审查只读 Kubernetes 挂载配置的 settings、规则、hooks 与 env，将 hook 脚本设为 defaultMode: 0755，并确保包装脚本传递 SESSION\_INGRESS\_URL、CLAUDE\_RUNNER\_API\_BASE\_URL 和 CLAUDE\_CODE\_RUNNER\_FORWARDER\_ORIGIN。对于启用 Bash 沙箱且位于代理之后的 HTTP hooks，将每个 hook 的主机列入 sandbox.network.allowedDomains。若要在当前被关闭的环境中恢复 Remote Control，请从设置文件中移除 disableRemoteControl: true；管理员可通过 MDM 或 managed-settings.json 中的 remoteControlAtStartup 在启动时启用。若要关闭账户切换对话框，设置 CLAUDE\_CODE\_DISABLE\_ACCOUNT\_DIALOG=1。注意新的运行要求：Linux/macOS 需要至少 540 KB 的栈限制，且在 vm.overcommit\_memory=2 或某些低于 7 GB 的 ulimit -d 值下可能启动失败。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.339 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.339

**标签**: `#Claude-Code`, `#New-Feature`, `#Model-Support`, `#Reliability`, `#MCP`

---

<a id="item-ai-creator-2"></a>
### [OpenAI Agents SDK v1.0.0-alpha.5: Env Inheritance Defaults and New Agent Features / OpenAI Agents SDK v1.0.0-alpha.5：环境变量继承默认值与新增 Agent 能力](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · 12月7日 19:05

**「Affected Component（受影响组件）」** OpenAI Agents SDK \(Python package \`openai-agents\`\), pre-release v1.0.0-alpha.5, distributed as platform-specific wheels \(CPython 3.10–3.14, Linux x86-64/ARM64, macOS 11+ Apple Silicon, Windows x64\) that bundle the Codex runtime. Upgrade path is from v1.0.0-alpha.4; v0 applications are directed to the v1 import mapping. / OpenAI Agents SDK（Python 包 \`openai-agents\`）预发布版本 v1.0.0-alpha.5，以平台专用 wheel 分发（CPython 3.10–3.14，Linux x86-64/ARM64、macOS 11+ Apple Silicon、Windows x64），内置 Codex 运行时。升级路径来自 v1.0.0-alpha.4；v0 应用需参考 v1 导入映射。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This alpha introduces a security-relevant configuration surface: \`Sandbox\` now supports \`inherit\_env=&quot;all&quot;\`, which lets sandbox commands and command hooks read executor variables such as \`DOCKER\_HOST\`. The release explicitly warns to use \`&quot;all&quot;\` only if commands the model runs may read the executor&\#x27;s tool credentials; the default \`&quot;core&quot;\` still limits inherited variables, and reserved SDK/runtime variables are excluded. There is no CVE or confirmed production breaking change; the upgrade note states \`DOCKER\_HOST\` must be set on the executor before starting \`codex exec-server\`, since setting it only on the Python client will not reach a separate executor. / 该 alpha 版本引入了一个与安全相关的配置面：\`Sandbox\` 现支持 \`inherit\_env=&quot;all&quot;\`，使沙箱命令和命令钩子可读取执行器变量（如 \`DOCKER\_HOST\`）。发布说明明确警告：仅当模型运行的命令可能需要读取执行器工具凭据时才使用 \`&quot;all&quot;\`；默认值 \`&quot;core&quot;\` 仍限制继承变量，且保留的 SDK/运行时变量会被排除。目前无 CVE 或已确认的生产破坏性变更；升级说明指出必须在启动 \`codex exec-server\` 前于执行器上设置 \`DOCKER\_HOST\`，仅在 Python 客户端设置不会传递到独立执行器。

**「Action Required（建议操作/修复命令）」** Install into a separate virtual environment for v1 \(both v0 and v1 use the package name \`openai-agents\`\), using the platform wheel with its SHA-256 digest, e.g. Linux x86-64: \`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.5/openai\_agents-1.0.0a5-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=71a21c645ad38d2604cdc7edf4b23cdd50d93b73e63c4393e541e1d19f925537&quot;\`. Verify the runtime offline with \`python -I -m openai\_agents.codex\` \(should print \`0.172.0\`\). Keep \`inherit\_env\` at the default \`&quot;core&quot;\` unless executor tool credentials must be readable by model-run commands; when opting in, set \`DOCKER\_HOST\` on the executor before starting \`codex exec-server\` and re-supply the setting when restoring a session. / 请为 v1 使用独立虚拟环境安装（v0 与 v1 包名均为 \`openai-agents\`），使用带 SHA-256 摘要的平台 wheel，例如 Linux x86-64：\`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.5/openai\_agents-1.0.0a5-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=71a21c645ad38d2604cdc7edf4b23cdd50d93b73e63c4393e541e1d19f925537&quot;\`。使用 \`python -I -m openai\_agents.codex\` 离线校验运行时（应输出 \`0.172.0\`）。除非模型运行的命令确需读取执行器工具凭据，否则保持 \`inherit\_env\` 默认值 \`&quot;core&quot;\`；如需启用，请在启动 \`codex exec-server\` 前于执行器上设置 \`DOCKER\_HOST\`，并在恢复会话时重新提供该设置。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.5

**标签**: `#OpenAI-Agents-SDK`, `#New-Feature`, `#MCP`, `#Security-Config`, `#Alpha-Release`

---

<a id="item-ai-creator-3"></a>
### [langgraph-cli 0.5.0: Drops Python 3.10 Support / langgraph-cli 0.5.0：放弃 Python 3.10 支持](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0) ⭐️ 6.0/10

rss · LangGraph Releases · 12月7日 14:57

**「Affected Component（受影响组件）」** langgraph-cli, the LangGraph command-line tool \(package \`langgraph-cli\`\), version 0.5.0, released as the successor to cli==0.4.45. The change affects users running the CLI on Python 3.10. / langgraph-cli（LangGraph 命令行工具，包名 \`langgraph-cli\`）0.5.0 版本，为 cli==0.4.45 的后续版本。该变更影响在 Python 3.10 上运行该 CLI 的用户。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** langgraph-cli 0.5.0 drops Python 3.10 support and removes the now-obsolete Python 3.10 compatibility code paths. Users still on Python 3.10 must upgrade their runtime before installing or upgrading to this version; the release otherwise contains only dependency bumps and a Hadolint warning fix, with no security fixes noted. / langgraph-cli 0.5.0 放弃对 Python 3.10 的支持，并移除了已过时的 Python 3.10 兼容代码路径。仍在使用 Python 3.10 的用户在安装或升级到该版本前必须升级运行时；除此之外，该版本仅包含依赖升级和一处 Hadolint 警告修复，未提及安全修复。

**「Action Required（建议操作/修复命令）」** Upgrade your Python runtime to a version supported by langgraph-cli 0.5.0 \(i.e., above 3.10\) before upgrading the CLI. If you must remain on Python 3.10, pin the CLI to the prior release line \(cli==0.4.45\) to avoid the dropped-support breakage. The source does not provide exact upgrade commands. / 在升级该 CLI 之前，请先将 Python 运行时升级到 langgraph-cli 0.5.0 支持的版本（即高于 3.10）。若必须继续使用 Python 3.10，请将 CLI 固定到上一发布线（cli==0.4.45），以避免因放弃支持而导致的破坏。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.0

**标签**: `#LangGraph`, `#Breaking-Change`, `#CLI`, `#Python-3.10`

---

<a id="item-ai-creator-4"></a>
### [Frostbyte: MCP-Connected Planning Tool for Claude Code and Codex / Frostbyte：面向 Claude Code 与 Codex 的 MCP 规划工具](https://getfrostbyte.dev/?via=hn) ⭐️ 5.5/10

hackernews · Skyfall106 · 12月7日 23:38 · [社区讨论](https://news.ycombinator.com/item?id=50802246)

**「Affected Component（受影响组件）」** Frostbyte, a commercial SaaS project-planning tool \(Linear-style\) that connects to coding agents via MCP, with plugins for Claude Code, Codex, Cursor and other agents. No version numbers or SDK/package identifiers are stated in the source. / Frostbyte 是一款商业 SaaS 项目规划工具（Linear 风格），通过 MCP 连接编码智能体，并提供 Claude Code、Codex、Cursor 等智能体的插件。原文未给出任何版本号或 SDK/包标识。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a Show HN launch announcement, not a security advisory or breaking change. No CVE, vulnerability, or incompatible API/schema change is reported. The author states Frostbyte does not see your code: the agent only reads and writes plan data through MCP tools, unless GitHub is connected to link pull requests and issues. / 这是 Show HN 发布公告，并非安全公告或破坏性变更。原文未报告任何 CVE、漏洞或不兼容的 API/schema 变更。作者称 Frostbyte 不会看到你的代码：智能体仅通过 MCP 工具读写计划数据，除非连接 GitHub 以关联 PR 和 issue。

**「Action Required（建议操作/修复命令）」** No upgrade or patch command is provided in the source. If evaluating Frostbyte, review the MCP tool permissions granted to your agent and note that connecting GitHub expands data access beyond plan data; the author states data can be exported or deleted at any time. / 原文未提供升级或补丁命令。若评估 Frostbyte，请审查授予智能体的 MCP 工具权限，并注意连接 GitHub 会使数据访问范围超出计划数据；作者称数据可随时导出或删除。

**「Source（原文链接）」** Original Launch Post / 原文发布帖：https://getfrostbyte.dev/?via=hn

**标签**: `#MCP`, `#New-Feature`, `#AI-Agent`, `#Project-Management`, `#Claude-Code`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*