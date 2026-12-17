---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-17 (ZH)"
date: 2026-12-17
lang: zh
---

> 从 28 条内容中筛选出 9 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top risks are two high-severity authentication and permission bypasses: an iOS camera permission bypass (CVE-2026-86990) that ignored a user's 'Don't Allow' tap, and PgBouncer 1.26.2 fixing 10 CVEs including a login bypass using the password 'MD5'. On the agent tooling side, Claude Code v2.1.349, Cline v4.1.29, and Cline SDK v0.2.3 add MCP event subscriptions, local model support, and folder/workspace trust prompts, with breaking provider config changes in the SDK.

今日最严重的风险是两起高危认证与权限绕过：iOS 相机权限绕过（CVE-2026-86990）在用户点击“不允许”后仍可访问相机，以及 PgBouncer 1.26.2 修复的 10 个 CVE，其中包括使用密码“MD5”即可登录的认证绕过。在 Agent 工具方面，Claude Code v2.1.349、Cline v4.1.29 与 Cline SDK v0.2.3 新增了 MCP 事件订阅、本地模型支持和文件夹/工作区信任提示，SDK 还包含破坏性的 provider 配置变更。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [iOS Camera Permission Bypass \(CVE-2026-86990\): &\#x27;Don&\#x27;t Allow&\#x27; Did Not Block Camera Access / iOS 相机权限绕过（CVE-2026-86990）：点击“不允许”未能阻止相机访问](#item-ai-creator-1) ⭐️ 8.5/10
2. [PgBouncer 1.26.2 Fixes 10 CVEs, Including Authentication Bypass via Password &\#x27;MD5&\#x27; / PgBouncer 1.26.2 修复 10 个 CVE，包括使用密码 &\#x27;MD5&\#x27; 的认证绕过](#item-ai-creator-2) ⭐️ 8.5/10
3. [Claude Code v2.1.349: Opt-in MCP Event Subscriptions, Auth Prompts, and Sandbox Fixes / Claude Code v2.1.349：可选 MCP 事件订阅、认证提示与沙箱修复](#item-ai-creator-3) ⭐️ 6.5/10
4. [Cline v4.1.29: Local Models Tab, Folder Trust Prompt, and Model Catalog Changes / Cline v4.1.29：本地模型标签页、文件夹信任提示与模型目录变更](#item-ai-creator-4) ⭐️ 6.5/10
5. [Cline SDK v0.2.3: Local Model Management, Workspace Trust, and Breaking Provider Config Changes / Cline SDK v0.2.3：本地模型管理、工作区信任与破坏性 Provider 配置变更](#item-ai-creator-5) ⭐️ 6.5/10
6. [Cline Desktop v0.0.52: Local Model Management, Folder Trust Prompt, and Prompt Caching / Cline Desktop v0.0.52：本地模型管理、文件夹信任提示与提示缓存](#item-ai-creator-6) ⭐️ 6.5/10
7. [Cline CLI v3.0.77: Workspace Trust Gate, Local Models, and Provider/Token Changes / Cline CLI v3.0.77：工作区信任门禁、本地模型与提供商/令牌变更](#item-ai-creator-7) ⭐️ 6.5/10
8. [pydantic-ai v2.82.0: New Agent/Durability APIs and Rubric Inference Deprecation / pydantic-ai v2.82.0：新增 Agent/持久化 API 并弃用 Rubric 隐式推断](#item-ai-creator-8) ⭐️ 6.5/10
9. [LangGraph 1.3.4: \`step\_timeout\` Deprecated on \`invoke\(\)\` and \`stream\(\)\` / LangGraph 1.3.4：\`invoke\(\)\` 与 \`stream\(\)\` 的 \`step\_timeout\` 参数已弃用](#item-ai-creator-9) ⭐️ 6.0/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [iOS Camera Permission Bypass \(CVE-2026-86990\): &\#x27;Don&\#x27;t Allow&\#x27; Did Not Block Camera Access / iOS 相机权限绕过（CVE-2026-86990）：点击“不允许”未能阻止相机访问](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/) ⭐️ 8.5/10

hackernews · MrFinch · 12月16日 19:19 · [社区讨论](https://news.ycombinator.com/item?id=50924548)

**「Affected Component（受影响组件）」** Apple iOS/iPadOS, macOS, and visionOS camera permission controls, tracked as CVE-2026-86990. Per the source, fixes were released on 26 October 2026 in iOS and iPadOS 27.2, 26.7.2, and 18.7.11, macOS 27.2 and 26.7.2, and visionOS 27.2. / 受影响的组件为 Apple iOS/iPadOS、macOS 与 visionOS 的相机权限控制，编号 CVE-2026-86990。据原文，修复于 2026 年 10 月 26 日随 iOS 与 iPadOS 27.2、26.7.2、18.7.11，macOS 27.2 与 26.7.2，以及 visionOS 27.2 发布。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The disclosed vulnerability is a platform permission bypass: an app could access the camera even after the user tapped &\#x27;Don&\#x27;t Allow&\#x27; on the permission prompt, undermining a core privacy control. This is a confirmed platform-level privacy issue rather than an AI Agent/MCP-specific flaw, though it affects any agent or app relying on OS camera consent. / 该漏洞属于平台级权限绕过：即使用户在权限弹窗中点击“不允许”，应用仍可访问相机，从而削弱核心隐私控制。这是已确认的平台级隐私问题，并非 AI Agent/MCP 专属缺陷，但会影响任何依赖操作系统相机授权的 Agent 或应用。

**「Action Required（建议操作/修复命令）」** Update to the patched releases: iOS/iPadOS 27.2, 26.7.2, or 18.7.11; macOS 27.2 or 26.7.2; visionOS 27.2. Where immediate updates are not possible, restrict camera access for untrusted apps and review which apps hold camera permission. No exact CLI command is provided in the source. / 请升级至已修复版本：iOS/iPadOS 27.2、26.7.2 或 18.7.11；macOS 27.2 或 26.7.2；visionOS 27.2。若无法立即更新，应限制不受信任应用的相机访问，并审查哪些应用持有相机权限。原文未提供具体命令行命令。

**「Source（原文链接）」** Original Post / Advisory: https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/ \| 原文链接：https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/

**标签**: `#CVE`, `#Security`, `#iOS`, `#Privacy`, `#Permission-Bypass`

---

<a id="item-ai-creator-2"></a>
### [PgBouncer 1.26.2 Fixes 10 CVEs, Including Authentication Bypass via Password &\#x27;MD5&\#x27; / PgBouncer 1.26.2 修复 10 个 CVE，包括使用密码 &\#x27;MD5&\#x27; 的认证绕过](https://www.pgbouncer.org/changelog.html#pgbouncer-126x) ⭐️ 8.5/10

hackernews · wondersky · 12月17日 01:12 · [社区讨论](https://news.ycombinator.com/item?id=50928992)

**「Affected Component（受影响组件）」** PgBouncer, the PostgreSQL connection pooler. The supplied material identifies version 1.26.2 as the release that fixes 10 CVEs, but does not specify the exact affected version range or per-CVE details. / PgBouncer（PostgreSQL 连接池）。所提供材料指出 1.26.2 版本修复了 10 个 CVE，但未给出确切的受影响版本范围或每个 CVE 的细节。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** PgBouncer 1.26.2 patches 10 CVEs, most notably an authentication bypass that allows login with the password &\#x27;MD5&\#x27;. Community comments describe this as a long-standing flaw \(cited as open for 13 years\) and reference a code comment about setting an md5 password to an impossible value so nothing will ever match. The supplied material does not include per-CVE severity ratings or affected-version specifics. / PgBouncer 1.26.2 修复了 10 个 CVE，其中最突出的是允许使用密码 &\#x27;MD5&\#x27; 登录的认证绕过漏洞。社区评论称这是一个长期存在的缺陷（据称已存在 13 年），并引用了一段代码注释，内容是将 md5 密码设置为一个不可能匹配的值。所提供材料未包含每个 CVE 的严重性评级或受影响版本细节。

**「Action Required（建议操作/修复命令）」** Upgrade PgBouncer to 1.26.2. The supplied material does not include exact upgrade commands, so follow your distribution&\#x27;s or build-from-source upgrade procedure and verify the running version after upgrading. / 将 PgBouncer 升级到 1.26.2。所提供材料未包含确切的升级命令，请按照你的发行版或源码编译升级流程操作，并在升级后确认运行版本。

**「Source（原文链接）」** Original Release / Advisory: https://www.pgbouncer.org/changelog.html\#pgbouncer-126x \| 原文公告链接：https://www.pgbouncer.org/changelog.html\#pgbouncer-126x

**标签**: `#CVE`, `#Security`, `#Authentication-Bypass`, `#PgBouncer`, `#PostgreSQL`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.349: Opt-in MCP Event Subscriptions, Auth Prompts, and Sandbox Fixes / Claude Code v2.1.349：可选 MCP 事件订阅、认证提示与沙箱修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) ⭐️ 6.5/10

rss · Claude Code Releases · 12月16日 18:15

**「Affected Component（受影响组件）」** Claude Code CLI v2.1.349 \(release tag v2.1.349\), including its MCP client, sandbox, permission system, plugin system, and Agent SDK session handling. / Claude Code CLI v2.1.349（发布标签 v2.1.349），涉及 MCP 客户端、沙箱、权限系统、插件系统及 Agent SDK 会话处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release adds opt-in beta MCP server event subscriptions \(Pro, Max, Ultra\), a sign-in prompt when an MCP server or claude.ai connector requests authentication during a tool call, and the CLAUDE\_CODE\_WEB\_SEARCH\_MODEL environment variable. Security-relevant behavior changes include sandboxed sessions on macOS/Linux now running shell startup files in an empty folder \(project-only aliases/functions and Claude Desktop variables no longer load\), sandboxed Bash commands that set variables asking before running outside the sandbox \(or being refused in claude -p\) when the shell reads a startup file such as .zshenv, and sandbox allowRead/allowWrite paths ending in a space now matching only that exact name. The release also fixes MCP sign-in not requesting the scope named by the server, which could yield a token the server then refused, and fixes /web-setup uploading an expiring GitHub CLI token that cloud sessions cannot renew. No CVE or high-risk vulnerability is indicated in the supplied material. / 本版本新增可选 Beta 的 MCP 服务器事件订阅（Pro、Max、Ultra）、MCP 服务器或 claude.ai 连接器在工具调用期间请求认证时的登录提示，以及 CLAUDE\_CODE\_WEB\_SEARCH\_MODEL 环境变量。与安全相关的行为变更包括：macOS/Linux 沙箱会话现在在空目录中运行 shell 启动文件（项目专属别名/函数及 Claude Desktop 变量不再加载）；当 shell 为每条命令读取 .zshenv 等启动文件时，设置变量的沙箱 Bash 命令在沙箱外运行前会先询问（在 claude -p 中则被拒绝）；以空格结尾的沙箱 allowRead/allowWrite 路径现在仅匹配该精确名称。此外修复了 MCP 登录未请求服务器指定 scope（可能导致服务器拒绝该令牌）以及 /web-setup 上传云会话无法续期的 GitHub CLI 令牌的问题。所提供材料未表明存在 CVE 或高风险漏洞。

**「Action Required（建议操作/修复命令）」** Review the new MCP event subscription and MCP/connector auth prompt behavior before enabling them in production agent workflows, and audit sandbox allowRead/allowWrite entries for stray trailing spaces. If you rely on project-only shell aliases/functions or Claude Desktop variables inside sandboxed sessions, set env in settings instead. For plugins no longer auto-loaded from a project&\#x27;s enabledPlugins, install them or run /reload-plugins; for plugins previously downloaded from your own enabledPlugins, run claude plugin install. Set CLAUDE\_CODE\_DISABLE\_BACKGROUND\_TASKS=1 if PostToolUse hooks need full output from commands with sleep that move to the background. / 在生产 Agent 工作流中启用前，请审查新的 MCP 事件订阅及 MCP/连接器认证提示行为，并检查沙箱 allowRead/allowWrite 条目是否存在多余尾随空格。若依赖沙箱会话中的项目专属 shell 别名/函数或 Claude Desktop 变量，请在设置中配置 env。对于不再从项目 enabledPlugins 自动加载的插件，请安装或运行 /reload-plugins；对于此前从自身 enabledPlugins 下载的插件，请运行 claude plugin install。若 PostToolUse 钩子需要带 sleep 并转入后台的命令的完整输出，可设置 CLAUDE\_CODE\_DISABLE\_BACKGROUND\_TASKS=1。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.349 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.349

**标签**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Auth`, `#Bug-Fix`

---

<a id="item-ai-creator-4"></a>
### [Cline v4.1.29: Local Models Tab, Folder Trust Prompt, and Model Catalog Changes / Cline v4.1.29：本地模型标签页、文件夹信任提示与模型目录变更](https://github.com/cline/cline/releases/tag/v4.1.29) ⭐️ 6.5/10

rss · Cline Releases · 12月16日 17:34

**「Affected Component（受影响组件）」** Cline extension release v4.1.29 \(upgrade from v4.1.28\). Affected areas: Settings \(new Local Models tab for Ollama/LM Studio\), onboarding, folder trust handling for rules/skills/hooks/plugins, the model catalog, and prompt caching/compaction behavior. / Cline 扩展 v4.1.29 版本（自 v4.1.28 升级）。受影响范围：设置（新增 Ollama/LM Studio 本地模型标签页）、引导流程、针对规则/技能/钩子/插件的文件夹信任处理、模型目录，以及提示缓存与压缩行为。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Security-relevant default change: Cline now prompts before starting in an untrusted folder because a folder&\#x27;s rules, skills, hooks and plugins load automatically; in multi-root windows it asks per folder, and hooks from untrusted folders are not loaded. Configuration impact: the refreshed model catalog adds 8 providers, drops AI21 Labs, Clarifai, Jad AI and LLM Tech, and changes default models for 90 providers, which may alter existing setups. Local model support adds a runtime server URL and API key setting in the Local Models tab, so credentials are stored in Cline settings. / 安全相关默认变更：由于文件夹中的规则、技能、钩子和插件会自动加载，Cline 现在会在未受信任的文件夹中启动前进行询问；多根工作区会逐个文件夹询问，且不受信任文件夹的钩子不会被加载。配置影响：刷新后的模型目录新增 8 个提供商，移除 AI21 Labs、Clarifai、Jad AI 和 LLM Tech，并更改 90 个提供商的默认模型，可能影响现有配置。本地模型支持在 Local Models 标签页中新增运行时服务器 URL 与 API 密钥设置，因此凭据会保存在 Cline 设置中。

**「Action Required（建议操作/修复命令）」** Upgrade to v4.1.29 and review the new folder trust prompts before approving any folder, since approval enables automatic loading of its rules, skills, hooks and plugins. Check configurations that relied on the dropped providers \(AI21 Labs, Clarifai, Jad AI, LLM Tech\) or on previous default models for the 90 affected providers, and re-select models as needed. If using the Local Models tab, treat the stored runtime server URL and API key as sensitive credentials. / 升级至 v4.1.29，并在批准任何文件夹前审阅新的文件夹信任提示，因为批准后会自动加载其规则、技能、钩子和插件。检查依赖已移除提供商（AI21 Labs、Clarifai、Jad AI、LLM Tech）或受影响 90 个提供商旧默认模型的配置，并按需重新选择模型。如使用 Local Models 标签页，请将保存的运行时服务器 URL 与 API 密钥视为敏感凭据。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/v4.1.29 \| 原文公告链接：https://github.com/cline/cline/releases/tag/v4.1.29

**标签**: `#Cline`, `#New-Feature`, `#Local-Models`, `#Security`, `#Model-Catalog`

---

<a id="item-ai-creator-5"></a>
### [Cline SDK v0.2.3: Local Model Management, Workspace Trust, and Breaking Provider Config Changes / Cline SDK v0.2.3：本地模型管理、工作区信任与破坏性 Provider 配置变更](https://github.com/cline/cline/releases/tag/sdk%2Fsdk%2Fv0.2.3) ⭐️ 6.5/10

rss · Cline Releases · 12月16日 16:21

**「Affected Component（受影响组件）」** Cline SDK v0.2.3, affecting \`@cline/core\`, \`@cline/shared\`, \`@cline/shared/storage\`, and \`@cline/llms\`. \`@cline/core\` now depends on \`ollama\`, and the Dify provider is vendored into \`@cline/llms\`. / Cline SDK v0.2.3，涉及 \`@cline/core\`、\`@cline/shared\`、\`@cline/shared/storage\` 与 \`@cline/llms\`。\`@cline/core\` 新增对 \`ollama\` 的依赖，Dify provider 被内联进 \`@cline/llms\`。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The bundled model catalog refresh includes breaking provider configuration changes: GitHub Copilot now reads \`COPILOT\_GITHUB\_TOKEN\` instead of \`GITHUB\_TOKEN\`, base URLs change for Alibaba Token Plan \(both regions\) and Inference, and default models change for 90 providers. The Cline list drops \`reflection/beam-free\`, and ClinePass drops Muse Spark 1.3 Contributor. Integrators relying on the old env var, base URLs, or default models may see authentication failures or unexpected model selection after upgrading. / 内置模型目录刷新包含破坏性 Provider 配置变更：GitHub Copilot 改为读取 \`COPILOT\_GITHUB\_TOKEN\` 而非 \`GITHUB\_TOKEN\`，Alibaba Token Plan（两个区域）与 Inference 的 base URL 发生变化，90 个 Provider 的默认模型发生变更。Cline 列表移除 \`reflection/beam-free\`，ClinePass 移除 Muse Spark 1.3 Contributor。依赖旧环境变量、base URL 或默认模型的集成方在升级后可能出现认证失败或非预期的模型选择。

**「Action Required（建议操作/修复命令）」** Before upgrading, set \`COPILOT\_GITHUB\_TOKEN\` for GitHub Copilot integrations and review any hardcoded base URLs for Alibaba Token Plan and Inference. Audit code that depends on default models across the 90 changed providers, and remove references to \`reflection/beam-free\` and Muse Spark 1.3 Contributor. If you rely on the previous Dify provider behavior, verify that your runtime supplies a \`fetch\` implementation, since Dify requests and attachment uploads now use the caller&\#x27;s \`fetch\`. / 升级前，请为 GitHub Copilot 集成设置 \`COPILOT\_GITHUB\_TOKEN\`，并检查 Alibaba Token Plan 与 Inference 的硬编码 base URL。审查依赖 90 个已变更 Provider 默认模型的代码，并移除对 \`reflection/beam-free\` 与 Muse Spark 1.3 Contributor 的引用。若依赖原有 Dify provider 行为，请确认运行时提供 \`fetch\` 实现，因为 Dify 请求与附件上传现在使用调用方的 \`fetch\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/sdk%2Fsdk%2Fv0.2.3 \| 原文公告链接：https://github.com/cline/cline/releases/tag/sdk%2Fsdk%2Fv0.2.3

**标签**: `#SDK`, `#New-Feature`, `#Breaking-Change`, `#Prompt-Caching`, `#Local-Models`

---

<a id="item-ai-creator-6"></a>
### [Cline Desktop v0.0.52: Local Model Management, Folder Trust Prompt, and Prompt Caching / Cline Desktop v0.0.52：本地模型管理、文件夹信任提示与提示缓存](https://github.com/cline/cline/releases/tag/desktop-v0.0.52) ⭐️ 6.5/10

rss · Cline Releases · 12月16日 17:10

**「Affected Component（受影响组件）」** Cline Desktop v0.0.52 \(release tag \`desktop-v0.0.52\`\), the desktop application of the Cline agent. The release also updates the bundled Next.js dependency to 16.4.6 and refreshes the model catalog \(adds 8 providers, drops AI21 Labs, Clarifai, Jad AI and LLM Tech, and changes default models for 90 providers\). / Cline Desktop v0.0.52（发布标签 \`desktop-v0.0.52\`），即 Cline 智能体的桌面应用。该版本同时将内置 Next.js 依赖更新至 16.4.6，并刷新模型目录（新增 8 个提供商，移除 AI21 Labs、Clarifai、Jad AI 和 LLM Tech，并更改 90 个提供商的默认模型）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or documented breaking change is stated in the release notes. The notable behavior change is a new trust prompt: Cline now asks before starting in a folder you have not trusted, because a folder&\#x27;s rules, skills, hooks and plugins load automatically; the app&\#x27;s launch folder only becomes the default workspace if it is already trusted. Other changes include local model management \(download by name or Hugging Face link, context length slider, runtime server URL/API key configuration, memory-aware Ollama load errors\), skill description exposure and relative file resolution, compaction summaries retaining \`run\_commands\` and \`read\_files\` output, prompt caching advancing through tool loops for Anthropic and Bedrock, and a Next.js update to 16.4.6. / 发布说明中未提及 CVE 或已记录的破坏性变更。值得注意的行为变更是新增信任提示：由于文件夹中的规则、技能、钩子和插件会自动加载，Cline 现在会在未受信任的文件夹中启动前先询问；应用的启动文件夹只有在已受信任时才会成为默认工作区。其他变更包括本地模型管理（按名称或 Hugging Face 链接下载、上下文长度滑块、运行时服务器 URL/API 密钥配置、Ollama 内存不足加载错误提示）、技能描述暴露与相对文件解析、压缩摘要保留 \`run\_commands\` 和 \`read\_files\` 输出、Anthropic 与 Bedrock 的提示缓存在工具循环中持续推进，以及 Next.js 更新至 16.4.6。

**「Action Required（建议操作/修复命令）」** Upgrade to Cline Desktop v0.0.52 to receive the Next.js 16.4.6 update and the new folder trust prompt. Review the trust prompt behavior before opening untrusted folders, since rules, skills, hooks and plugins load automatically once a folder is trusted. If you rely on providers dropped from the catalog \(AI21 Labs, Clarifai, Jad AI, LLM Tech\) or on previous default models, verify your model selection after upgrading, as defaults changed for 90 providers. No exact CLI command is provided in the source. / 升级至 Cline Desktop v0.0.52 以获取 Next.js 16.4.6 更新和新的文件夹信任提示。在打开未受信任文件夹前请留意信任提示行为，因为文件夹一旦受信任，其规则、技能、钩子和插件会自动加载。如果你依赖已从目录中移除的提供商（AI21 Labs、Clarifai、Jad AI、LLM Tech）或此前的默认模型，请在升级后核对模型选择，因为 90 个提供商的默认模型已变更。原文未提供确切的 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/desktop-v0.0.52 \| 原文公告链接：https://github.com/cline/cline/releases/tag/desktop-v0.0.52

**标签**: `#New-Feature`, `#Local-Models`, `#Security`, `#Prompt-Caching`, `#Cline`

---

<a id="item-ai-creator-7"></a>
### [Cline CLI v3.0.77: Workspace Trust Gate, Local Models, and Provider/Token Changes / Cline CLI v3.0.77：工作区信任门禁、本地模型与提供商/令牌变更](https://github.com/cline/cline/releases/tag/cli-v3.0.77) ⭐️ 6.5/10

rss · Cline Releases · 12月16日 16:42

**「Affected Component（受影响组件）」** Cline CLI, release cli-v3.0.77 \(upgrading from cli-v3.0.76\). Affects non-interactive/CI runs, GitHub Copilot authentication, and users of the dropped model providers.
Cline CLI，版本 cli-v3.0.77（自 cli-v3.0.76 升级）。影响非交互/CI 运行、GitHub Copilot 认证，以及被移除模型提供商的使用者。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Cline now prompts before starting in an untrusted folder because a folder&\#x27;s rules, skills, hooks and plugins load automatically; non-interactive runs in an untrusted folder exit with code 1, which can break existing CI and scripts. GitHub Copilot now reads COPILOT\_GITHUB\_TOKEN instead of GITHUB\_TOKEN, and the model catalog drops AI21 Labs, Clarifai, Jad AI and LLM Tech while changing default models for 90 providers. On the security side, npm install cline no longer installs undici 5.29.0, and Dify requests now go through your proxy settings.
Cline 现在会在未受信任的文件夹中启动前进行询问，因为该文件夹的规则、技能、钩子和插件会自动加载；在未受信任文件夹中的非交互运行会以退出码 1 结束，可能破坏现有 CI 与脚本。GitHub Copilot 改为读取 COPILOT\_GITHUB\_TOKEN 而非 GITHUB\_TOKEN，模型目录移除了 AI21 Labs、Clarifai、Jad AI 和 LLM Tech，并变更了 90 个提供商的默认模型。安全方面，npm install cline 不再安装 undici 5.29.0，Dify 请求现在会走你的代理设置。

**「Action Required（建议操作/修复命令）」** For CI and scripted runs in folders you intend to allow, set CLINE\_TRUST\_WORKSPACE=1; otherwise expect exit code 1 in untrusted folders. Update GitHub Copilot setups to provide COPILOT\_GITHUB\_TOKEN, and migrate off the removed providers \(AI21 Labs, Clarifai, Jad AI, LLM Tech\) or re-check default model selections for affected providers. Review proxy configuration for Dify requests after upgrading.
对于你打算允许的 CI 与脚本运行文件夹，请设置 CLINE\_TRUST\_WORKSPACE=1；否则在未受信任文件夹中会出现退出码 1。将 GitHub Copilot 配置更新为提供 COPILOT\_GITHUB\_TOKEN，并从已移除的提供商（AI21 Labs、Clarifai、Jad AI、LLM Tech）迁移或重新检查受影响提供商的默认模型选择。升级后请检查 Dify 请求的代理配置。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/cli-v3.0.77 \| 原文公告链接：https://github.com/cline/cline/releases/tag/cli-v3.0.77

**标签**: `#New-Feature`, `#CLI`, `#Breaking-Change`, `#Local-Models`, `#Security`

---

<a id="item-ai-creator-8"></a>
### [pydantic-ai v2.82.0: New Agent/Durability APIs and Rubric Inference Deprecation / pydantic-ai v2.82.0：新增 Agent/持久化 API 并弃用 Rubric 隐式推断](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · 12月16日 23:06

**「Affected Component（受影响组件）」** pydantic-ai v2.82.0 \(released 2026-12-16\), including the pydantic\_ai SDK, pydantic\_ai.capabilities.conformance, pydantic\_ai\_harness, pydantic-evals, and Pax. / 受影响组件为 pydantic-ai v2.82.0（2026-12-16 发布），涵盖 pydantic\_ai SDK、pydantic\_ai.capabilities.conformance、pydantic\_ai\_harness、pydantic-evals 与 Pax。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release deprecates inferring a decision-model rubric from whole numbers; rubrics should now be spelled explicitly with Rubric\(\) and UseAsRubric. It also renames harness Researcher\(subagents=\) to sub\_agents= and Pax&\#x27;s vllm connection to openai-compatible, and adds new retry-exhaustion exceptions \(ToolRetriesExceeded, OutputRetriesExceeded\). No security vulnerability or confirmed breaking change is described in the release notes. / 该版本弃用从整数隐式推断决策模型 rubric 的行为，现应使用 Rubric\(\) 与 UseAsRubric 显式声明；同时将 harness 的 Researcher\(subagents=\) 重命名为 sub\_agents=，将 Pax 的 vllm 连接重命名为 openai-compatible，并新增重试耗尽异常（ToolRetriesExceeded、OutputRetriesExceeded）。发布说明未描述安全漏洞或已确认的破坏性变更。

**「Action Required（建议操作/修复命令）」** Review code that relies on implicit rubric inference from whole numbers and migrate to explicit Rubric\(\)/UseAsRubric usage; update harness Researcher\(subagents=\) callers to sub\_agents= and Pax vllm connection configs to openai-compatible. Handle the new ToolRetriesExceeded and OutputRetriesExceeded exceptions where retry limits are configured. No exact upgrade command is provided in the source. / 检查依赖整数隐式推断 rubric 的代码并迁移至显式 Rubric\(\)/UseAsRubric；将 harness 中 Researcher\(subagents=\) 的调用改为 sub\_agents=，并将 Pax 的 vllm 连接配置改为 openai-compatible；在配置重试上限处处理新增的 ToolRetriesExceeded 与 OutputRetriesExceeded 异常。原文未提供具体升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0

**标签**: `#pydantic-ai`, `#New-Feature`, `#SDK`, `#Deprecation`, `#Durability`

---

<a id="item-ai-creator-9"></a>
### [LangGraph 1.3.4: \`step\_timeout\` Deprecated on \`invoke\(\)\` and \`stream\(\)\` / LangGraph 1.3.4：\`invoke\(\)\` 与 \`stream\(\)\` 的 \`step\_timeout\` 参数已弃用](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4) ⭐️ 6.0/10

rss · LangGraph Releases · 12月16日 17:53

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.4 \(changes since 1.3.3\). The release also includes checkpoint 4.4.1 and checkpoint 4.4.0 / checkpoint-conformance 0.0.3 releases. / 受影响组件为 LangGraph Python 包 1.3.4 版本（相对 1.3.3 的变更）。该版本同时包含 checkpoint 4.4.1 以及 checkpoint 4.4.0 / checkpoint-conformance 0.0.3 的发布。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** LangGraph 1.3.4 deprecates the \`step\_timeout\` parameter on \`invoke\(\)\` and \`stream\(\)\` \(PR \#10205\). This is a deprecation, not a confirmed removal, so existing calls using \`step\_timeout\` may emit deprecation warnings and require migration before a future removal. No CVE, vulnerability, or security impact is stated in the release notes. / LangGraph 1.3.4 弃用了 \`invoke\(\)\` 与 \`stream\(\)\` 上的 \`step\_timeout\` 参数（PR \#10205）。这是弃用而非已确认的移除，因此现有使用 \`step\_timeout\` 的调用可能产生弃用警告，并需在未来移除前完成迁移。发布说明中未提及 CVE、漏洞或安全影响。

**「Action Required（建议操作/修复命令）」** Review code and configuration that passes \`step\_timeout\` to \`invoke\(\)\` or \`stream\(\)\` and plan migration away from the deprecated parameter; the release notes do not specify a replacement parameter or exact command. If you cannot migrate immediately, pin LangGraph to a known-good version \(e.g., 1.3.3\) until the migration is complete. / 检查向 \`invoke\(\)\` 或 \`stream\(\)\` 传入 \`step\_timeout\` 的代码与配置，并规划迁移以移除该弃用参数；发布说明未给出替代参数或具体命令。若无法立即迁移，可将 LangGraph 固定到已知可用版本（如 1.3.3），待迁移完成后再升级。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.4 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.4

**标签**: `#LangGraph`, `#Deprecation`, `#Breaking-Change`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*