---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-03 (ZH)"
date: 2026-12-03
lang: zh
---

> 从 15 条内容中筛选出 7 条重要资讯。

---

## Executive TL;DR / 核心摘要

OpenAI Agents SDK v1.0.0-alpha.3 introduces a breaking namespace/API change by making Codex the default root engine, while pydantic-ai v2.78.0 ships compatibility-affecting changes to workspace attachment, input settings, and execution waits. Other notable updates include Claude Code's remote MCP server registration, crewAI's signed MCP HTTP requests plus a path traversal fix, and n8n's workflow redaction policy fix with self-healing enabled by default.

OpenAI Agents SDK v1.0.0-alpha.3 将 Codex 设为默认根引擎，带来破坏性的命名空间/API 变更；pydantic-ai v2.78.0 对工作区附件、输入设置和执行等待等引入影响兼容性的改动。其他重要更新包括 Claude Code 支持远程 MCP 服务器注册、crewAI 增加签名 MCP HTTP 请求并修复路径遍历漏洞，以及 n8n 修复工作流脱敏策略并默认启用自愈功能。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [OpenAI Agents SDK v1.0.0-alpha.3: Codex as Default Root Engine with Breaking Namespace/API Change / OpenAI Agents SDK v1.0.0-alpha.3：Codex 成为默认根引擎，命名空间/API 破坏性变更](#item-ai-creator-1) ⭐️ 7.5/10
2. [pydantic-ai v2.78.0: Durable Execution, Workspace, and CodeMode Compatibility Changes / pydantic-ai v2.78.0：持久化执行、工作区与 CodeMode 兼容性变更](#item-ai-creator-2) ⭐️ 7.5/10
3. [Claude Code v2.1.335: Remote MCP Registration, New Hook Events, Linux Desktop / Claude Code v2.1.335：远程 MCP 注册、新增 Hook 事件、Linux 桌面支持](#item-ai-creator-3) ⭐️ 6.5/10
4. [crewAI 1.15.48: MCP HTTP Request Signing, Tool-Approval Pause, Path Traversal Fix / crewAI 1.15.48：MCP HTTP 请求签名、工具审批暂停、路径遍历修复](#item-ai-creator-4) ⭐️ 6.5/10
5. [n8n@2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n@2.50.5：工作流建议与自愈功能默认启用](#item-ai-creator-5) ⭐️ 6.0/10
6. [OpenHands v1.48.0: In-Conversation Secrets/MCP/Model Config and MCP SHTTP Timeout Fix / OpenHands v1.48.0：会话内密钥/MCP/模型配置与 MCP SHTTP 超时修复](#item-ai-creator-6) ⭐️ 6.0/10
7. [n8n 2.50.6 Patch Release: Credential Resolution Fix, NODE\_ENV Default, and 2.x npm Deprecation Notice / n8n 2.50.6 补丁发布：凭据解析修复、NODE\_ENV 默认值调整与 2.x npm 弃用通知](#item-ai-creator-7) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.3: Codex as Default Root Engine with Breaking Namespace/API Change / OpenAI Agents SDK v1.0.0-alpha.3：Codex 成为默认根引擎，命名空间/API 破坏性变更](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · 12月2日 08:37

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, prerelease v1.0.0-alpha.3 \(GitHub-only, not published to PyPI\). Affected: the root \`openai\_agents\` namespace and the removed \`agents\` alias/provider switch. Requires 64-bit CPython 3.10–3.14. / OpenAI Agents SDK for Python 预发布版 v1.0.0-alpha.3（仅 GitHub 发布，未上架 PyPI）。受影响范围：根 \`openai\_agents\` 命名空间，以及被移除的 \`agents\` 别名/根级 provider 切换。需要 64 位 CPython 3.10–3.14。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** \`from openai\_agents import Agent, Runner\` now always selects the Codex engine; the \`agents\` alias and root provider switch are removed, so existing imports and workflows break. Existing Python workflows must migrate to \`openai\_agents.classic\` \(Voice and Python model adapters\) or \`openai\_agents.realtime\` \(speech-to-speech\). Code and saved conversations do not migrate automatically, and an unpinned install by distribution name can select v0. / \`from openai\_agents import Agent, Runner\` 现在始终选择 Codex 引擎；\`agents\` 别名和根级 provider 切换已被移除，现有导入与工作流会中断。现有 Python 工作流需迁移到 \`openai\_agents.classic\`（Voice 与 Python 模型适配器）或 \`openai\_agents.realtime\`（语音到语音）。代码与已保存的对话不会自动迁移，且按发行名进行未固定版本的安装可能选中 v0。

**「Action Required（建议操作/修复命令）」** Pin the exact wheel URL with its SHA-256 digest \(pip verifies it before install\); do not install by distribution name unpinned. Example for Linux x86-64 \(glibc 2.28+\): \`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`. For existing workflows, change \`from agents import Agent, Runner\` to \`from openai\_agents.classic import Agent, Runner\`; move Realtime imports to \`openai\_agents.realtime\`; for Codex, import from \`openai\_agents\` and Codex tools from \`openai\_agents.codex\`, and read \`result.output\_text\` instead of Classic&\#x27;s \`result.final\_output\`. Test in a separate environment and keep existing conversations on their original loop until compatibility is verified. / 使用带 SHA-256 摘要的精确 wheel URL 固定安装（pip 会在安装前校验）；不要按发行名进行未固定版本的安装。Linux x86-64（glibc 2.28+）示例：\`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`。对于现有工作流，将 \`from agents import Agent, Runner\` 改为 \`from openai\_agents.classic import Agent, Runner\`；将 Realtime 导入移至 \`openai\_agents.realtime\`；使用 Codex 时从 \`openai\_agents\` 导入，Codex 工具从 \`openai\_agents.codex\` 导入，并读取 \`result.output\_text\` 而非 Classic 的 \`result.final\_output\`。请在独立环境中测试，并在验证兼容性前让现有对话继续使用原循环。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3

**标签**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#New-Feature`, `#Codex`, `#Prerelease`

---

<a id="item-ai-creator-2"></a>
### [pydantic-ai v2.78.0: Durable Execution, Workspace, and CodeMode Compatibility Changes / pydantic-ai v2.78.0：持久化执行、工作区与 CodeMode 兼容性变更](https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0) ⭐️ 7.5/10

rss · Pydantic AI Releases · 12月2日 16:07

**「Affected Component（受影响组件）」** pydantic-ai v2.78.0 \(released 2026-12-02\), including the \`pax\` CLI, the harness capability module \(\`pydantic\_ai\_harness\`\), \`CodeMode\`, \`WrapUpAtLimits\`, \`FallbackModel\` on Temporal, and durable execution engines \(AWS Lambda, Absurd, pgtask, DBOS, Temporal, Prefect\). / pydantic-ai v2.78.0（2026-12-02 发布），涉及 \`pax\` CLI、harness 能力模块（\`pydantic\_ai\_harness\`）、\`CodeMode\`、\`WrapUpAtLimits\`、Temporal 上的 \`FallbackModel\`，以及持久化执行引擎（AWS Lambda、Absurd、pgtask、DBOS、Temporal、Prefect）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Several compatibility-affecting changes ship in this release. \`for\_run\` now sees a workspace supplied by a capability function instead of an unattached placeholder, and in \`pax\` a plugin wrapping its workspace factory in another capability \(e.g. \`BubblewrappedWorkspace\(DynamicCapability\(...\)\)\`\) that returns a sandbox now fails the run instead of running in the sandbox. Agent-graph waits are routed through \`BaseDurabilityCapability.durable\_sleep\`, so AWS Lambda executions waiting on a background response or batch that are replayed mid-poll after upgrade fail as a non-deterministic replay. \`CodeMode\`&\#x27;s \`max\_duration\_seconds\` limit is now disabled under every durable engine even when set explicitly, and a DBOS replay diverging inside \`run\_code\` now fails the run. \`WrapUpAtLimits\` now returns a wrapped-up answer instead of raising \`UsageLimitExceeded\`/\`RunTimedOut\`, and \`LimitName\` gains \`&\#x27;cost\_limit&\#x27;\` and \`&\#x27;timeout&\#x27;\`. \`CurrentTime\` is renamed \`AnnounceCurrentTime\` \(old name kept as deprecated alias\), realtime session calls now raise \`UserError\` inside replayed durable workflow code, and \`pax -p\` prints non-\`str\` output as JSON instead of \`str\(\)\`. Output tool parts now carry \`tool\_kind=&\#x27;output&\#x27;\`, and \`FallbackModel\` on Temporal is retried unless every model failed with a non-retryable error. / 本版本包含多项影响兼容性的变更。\`for\_run\` 现在能看到由能力函数提供的工作区，而非未附加的占位符；在 \`pax\` 中，将工作区工厂包装在另一能力里的插件（如 \`BubblewrappedWorkspace\(DynamicCapability\(...\)\)\`）若返回沙箱，现在会使运行失败，而不是在沙箱中运行。Agent 图等待改为经由 \`BaseDurabilityCapability.durable\_sleep\` 路由，因此升级后处于轮询中途重放的 AWS Lambda 执行（等待后台响应或批处理）会因非确定性重放而失败。\`CodeMode\` 的 \`max\_duration\_seconds\` 限制现在在所有持久化引擎下均被禁用（即使显式设置），且 DBOS 在 \`run\_code\` 内发生分歧的重放现在会使运行失败。\`WrapUpAtLimits\` 现在返回收尾答案而非抛出 \`UsageLimitExceeded\`/\`RunTimedOut\`，\`LimitName\` 新增 \`&\#x27;cost\_limit&\#x27;\` 与 \`&\#x27;timeout&\#x27;\`。\`CurrentTime\` 更名为 \`AnnounceCurrentTime\`（旧名保留为弃用别名），实时会话调用在被重放的持久化工作流代码中现在抛出 \`UserError\`，\`pax -p\` 将非 \`str\` 输出打印为 JSON 而非 \`str\(\)\`。输出工具部分现在携带 \`tool\_kind=&\#x27;output&\#x27;\`，Temporal 上的 \`FallbackModel\` 除非所有模型均以不可重试错误失败，否则会被重试。

**「Action Required（建议操作/修复命令）」** Before deploying the upgrade, let AWS Lambda executions waiting on a background response or batch finish, since replayed mid-poll they fail as a non-deterministic replay. Deploy changed agent code as a new DBOS application version or Lambda published version, as the engine docs require. Move time-bounded \`CodeMode\` work into a tool, or use a remote pool&\#x27;s \`request\_timeout\` as the wall-clock bound. Pass \`WrapUpAtLimits\(timeout\_margin=None\)\` to keep raising \`RunTimedOut\` at the deadline, and handle the new \`LimitName\` values in exhaustive matches. Return the workspace capability from the capability function directly, or supply it up front. Give a sampling \`ConcurrencyLimitedModel\` its own \`ConcurrencyLimiter\`. Return \`UserContent\` items from \`ToolReturn.content\`, or replace them in an \`after\_tool\_execute\` hook. To keep \`FallbackModel\` failing at once on Temporal, add \`&\#x27;FallbackExceptionGroup&\#x27;\` to the retry policy&\#x27;s \`non\_retryable\_error\_types\` or set \`maximum\_attempts\`. Update scripts that parsed \`pax -p\` \`str\(\)\` output to parse JSON, and update tests/snapshots that compare output tool parts with \`==\`. / 部署升级前，先让等待后台响应或批处理的 AWS Lambda 执行完成，因为轮询中途重放会因非确定性重放而失败。按引擎文档要求，将变更后的 agent 代码部署为新的 DBOS 应用版本或 Lambda 发布版本。将有时限的 \`CodeMode\` 工作移入工具，或使用远程池的 \`request\_timeout\` 作为墙钟上限。传入 \`WrapUpAtLimits\(timeout\_margin=None\)\` 以在截止时间继续抛出 \`RunTimedOut\`，并在穷举匹配中处理新的 \`LimitName\` 值。直接从能力函数返回工作区能力，或提前提供。为采样用的 \`ConcurrencyLimitedModel\` 提供独立的 \`ConcurrencyLimiter\`。从 \`ToolReturn.content\` 返回 \`UserContent\` 项，或在 \`after\_tool\_execute\` 钩子中替换。若要在 Temporal 上让 \`FallbackModel\` 立即失败，将 \`&\#x27;FallbackExceptionGroup&\#x27;\` 加入重试策略的 \`non\_retryable\_error\_types\` 或设置 \`maximum\_attempts\`。更新解析 \`pax -p\` \`str\(\)\` 输出的脚本以解析 JSON，并更新用 \`==\` 比较输出工具部分的测试/快照。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.78.0

**标签**: `#pydantic-ai`, `#Breaking-Change`, `#Durable-Execution`, `#Agent-Framework`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.335: Remote MCP Registration, New Hook Events, Linux Desktop / Claude Code v2.1.335：远程 MCP 注册、新增 Hook 事件、Linux 桌面支持](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) ⭐️ 6.5/10

rss · Claude Code Releases · 12月3日 00:17

**「Affected Component（受影响组件）」** Claude Code CLI, release v2.1.335 \(published 2026-12-03\). Affects MCP server management \(\`claude mcp add\`\), the hooks/mod event system \(\`session.start\`, \`session.stop\`, new \`Interrupt\` event\), the \`/claude-api\` skill \(\`harness-audit\`, \`prompt-audit\`\), and Linux desktop support \(\`/desktop\`, \`claude --desktop\`\). / Claude Code CLI，版本 v2.1.335（发布于 2026-12-03）。涉及 MCP 服务器管理（\`claude mcp add\`）、hooks/mod 事件系统（\`session.start\`、\`session.stop\`、新增 \`Interrupt\` 事件）、\`/claude-api\` 技能（\`harness-audit\`、\`prompt-audit\`）以及 Linux 桌面支持（\`/desktop\`、\`claude --desktop\`）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release with no CVE and no declared breaking change. Security-relevant behavior changes: \(1\) cloud sessions now load plugins and mods from a repository&\#x27;s \`.claude/skills\`, and a hook that reaches outside its plugin&\#x27;s folder with \`../\` fails there and can block shell commands; \(2\) in organizations managed in Anthropic&\#x27;s Enterprise Admin Console, local MCP servers are now stopped when &quot;Allow local MCP servers&quot; is off, unless an admin allowlist names them; \(3\) macOS computer use was updated to newer safety rules, so more actions are refused and more apps have less access, and computer-use approvals now expire after 2 hours without use \(30 minutes for clipboard and system shortcuts\) and always 24 hours after approval. / 本次为功能发布，无 CVE，也未声明破坏性变更。与安全相关的行为变化包括：（1）云会话现在会加载仓库 \`.claude/skills\` 中的插件和 mod，若某个 hook 通过 \`../\` 访问其插件目录之外，在该环境下会失败并可能阻断 shell 命令；（2）在 Anthropic Enterprise Admin Console 管理的组织中，当“Allow local MCP servers”关闭时，本地 MCP 服务器现在会被停止，除非管理员允许列表明确列出它们；（3）macOS 的 computer use 更新为更新的安全规则，更多操作会被拒绝、更多应用权限被收紧，且 computer use 审批在 2 小时未使用后过期（剪贴板和系统快捷键为 30 分钟），审批后最长 24 小时过期。

**「Action Required（建议操作/修复命令）」** No patch is required for a vulnerability. Review the behavior changes before upgrading: audit any plugin hooks that use \`../\` to reach outside their plugin folder, since these can fail and block shell commands in cloud sessions; verify local MCP server availability if your organization disables &quot;Allow local MCP servers&quot; in the Enterprise Admin Console; and re-check computer-use approval expectations on macOS given the new expiry windows. To use the new remote MCP registration, run \`claude mcp add --web\` \(paid plans\). / 本次不涉及漏洞补丁。升级前请审阅行为变化：检查任何使用 \`../\` 访问插件目录之外的 hook，因为它们在云会话中可能失败并阻断 shell 命令；若组织在 Enterprise Admin Console 中禁用了“Allow local MCP servers”，请确认本地 MCP 服务器的可用性；并依据新的过期窗口重新评估 macOS 上的 computer use 审批预期。如需使用新的远程 MCP 注册功能，请运行 \`claude mcp add --web\`（付费计划）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.335 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.335

**标签**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Hooks`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [crewAI 1.15.48: MCP HTTP Request Signing, Tool-Approval Pause, Path Traversal Fix / crewAI 1.15.48：MCP HTTP 请求签名、工具审批暂停、路径遍历修复](https://github.com/crewAIInc/crewAI/releases/tag/1.15.48) ⭐️ 6.5/10

rss · crewAI Releases · 12月2日 17:27

**「Affected Component（受影响组件）」** crewAI Python agent framework, release 1.15.48 \(published 2026-12-02\). Affects the MCP HTTP client integration, tool-call handling, skill loading, and the semver dependency. / crewAI Python Agent 框架，版本 1.15.48（发布于 2026-12-02）。涉及 MCP HTTP 客户端集成、工具调用处理、skill 加载以及 semver 依赖。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release fixes a path traversal issue by treating only \`..\` path segments as traversal \(\#10091\), and bumps semver to &gt;=3.1.3 to address dependency advisory GHSA-3qgw-g8j9-rcg4 \(\#10127\). It also adds security-relevant capabilities: signing each MCP HTTP request with an httpx.Auth \(\#10028\) and pausing a conversation turn for approval before listed tools run \(\#10030\). No confirmed high-severity CVE or breaking API change is stated in the release notes. / 本次发布通过仅将 \`..\` 路径段视为遍历来修复路径遍历问题（\#10091），并将 semver 升级至 &gt;=3.1.3 以应对依赖公告 GHSA-3qgw-g8j9-rcg4（\#10127）。同时新增与安全相关的能力：使用 httpx.Auth 对每个 MCP HTTP 请求进行签名（\#10028），以及在列出的工具执行前暂停对话轮次以等待审批（\#10030）。发布说明中未声明已确认的高危 CVE 或破坏性 API 变更。

**「Action Required（建议操作/修复命令）」** Upgrade to crewAI 1.15.48 to obtain the path traversal fix and the semver &gt;=3.1.3 dependency bump. If you use the tool-approval pause feature, note the documentation update \(\#10108\) stating that a pending tool confirmation requires persistent flow storage. No exact CLI command is provided in the source; use your standard package upgrade path \(e.g., pip install -U crewAI\) and verify the resolved semver version is &gt;=3.1.3. / 升级至 crewAI 1.15.48 以获取路径遍历修复及 semver &gt;=3.1.3 依赖升级。若使用工具审批暂停功能，请注意文档更新（\#10108）说明待处理的工具确认需要持久化 flow 存储。原文未提供确切 CLI 命令；请使用常规包升级方式（如 pip install -U crewAI），并确认解析到的 semver 版本为 &gt;=3.1.3。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.48 \| Dependency advisory GHSA-3qgw-g8j9-rcg4: https://github.com/advisories/GHSA-3qgw-g8j9-rcg4 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.48

**标签**: `#crewAI`, `#MCP`, `#New-Feature`, `#Security-Fix`, `#Agent`

---

<a id="item-ai-creator-5"></a>
### [n8n@2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n@2.50.5：工作流建议与自愈功能默认启用](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5) ⭐️ 6.0/10

rss · n8n Releases · 12月2日 06:31

**「Affected Component（受影响组件）」** n8n core, release n8n@2.50.5 \(2026-11-30\), the patch release following n8n@2.50.4. Affects the core workflow redaction policy handling and the workflow suggestions / self-healing capability. / n8n 核心组件，版本 n8n@2.50.5（2026-11-30），即 n8n@2.50.4 之后的补丁版本。涉及核心工作流脱敏（redaction）策略处理，以及工作流建议/自愈能力。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, breaking change, or migration note is stated in the release. The security-relevant fix raises a pulled workflow&\#x27;s redaction policy to the instance floor, so imported/pulled workflows can no longer carry a redaction policy weaker than the instance-level minimum. Separately, workflow suggestions and self-healing are now enabled by default, a capability change that expands automated workflow modification behavior for existing users. / 该版本未声明 CVE、破坏性变更或迁移说明。与安全相关的修复会将拉取的工作流脱敏策略提升至实例下限，因此导入/拉取的工作流不能再携带低于实例最低要求的脱敏策略。另外，工作流建议与自愈功能现已默认启用，这是一项能力变更，会为现有用户扩大自动化工作流修改行为。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n@2.50.5 to obtain the redaction policy floor fix. Because workflow suggestions and self-healing are now on by default, review whether this automated behavior is acceptable for your instance and disable it via your instance configuration if not; the release notes do not specify an exact flag or command, so verify the setting in your n8n configuration before relying on it. / 升级至 n8n@2.50.5 以获得脱敏策略下限修复。由于工作流建议与自愈功能现已默认开启，请评估该自动化行为是否适用于你的实例，如不适用请通过实例配置关闭；发布说明未给出确切的开关或命令，请在依赖该设置前于 n8n 配置中核实。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5

**标签**: `#n8n`, `#New-Feature`, `#Default-Config`, `#Bug-Fix`

---

<a id="item-ai-creator-6"></a>
### [OpenHands v1.48.0: In-Conversation Secrets/MCP/Model Config and MCP SHTTP Timeout Fix / OpenHands v1.48.0：会话内密钥/MCP/模型配置与 MCP SHTTP 超时修复](https://github.com/OpenHands/OpenHands/releases/tag/v1.48.0) ⭐️ 6.0/10

rss · OpenHands Releases · 12月2日 20:48

**「Affected Component（受影响组件）」** OpenHands agent platform, release v1.48.0 \(2026-12-02\). This release also bumps bundled components: agent-server to 1.66.0, automation to 1.38.0, and extensions to 0.45.0 \(PR \#20239; earlier in the cycle agent-server 1.65.0 / automation 1.37.0 / extensions 0.45.0 via PR \#20182\). / OpenHands 智能体平台 v1.48.0 版本（2026-12-02）。该版本同时升级了捆绑组件：agent-server 至 1.66.0、automation 至 1.38.0、extensions 至 0.45.0（PR \#20239；本周期早前通过 PR \#20182 升级至 agent-server 1.65.0 / automation 1.37.0 / extensions 0.45.0）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or documented breaking change is included in this release. The security-relevant change is functional: users can now add secrets, MCP servers, and models during an active conversation \(PR \#20055\), which expands the runtime configuration surface for credentials and MCP connections. Reliability fixes include aligning the MCP SHTTP server timeout unit between the form and FastMCP \(PR \#19913, issue \#19904\) and linear-time parsing of long GFM tables \(PR \#19930\). / 本版本未包含 CVE、安全公告或明确的破坏性变更。与安全相关的变更为功能性变更：用户现在可以在进行中的会话里添加密钥、MCP 服务器和模型（PR \#20055），这扩大了凭据与 MCP 连接的运行时配置面。可靠性修复包括统一 MCP SHTTP 服务器超时单位（表单与 FastMCP 之间，PR \#19913，对应 issue \#19904），以及长 GFM 表格的线性时间解析（PR \#19930）。

**「Action Required（建议操作/修复命令）」** No security patch is required by this release. Teams that enable in-conversation secrets/MCP/model configuration should review who can add MCP servers and credentials mid-conversation and restrict those permissions accordingly. If you depend on MCP SHTTP timeout behavior, verify timeout values after upgrading since the unit handling between the form and FastMCP was aligned. Pin to v1.48.0 \(or the bundled agent-server 1.66.0 / automation 1.38.0 / extensions 0.45.0\) if you need this behavior; no exact upgrade command is provided in the source. / 本版本不要求安全补丁。启用会话内密钥/MCP/模型配置的团队应审查谁可以在会话中途添加 MCP 服务器和凭据，并相应限制权限。若依赖 MCP SHTTP 超时行为，升级后请核对超时数值，因为表单与 FastMCP 之间的单位处理已统一。如需该行为，可固定到 v1.48.0（或捆绑的 agent-server 1.66.0 / automation 1.38.0 / extensions 0.45.0）；原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.48.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.48.0

**标签**: `#OpenHands`, `#MCP`, `#New-Feature`, `#Performance`, `#Release`

---

<a id="item-ai-creator-7"></a>
### [n8n 2.50.6 Patch Release: Credential Resolution Fix, NODE\_ENV Default, and 2.x npm Deprecation Notice / n8n 2.50.6 补丁发布：凭据解析修复、NODE\_ENV 默认值调整与 2.x npm 弃用通知](https://github.com/n8n-io/n8n/releases/tag/v2) ⭐️ 5.5/10

rss · n8n Releases · 12月2日 08:21

**「Affected Component（受影响组件）」** n8n core, release line 2.x, patch version 2.50.6 \(released 2026-12-02\), upgrading from 2.50.5. The release touches core credential resolution, CLI environment handling, and the npm package metadata for the 2.x line. / 受影响组件为 n8n 核心（core），2.x 发布线，补丁版本 2.50.6（发布于 2026-12-02），由 2.50.5 升级而来。本次发布涉及核心凭据解析、CLI 环境变量处理以及 2.x 发布线的 npm 包元数据。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or explicit security vulnerability is described in this release. Two core bug fixes are included: a type check on display values when resolving active credentials \(\#45873\), and defaulting NODE\_ENV to production in the CLI \(\#45867\). The notable forward-looking signal is an npm deprecation notice added to the 2.x release line \(\#45887\), indicating the 2.x line is being retired; teams pinned to 2.x should plan migration, though no concrete breaking change or removal is specified here. / 本次发布未描述任何 CVE 或明确的安全漏洞。包含两项核心缺陷修复：解析活动凭据时对显示值进行类型检查（\#45873），以及在 CLI 中将 NODE\_ENV 默认设为 production（\#45867）。值得关注的前瞻性信号是 2.x 发布线新增了 npm 弃用通知（\#45887），表明 2.x 线正在被淘汰；锁定 2.x 的团队应规划迁移，但本次发布未说明具体的破坏性变更或移除项。

**「Action Required（建议操作/修复命令）」** Upgrade to 2.50.6 to pick up the two core bug fixes. Teams still on the 2.x line should treat the npm deprecation notice as a migration trigger and begin planning an upgrade path off 2.x; no specific target version or migration command is provided in the source. Verify that defaulting NODE\_ENV to production in the CLI does not conflict with any environment-specific configuration in your deployments. / 升级至 2.50.6 以获取两项核心缺陷修复。仍处于 2.x 发布线的团队应将 npm 弃用通知视为迁移触发信号，开始规划脱离 2.x 的升级路径；原文未提供具体目标版本或迁移命令。请确认 CLI 中 NODE\_ENV 默认设为 production 不会与部署中的环境特定配置冲突。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/v2 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/v2

**标签**: `#n8n`, `#Release`, `#Deprecation`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*