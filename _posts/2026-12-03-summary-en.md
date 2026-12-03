---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-03 (EN)"
date: 2026-12-03
lang: en
---

> From 15 items, 7 important content pieces were selected

---

## Executive TL;DR / 核心摘要

OpenAI Agents SDK v1.0.0-alpha.3 introduces a breaking namespace/API change by making Codex the default root engine, while pydantic-ai v2.78.0 ships compatibility-affecting changes to workspace attachment, input settings, and execution waits. Other notable updates include Claude Code's remote MCP server registration, crewAI's signed MCP HTTP requests plus a path traversal fix, and n8n's workflow redaction policy fix with self-healing enabled by default.

OpenAI Agents SDK v1.0.0-alpha.3 将 Codex 设为默认根引擎，带来破坏性的命名空间/API 变更；pydantic-ai v2.78.0 对工作区附件、输入设置和执行等待等引入影响兼容性的改动。其他重要更新包括 Claude Code 支持远程 MCP 服务器注册、crewAI 增加签名 MCP HTTP 请求并修复路径遍历漏洞，以及 n8n 修复工作流脱敏策略并默认启用自愈功能。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [OpenAI Agents SDK v1.0.0-alpha.3: Codex Becomes Default Root Engine with Breaking Namespace/API Change / OpenAI Agents SDK v1.0.0-alpha.3：Codex 成为默认根引擎，命名空间/API 破坏性变更](#item-ai-creator-1) ⭐️ 7.5/10
2. [pydantic-ai v2.78.0: Durable Execution, CodeMode, and Workspace Compatibility Changes / pydantic-ai v2.78.0：持久化执行、CodeMode 与工作区兼容性变更](#item-ai-creator-2) ⭐️ 7.5/10
3. [Claude Code v2.1.335: Remote MCP Registration, New Hook Events, Linux Desktop / Claude Code v2.1.335：远程 MCP 注册、新增 Hook 事件、Linux 桌面支持](#item-ai-creator-3) ⭐️ 6.5/10
4. [crewAI 1.15.48: Signed MCP HTTP Requests, Tool-Approval Pausing, Path Traversal Fix / crewAI 1.15.48：MCP HTTP 请求签名、工具审批暂停、路径遍历修复](#item-ai-creator-4) ⭐️ 6.5/10
5. [n8n 2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](#item-ai-creator-5) ⭐️ 6.0/10
6. [OpenHands v1.48.0: In-Conversation Secrets/MCP/Model Config and MCP SHTTP Timeout Fix / OpenHands v1.48.0：会话内密钥/MCP/模型配置与 MCP SHTTP 超时修复](#item-ai-creator-6) ⭐️ 6.0/10
7. [n8n 2.50.6: npm Deprecation Notice for 2.x Line / n8n 2.50.6：2.x 系列 npm 弃用通知](#item-ai-creator-7) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.3: Codex Becomes Default Root Engine with Breaking Namespace/API Change / OpenAI Agents SDK v1.0.0-alpha.3：Codex 成为默认根引擎，命名空间/API 破坏性变更](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · Dec 2, 08:37

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, release v1.0.0-alpha.3 \(GitHub-only prerelease, not published to PyPI\). Affects the \`openai\_agents\` namespace and the root \`Agent\`/\`Runner\` API, plus the removed \`agents\` alias and root provider switch. Wheels target 64-bit CPython 3.10–3.14 on Linux x86-64/ARM64 \(glibc 2.28+\), macOS 11+ Apple Silicon, and Windows x64. / 适用于 Python 的 OpenAI Agents SDK，版本 v1.0.0-alpha.3（仅 GitHub 预发布，未发布到 PyPI）。影响 \`openai\_agents\` 命名空间与根级 \`Agent\`/\`Runner\` API，以及被移除的 \`agents\` 别名和根级 provider 切换。wheel 面向 64 位 CPython 3.10–3.14，覆盖 Linux x86-64/ARM64（glibc 2.28+）、macOS 11+ Apple Silicon 和 Windows x64。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a breaking namespace/API change: \`from openai\_agents import Agent, Runner\` now selects the Codex engine, and unlike alpha.2 there is no \`agents\` alias or provider switch at the root. Existing workflows must migrate to \`openai\_agents.classic\` \(Python loop, Voice, model adapters\) or \`openai\_agents.realtime\` \(speech-to-speech\), and Codex results are read via \`result.output\_text\` instead of Classic&\#x27;s \`result.final\_output\`. Code and saved conversations do not migrate automatically, and an unpinned install by distribution name can select v0. / 这是一次命名空间/API 破坏性变更：\`from openai\_agents import Agent, Runner\` 现在会选择 Codex 引擎，且与 alpha.2 不同，根级不再有 \`agents\` 别名或 provider 切换。现有工作流必须迁移到 \`openai\_agents.classic\`（Python 循环、Voice、模型适配器）或 \`openai\_agents.realtime\`（语音到语音），Codex 结果需通过 \`result.output\_text\` 读取，而非 Classic 的 \`result.final\_output\`。代码与已保存的会话不会自动迁移，且按发行名进行未固定版本的安装可能选中 v0。

**「Action Required（建议操作/修复命令）」** Install the pinned wheel with its SHA-256 digest \(pip verifies it before installation\); example for Linux x86-64: \`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`. For existing workflows, change \`from agents import Agent, Runner\` to \`from openai\_agents.classic import Agent, Runner\`, move Realtime imports to \`openai\_agents.realtime\`, and for Codex import \`Agent\`/\`Runner\` from \`openai\_agents\` with Codex tools from \`openai\_agents.codex\`. Test in a separate environment and keep existing conversations on their original loop until compatibility is verified. / 使用带 SHA-256 摘要的固定 wheel 安装（pip 会在安装前校验）；Linux x86-64 示例：\`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`。对于现有工作流，将 \`from agents import Agent, Runner\` 改为 \`from openai\_agents.classic import Agent, Runner\`，将 Realtime 导入移至 \`openai\_agents.realtime\`，使用 Codex 时从 \`openai\_agents\` 导入 \`Agent\`/\`Runner\`，并从 \`openai\_agents.codex\` 导入 Codex 工具。请在独立环境中测试，并在验证兼容性前将现有会话保留在原有循环上。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3

**Tags**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#New-Feature`, `#Codex`, `#Prerelease`

---

<a id="item-ai-creator-2"></a>
### [pydantic-ai v2.78.0: Durable Execution, CodeMode, and Workspace Compatibility Changes / pydantic-ai v2.78.0：持久化执行、CodeMode 与工作区兼容性变更](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0) ⭐️ 7.5/10

rss · Pydantic AI Releases · Dec 2, 16:07

**「Affected Component（受影响组件）」** pydantic-ai v2.78.0 \(released 2026-12-02\), including the pax CLI, the harness capability module \(pydantic\_ai\_harness\), CodeMode, WrapUpAtLimits, FallbackModel, the Vercel AI and AG-UI adapters, and the durability engines TemporalDurability, DBOSDurability, AWSLambdaDurability, PrefectDurability, Absurd and pgtask. Affected version range: upgrades from v2.77.0 and earlier to v2.78.0. / pydantic-ai v2.78.0（2026-12-02 发布），涉及 pax CLI、harness 能力模块（pydantic\_ai\_harness）、CodeMode、WrapUpAtLimits、FallbackModel、Vercel AI 与 AG-UI 适配器，以及 TemporalDurability、DBOSDurability、AWSLambdaDurability、PrefectDurability、Absurd 和 pgtask 等持久化引擎。受影响版本范围：从 v2.77.0 及更早版本升级至 v2.78.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release carries multiple compatibility-affecting changes rather than a single CVE. A for\_run now sees a workspace supplied by a capability function instead of an unattached placeholder, and in pax a plugin wrapping its workspace factory in another capability \(e.g. BubblewrappedWorkspace\(DynamicCapability\(...\)\)\) that returns a sandbox now fails the run. Agent-graph waits route through BaseDurabilityCapability.durable\_sleep, so AWS Lambda executions waiting on a background response or batch must finish before upgrade or they fail as non-deterministic replay. CodeMode&\#x27;s max\_duration\_seconds is now disabled under every durable engine even when set explicitly, and a DBOS replay diverging inside run\_code now fails the run. / 本次发布包含多项影响兼容性的变更，而非单一 CVE。for\_run 现在能看到由能力函数提供的工作区，而非未附加的占位符；在 pax 中，将工作区工厂包装在另一能力中的插件（如 BubblewrappedWorkspace\(DynamicCapability\(...\)\)）若返回沙箱，现在会使运行失败。Agent 图等待改为经由 BaseDurabilityCapability.durable\_sleep 路由，因此正在等待后台响应或批处理的 AWS Lambda 执行必须在升级前完成，否则会因非确定性重放而失败。CodeMode 的 max\_duration\_seconds 现在在所有持久化引擎下均被禁用（即使显式设置），且 DBOS 重放在 run\_code 内发生分歧时现在会使运行失败。

**「Action Required（建议操作/修复命令）」** Sequence the upgrade: let AWS Lambda executions waiting on a background response or BatchModelRequests batch finish before deploying v2.78.0. Deploy changed agent code as a new DBOS application version or Lambda published version, as the engine docs require. Return the workspace capability from the capability function directly, or supply it up front, instead of wrapping it in another capability. Move time-bounded CodeMode work into a tool or use a remote pool&\#x27;s request\_timeout as the wall-clock bound. Give a sampling ConcurrencyLimitedModel its own ConcurrencyLimiter. Return UserContent items from ToolReturn.content or replace them in an after\_tool\_execute hook. Handle the new LimitName values &\#x27;cost\_limit&\#x27; and &\#x27;timeout&\#x27; in exhaustive matches, and pass WrapUpAtLimits\(timeout\_margin=None\) to keep raising RunTimedOut. To keep FallbackModel failing at once on Temporal, add &\#x27;FallbackExceptionGroup&\#x27; to non\_retryable\_error\_types or set maximum\_attempts. Parse JSON instead of str\(\) for non-string pax -p output. / 升级需按顺序进行：在部署 v2.78.0 前，让正在等待后台响应或 BatchModelRequests 批处理的 AWS Lambda 执行先完成。按引擎文档要求，将变更后的 agent 代码作为新的 DBOS 应用版本或 Lambda 发布版本部署。直接从能力函数返回工作区能力，或提前提供，而不要将其包装在另一能力中。将有时限的 CodeMode 工作移入工具，或使用远程池的 request\_timeout 作为墙钟时间上限。为采样用的 ConcurrencyLimitedModel 提供独立的 ConcurrencyLimiter。从 ToolReturn.content 返回 UserContent 项，或在 after\_tool\_execute 钩子中替换。在穷尽匹配中处理新的 LimitName 值 &\#x27;cost\_limit&\#x27; 和 &\#x27;timeout&\#x27;，并传入 WrapUpAtLimits\(timeout\_margin=None\) 以继续抛出 RunTimedOut。若要在 Temporal 上保持 FallbackModel 立即失败，将 &\#x27;FallbackExceptionGroup&\#x27; 加入 non\_retryable\_error\_types 或设置 maximum\_attempts。对非字符串的 pax -p 输出改为解析 JSON 而非 str\(\)。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0

**Tags**: `#pydantic-ai`, `#Breaking-Change`, `#Durable-Execution`, `#Agent-Framework`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.335: Remote MCP Registration, New Hook Events, Linux Desktop / Claude Code v2.1.335：远程 MCP 注册、新增 Hook 事件、Linux 桌面支持](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 3, 00:17

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.335 \(published 2026-12-03\). Affects MCP server management \(\`claude mcp add\`\), the hooks/mod event system \(\`session.start\`, \`session.stop\`, new \`Interrupt\` event\), the \`/claude-api\` skill commands, and Linux desktop support. / Claude Code CLI，版本 v2.1.335（发布于 2026-12-03）。涉及 MCP 服务器管理（\`claude mcp add\`）、hooks/mod 事件系统（\`session.start\`、\`session.stop\`、新增 \`Interrupt\` 事件）、\`/claude-api\` 技能命令以及 Linux 桌面支持。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release with no CVE or declared breaking change. Security-relevant changes: cloud sessions now load plugins and mods from a repository&\#x27;s \`.claude/skills\`, and a hook that reaches outside its plugin folder with \`../\` fails there and can block shell commands; organizations managed in Anthropic&\#x27;s Enterprise Admin Console now stop local MCP servers when &quot;Allow local MCP servers&quot; is off unless an admin allowlist names them; macOS computer use was updated to newer safety rules that refuse more actions and grant fewer apps access, with approvals expiring after 2 hours of inactivity \(30 minutes for clipboard/system shortcuts\) and always 24 hours after approval. / 本次为功能版本，无 CVE，也未声明破坏性变更。与安全相关的变动包括：云会话现在会加载仓库 \`.claude/skills\` 中的插件与 mod，使用 \`../\` 越出插件目录的 hook 在该环境下会失败并可能阻断 shell 命令；在 Anthropic Enterprise Admin Console 中管理的组织，当“Allow local MCP servers”关闭时，除非管理员允许列表点名，否则会停止本地 MCP 服务器；macOS 的 computer use 更新为更新的安全规则，拒绝更多操作并减少可访问的应用，审批在 2 小时无操作后失效（剪贴板与系统快捷键为 30 分钟），且批准后最长 24 小时失效。

**「Action Required（建议操作/修复命令）」** No patch or upgrade command is specified in the source. Review the new remote MCP registration path \(\`claude mcp add --web\`, paid plans only\) and confirm which remote servers you intend to register as claude.ai connectors. Audit any plugin/mod hooks that use \`../\` to reach outside their plugin folder, since these fail in cloud sessions and can block shell commands. Verify Enterprise Admin Console settings for &quot;Allow local MCP servers&quot; and admin allowlists before relying on local MCP servers. Re-check macOS computer use approval windows and the updated safety rules against your workflows. / 原文未给出补丁或升级命令。请审查新的远程 MCP 注册路径（\`claude mcp add --web\`，仅付费计划可用），确认计划注册为 claude.ai 连接器的远程服务器。审计任何使用 \`../\` 越出插件目录的插件/mod hook，因为它们在云会话中会失败并可能阻断 shell 命令。在依赖本地 MCP 服务器前，核实 Enterprise Admin Console 的“Allow local MCP servers”设置与管理员允许列表。对照现有工作流重新检查 macOS computer use 的审批时限与更新后的安全规则。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.335 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.335

**Tags**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Hooks`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [crewAI 1.15.48: Signed MCP HTTP Requests, Tool-Approval Pausing, Path Traversal Fix / crewAI 1.15.48：MCP HTTP 请求签名、工具审批暂停、路径遍历修复](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48) ⭐️ 6.5/10

rss · crewAI Releases · Dec 2, 17:27

**「Affected Component（受影响组件）」** crewAI Python agent framework, release 1.15.48. The release touches MCP HTTP request signing \(via httpx.Auth\), tool-call persistence, tool-approval pausing, load\_skill reference-file reading, and a semver dependency bump. The source does not state a specific affected version range for the path traversal fix or the semver bump beyond this release. / crewAI Python Agent 框架，版本 1.15.48。该版本涉及 MCP HTTP 请求签名（通过 httpx.Auth）、工具调用持久化、工具审批暂停、load\_skill 参考文件读取，以及 semver 依赖升级。原文未说明路径遍历修复或 semver 升级所影响的具体版本范围，仅指明本版本。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release is primarily feature and fix oriented; the source does not declare a breaking change or a confirmed high-severity CVE. Security-relevant items: a path traversal fix that treats only \`..\` path segments as traversal \(\#10091\), and a semver bump to &gt;=3.1.3 addressing dependency advisory GHSA-3qgw-g8j9-rcg4 \(\#10127\). New MCP HTTP request signing via httpx.Auth \(\#10028\) and tool-approval pausing \(\#10030\) change agent execution flow and may require persistent flow storage for pending confirmations, per the documentation update \(\#10108\). / 本版本以新功能和修复为主，原文未声明破坏性变更，也未确认高危 CVE。安全相关项包括：路径遍历修复，仅将 \`..\` 路径段视为遍历（\#10091）；semver 升级至 &gt;=3.1.3 以修复依赖公告 GHSA-3qgw-g8j9-rcg4（\#10127）。新增的 MCP HTTP 请求签名（httpx.Auth，\#10028）与工具审批暂停（\#10030）改变了 Agent 执行流程，根据文档更新（\#10108），待确认的工具调用需要持久化流程存储。

**「Action Required（建议操作/修复命令）」** Upgrade to crewAI 1.15.48 to obtain the path traversal fix and the semver &gt;=3.1.3 dependency bump. If you use tool-approval pausing, configure persistent flow storage for pending tool confirmations as noted in the documentation update \(\#10108\). If you sign MCP HTTP requests, review your httpx.Auth configuration against the new signing behavior \(\#10028\). The source provides no exact CLI commands; verify the installed version with your package manager. / 升级至 crewAI 1.15.48 以获取路径遍历修复和 semver &gt;=3.1.3 依赖升级。若使用工具审批暂停功能，请按文档更新（\#10108）为待确认的工具调用配置持久化流程存储。若使用 MCP HTTP 请求签名，请对照新的签名行为（\#10028）检查 httpx.Auth 配置。原文未提供具体 CLI 命令，请使用包管理器确认已安装版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.48 \| Dependency advisory GHSA-3qgw-g8j9-rcg4: https://github.com/advisories/GHSA-3qgw-g8j9-rcg4 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.48

**Tags**: `#crewAI`, `#MCP`, `#New-Feature`, `#Security-Fix`, `#Agent`

---

<a id="item-ai-creator-5"></a>
### [n8n 2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5) ⭐️ 6.0/10

rss · n8n Releases · Dec 2, 06:31

**「Affected Component（受影响组件）」** n8n core, release 2.50.5 \(2026-11-30\), the patch following 2.50.4. Affects the core workflow redaction policy handling and the core workflow suggestions / self-healing feature flags. / n8n 核心组件，版本 2.50.5（2026-11-30），为 2.50.4 之后的补丁版本。涉及核心工作流脱敏策略处理，以及核心工作流建议/自愈功能开关。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or breaking change is documented in this release. The security-relevant fix raises a pulled workflow&\#x27;s redaction policy to the instance floor \(\#45685\), preventing an imported workflow from carrying a weaker redaction policy than the instance baseline. Separately, workflow suggestions and self-healing are now enabled by default \(\#45796\), a capability change that expands automated workflow modification behavior for existing instances. / 本版本未记录 CVE 或破坏性变更。与安全相关的修复将拉取的工作流脱敏策略提升至实例下限（\#45685），防止导入的工作流携带低于实例基线的脱敏策略。此外，工作流建议与自愈功能现已默认启用（\#45796），这是一项能力变更，会为现有实例扩大自动化工作流修改行为。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.5 to receive the redaction policy floor fix. Because workflow suggestions and self-healing are now on by default, review instance settings and disable these features where automated workflow modification is not desired; the release notes do not specify an exact configuration flag, so verify the applicable setting in your instance configuration before relying on it. / 升级至 n8n 2.50.5 以获取脱敏策略下限修复。由于工作流建议与自愈功能现已默认开启，请检查实例设置，并在不需要自动化工作流修改的环境中禁用这些功能；发布说明未给出具体配置项名称，请在依赖该设置前于实例配置中确认对应选项。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5

**Tags**: `#n8n`, `#New-Feature`, `#Default-Config`, `#Bug-Fix`

---

<a id="item-ai-creator-6"></a>
### [OpenHands v1.48.0: In-Conversation Secrets/MCP/Model Config and MCP SHTTP Timeout Fix / OpenHands v1.48.0：会话内密钥/MCP/模型配置与 MCP SHTTP 超时修复](https://github.com/OpenHands/OpenHands/releases/tag/v1.48.0) ⭐️ 6.0/10

rss · OpenHands Releases · Dec 2, 20:48

**「Affected Component（受影响组件）」** OpenHands agent platform, release v1.48.0 \(2026-12-02\). This release bumps bundled components: agent-server to 1.66.0, automation to 1.38.0, and extensions to 0.45.0 \(PRs \#20182, \#20239\). / OpenHands 智能体平台 v1.48.0 版本（2026-12-02）。该版本同时升级了捆绑组件：agent-server 至 1.66.0、automation 至 1.38.0、extensions 至 0.45.0（PR \#20182、\#20239）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or documented breaking change is included in this release. Notable engineering changes: users can now add secrets, MCP servers, and models mid-conversation \(\#20055\), which expands the runtime surface where credentials and MCP endpoints are configured; an MCP SHTTP server timeout unit is aligned between the form and FastMCP \(\#19913\); and long GFM Markdown tables are parsed in linear time \(\#19930\). / 本版本未包含 CVE、安全公告或明确的破坏性变更。值得注意的工程变更包括：用户现在可在会话进行中添加密钥、MCP 服务器和模型（\#20055），这扩大了运行时配置凭据与 MCP 端点的范围；MCP SHTTP 服务器超时单位在表单与 FastMCP 之间已对齐（\#19913）；长 GFM Markdown 表格改为线性时间解析（\#19930）。

**「Action Required（建议操作/修复命令）」** No security patch or mandatory action is specified in the source. Teams adopting the in-conversation secrets/MCP/model feature \(\#20055\) should review who can add MCP servers and credentials during a session and restrict MCP server permissions accordingly. If relying on MCP SHTTP timeout behavior, verify timeout values after upgrading since the unit alignment \(\#19913\) may change effective timeouts. / 原文未指定安全补丁或强制操作。采用会话内密钥/MCP/模型功能（\#20055）的团队应审查谁可以在会话期间添加 MCP 服务器和凭据，并相应限制 MCP 服务器权限。若依赖 MCP SHTTP 超时行为，升级后应验证超时值，因为单位对齐（\#19913）可能改变实际生效的超时时间。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.48.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.48.0

**Tags**: `#OpenHands`, `#MCP`, `#New-Feature`, `#Performance`, `#Release`

---

<a id="item-ai-creator-7"></a>
### [n8n 2.50.6: npm Deprecation Notice for 2.x Line / n8n 2.50.6：2.x 系列 npm 弃用通知](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 5.5/10

rss · n8n Releases · Dec 2, 08:21

**「Affected Component（受影响组件）」** n8n core, release 2.50.6 \(2026-12-02\), which follows 2.50.5. The release adds an npm deprecation notice to the entire 2.x release line, so all 2.x versions are affected by the deprecation signal. / n8n 核心，版本 2.50.6（2026-12-02），基于 2.50.5。该版本为整个 2.x 发布系列添加了 npm 弃用通知，因此所有 2.x 版本均受此弃用信号影响。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or concrete breaking change is described in this release. The notable item is an npm deprecation notice applied to the 2.x release line, signaling that 2.x is being retired; teams pinned to 2.x should plan migration. Two core bug fixes are included: a display value type check when resolving active credentials \(\#45873\) and defaulting NODE\_ENV to production in the CLI \(\#45867\). / 本版本未描述 CVE 或具体破坏性变更。值得关注的是对 2.x 发布系列添加的 npm 弃用通知，表明 2.x 正在被淘汰，锁定 2.x 的团队应规划迁移。包含两项核心缺陷修复：解析活动凭据时检查显示值类型（\#45873），以及 CLI 中 NODE\_ENV 默认设为 production（\#45867）。

**「Action Required（建议操作/修复命令）」** Teams on 2.x should track the deprecation notice and plan an upgrade path off the 2.x line; no exact migration command is provided in the source. To pick up the two core fixes, upgrade to 2.50.6. If staying on 2.x temporarily, pin the version explicitly and monitor for further deprecation guidance. / 使用 2.x 的团队应关注弃用通知并规划脱离 2.x 系列的升级路径；原文未提供具体迁移命令。如需获取两项核心修复，请升级至 2.50.6。若暂时保留 2.x，请显式锁定版本并持续关注后续弃用指引。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**Tags**: `#n8n`, `#Release`, `#Deprecation`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*