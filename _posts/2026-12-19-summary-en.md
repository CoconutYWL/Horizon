---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-19 (EN)"
date: 2026-12-19
lang: en
---

> From 21 items, 7 important content pieces were selected

---

## Executive TL;DR / 核心摘要

The top risk today is v2.9.0, which patches credential leakage in mcp-server-git and a quadratic-time CPU DoS in server-filesystem, but requires explicit npm installs from date-versioned releases. Breaking changes also arrive as MCP Python SDK v2.4.0 and LangGraph 1.2.0 drop Python 3.10, while Claude Code v2.1.353 and openai-agents-python v0.28.0 expand MCP Skills, A2A, and approval controls.

今日最高风险是 v2.9.0，修复了 mcp-server-git 的凭据泄露和 server-filesystem 的二次方时间 CPU DoS，但需从按日期版本化的发布中显式 npm 安装。破坏性变更方面，MCP Python SDK v2.4.0 与 LangGraph 1.2.0 均放弃 Python 3.10 支持，而 Claude Code v2.1.353 和 openai-agents-python v0.28.0 扩展了 MCP Skills、A2A 与审批控制。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [MCP Servers v2.9.0: Credential Leak and CPU DoS Fixes / MCP Servers v2.9.0：凭据泄露与 CPU DoS 修复](#item-ai-creator-1) ⭐️ 8.5/10
2. [MCP Python SDK v2.4.0: OAuth Client, Skills, Extensions API, and Python 3.10 Dropped / MCP Python SDK v2.4.0：新增 OAuth 客户端、Skills、扩展 API，并停止支持 Python 3.10](#item-ai-creator-2) ⭐️ 7.5/10
3. [Claude Code v2.1.353: MCP Server Skills GA, New MCP/JSON Capabilities, and Data-Loss/Sandbox Fixes / Claude Code v2.1.353：MCP 服务器 Skills 正式可用、新增 MCP/JSON 能力并修复数据丢失与沙箱回归](#item-ai-creator-3) ⭐️ 6.5/10
4. [langgraph-prebuilt 1.2.0: Python 3.10 Support Dropped and orjson Replaced / langgraph-prebuilt 1.2.0：移除 Python 3.10 支持并替换 orjson](#item-ai-creator-4) ⭐️ 6.5/10
5. [openai-agents-python v0.28.0: MCP Session Renewal, Per-Agent MCP Approval, and Credential-Isolation Fixes / openai-agents-python v0.28.0：MCP 会话续期、按 Agent 的 MCP 审批与凭据隔离修复](#item-ai-creator-5) ⭐️ 6.5/10
6. [OpenHands v1.57.0: Factories Overview Page and Dependency Bumps / OpenHands v1.57.0：Factories 概览页与依赖版本升级](#item-ai-creator-6) ⭐️ 5.5/10
7. [CrewAI 1.15.53: Optional Dependency Additions, Checkpoint Resume, and Bug Fixes / CrewAI 1.15.53：可选依赖新增、检查点恢复与缺陷修复](#item-ai-creator-7) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [MCP Servers v2.9.0: Credential Leak and CPU DoS Fixes / MCP Servers v2.9.0：凭据泄露与 CPU DoS 修复](https://github.com/modelcontextprotocol/servers/releases/tag/v2.9.0) ⭐️ 8.5/10

rss · MCP Servers Releases · Dec 18, 07:16

**「Affected Component（受影响组件）」** \`@modelcontextprotocol/server-filesystem\` through 2.4.3 \(fixed in 2.5.0\) and \`mcp-server-git\` 2026.11.4 through 2026.12.11 \(fixed in 2026.12.18\), both published as part of the MCP servers v2.9.0 release. / \`@modelcontextprotocol/server-filesystem\` 2.4.3 及更早版本（2.5.0 修复）与 \`mcp-server-git\` 2026.11.4 至 2026.12.11（2026.12.18 修复），均随 MCP servers v2.9.0 发布。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** \`mcp-server-git\`&\#x27;s \`git\_remote\` returned the command line of an \`ext::\` remote to the model, including any token on it, because credential redaction only matched URL patterns \(GHSA-3vc8-qc33-7g2j\). \`server-filesystem\`&\#x27;s \`read\_text\_file\` with \`head\` or \`tail\` ran in quadratic time on files with very long lines or no line breaks, holding the server at 100% CPU \(GHSA-rppc-7pwm-qf4p\). Separately, the TypeScript servers moved from date versions \(2025.x, 2026.x\) to semantic versions, and package managers rank 2.5.0 below every date version, so they will not offer it as an upgrade. / \`mcp-server-git\` 的 \`git\_remote\` 会将 \`ext::\` 远程的命令行（含其中任何令牌）返回给模型，因为凭据脱敏仅匹配 URL 模式（GHSA-3vc8-qc33-7g2j）。\`server-filesystem\` 的 \`read\_text\_file\` 在带 \`head\` 或 \`tail\` 时对超长行或无换行文件呈二次时间复杂度，使服务器 CPU 占用达 100%（GHSA-rppc-7pwm-qf4p）。此外，TypeScript 服务器已从日期版本（2025.x、2026.x）迁移到语义化版本，包管理器将 2.5.0 排在所有日期版本之下，因此不会将其作为升级提供。

**「Action Required（建议操作/修复命令）」** Upgrade \`@modelcontextprotocol/server-filesystem\` to 2.5.0 and \`mcp-server-git\` to 2026.12.18. If you are on a date version of \`@modelcontextprotocol/server-filesystem\`, install the new version explicitly: \`npm install @modelcontextprotocol/server-filesystem@2.5.0\`. / 将 \`@modelcontextprotocol/server-filesystem\` 升级至 2.5.0，将 \`mcp-server-git\` 升级至 2026.12.18。若你使用的是 \`@modelcontextprotocol/server-filesystem\` 的日期版本，请显式安装新版本：\`npm install @modelcontextprotocol/server-filesystem@2.5.0\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.9.0 \| GHSA-rppc-7pwm-qf4p: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-rppc-7pwm-qf4p \| GHSA-3vc8-qc33-7g2j: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-3vc8-qc33-7g2j \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.9.0

**Tags**: `#MCP`, `#Security-Fix`, `#GHSA`, `#Credential-Exposure`, `#DoS`

---

<a id="item-ai-creator-2"></a>
### [MCP Python SDK v2.4.0: OAuth Client, Skills, Extensions API, and Python 3.10 Dropped / MCP Python SDK v2.4.0：新增 OAuth 客户端、Skills、扩展 API，并停止支持 Python 3.10](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0) ⭐️ 7.5/10

rss · MCP Python SDK Releases · Dec 18, 23:33

**「Affected Component（受影响组件）」** The \`mcp\` Python SDK \(modelcontextprotocol/python-sdk\) release v2.4.0. This release drops support for Python 3.10 and adds support for Python 3.15. / 受影响组件为 \`mcp\` Python SDK（modelcontextprotocol/python-sdk）v2.4.0 版本。该版本停止支持 Python 3.10，并新增对 Python 3.15 的支持。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** v2.4.0 drops Python 3.10 support and states that some existing behaviour has changed, directing users to the &quot;Upgrading from 2.3&quot; notes. The new OAuth client introduces token storage and refresh flows \(\`BrowserAuth\`, \`OAuthApp\`, \`ClientCredentialsAuth\`, \`BearerAuth\`\), and \`OAuthClientProvider\` plus other providers in \`mcp.client.auth\` are now deprecated but still functional. The Skills extension is in Beta, so its API is provisional and may change in a 2.x minor release. / v2.4.0 停止支持 Python 3.10，并说明部分现有行为已发生变化，要求用户阅读“Upgrading from 2.3”升级说明。新的 OAuth 客户端引入令牌存储与刷新流程（\`BrowserAuth\`、\`OAuthApp\`、\`ClientCredentialsAuth\`、\`BearerAuth\`），\`mcp.client.auth\` 中的 \`OAuthClientProvider\` 等提供程序现已弃用但仍可用。Skills 扩展处于 Beta 阶段，其 API 为临时性，可能在 2.x 次版本中变更。

**「Action Required（建议操作/修复命令）」** Upgrade with \`pip install -U mcp\`, and review the &quot;Upgrading from 2.3&quot; section before deploying since existing behaviour has changed. On Windows and macOS, use \`truststore\` 0.10.5 or newer with the new OAuth client; in an existing environment run \`pip install -U truststore\`. For Skills support, install \`mcp\[skills\]\`. Migrate from the deprecated \`OAuthClientProvider\` when ready. / 使用 \`pip install -U mcp\` 升级，并在部署前阅读“Upgrading from 2.3”章节，因为现有行为已发生变化。在 Windows 和 macOS 上使用新 OAuth 客户端时，需使用 \`truststore\` 0.10.5 或更高版本；在现有环境中运行 \`pip install -U truststore\`。如需 Skills 支持，请安装 \`mcp\[skills\]\`。准备好后从已弃用的 \`OAuthClientProvider\` 迁移。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0 \| 原文公告链接：https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0

**Tags**: `#MCP`, `#SDK`, `#OAuth`, `#Breaking-Change`, `#New-Feature`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.353: MCP Server Skills GA, New MCP/JSON Capabilities, and Data-Loss/Sandbox Fixes / Claude Code v2.1.353：MCP 服务器 Skills 正式可用、新增 MCP/JSON 能力并修复数据丢失与沙箱回归](https://github.com/anthropics/claude-code/releases/tag/v2.1.353) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 18, 20:34

**「Affected Component（受影响组件）」** Claude Code CLI, SDK, desktop app Code tab, and cloud/Remote Control sessions at release v2.1.353, including MCP \(stdio and HTTP\) server integrations, plugin/marketplace handling, and the sandbox. Several fixes address regressions introduced in v2.1.348 and v2.1.352. / 受影响组件为 Claude Code CLI、SDK、桌面应用 Code 标签页及云端/Remote Control 会话的 v2.1.353 版本，涵盖 MCP（stdio 与 HTTP）服务器集成、插件/市场处理及沙箱。多项修复针对 v2.1.348 与 v2.1.352 引入的回归。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No confirmed CVE or explicit breaking change is stated in the release notes. Security-relevant changes include: MCP server Skills reaching general availability; an \`\{ asApp: true \}\` option for \`$.mcp.call\` to invoke app-only MCP tools \(\`\_meta.ui.visibility: \[&quot;app&quot;\]\`\) hidden from the model; and fixes for data-loss and sandbox regressions, including \`/rewind\` overwriting or deleting files, \`claude purge\` deleting files shared with a similarly named project, \`find -prune -delete\` deleting files in pruned folders \(now refused\), and an invalid managed \`sandbox\` value turning the sandbox on and blocking all sites on macOS \(regression in 2.1.352\). / 发布说明未确认 CVE 或明确的破坏性变更。与安全相关的变动包括：MCP 服务器 Skills 正式可用；\`$.mcp.call\` 新增 \`\{ asApp: true \}\` 选项以调用对模型隐藏的 app-only MCP 工具（\`\_meta.ui.visibility: \[&quot;app&quot;\]\`）；以及多项数据丢失与沙箱回归修复，包括 \`/rewind\` 覆盖或删除文件、\`claude purge\` 删除与同名项目共享的文件、\`find -prune -delete\` 删除被剪枝目录中的文件（现已被拒绝），以及无效的托管 \`sandbox\` 值导致 macOS 上沙箱开启并阻断所有站点（2.1.352 回归）。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.353 to pick up the data-loss and sandbox regression fixes. Review managed settings for invalid \`sandbox\` values \(e.g., \`false\`\) and run \`claude doctor\`, which now warns on macOS and Linux about Windows-style sandbox paths and a managed \`sandbox.enabled: false\` overriding your own setting. If you use MCP servers, validate Skills and any app-only tool invocation via \`\{ asApp: true \}\` before relying on them. For Opus 4.1, use \`/model\` to switch ahead of retirement \(Bedrock January 8, 2027; Vertex September 14, 2026\). / 升级至 v2.1.353 以获取数据丢失与沙箱回归修复。检查托管设置中是否存在无效的 \`sandbox\` 值（如 \`false\`），并运行 \`claude doctor\`，该命令现会在 macOS 和 Linux 上对 Windows 风格沙箱路径以及覆盖你自身设置的托管 \`sandbox.enabled: false\` 发出警告。若使用 MCP 服务器，请在依赖 Skills 及通过 \`\{ asApp: true \}\` 调用 app-only 工具前先行验证。对于 Opus 4.1，请在退役前使用 \`/model\` 切换（Bedrock 为 2027 年 1 月 8 日；Vertex 为 2026 年 9 月 14 日）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.353 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.353

**Tags**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Bug-Fix`, `#Sandbox`

---

<a id="item-ai-creator-4"></a>
### [langgraph-prebuilt 1.2.0: Python 3.10 Support Dropped and orjson Replaced / langgraph-prebuilt 1.2.0：移除 Python 3.10 支持并替换 orjson](https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0) ⭐️ 6.5/10

rss · LangGraph Releases · Dec 18, 16:06

**「Affected Component（受影响组件）」** langgraph-prebuilt 1.2.0 \(released alongside langgraph 1.3.5\), plus coordinated changes across langgraph, langgraph-prebuilt, langgraph-sdk \(sdk-py\), and the CLI that drop Python 3.10 support. The release also replaces orjson with meteorjson in the Python SDK and stores. / 受影响组件为 langgraph-prebuilt 1.2.0（与 langgraph 1.3.5 一同发布），以及 langgraph、langgraph-prebuilt、langgraph-sdk（sdk-py）和 CLI 中协同移除 Python 3.10 支持的变更。该版本还在 Python SDK 和 stores 中用 meteorjson 替换了 orjson。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a compatibility-breaking release rather than a security advisory: Python 3.10 support is dropped across langgraph, prebuilt, sdk-py, and the CLI \(\#9977, \#9978, \#9979, \#9976\), so environments pinned to Python 3.10 will no longer be supported. The dependency change replaces orjson with meteorjson in the Python SDK and stores \(\#10101\), which may affect serialization behavior or dependency resolution. The release also adds a feature to name the tool call in the config ToolNode runs a tool with \(\#10192\); no CVE or vulnerability is evidenced in the supplied material. / 这是兼容性破坏性发布而非安全公告：langgraph、prebuilt、sdk-py 和 CLI 均移除 Python 3.10 支持（\#9977、\#9978、\#9979、\#9976），因此固定在 Python 3.10 的环境将不再受支持。依赖变更在 Python SDK 和 stores 中用 meteorjson 替换 orjson（\#10101），可能影响序列化行为或依赖解析。该版本还新增在 ToolNode 运行工具的配置中命名工具调用的能力（\#10192）；所提供材料中未发现 CVE 或漏洞证据。

**「Action Required（建议操作/修复命令）」** Upgrade environments to a supported Python version \(3.11 or later\) before adopting langgraph-prebuilt 1.2.0, and review any code or dependency pins that assume orjson is present, since it is replaced by meteorjson in the Python SDK and stores. If you must remain on Python 3.10, pin langgraph-prebuilt to 1.1.3 and avoid the coordinated Python 3.10 removal changes. No exact upgrade command is provided in the source. / 在采用 langgraph-prebuilt 1.2.0 前，请将环境升级到受支持的 Python 版本（3.11 或更高），并检查任何假定存在 orjson 的代码或依赖锁定，因为 Python SDK 和 stores 已将其替换为 meteorjson。如果必须继续使用 Python 3.10，请将 langgraph-prebuilt 固定到 1.1.3，并避免协同移除 Python 3.10 支持的变更。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0

**Tags**: `#LangGraph`, `#New-Feature`, `#Breaking-Change`, `#Dependencies`

---

<a id="item-ai-creator-5"></a>
### [openai-agents-python v0.28.0: MCP Session Renewal, Per-Agent MCP Approval, and Credential-Isolation Fixes / openai-agents-python v0.28.0：MCP 会话续期、按 Agent 的 MCP 审批与凭据隔离修复](https://github.com/openai/openai-agents-python/releases/tag/v0.28.0) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · Dec 18, 17:09

**「Affected Component（受影响组件）」** openai-agents-python SDK, release v0.28.0 \(2026-12-18\), compared against v0.27.0. The release touches the MCP integration \(Streamable HTTP sessions, local MCP tool approval\), the optional typed A2A client, approvals for shell and patch tools, and the Codex tool environment handling. / openai-agents-python SDK，版本 v0.28.0（2026-12-18），对比基线为 v0.27.0。本次发布涉及 MCP 集成（Streamable HTTP 会话、本地 MCP 工具审批）、可选类型化 A2A 客户端、shell 与 patch 工具审批，以及 Codex 工具环境处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes state no CVE and no explicit breaking change. Security-relevant fixes include keeping host credentials out of explicit tool environments \(\#6685\), rechecking shell and patch tool approvals when resuming a run \(\#6692\), applying agent approval rules to prefetched MCP tools \(\#6678\), keeping hosted tool configuration out of saved approvals \(\#6634\), honoring tool data redaction on validation errors \(\#6675\), and keeping redaction enabled for unrecognized logging settings \(\#6633\). New opt-in capabilities—renewal for expired Streamable HTTP MCP sessions \(\#6658\) and per-agent approval for local MCP tool calls \(\#6660\)—change MCP session and approval behavior and should be reviewed before enabling. / 发布说明未声明 CVE，也未声明明确的破坏性变更。与安全相关的修复包括：将宿主凭据排除在显式工具环境之外（\#6685）、恢复运行时重新检查 shell 与 patch 工具审批（\#6692）、对预取 MCP 工具应用 Agent 审批规则（\#6678）、不将托管工具配置写入已保存的审批（\#6634）、在验证错误时遵守工具数据脱敏（\#6675），以及日志设置无法识别时仍保持脱敏开启（\#6633）。新增的可选能力——过期 Streamable HTTP MCP 会话续期（\#6658）与本地 MCP 工具调用的按 Agent 审批（\#6660）——会改变 MCP 会话与审批行为，启用前应先行评估。

**「Action Required（建议操作/修复命令）」** Upgrade to openai-agents-python v0.28.0 to pick up the credential-isolation and approval-recheck fixes; the release notes do not provide an exact install command, so use your normal package manager to install version 0.28.0. Review and explicitly enable the new opt-in MCP behaviors \(Streamable HTTP session renewal and per-agent local MCP tool approval\) only after confirming they match your approval and session policies. / 升级至 openai-agents-python v0.28.0 以获取凭据隔离与审批复查修复；发布说明未给出具体安装命令，请使用常规包管理器安装 0.28.0 版本。在确认符合自身审批与会话策略后，再显式启用新的可选 MCP 行为（Streamable HTTP 会话续期与按 Agent 的本地 MCP 工具审批）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.28.0 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.28.0

**Tags**: `#MCP`, `#A2A`, `#SDK-Release`, `#New-Feature`, `#Security-Fix`

---

<a id="item-ai-creator-6"></a>
### [OpenHands v1.57.0: Factories Overview Page and Dependency Bumps / OpenHands v1.57.0：Factories 概览页与依赖版本升级](https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0) ⭐️ 5.5/10

rss · OpenHands Releases · Dec 18, 20:45

**「Affected Component（受影响组件）」** OpenHands v1.57.0 \(release date 2026-12-18\), including the Factories UI and automation service. This release bumps agent-server to 1.73.1, automation to 2.1.0, and extensions to 0.46.0. / OpenHands v1.57.0（发布日期 2026-12-18），涉及 Factories 界面与 automation 服务。本次发布将 agent-server 升级至 1.73.1、automation 升级至 2.1.0、extensions 升级至 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list no security fixes, CVEs, or breaking changes. Changes are limited to new Factories features \(an Overview page with run totals, a merged PRs metric card, and persisted Overview layout in the automation service\) plus dependency version bumps. One operational caveat: the macOS build is not signed with an Apple Developer ID, so Gatekeeper may report a downloaded build as &quot;damaged&quot;; this is quarantine behavior, not file corruption. / 发布说明未列出任何安全修复、CVE 或破坏性变更。变更仅限于 Factories 新功能（带运行总数的概览页、合并 PR 指标卡，以及在 automation 服务中持久化概览布局）以及依赖版本升级。一项运维注意事项：macOS 构建尚未使用 Apple Developer ID 签名，因此 Gatekeeper 可能将下载的构建报告为“已损坏”；这是隔离机制行为，并非文件损坏。

**「Action Required（建议操作/修复命令）」** No security-driven action is required by this release; upgrade to v1.57.0 if you want the new Factories Overview features. macOS users who see a &quot;damaged&quot; warning after moving the app to Applications can clear the quarantine flag once and then open normally: \`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`. Signing and notarization is tracked in issue \#16774. / 本次发布无需因安全原因采取操作；如需新的 Factories 概览功能可升级至 v1.57.0。macOS 用户将应用移至 Applications 后若看到“已损坏”警告，可清除一次隔离标记后正常打开：\`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`。签名与公证工作跟踪于 issue \#16774。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.57.0

**Tags**: `#OpenHands`, `#New-Feature`, `#Release`, `#Automation`

---

<a id="item-ai-creator-7"></a>
### [CrewAI 1.15.53: Optional Dependency Additions, Checkpoint Resume, and Bug Fixes / CrewAI 1.15.53：可选依赖新增、检查点恢复与缺陷修复](https://github.com/crewAIInc/crewAI/releases/tag/1.15.53) ⭐️ 5.5/10

rss · crewAI Releases · Dec 18, 18:13

**「Affected Component（受影响组件）」** CrewAI release 1.15.53 \(the release tag is the only version identifier provided; no affected version range is stated\). / CrewAI 1.15.53 版本（发布标签是唯一提供的版本标识；未说明受影响版本范围）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or explicit breaking change is stated in the release notes. The release adds optional openpyxl and pdfplumber support, moves instructor into the litellm extra, enables resuming conversational checkpoints as conversations, and includes hardening-style fixes such as rejecting non-finite values in flow JSON output, replacing pickle artifacts with JSON in training, rejecting negative max\_files in DirectoryLoader, validating the YouTube host in YoutubeChannelLoader, excluding hidden content in WebPageLoader, and treating non-UTF-8 token and cache files as unreadable. / 发布说明中未声明 CVE、漏洞或明确的破坏性变更。该版本新增可选的 openpyxl 与 pdfplumber 支持，将 instructor 移入 litellm extra，支持将对话检查点作为对话恢复，并包含若干加固类修复，例如拒绝 flow JSON 输出中的非有限值、在训练中以 JSON 替换 pickle 产物、在 DirectoryLoader 中拒绝负的 max\_files、在 YoutubeChannelLoader 中校验 YouTube 主机、在 WebPageLoader 中排除隐藏内容，以及将非 UTF-8 的 token 与缓存文件视为不可读。

**「Action Required（建议操作/修复命令）」** No exact upgrade command is provided in the source. Safest verified mitigation: upgrade to CrewAI 1.15.53 and, if you rely on instructor, install it via the litellm extra as described in the release notes; review the dependency changes \(openpyxl, pdfplumber, instructor moved to the litellm extra\) before deploying. / 原文未提供确切的升级命令。最稳妥的已验证缓解措施：升级至 CrewAI 1.15.53；若依赖 instructor，请按发布说明通过 litellm extra 安装；部署前请复核依赖变更（openpyxl、pdfplumber、instructor 移入 litellm extra）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.53 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.53

**Tags**: `#CrewAI`, `#New-Feature`, `#Bug-Fix`, `#SDK`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*