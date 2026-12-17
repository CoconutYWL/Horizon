---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-17 (EN)"
date: 2026-12-17
lang: en
---

> From 28 items, 9 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Today's top risks are two high-severity authentication and permission bypasses: an iOS camera permission bypass (CVE-2026-86990) that ignored a user's 'Don't Allow' tap, and PgBouncer 1.26.2 fixing 10 CVEs including a login bypass using the password 'MD5'. On the agent tooling side, Claude Code v2.1.349, Cline v4.1.29, and Cline SDK v0.2.3 add MCP event subscriptions, local model support, and folder/workspace trust prompts, with breaking provider config changes in the SDK.

今日最严重的风险是两起高危认证与权限绕过：iOS 相机权限绕过（CVE-2026-86990）在用户点击“不允许”后仍可访问相机，以及 PgBouncer 1.26.2 修复的 10 个 CVE，其中包括使用密码“MD5”即可登录的认证绕过。在 Agent 工具方面，Claude Code v2.1.349、Cline v4.1.29 与 Cline SDK v0.2.3 新增了 MCP 事件订阅、本地模型支持和文件夹/工作区信任提示，SDK 还包含破坏性的 provider 配置变更。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [CVE-2026-86990: iOS Camera Permission Bypass After &\#x27;Don&\#x27;t Allow&\#x27; / CVE-2026-86990：iOS 相机权限绕过，点击“不允许”后仍可访问相机](#item-ai-creator-1) ⭐️ 8.5/10
2. [PgBouncer 1.26.2 Fixes 10 CVEs, Including Authentication Bypass via Password &\#x27;MD5&\#x27; / PgBouncer 1.26.2 修复 10 个 CVE，包括使用密码“MD5”绕过认证](#item-ai-creator-2) ⭐️ 8.5/10
3. [Claude Code v2.1.349: Opt-in MCP Event Subscriptions, Auth Prompts, and Sandbox Changes / Claude Code v2.1.349：可选 MCP 事件订阅、认证提示与沙箱变更](#item-ai-creator-3) ⭐️ 6.5/10
4. [Cline v4.1.29: Folder Trust Prompt, Local Models, and Model Catalog Changes / Cline v4.1.29：文件夹信任提示、本地模型与模型目录变更](#item-ai-creator-4) ⭐️ 6.5/10
5. [Cline SDK v0.2.3: Breaking Provider Config Changes and New Local Model / Workspace Trust APIs / Cline SDK v0.2.3：破坏性 Provider 配置变更及本地模型/工作区信任 API](#item-ai-creator-5) ⭐️ 6.5/10
6. [Cline Desktop v0.0.52: Folder Trust Prompt, Local Model Management, Prompt Caching / Cline Desktop v0.0.52：文件夹信任提示、本地模型管理与提示缓存](#item-ai-creator-6) ⭐️ 6.5/10
7. [Cline CLI v3.0.77: Workspace Trust Gate, Local Model Command, and Provider/Token Changes / Cline CLI v3.0.77：工作区信任门禁、本地模型命令与提供商/令牌变更](#item-ai-creator-7) ⭐️ 6.5/10
8. [pydantic-ai v2.82.0: New Durability/Agent APIs and Rubric Inference Deprecation / pydantic-ai v2.82.0：新增持久化与 Agent API，弃用 Rubric 隐式推断](#item-ai-creator-8) ⭐️ 6.5/10
9. [LangGraph 1.3.4: \`step\_timeout\` Deprecated on \`invoke\(\)\` and \`stream\(\)\` / LangGraph 1.3.4：\`invoke\(\)\` 与 \`stream\(\)\` 的 \`step\_timeout\` 参数已弃用](#item-ai-creator-9) ⭐️ 6.0/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [CVE-2026-86990: iOS Camera Permission Bypass After &\#x27;Don&\#x27;t Allow&\#x27; / CVE-2026-86990：iOS 相机权限绕过，点击“不允许”后仍可访问相机](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/) ⭐️ 8.5/10

hackernews · MrFinch · Dec 16, 19:19 · [Discussion](https://news.ycombinator.com/item?id=50924548)

**「Affected Component（受影响组件）」** Apple iOS/iPadOS, macOS, and visionOS camera permission enforcement, tracked as CVE-2026-86990. Per the source, fixes were released on 26 October 2026 in iOS and iPadOS 27.2, 26.7.2, and 18.7.11, macOS 27.2 and 26.7.2, and visionOS 27.2. / 受影响的组件为 Apple iOS/iPadOS、macOS 与 visionOS 的相机权限执行机制，编号 CVE-2026-86990。据原文，修复于 2026 年 10 月 26 日随 iOS/iPadOS 27.2、26.7.2、18.7.11，macOS 27.2、26.7.2 以及 visionOS 27.2 发布。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-86990 is a platform permission-bypass vulnerability in which an app could access the camera even after the user tapped &\#x27;Don&\#x27;t Allow&\#x27;. This undermines the user&\#x27;s explicit privacy consent and can enable covert camera capture. The source states the issue is fixed in the listed OS releases; no exploit details or in-the-wild exploitation are provided in the supplied material. / CVE-2026-86990 是一处平台权限绕过漏洞：即使用户点击“不允许”，应用仍可访问相机。这破坏了用户明确的隐私授权，可能导致隐蔽的相机采集。原文称该问题已在上述系统版本中修复；所提供材料未给出利用细节或野外利用情况。

**「Action Required（建议操作/修复命令）」** Update to the fixed releases: iOS/iPadOS 27.2, 26.7.2, or 18.7.11; macOS 27.2 or 26.7.2; visionOS 27.2. Where immediate updating is not possible, restrict camera access to trusted apps and review which apps hold camera permission. No exact CLI command is provided in the source. / 请升级至修复版本：iOS/iPadOS 27.2、26.7.2 或 18.7.11；macOS 27.2 或 26.7.2；visionOS 27.2。若无法立即升级，应将相机访问限制在可信应用，并检查哪些应用持有相机权限。原文未提供具体命令行命令。

**「Source（原文链接）」** Original Post / Advisory: https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/ \| 原文链接：https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/

**Tags**: `#CVE`, `#Security`, `#iOS`, `#Privacy`, `#Permission-Bypass`

---

<a id="item-ai-creator-2"></a>
### [PgBouncer 1.26.2 Fixes 10 CVEs, Including Authentication Bypass via Password &\#x27;MD5&\#x27; / PgBouncer 1.26.2 修复 10 个 CVE，包括使用密码“MD5”绕过认证](https://www.pgbouncer.org/changelog.html#pgbouncer-126x) ⭐️ 8.5/10

hackernews · wondersky · Dec 17, 01:12 · [Discussion](https://news.ycombinator.com/item?id=50928992)

**「Affected Component（受影响组件）」** PgBouncer, the PostgreSQL connection pooler. The supplied material identifies version 1.26.2 as the release that fixes 10 CVEs, but does not specify the affected version range. / PgBouncer（PostgreSQL 连接池）。所提供材料指出 1.26.2 版本修复了 10 个 CVE，但未说明受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** PgBouncer 1.26.2 addresses 10 CVEs, notably an authentication bypass that allowed login with the password &\#x27;MD5&\#x27;. Community comments describe this as a long-standing flaw \(13 years\) and link to two pgbouncer commits, but the supplied material does not include per-CVE severity details or affected-version specifics. / PgBouncer 1.26.2 修复了 10 个 CVE，尤其是允许使用密码“MD5”登录的认证绕过漏洞。社区评论称这是一个存在 13 年的长期缺陷，并链接到两个 pgbouncer 提交，但所提供材料未包含各 CVE 的严重性细节或受影响版本的具体信息。

**「Action Required（建议操作/修复命令）」** Upgrade PgBouncer to 1.26.2. The supplied material does not include exact upgrade commands; use your package manager or build from the 1.26.2 release. As a precaution, review authentication configuration and rotate credentials if exposure is suspected. / 将 PgBouncer 升级到 1.26.2。所提供材料未包含确切的升级命令；请使用包管理器或从 1.26.2 发布版本构建。作为预防措施，请检查认证配置，并在怀疑存在暴露时轮换凭据。

**「Source（原文链接）」** Original Release / Advisory: https://www.pgbouncer.org/changelog.html\#pgbouncer-126x \| 原文公告链接：https://www.pgbouncer.org/changelog.html\#pgbouncer-126x

**Tags**: `#CVE`, `#Security`, `#Authentication-Bypass`, `#PgBouncer`, `#PostgreSQL`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.349: Opt-in MCP Event Subscriptions, Auth Prompts, and Sandbox Changes / Claude Code v2.1.349：可选 MCP 事件订阅、认证提示与沙箱变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.349) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 16, 18:15

**「Affected Component（受影响组件）」** Claude Code v2.1.349 \(release tag v2.1.349\), including its MCP client/server integration, sandbox and permission handling, plugin system, and Agent SDK session/fork behavior. / Claude Code v2.1.349（发布标签 v2.1.349），涉及 MCP 客户端/服务端集成、沙箱与权限处理、插件系统以及 Agent SDK 会话/分叉行为。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release adds opt-in beta MCP server event subscriptions \(Pro, Max, Ultra\), a built-in Claude Platform docs-search plugin, and a sign-in prompt when an MCP server or claude.ai connector requests authentication during a tool call. It also changes sandbox behavior: sandboxed sessions on macOS/Linux run shell startup files in an empty folder, sandbox paths ending in a space now match only that exact name, and sandboxed network prompts now fail immediately with a follow-up card \(Ctrl+X O allows for the session, Ctrl+X Y always\). No CVE or high-risk vulnerability is indicated in the supplied release notes. / 本版本新增可选测试版 MCP 服务端事件订阅（Pro、Max、Ultra）、内置 Claude Platform 文档搜索插件，以及 MCP 服务端或 claude.ai 连接器在工具调用期间请求认证时的登录提示。同时变更了沙箱行为：macOS/Linux 沙箱会话在空目录中运行 shell 启动文件，以空格结尾的沙箱路径现在仅匹配该精确名称，沙箱网络提示改为立即失败并随后弹出卡片（Ctrl+X O 本次会话允许，Ctrl+X Y 始终允许）。所提供发布说明未指出 CVE 或高风险漏洞。

**「Action Required（建议操作/修复命令）」** Review MCP server event subscription and auth-prompt behavior before enabling the opt-in beta; verify sandbox allowRead/allowWrite paths for stray trailing spaces; and check shell startup-file dependencies in sandboxed sessions. If background-task output changes affect PostToolUse hooks, set CLAUDE\_CODE\_DISABLE\_BACKGROUND\_TASKS=1 \(disables all background tasks\). For plugins no longer auto-loaded, run claude plugin install or /reload-plugins. / 启用可选测试版前请审查 MCP 服务端事件订阅与认证提示行为；检查沙箱 allowRead/allowWrite 路径是否存在多余尾随空格；并核查沙箱会话对 shell 启动文件的依赖。若后台任务输出变化影响 PostToolUse 钩子，可设置 CLAUDE\_CODE\_DISABLE\_BACKGROUND\_TASKS=1（会禁用所有后台任务）。对于不再自动加载的插件，请运行 claude plugin install 或 /reload-plugins。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.349 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.349

**Tags**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Auth`, `#Bug-Fix`

---

<a id="item-ai-creator-4"></a>
### [Cline v4.1.29: Folder Trust Prompt, Local Models, and Model Catalog Changes / Cline v4.1.29：文件夹信任提示、本地模型与模型目录变更](https://github.com/cline/cline/releases/tag/v4.1.29) ⭐️ 6.5/10

rss · Cline Releases · Dec 16, 17:34

**「Affected Component（受影响组件）」** Cline v4.1.29 \(release tag v4.1.29, compared against v4.1.28\). Affected areas: folder rule/skill/hook/plugin auto-loading, the model catalog and default model selection, the Anthropic and Bedrock prompt-caching path, and compaction summaries. / Cline v4.1.29（发布标签 v4.1.29，对比 v4.1.28）。受影响范围：文件夹规则/技能/hook/插件的自动加载、模型目录与默认模型选择、Anthropic 与 Bedrock 的提示缓存路径，以及压缩摘要。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Cline now prompts before starting in a folder you have not trusted, because a folder&\#x27;s rules, skills, hooks and plugins load automatically; in a multi-root window it asks about each folder, and hooks from an untrusted folder are not loaded. This is a security-relevant default change: previously untrusted folder content could load without an explicit trust decision, and workflows that relied on silent auto-loading of hooks/plugins will now require an approval step. Separately, the refreshed model catalog drops AI21 Labs, Clarifai, Jad AI and LLM Tech and changes default models for 90 providers, which can alter behavior for existing configurations. / Cline 现在会在未受信任的文件夹中启动前进行询问，因为文件夹的规则、技能、hook 和插件会自动加载；在多根工作区窗口中会逐个文件夹询问，且未受信任文件夹的 hook 不会被加载。这是与安全相关的默认行为变更：此前未受信任的文件夹内容可能在无显式信任决定的情况下加载，依赖 hook/插件静默自动加载的工作流现在需要一次批准步骤。此外，刷新后的模型目录移除了 AI21 Labs、Clarifai、Jad AI 和 LLM Tech，并更改了 90 个提供商的默认模型，可能影响现有配置的行为。

**「Action Required（建议操作/修复命令）」** Review the v4.1.28...v4.1.29 changelog before upgrading, and expect an explicit trust prompt for any folder whose rules, skills, hooks or plugins you want loaded; only trust folders whose contents you have reviewed, since untrusted folders will not load hooks. Audit configurations that depend on the removed providers \(AI21 Labs, Clarifai, Jad AI, LLM Tech\) or on previously default models, and re-select models explicitly where needed. If you rely on Anthropic/Bedrock prompt caching or compaction output, verify behavior after upgrade. No exact CLI or package commands are provided in the source. / 升级前请查阅 v4.1.28...v4.1.29 变更日志，并预期对任何需要加载规则、技能、hook 或插件的文件夹出现显式信任提示；仅信任你已审查过内容的文件夹，因为未受信任文件夹不会加载 hook。请审查依赖已移除提供商（AI21 Labs、Clarifai、Jad AI、LLM Tech）或原默认模型的配置，并在需要时显式重新选择模型。若依赖 Anthropic/Bedrock 提示缓存或压缩输出，请在升级后验证行为。原文未提供确切的 CLI 或包管理命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/v4.1.29 \| 原文公告链接：https://github.com/cline/cline/releases/tag/v4.1.29

**Tags**: `#Cline`, `#New-Feature`, `#Local-Models`, `#Security`, `#Model-Catalog`

---

<a id="item-ai-creator-5"></a>
### [Cline SDK v0.2.3: Breaking Provider Config Changes and New Local Model / Workspace Trust APIs / Cline SDK v0.2.3：破坏性 Provider 配置变更及本地模型/工作区信任 API](https://github.com/cline/cline/releases/tag/sdk%2Fsdk%2Fv0.2.3) ⭐️ 6.5/10

rss · Cline Releases · Dec 16, 16:21

**「Affected Component（受影响组件）」** Cline SDK v0.2.3 \(\`sdk/sdk/v0.2.3\`\), affecting \`@cline/core\`, \`@cline/shared\`, \`@cline/shared/storage\`, and \`@cline/llms\`. The release adds local model management APIs for Ollama and LM Studio, a trusted-folder allow list, skill-root path resolution, compaction fidelity for structured tool results, prompt-cache advancement through tool loops for Anthropic and Bedrock, and a refreshed bundled model catalog. / Cline SDK v0.2.3（\`sdk/sdk/v0.2.3\`），影响 \`@cline/core\`、\`@cline/shared\`、\`@cline/shared/storage\` 和 \`@cline/llms\`。该版本新增 Ollama 与 LM Studio 的本地模型管理 API、受信任文件夹白名单、skill-root 路径解析、结构化工具结果的压缩保真、Anthropic 与 Bedrock 在工具循环中的 prompt cache 推进，以及刷新后的内置模型目录。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The model catalog refresh includes breaking provider configuration changes: GitHub Copilot now reads \`COPILOT\_GITHUB\_TOKEN\` instead of \`GITHUB\_TOKEN\`, base URLs change for Alibaba Token Plan \(both regions\) and Inference, and default models change for 90 providers. The Cline list drops \`reflection/beam-free\`, and ClinePass drops Muse Spark 1.3 Contributor. Integrators relying on the old environment variable, base URLs, or default model selections may see authentication failures or unexpected model routing after upgrading. / 模型目录刷新包含破坏性 Provider 配置变更：GitHub Copilot 现在读取 \`COPILOT\_GITHUB\_TOKEN\` 而非 \`GITHUB\_TOKEN\`，Alibaba Token Plan（两个区域）和 Inference 的 base URL 发生变化，90 个 Provider 的默认模型发生变化。Cline 列表移除 \`reflection/beam-free\`，ClinePass 移除 Muse Spark 1.3 Contributor。依赖旧环境变量、base URL 或默认模型选择的集成方在升级后可能遇到认证失败或意外的模型路由。

**「Action Required（建议操作/修复命令）」** Before upgrading, set \`COPILOT\_GITHUB\_TOKEN\` for GitHub Copilot integrations and review any hardcoded base URLs for Alibaba Token Plan and Inference. Audit default model assumptions across the 90 providers whose defaults changed, and remove references to \`reflection/beam-free\` and Muse Spark 1.3 Contributor. If you depend on the previous behavior, pin the SDK to \`sdk/sdk/v0.2.2\` until configuration is updated. / 升级前，为 GitHub Copilot 集成设置 \`COPILOT\_GITHUB\_TOKEN\`，并检查 Alibaba Token Plan 和 Inference 的硬编码 base URL。审查默认模型已变更的 90 个 Provider 的默认模型假设，并移除对 \`reflection/beam-free\` 和 Muse Spark 1.3 Contributor 的引用。如果依赖旧行为，请在更新配置前将 SDK 固定到 \`sdk/sdk/v0.2.2\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/sdk%2Fsdk%2Fv0.2.3 \| 原文公告链接：https://github.com/cline/cline/releases/tag/sdk%2Fsdk%2Fv0.2.3

**Tags**: `#SDK`, `#New-Feature`, `#Breaking-Change`, `#Prompt-Caching`, `#Local-Models`

---

<a id="item-ai-creator-6"></a>
### [Cline Desktop v0.0.52: Folder Trust Prompt, Local Model Management, Prompt Caching / Cline Desktop v0.0.52：文件夹信任提示、本地模型管理与提示缓存](https://github.com/cline/cline/releases/tag/desktop-v0.0.52) ⭐️ 6.5/10

rss · Cline Releases · Dec 16, 17:10

**「Affected Component（受影响组件）」** Cline Desktop, release desktop-v0.0.52 \(previous release desktop-v0.0.51\). The release also updates the bundled Next.js dependency to 16.4.6 and refreshes the model catalog \(adds 8 providers, drops AI21 Labs, Clarifai, Jad AI and LLM Tech, and changes default models for 90 providers\). / 受影响组件：Cline Desktop 的 desktop-v0.0.52 版本（上一版本为 desktop-v0.0.51）。该版本同时将内置 Next.js 依赖更新至 16.4.6，并刷新模型目录（新增 8 个提供商，移除 AI21 Labs、Clarifai、Jad AI 和 LLM Tech，并更改 90 个提供商的默认模型）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Behavior change: Cline now prompts before starting in a folder that has not been trusted, because a folder&\#x27;s rules, skills, hooks and plugins load automatically; the app&\#x27;s launch folder only becomes the default workspace if it is already trusted. No CVE or documented breaking change is stated in the release notes; the only security item listed is the Next.js update to 16.4.6. Other notable changes include local model management \(download by name or Hugging Face link, context length slider, runtime server URL/API key configuration, memory-aware Ollama load errors\), skill description exposure and relative file resolution, compaction summaries retaining run\_commands/read\_files output, and prompt caching advancing through tool loops for Anthropic and Bedrock. / 行为变更：由于文件夹中的规则、技能、钩子和插件会自动加载，Cline 现在会在未受信任的文件夹中启动前先进行询问；应用启动文件夹只有在已受信任时才会成为默认工作区。发布说明中未声明 CVE 或明确的破坏性变更，列出的唯一安全项是 Next.js 更新至 16.4.6。其他重要变更包括本地模型管理（按名称或 Hugging Face 链接下载、上下文长度滑块、运行时服务器 URL/API 密钥配置、Ollama 内存不足加载错误提示）、技能描述暴露与相对路径文件解析、压缩摘要保留 run\_commands/read\_files 输出，以及 Anthropic 和 Bedrock 的提示缓存在工具循环中持续推进。

**「Action Required（建议操作/修复命令）」** Review the new folder-trust prompt before opening untrusted workspaces, since rules, skills, hooks and plugins auto-load from the folder. Verify that any providers dropped from the catalog \(AI21 Labs, Clarifai, Jad AI, LLM Tech\) are not in use, and re-check default model selections for affected providers after the catalog refresh. No exact upgrade command is provided in the source; use the standard Cline Desktop update path for desktop-v0.0.52. / 在打开未受信任的工作区前，请确认新的文件夹信任提示，因为规则、技能、钩子和插件会从该文件夹自动加载。请确认未使用已从目录中移除的提供商（AI21 Labs、Clarifai、Jad AI、LLM Tech），并在目录刷新后重新检查受影响提供商的默认模型选择。原文未提供具体升级命令，请通过 Cline Desktop 的标准更新途径升级至 desktop-v0.0.52。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/desktop-v0.0.52 \| 原文公告链接：https://github.com/cline/cline/releases/tag/desktop-v0.0.52

**Tags**: `#New-Feature`, `#Local-Models`, `#Security`, `#Prompt-Caching`, `#Cline`

---

<a id="item-ai-creator-7"></a>
### [Cline CLI v3.0.77: Workspace Trust Gate, Local Model Command, and Provider/Token Changes / Cline CLI v3.0.77：工作区信任门禁、本地模型命令与提供商/令牌变更](https://github.com/cline/cline/releases/tag/cli-v3.0.77) ⭐️ 6.5/10

rss · Cline Releases · Dec 16, 16:42

**「Affected Component（受影响组件）」** Cline CLI, release cli-v3.0.77 \(npm package \`cline\`\), compared against cli-v3.0.76. Affected areas include non-interactive CLI runs, the model catalog and provider integrations \(including GitHub Copilot token handling\), and the npm dependency set. / Cline CLI，版本 cli-v3.0.77（npm 包 \`cline\`），对比 cli-v3.0.76。受影响范围包括非交互式 CLI 运行、模型目录与提供商集成（含 GitHub Copilot 令牌处理）以及 npm 依赖集合。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Cline now prompts before starting in an untrusted folder because a folder&\#x27;s rules, skills, hooks and plugins load automatically; non-interactive runs in an untrusted folder exit with code 1, which can break CI and scripts. The refreshed model catalog drops AI21 Labs, Clarifai, Jad AI and LLM Tech, changes default models for 90 providers, and GitHub Copilot now reads \`COPILOT\_GITHUB\_TOKEN\` instead of \`GITHUB\_TOKEN\`. On the security side, \`npm install cline\` no longer installs \`undici\` 5.29.0, and Dify requests now go through your proxy settings. / Cline 现在会在未受信任的文件夹中启动前进行询问，因为文件夹的规则、技能、钩子和插件会自动加载；在未受信任文件夹中的非交互式运行会以退出码 1 结束，可能破坏 CI 和脚本。刷新后的模型目录移除了 AI21 Labs、Clarifai、Jad AI 和 LLM Tech，更改了 90 个提供商的默认模型，且 GitHub Copilot 现在读取 \`COPILOT\_GITHUB\_TOKEN\` 而非 \`GITHUB\_TOKEN\`。安全方面，\`npm install cline\` 不再安装 \`undici\` 5.29.0，Dify 请求现在会经过你的代理设置。

**「Action Required（建议操作/修复命令）」** For CI and scripted runs in folders you intend to trust, set \`CLINE\_TRUST\_WORKSPACE=1\` to allow non-interactive execution; otherwise expect exit code 1 in untrusted folders. Update GitHub Copilot configurations to provide \`COPILOT\_GITHUB\_TOKEN\` instead of \`GITHUB\_TOKEN\`, and review any workflows relying on the dropped providers \(AI21 Labs, Clarifai, Jad AI, LLM Tech\) or on changed default models. Upgrade with \`npm install cline\` to pick up the dependency and proxy changes. / 对于你打算信任的文件夹中的 CI 和脚本化运行，设置 \`CLINE\_TRUST\_WORKSPACE=1\` 以允许非交互式执行；否则在未受信任文件夹中会出现退出码 1。将 GitHub Copilot 配置更新为提供 \`COPILOT\_GITHUB\_TOKEN\` 而非 \`GITHUB\_TOKEN\`，并检查依赖已移除提供商（AI21 Labs、Clarifai、Jad AI、LLM Tech）或默认模型变更的工作流。使用 \`npm install cline\` 升级以获取依赖与代理相关变更。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/cline/cline/releases/tag/cli-v3.0.77 \| 原文公告链接：https://github.com/cline/cline/releases/tag/cli-v3.0.77

**Tags**: `#New-Feature`, `#CLI`, `#Breaking-Change`, `#Local-Models`, `#Security`

---

<a id="item-ai-creator-8"></a>
### [pydantic-ai v2.82.0: New Durability/Agent APIs and Rubric Inference Deprecation / pydantic-ai v2.82.0：新增持久化与 Agent API，弃用 Rubric 隐式推断](https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · Dec 16, 23:06

**「Affected Component（受影响组件）」** pydantic-ai v2.82.0 \(released 2026-12-16\), including the pydantic\_ai.capabilities.conformance and pydantic\_ai\_harness.conformance modules, pydantic-evals, and Pax. / pydantic-ai v2.82.0（2026-12-16 发布），涉及 pydantic\_ai.capabilities.conformance 与 pydantic\_ai\_harness.conformance 模块、pydantic-evals 以及 Pax。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes describe no CVE, vulnerability, or confirmed security fix. The notable compatibility change is a deprecation: decision-model rubrics should now be spelled explicitly with Rubric\(\) and UseAsRubric, and inferring a rubric from whole numbers is deprecated \(PR \#15975\). Several API renames are also listed, including harness Researcher\(subagents=\) renamed to sub\_agents= \(PR \#16796\) and Pax&\#x27;s vllm connection renamed to openai-compatible \(PR \#17802\). / 发布说明未描述任何 CVE、漏洞或已确认的安全修复。主要兼容性变动是一项弃用：决策模型 rubric 现在应通过 Rubric\(\) 与 UseAsRubric 显式声明，从整数推断 rubric 的做法已被弃用（PR \#15975）。此外还列出若干 API 重命名，包括 harness 的 Researcher\(subagents=\) 重命名为 sub\_agents=（PR \#16796），以及 Pax 的 vllm 连接重命名为 openai-compatible（PR \#17802）。

**「Action Required（建议操作/修复命令）」** Review code that relies on implicit rubric inference from whole numbers and migrate to explicit Rubric\(\) / UseAsRubric declarations before the deprecation is enforced. Update call sites for the renamed APIs \(Researcher sub\_agents=, Pax openai-compatible connection\) and pin pydantic-ai to v2.82.0 if you need to defer migration. No exact upgrade command is provided in the source. / 检查依赖从整数隐式推断 rubric 的代码，并在弃用被强制执行前迁移到显式的 Rubric\(\) / UseAsRubric 声明。更新已重命名 API 的调用点（Researcher 的 sub\_agents=、Pax 的 openai-compatible 连接）；如需推迟迁移，可将 pydantic-ai 固定到 v2.82.0。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.82.0

**Tags**: `#pydantic-ai`, `#New-Feature`, `#SDK`, `#Deprecation`, `#Durability`

---

<a id="item-ai-creator-9"></a>
### [LangGraph 1.3.4: \`step\_timeout\` Deprecated on \`invoke\(\)\` and \`stream\(\)\` / LangGraph 1.3.4：\`invoke\(\)\` 与 \`stream\(\)\` 的 \`step\_timeout\` 参数已弃用](https://github.com/langchain-ai/langgraph/releases/tag/1.3.4) ⭐️ 6.0/10

rss · LangGraph Releases · Dec 16, 17:53

**「Affected Component（受影响组件）」** LangGraph Python package \`langgraph\` version 1.3.4 \(changes since 1.3.3\). The release also includes checkpoint 4.4.1 and checkpoint 4.4.0 / checkpoint-conformance 0.0.3 releases. / 受影响组件为 LangGraph Python 包 \`langgraph\` 1.3.4 版本（相对 1.3.3 的变更）。该版本同时包含 checkpoint 4.4.1 以及 checkpoint 4.4.0 / checkpoint-conformance 0.0.3 的发布。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** LangGraph 1.3.4 deprecates the \`step\_timeout\` parameter on \`invoke\(\)\` and \`stream\(\)\` \(PR \#10205\). This is an API deprecation, not a confirmed removal, so existing calls passing \`step\_timeout\` may emit deprecation warnings and require migration before a future removal. No security vulnerability, CVE, or sandbox/RCE issue is identified in the supplied release notes. / LangGraph 1.3.4 弃用了 \`invoke\(\)\` 与 \`stream\(\)\` 上的 \`step\_timeout\` 参数（PR \#10205）。这是 API 弃用而非已确认的移除，因此现有传入 \`step\_timeout\` 的调用可能产生弃用警告，并需在未来移除前完成迁移。所提供发布说明中未发现安全漏洞、CVE 或沙箱/RCE 问题。

**「Action Required（建议操作/修复命令）」** Review code paths that pass \`step\_timeout\` to \`invoke\(\)\` or \`stream\(\)\` and plan migration away from the deprecated parameter; pin \`langgraph==1.3.4\` if you need to control the upgrade timing. The supplied release notes do not include an exact replacement command or migration snippet, so consult the PR \#10205 diff for the recommended alternative. / 检查向 \`invoke\(\)\` 或 \`stream\(\)\` 传入 \`step\_timeout\` 的代码路径，并规划迁移以移除该弃用参数；如需控制升级时机，可固定 \`langgraph==1.3.4\`。所提供发布说明未包含确切的替代命令或迁移示例，建议查阅 PR \#10205 的 diff 获取推荐替代方案。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.4 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.4

**Tags**: `#LangGraph`, `#Deprecation`, `#Breaking-Change`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*