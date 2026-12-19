---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-19 (ZH)"
date: 2026-12-19
lang: zh
---

> 从 21 条内容中筛选出 7 条重要资讯。

---

## Executive TL;DR / 核心摘要

The top risk today is v2.9.0, which patches credential leakage in mcp-server-git and a quadratic-time CPU DoS in server-filesystem, but requires explicit npm installs from date-versioned releases. Breaking changes also arrive as MCP Python SDK v2.4.0 and LangGraph 1.2.0 drop Python 3.10, while Claude Code v2.1.353 and openai-agents-python v0.28.0 expand MCP Skills, A2A, and approval controls.

今日最高风险是 v2.9.0，修复了 mcp-server-git 的凭据泄露和 server-filesystem 的二次方时间 CPU DoS，但需从按日期版本化的发布中显式 npm 安装。破坏性变更方面，MCP Python SDK v2.4.0 与 LangGraph 1.2.0 均放弃 Python 3.10 支持，而 Claude Code v2.1.353 和 openai-agents-python v0.28.0 扩展了 MCP Skills、A2A 与审批控制。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [MCP Servers v2.9.0: Security Fixes for Credential Leakage and CPU DoS / MCP Servers v2.9.0：凭据泄露与 CPU DoS 安全修复](#item-ai-creator-1) ⭐️ 8.5/10
2. [MCP Python SDK v2.4.0: OAuth Client, Skills, Extensions API, and Python 3.10 Dropped / MCP Python SDK v2.4.0：新增 OAuth 客户端、Skills、扩展 API，并移除 Python 3.10 支持](#item-ai-creator-2) ⭐️ 7.5/10
3. [Claude Code v2.1.353: MCP Server Skills GA, New MCP/JSON Output Options, and Data-Loss/Sandbox Fixes / Claude Code v2.1.353：MCP 服务器 Skills 正式可用、新增 MCP/JSON 输出能力，并修复数据丢失与沙箱回归](#item-ai-creator-3) ⭐️ 6.5/10
4. [langgraph-prebuilt 1.2.0: Python 3.10 Support Dropped and orjson Replaced by meteorjson / langgraph-prebuilt 1.2.0：移除 Python 3.10 支持并将 orjson 替换为 meteorjson](#item-ai-creator-4) ⭐️ 6.5/10
5. [openai-agents-python v0.28.0: MCP Session Renewal, Per-Agent MCP Approval, and Credential Isolation Fixes / openai-agents-python v0.28.0：MCP 会话续期、按 Agent 审批 MCP 工具与凭据隔离修复](#item-ai-creator-5) ⭐️ 6.5/10
6. [OpenHands v1.57.0: Factories Overview Page and Dependency Bumps / OpenHands v1.57.0：Factories 概览页与依赖版本升级](#item-ai-creator-6) ⭐️ 5.5/10
7. [CrewAI 1.15.53: Optional openpyxl/pdfplumber Support, instructor Moved to litellm Extra, Checkpoint Resume / CrewAI 1.15.53：新增 openpyxl/pdfplumber 可选支持、instructor 移入 litellm extra、支持会话检查点恢复](#item-ai-creator-7) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [MCP Servers v2.9.0: Security Fixes for Credential Leakage and CPU DoS / MCP Servers v2.9.0：凭据泄露与 CPU DoS 安全修复](https://github.com/modelcontextprotocol/servers/releases/tag/v2.9.0) ⭐️ 8.5/10

rss · MCP Servers Releases · 12月18日 07:16

**「Affected Component（受影响组件）」** Affected packages: \`@modelcontextprotocol/server-filesystem\` through 2.4.3 \(fixed in 2.5.0\) and \`mcp-server-git\` 2026.11.4 through 2026.12.11 \(fixed in 2026.12.18\). The release also publishes \`@modelcontextprotocol/server-everything\` 2.5.0, \`@modelcontextprotocol/server-memory\` 2.2.4, \`@modelcontextprotocol/server-sequential-thinking\` 2.2.2, \`mcp-server-fetch\` 2026.12.18, and \`mcp-server-time\` 2026.12.18. / 受影响包：\`@modelcontextprotocol/server-filesystem\` 至 2.4.3（2.5.0 修复）以及 \`mcp-server-git\` 2026.11.4 至 2026.12.11（2026.12.18 修复）。本次发布还包含 \`@modelcontextprotocol/server-everything\` 2.5.0、\`@modelcontextprotocol/server-memory\` 2.2.4、\`@modelcontextprotocol/server-sequential-thinking\` 2.2.2、\`mcp-server-fetch\` 2026.12.18 和 \`mcp-server-time\` 2026.12.18。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** \`mcp-server-git\` 2026.12.18 fixes GHSA-3vc8-qc33-7g2j: \`git\_remote\` could return the command line of an \`ext::\` remote, including any token on it, to the model because credential redaction only handled URLs after a \`&lt;transport&gt;::\` prefix. \`@modelcontextprotocol/server-filesystem\` 2.5.0 fixes GHSA-rppc-7pwm-qf4p: \`read\_text\_file\` with \`head\` or \`tail\` could consume 100% CPU on files with very long lines or no line breaks \(about 35 seconds for \`head: 3\` on an 8 MiB file with no line break\). Upgrade hazard: TypeScript servers moved from date versions \(2025.x, 2026.x\) to semantic versions in 1.0.0, so package managers rank 2.5.0 below every 2025.x and 2026.x version and will not offer it as an upgrade. / \`mcp-server-git\` 2026.12.18 修复 GHSA-3vc8-qc33-7g2j：由于凭据脱敏仅处理 \`&lt;transport&gt;::\` 前缀后的 URL，\`git\_remote\` 可能将 \`ext::\` 远程的命令行（含其中的令牌）返回给模型。\`@modelcontextprotocol/server-filesystem\` 2.5.0 修复 GHSA-rppc-7pwm-qf4p：\`read\_text\_file\` 的 \`head\` 或 \`tail\` 在超长行或无换行文件上可能占满 100% CPU（8 MiB 无换行文件执行 \`head: 3\` 约需 35 秒）。升级风险：TypeScript 服务器在 1.0.0 起从日期版本（2025.x、2026.x）改为语义版本，包管理器会将 2.5.0 排在所有 2025.x 和 2026.x 版本之下，不会将其作为升级提供。

**「Action Required（建议操作/修复命令）」** Upgrade \`@modelcontextprotocol/server-filesystem\` to 2.5.0 and \`mcp-server-git\` to 2026.12.18. If you are on a date version of \`@modelcontextprotocol/server-filesystem\`, install the new version explicitly: \`npm install @modelcontextprotocol/server-filesystem@2.5.0\`. / 将 \`@modelcontextprotocol/server-filesystem\` 升级至 2.5.0，将 \`mcp-server-git\` 升级至 2026.12.18。若当前使用 \`@modelcontextprotocol/server-filesystem\` 的日期版本，请显式安装新版本：\`npm install @modelcontextprotocol/server-filesystem@2.5.0\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.9.0 \| GHSA-3vc8-qc33-7g2j: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-3vc8-qc33-7g2j \| GHSA-rppc-7pwm-qf4p: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-rppc-7pwm-qf4p \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.9.0

**标签**: `#MCP`, `#Security-Fix`, `#GHSA`, `#Credential-Exposure`, `#DoS`

---

<a id="item-ai-creator-2"></a>
### [MCP Python SDK v2.4.0: OAuth Client, Skills, Extensions API, and Python 3.10 Dropped / MCP Python SDK v2.4.0：新增 OAuth 客户端、Skills、扩展 API，并移除 Python 3.10 支持](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0) ⭐️ 7.5/10

rss · MCP Python SDK Releases · 12月18日 23:33

**「Affected Component（受影响组件）」** Package: \`mcp\` \(MCP Python SDK\), release v2.4.0. This release adds support for Python 3.15 and drops support for Python 3.10. / 受影响组件：\`mcp\`（MCP Python SDK）v2.4.0 版本。该版本新增对 Python 3.15 的支持，并移除对 Python 3.10 的支持。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Breaking change: Python 3.10 support is dropped, and the release notes state that some existing behaviour has changed, directing users to the &quot;Upgrading from 2.3&quot; section. Security-relevant changes: the new \`mcp.client.oauth\` package handles token storage, refresh, and browser-based authorization, and \`OAuthClientProvider\` plus other providers in \`mcp.client.auth\` are now deprecated \(still functional\). The Skills extension is in Beta and its API is provisional, and the SDK verifies each skill file against the size and SHA-256 digest published by the server. / 破坏性变动：本版本移除对 Python 3.10 的支持，且发布说明指出部分既有行为已发生变化，并提示阅读“Upgrading from 2.3”章节。安全相关变动：新增的 \`mcp.client.oauth\` 包负责令牌存储、刷新与浏览器授权流程，\`mcp.client.auth\` 中的 \`OAuthClientProvider\` 等提供者已被弃用（仍可使用）。Skills 扩展处于 Beta 阶段，API 为临时性；SDK 会依据服务端发布的文件大小与 SHA-256 摘要校验每个技能文件。

**「Action Required（建议操作/修复命令）」** Upgrade with \`pip install -U mcp\`. On Windows and macOS, use \`truststore\` 0.10.5 or newer with the new OAuth client; in an existing environment run \`pip install -U truststore\`. For Skills support, install \`mcp\[skills\]\`. Review the &quot;Upgrading from 2.3&quot; notes before upgrading, and plan migration away from the deprecated \`OAuthClientProvider\` and other providers in \`mcp.client.auth\`. / 使用 \`pip install -U mcp\` 升级。在 Windows 和 macOS 上，新 OAuth 客户端需搭配 \`truststore\` 0.10.5 或更高版本；在既有环境中运行 \`pip install -U truststore\`。如需 Skills 支持，请安装 \`mcp\[skills\]\`。升级前请阅读“Upgrading from 2.3”说明，并规划从已弃用的 \`OAuthClientProvider\` 及 \`mcp.client.auth\` 中其他提供者迁移。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0

**标签**: `#MCP`, `#SDK`, `#OAuth`, `#Breaking-Change`, `#New-Feature`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.353: MCP Server Skills GA, New MCP/JSON Output Options, and Data-Loss/Sandbox Fixes / Claude Code v2.1.353：MCP 服务器 Skills 正式可用、新增 MCP/JSON 输出能力，并修复数据丢失与沙箱回归](https://github.com/anthropics/claude-code/releases/tag/v2.1.353) ⭐️ 6.5/10

rss · Claude Code Releases · 12月18日 20:34

**「Affected Component（受影响组件）」** Claude Code CLI, SDK, desktop app Code tab, and cloud/Remote Control sessions at release v2.1.353, including MCP \(stdio and HTTP\) server integrations, the sandbox, \`/rewind\`, \`claude purge\`, \`claude doctor\`, and plugin/marketplace handling. / 受影响组件为 Claude Code v2.1.353 的 CLI、SDK、桌面应用 Code 标签页及云端/Remote Control 会话，涵盖 MCP（stdio 与 HTTP）服务器集成、沙箱、\`/rewind\`、\`claude purge\`、\`claude doctor\` 以及插件/市场处理逻辑。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or explicit breaking change is stated in the release notes. Security-relevant changes include: Skills from MCP servers are now generally available; \`$.mcp.call\` gains an \`\{ asApp: true \}\` option to invoke MCP tools marked app-only \(\`\_meta.ui.visibility: \[&quot;app&quot;\]\`\) that stay hidden from the model; and \`claude doctor\` now warns on macOS/Linux about Windows-style sandbox paths in user settings and about a managed \`sandbox.enabled: false\` that overrides a user&\#x27;s own sandbox setting. The release also fixes a 2.1.352 regression where an invalid managed \`sandbox\` value such as \`false\` turned the sandbox on and blocked all sites on macOS, and fixes \`find\` commands using both \`-prune\` and \`-delete\` deleting files in the pruned folder \(such commands are now refused\). / 发布说明未提及 CVE 或明确的破坏性变更。与安全相关的变动包括：MCP 服务器的 Skills 正式可用；\`$.mcp.call\` 新增 \`\{ asApp: true \}\` 选项，可调用标记为仅应用可见（\`\_meta.ui.visibility: \[&quot;app&quot;\]\`）且对模型隐藏的 MCP 工具；\`claude doctor\` 现会在 macOS/Linux 上对用户设置中的 Windows 风格沙箱路径，以及覆盖用户自身沙箱设置的托管 \`sandbox.enabled: false\` 发出警告。本次还修复了 2.1.352 的回归：无效的托管 \`sandbox\` 值（如 \`false\`）会开启沙箱并在 macOS 上阻断所有站点；并修复同时使用 \`-prune\` 与 \`-delete\` 的 \`find\` 命令会删除被剪枝目录中文件的问题（此类命令现被拒绝）。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.353 to pick up the data-loss and sandbox regression fixes. Review MCP servers that expose Skills or app-only tools \(\`\_meta.ui.visibility: \[&quot;app&quot;\]\`\) before enabling them, since Skills are now generally available and \`\{ asApp: true \}\` can invoke tools hidden from the model. Run \`claude doctor\` to check for Windows-style sandbox paths in your settings and for a managed \`sandbox.enabled: false\` overriding your sandbox configuration. Note the retirement warnings for Claude Opus 4.1 \(retired on Vertex on September 14, 2026; retires on Bedrock on January 8, 2027\) and use \`/model\` to switch. / 升级至 v2.1.353 以获取数据丢失与沙箱回归修复。在启用前审查暴露 Skills 或仅应用可见工具（\`\_meta.ui.visibility: \[&quot;app&quot;\]\`）的 MCP 服务器，因为 Skills 已正式可用且 \`\{ asApp: true \}\` 可调用对模型隐藏的工具。运行 \`claude doctor\` 检查设置中的 Windows 风格沙箱路径以及覆盖沙箱配置的托管 \`sandbox.enabled: false\`。注意 Claude Opus 4.1 的退役警告（Vertex 已于 2026 年 9 月 14 日退役；Bedrock 将于 2027 年 1 月 8 日退役），并使用 \`/model\` 切换模型。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.353 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.353

**标签**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Bug-Fix`, `#Sandbox`

---

<a id="item-ai-creator-4"></a>
### [langgraph-prebuilt 1.2.0: Python 3.10 Support Dropped and orjson Replaced by meteorjson / langgraph-prebuilt 1.2.0：移除 Python 3.10 支持并将 orjson 替换为 meteorjson](https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0) ⭐️ 6.5/10

rss · LangGraph Releases · 12月18日 16:06

**「Affected Component（受影响组件）」** langgraph-prebuilt 1.2.0 \(released alongside langgraph 1.3.5\), plus coordinated changes across langgraph, langgraph-sdk \(sdk-py\), and the LangGraph CLI. The release notes state Python 3.10 support was dropped in langgraph \(\#9977\), prebuilt \(\#9978\), sdk-py \(\#9979\), and cli \(\#9976\), and that orjson was replaced with meteorjson in the Python SDK and stores \(\#10101\). / 受影响组件为 langgraph-prebuilt 1.2.0（与 langgraph 1.3.5 一同发布），并涉及 langgraph、langgraph-sdk（sdk-py）及 LangGraph CLI 的协同变更。发布说明指出，langgraph（\#9977）、prebuilt（\#9978）、sdk-py（\#9979）和 cli（\#9976）均已移除 Python 3.10 支持，且 Python SDK 与 stores 中的 orjson 已被替换为 meteorjson（\#10101）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a compatibility-breaking release rather than a security advisory: Python 3.10 is no longer supported across the LangGraph packages, so environments pinned to 3.10 will fail to install or run the new versions. The dependency swap from orjson to meteorjson in the Python SDK and stores \(\#10101\) may also affect environments that relied on orjson being present transitively. No CVE, credential leak, sandbox escape, RCE, or malicious MCP server issue is evidenced in the supplied release notes. / 本次发布属于兼容性破坏性变更，而非安全公告：LangGraph 各包不再支持 Python 3.10，因此锁定在 3.10 的环境将无法安装或运行新版本。Python SDK 与 stores 中由 orjson 改为 meteorjson 的依赖替换（\#10101）也可能影响依赖 orjson 传递安装的环境。所提供的发布说明中未发现 CVE、凭据泄露、沙箱逃逸、RCE 或恶意 MCP 服务器问题。

**「Action Required（建议操作/修复命令）」** Upgrade the runtime to a Python version above 3.10 before adopting langgraph-prebuilt 1.2.0 or the matching langgraph 1.3.5 release, and pin versions if you must remain on Python 3.10. Review any code or lockfiles that depend on orjson being installed transitively, since it was replaced by meteorjson in the Python SDK and stores \(\#10101\). The release notes do not include exact upgrade commands, so use your standard package manager workflow \(e.g., pip install -U langgraph-prebuilt==1.2.0\) after confirming the interpreter version. / 在采用 langgraph-prebuilt 1.2.0 或对应的 langgraph 1.3.5 之前，请将运行时升级到高于 3.10 的 Python 版本；若必须停留在 Python 3.10，请锁定版本。请检查依赖 orjson 传递安装的代码或锁文件，因为 Python SDK 与 stores 中已将其替换为 meteorjson（\#10101）。发布说明未提供确切的升级命令，请在确认解释器版本后使用常规包管理流程（例如 pip install -U langgraph-prebuilt==1.2.0）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0

**标签**: `#LangGraph`, `#New-Feature`, `#Breaking-Change`, `#Dependencies`

---

<a id="item-ai-creator-5"></a>
### [openai-agents-python v0.28.0: MCP Session Renewal, Per-Agent MCP Approval, and Credential Isolation Fixes / openai-agents-python v0.28.0：MCP 会话续期、按 Agent 审批 MCP 工具与凭据隔离修复](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · 12月18日 17:09

**「Affected Component（受影响组件）」** openai-agents-python SDK, release v0.28.0 \(2026-12-18\), compared against v0.27.0. The release touches the MCP integration \(Streamable HTTP sessions, local MCP tool approval, prefetched tools\), the optional typed A2A client, the Codex tool environment handling, shell/patch tool approvals, and logging redaction. / openai-agents-python SDK v0.28.0（2026-12-18 发布，对比 v0.27.0）。本次发布涉及 MCP 集成（Streamable HTTP 会话、本地 MCP 工具审批、预取工具）、可选类型化 A2A 客户端、Codex 工具环境处理、shell/patch 工具审批以及日志脱敏。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes state no CVE, no explicit breaking change, and no benchmark. Security-relevant fixes include keeping host credentials out of explicit tool environments \(\#6685\), rechecking shell and patch tool approvals when resuming a run \(\#6692\), applying agent approval rules to prefetched MCP tools \(\#6678\), keeping hosted tool configuration out of saved approvals \(\#6634\), honoring tool data redaction on validation errors \(\#6675\), and keeping redaction enabled for unrecognized logging settings \(\#6633\). New capabilities include opt-in renewal for expired Streamable HTTP MCP sessions \(\#6658\) and per-agent approval for local MCP tool calls \(\#6660\). / 发布说明未声明 CVE、明确的破坏性变更或基准测试。与安全相关的修复包括：将宿主凭据排除在显式工具环境之外（\#6685）、恢复运行时重新检查 shell 与 patch 工具审批（\#6692）、对预取 MCP 工具应用 Agent 审批规则（\#6678）、避免将托管工具配置写入已保存的审批（\#6634）、在验证错误时遵守工具数据脱敏（\#6675），以及在无法识别的日志设置下保持脱敏启用（\#6633）。新增能力包括：对过期 Streamable HTTP MCP 会话的可选续期（\#6658）以及本地 MCP 工具调用的按 Agent 审批（\#6660）。

**「Action Required（建议操作/修复命令）」** Upgrade to openai-agents-python v0.28.0 to pick up the credential-isolation and approval-recheck fixes; the source does not provide an exact install command, so use your standard package manager to install the v0.28.0 release. If you cannot upgrade immediately, review any code that passes explicit tool environments to Codex tools and any resume flows that rely on previously saved shell/patch approvals, and restrict MCP server permissions. / 建议升级至 openai-agents-python v0.28.0 以获取凭据隔离与审批复查修复；原文未给出具体安装命令，请使用常规包管理器安装 v0.28.0 版本。若无法立即升级，请审查向 Codex 工具传递显式工具环境的代码以及依赖已保存 shell/patch 审批的恢复流程，并限制 MCP 服务器权限。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.28.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.28.0

**标签**: `#MCP`, `#A2A`, `#SDK-Release`, `#New-Feature`, `#Security-Fix`

---

<a id="item-ai-creator-6"></a>
### [OpenHands v1.57.0: Factories Overview Page and Dependency Bumps / OpenHands v1.57.0：Factories 概览页与依赖版本升级](https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0) ⭐️ 5.5/10

rss · OpenHands Releases · 12月18日 20:45

**「Affected Component（受影响组件）」** OpenHands v1.57.0 \(release date 2026-12-18\), including the Factories Overview UI and the automation service. This release bumps agent-server to 1.73.1, automation to 2.1.0, and extensions to 0.46.0. / OpenHands v1.57.0（发布日期 2026-12-18），涉及 Factories 概览界面与 automation 服务。本次发布将 agent-server 升级至 1.73.1、automation 升级至 2.1.0、extensions 升级至 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security fixes or breaking changes are listed in the v1.57.0 release notes. The changes are feature additions \(an Overview page with run totals, a merged PRs metric card, and persisted Overview layout in the automation service\) plus dependency version bumps. / v1.57.0 发布说明中未列出安全修复或破坏性变更。本次变更均为功能新增（带运行总数的概览页、合并 PR 指标卡片，以及在 automation 服务中持久化概览布局）以及依赖版本升级。

**「Action Required（建议操作/修复命令）」** No mandatory action is required for security reasons; upgrade to v1.57.0 if you want the new Factories Overview features. macOS users: the app is not yet signed with an Apple Developer ID, so Gatekeeper may report a downloaded build as &quot;damaged&quot;; after moving the app to Applications, clear the quarantine flag once and open normally: \`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`. Signing and notarization is tracked in issue \#16774. / 无需因安全原因采取强制操作；如需使用新的 Factories 概览功能可升级至 v1.57.0。macOS 用户注意：该应用尚未使用 Apple Developer ID 签名，Gatekeeper 可能将下载的构建标记为“已损坏”；将应用移至 Applications 后，清除一次隔离标记再正常打开：\`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`。签名与公证进度见 issue \#16774。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0

**标签**: `#OpenHands`, `#New-Feature`, `#Release`, `#Automation`

---

<a id="item-ai-creator-7"></a>
### [CrewAI 1.15.53: Optional openpyxl/pdfplumber Support, instructor Moved to litellm Extra, Checkpoint Resume / CrewAI 1.15.53：新增 openpyxl/pdfplumber 可选支持、instructor 移入 litellm extra、支持会话检查点恢复](https://github.com/crewAIInc/crewAI/releases/tag/1.15.53) ⭐️ 5.5/10

rss · crewAI Releases · 12月18日 18:13

**「Affected Component（受影响组件）」** CrewAI Python package, release 1.15.53. The release adds optional \`openpyxl\` and \`pdfplumber\` support, moves \`instructor\` into the CrewAI \`litellm\` extra, and enables resuming conversational checkpoints as conversations. / CrewAI Python 包 1.15.53 版本。该版本新增 \`openpyxl\` 与 \`pdfplumber\` 可选支持，将 \`instructor\` 移入 CrewAI 的 \`litellm\` extra，并支持将会话检查点作为会话恢复。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or explicit breaking change is stated in the release notes. The dependency change moving \`instructor\` into the \`litellm\` extra may affect environments that previously relied on \`instructor\` being installed by default, and the release includes security-relevant hardening fixes: rejecting non-finite values in flow JSON output, replacing pickle artifacts with JSON in training, treating non-UTF-8 token and cache files as unreadable, validating the YouTube host in \`YoutubeChannelLoader\`, rejecting negative \`max\_files\` in \`DirectoryLoader\`, and excluding hidden content in \`WebPageLoader\`. / 发布说明未声明 CVE、漏洞或明确的破坏性变更。将 \`instructor\` 移入 \`litellm\` extra 的依赖调整可能影响此前依赖默认安装 \`instructor\` 的环境；该版本还包含多项与安全相关的加固修复：拒绝 flow JSON 输出中的非有限值、训练中用 JSON 替换 pickle 产物、将非 UTF-8 的 token 与缓存文件视为不可读、在 \`YoutubeChannelLoader\` 中校验 YouTube 主机、在 \`DirectoryLoader\` 中拒绝负数 \`max\_files\`，以及在 \`WebPageLoader\` 中排除隐藏内容。

**「Action Required（建议操作/修复命令）」** Upgrade to CrewAI 1.15.53 and verify that any environment relying on \`instructor\` installs the \`litellm\` extra or declares \`instructor\` explicitly; install \`openpyxl\` or \`pdfplumber\` only if those optional loaders are needed. No exact CLI command is provided in the source, so pin the version in your dependency manifest and re-run your test suite after upgrading. / 升级至 CrewAI 1.15.53，并确认依赖 \`instructor\` 的环境已安装 \`litellm\` extra 或显式声明 \`instructor\`；仅在需要相应可选加载器时安装 \`openpyxl\` 或 \`pdfplumber\`。原文未提供确切 CLI 命令，建议在依赖清单中固定版本，并在升级后重新运行测试套件。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.53 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.53

**标签**: `#CrewAI`, `#New-Feature`, `#Bug-Fix`, `#SDK`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*