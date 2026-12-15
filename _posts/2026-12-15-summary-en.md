---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-15 (EN)"
date: 2026-12-15
lang: en
---

> From 15 items, 6 important content pieces were selected

---

## Executive TL;DR / 核心摘要

The highest-severity item is OpenAI Agents SDK v1.0.0-alpha.7, which introduces breaking approval and MCP output-schema validation behavior that could disrupt existing agent integrations. Mainstream MCP adoption is accelerating as Nubank prepares to expose customer accounts to AI agents, raising account-access and authorization risk, while Claude Code and langgraph-checkpoint ship notable MCP and breaking-change updates.

最高风险项是 OpenAI Agents SDK v1.0.0-alpha.7，其审批与 MCP 输出模式校验行为发生破坏性变更，可能影响现有智能体集成。Nubank 将向 AI 智能体开放客户账户的 MCP 服务，主流银行采用 MCP 加速的同时也带来账户访问与授权风险；Claude Code 与 langgraph-checkpoint 亦发布了重要的 MCP 及破坏性变更更新。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [OpenAI Agents SDK v1.0.0-alpha.7: Per-Attempt Command Approval and MCP Output Schema Validation / OpenAI Agents SDK v1.0.0-alpha.7：按次命令审批与 MCP 输出模式校验](#item-ai-creator-1) ⭐️ 7.5/10
2. [Nubank Launches MCP Server for AI Agent Account Access / Nubank 推出面向 AI 智能体的 MCP 服务器](#item-ai-creator-2) ⭐️ 6.5/10
3. [Claude Code v2.1.347: MCP Skills, Long-Running MCP Tasks, and Breaking Security Changes / Claude Code v2.1.347：MCP 技能、长时 MCP 任务与破坏性安全变更](#item-ai-creator-3) ⭐️ 6.5/10
4. [langgraph-checkpoint 4.4.0: Transcript Storage, TranscriptChannel, and Python 3.10 Dropped / langgraph-checkpoint 4.4.0：新增 Transcript 存储与 TranscriptChannel，并移除 Python 3.10 支持](#item-ai-creator-4) ⭐️ 6.5/10
5. [langgraph-cli 0.5.2: \`langgraph up\` Deprecation Warning and Billing Notice / langgraph-cli 0.5.2：\`langgraph up\` 弃用警告与计费提示](#item-ai-creator-5) ⭐️ 5.5/10
6. [n8n 3.7.0: Workflow-ID Hardening, Legacy Expression Fallback Removal, MCP/AI Agent Fixes / n8n 3.7.0：工作流 ID 限制加固、移除旧版表达式回退、MCP/AI Agent 修复](#item-ai-creator-6) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.7: Per-Attempt Command Approval and MCP Output Schema Validation / OpenAI Agents SDK v1.0.0-alpha.7：按次命令审批与 MCP 输出模式校验](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · Dec 14, 18:56

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, package version \`1.0.0a7\` \(release v1.0.0-alpha.7\), including the Codex adapter for the Model Context Protocol \(\`openai\_agents.codex.extensions.mcp.mcp\_tools\(\)\`\), the POSIX sandbox gateway, streaming \(\`StreamText\`\), saved sessions, and the experimental Temporal adapter. Codex remains at \`0.173.0\`; Python dependency requirements and existing public parameter defaults are unchanged. / OpenAI Agents SDK for Python，包版本 \`1.0.0a7\`（发布 v1.0.0-alpha.7），涉及 Model Context Protocol 的 Codex 适配器（\`openai\_agents.codex.extensions.mcp.mcp\_tools\(\)\`）、POSIX 沙箱网关、流式输出（\`StreamText\`）、已保存会话以及实验性 Temporal 适配器。Codex 仍为 \`0.173.0\`；Python 依赖要求与现有公共参数默认值未变。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Command approval is now per attempt: a retry with broader permissions can reuse \`request.call\_id\` and the command text but receives a new \`request.details\[&quot;approval\_id&quot;\]\`, and the request can change from \`use\_default\` to \`require\_escalated\`, so any cache reusing a decision by command or call ID can silently approve escalated sandbox permissions. The MCP adapter now validates declared output schemas and response sizes before \`output\_transform\` runs, rejecting previously accepted responses \(unsupported rules such as \`pattern\`, \`uniqueItems: true\`, remote references and recursion; missing or schema-invalid \`structuredContent\`; payloads exceeding \`max\_output\_chars\`\). The POSIX sandbox gateway restarts Python in isolated mode \(\`-I\`\), ignoring the working directory, \`PYTHONPATH\` and user-site packages. / 命令审批改为按次生效：权限更宽的 retry 可复用 \`request.call\_id\` 与命令文本，但会获得新的 \`request.details\[&quot;approval\_id&quot;\]\`，且请求可从 \`use\_default\` 变为 \`require\_escalated\`，因此按命令或 call ID 复用决策的缓存可能静默批准提权后的沙箱权限。MCP 适配器现在会在 \`output\_transform\` 运行前校验声明的输出模式与响应大小，拒绝此前可接受的响应（\`pattern\`、\`uniqueItems: true\`、远程引用与递归等不支持规则；缺失或不符合模式的 \`structuredContent\`；超过 \`max\_output\_chars\` 的载荷）。POSIX 沙箱网关以隔离模式（\`-I\`）重启 Python，忽略工作目录、\`PYTHONPATH\` 与用户级 site 包。

**「Action Required（建议操作/修复命令）」** Remove any approval-decision cache keyed by command or call ID and review each attempt using \`command\`, \`cwd\`, \`sandbox\_permissions\`, \`effective\_sandbox\` and \`additional\_permissions\`; deny any scope you cannot verify. Rediscover MCP tools after schema changes, simplify schemas and page large results on the server, and raise \`max\_output\_chars\` only if the app can handle larger payloads; check for side effects before retrying a rejected result because the tool may have run. Install the wheel in the interpreter or virtual environment that starts the POSIX gateway. Upgrade every worker that reads sessions or resumes approvals before enabling \`direct\_only=True\`, back up existing sessions first, and never remove the restriction from saved state. Keep the original Temporal worker build for open workflows and start new work on a separate task queue. Install with \`pip install openai-agents==1.0.0a7\` \(package version \`1.0.0a7\`\). / 移除任何按命令或 call ID 缓存审批决策的逻辑，并依据 \`command\`、\`cwd\`、\`sandbox\_permissions\`、\`effective\_sandbox\` 与 \`additional\_permissions\` 逐次审查；无法核实的权限范围一律拒绝。模式变更后重新发现 MCP 工具，简化模式并在服务端分页返回大结果，仅在应用可处理更大载荷时提高 \`max\_output\_chars\`；重试被拒结果前先检查副作用，因为工具可能已执行。将 wheel 安装到启动 POSIX 网关的解释器或虚拟环境中。在启用 \`direct\_only=True\` 前升级所有读取会话或恢复审批的 worker，先备份现有会话，且切勿从已保存状态中移除该限制。为进行中的 Temporal 工作流保留原 worker 构建，新任务使用独立任务队列。安装命令：\`pip install openai-agents==1.0.0a7\`（包版本 \`1.0.0a7\`）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7

**Tags**: `#OpenAI-Agents-SDK`, `#MCP`, `#Breaking-Change`, `#Security`, `#New-Feature`

---

<a id="item-ai-creator-2"></a>
### [Nubank Launches MCP Server for AI Agent Account Access / Nubank 推出面向 AI 智能体的 MCP 服务器](https://nu-mcp.nubank.com.br/?lang=en) ⭐️ 6.5/10

hackernews · vilasa · Dec 15, 01:24 · [Discussion](https://news.ycombinator.com/item?id=50899739)

**「Affected Component（受影响组件）」** Nubank \(Brazil&\#x27;s largest digital bank\) is launching a public MCP server that lets AI agents access customer accounts, per the linked landing page. No package name, SDK, or version range is specified in the supplied material. / 据所链接的落地页，Nubank（巴西最大的数字银行）正在推出一个公开的 MCP 服务器，允许 AI 智能体访问客户账户。所提供材料中未指明包名、SDK 或版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a new capability/integration release, not a reported vulnerability or breaking change. The supplied material contains no technical detail on authentication, scopes, or the security model, so the risk profile of exposing account access to agentic tools cannot be assessed from it. Community comments note that other banks \(Up in Australia, LHV in Estonia, Scalable in Germany\) already offer similar MCP access. / 这是一项新能力/集成发布，并非已报告的漏洞或破坏性变更。所提供材料未包含关于身份验证、权限范围或安全模型的技术细节，因此无法据此评估将账户访问暴露给智能体工具的风险状况。社区评论指出，其他银行（澳大利亚的 Up、爱沙尼亚的 LHV、德国的 Scalable）已提供类似的 MCP 访问。

**「Action Required（建议操作/修复命令）」** No upgrade or mitigation command is provided in the source. Until Nubank publishes authentication and scope documentation, treat the MCP server as unverified for production use: review the landing page for supported auth flows and scopes, restrict agent permissions to the minimum needed, and avoid granting write or transaction access without explicit confirmation controls. / 原文未提供升级或缓解命令。在 Nubank 发布身份验证与权限范围文档之前，请将该 MCP 服务器视为未经生产验证：查看落地页了解支持的身份验证流程与权限范围，将智能体权限限制在最低必要范围，并在没有明确确认控制的情况下避免授予写入或交易权限。

**「Source（原文链接）」** Original Source / 原文链接：https://nu-mcp.nubank.com.br/?lang=en

**Tags**: `#MCP`, `#New-Feature`, `#Integration`, `#Fintech`, `#Ecosystem`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.347: MCP Skills, Long-Running MCP Tasks, and Breaking Security Changes / Claude Code v2.1.347：MCP 技能、长时 MCP 任务与破坏性安全变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.347) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 14, 19:55

**「Affected Component（受影响组件）」** Claude Code v2.1.347, including its MCP integration, Agent SDK apps, GitHub Actions, and managed-settings behavior. / Claude Code v2.1.347，包括其 MCP 集成、Agent SDK 应用、GitHub Actions 以及托管设置行为。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release documents no CVE, but it includes breaking changes: when CLAUDE\_CONFIG\_DIR is set, ~/.claude instructions stop loading; TLS now refuses trusted root and intermediate certificates that are not marked as certificate authorities or are limited to another use; Bash allow rules such as Bash\(rm \*\) and Bash\(sed \*\) no longer cover commands run through xargs; and read-only Bash commands with shell syntax in Agent SDK apps and GitHub Actions now require app permission or a Bash allow rule. It also adds a safeguard that refuses rm of the home folder, whole disk, or top-level system folder on macOS, Linux, and WSL, and fixes MCP/auth issues including Re-authenticate in /mcp signing users out of some servers and MCP tools missing or stale for a session. / 此版本未记录 CVE，但包含破坏性变更：设置 CLAUDE\_CONFIG\_DIR 后，~/.claude 指令不再加载；TLS 现在拒绝未标记为证书颁发机构或用途受限的可信根证书和中间证书；Bash\(rm \*\) 和 Bash\(sed \*\) 等 Bash 允许规则不再覆盖通过 xargs 运行的命令；Agent SDK 应用和 GitHub Actions 中带 shell 语法的只读 Bash 命令现在需要应用权限或 Bash 允许规则。它还新增了在 macOS、Linux 和 WSL 上拒绝 rm 主目录、整个磁盘或顶级系统文件夹的保护，并修复了 MCP/认证问题，包括 /mcp 中的 Re-authenticate 会让用户退出部分服务器，以及 MCP 工具在整个会话中缺失或过期。

**「Action Required（建议操作/修复命令）」** Review the breaking changes before upgrading: if you rely on CLAUDE\_CONFIG\_DIR, add @~/.claude/CLAUDE.md to its CLAUDE.md and link its rules to ~/.claude/rules to retain ~/.claude instructions; reissue and remove TLS certificates that are not marked as certificate authorities or are limited to another use; update Bash allow rules that depend on xargs coverage; and grant app permission or a Bash allow rule for read-only Bash commands with shell syntax in Agent SDK apps and GitHub Actions. For MCP tasks, set CLAUDE\_CODE\_DISABLE\_MCP\_TASKS=1 to turn them off; for MCP skills, an admin must set disableDirectMcpSkills to false in managed settings. / 升级前请审查破坏性变更：如果依赖 CLAUDE\_CONFIG\_DIR，请在其 CLAUDE.md 中添加 @~/.claude/CLAUDE.md，并将其 rules 链接到 ~/.claude/rules 以保留 ~/.claude 指令；重新签发并移除未标记为证书颁发机构或用途受限的 TLS 证书；更新依赖 xargs 覆盖范围的 Bash 允许规则；在 Agent SDK 应用和 GitHub Actions 中为带 shell 语法的只读 Bash 命令授予应用权限或 Bash 允许规则。对于 MCP 任务，可设置 CLAUDE\_CODE\_DISABLE\_MCP\_TASKS=1 将其关闭；对于 MCP 技能，管理员必须在托管设置中将 disableDirectMcpSkills 设为 false。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.347 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.347

**Tags**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Security-Hardening`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [langgraph-checkpoint 4.4.0: Transcript Storage, TranscriptChannel, and Python 3.10 Dropped / langgraph-checkpoint 4.4.0：新增 Transcript 存储与 TranscriptChannel，并移除 Python 3.10 支持](https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0) ⭐️ 6.5/10

rss · LangGraph Releases · Dec 14, 22:29

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint, version 4.4.0 \(changes since checkpoint==4.3.2\). The release also references checkpoint-conformance 0.0.3. / 受影响包：langgraph-checkpoint 4.4.0（相对 checkpoint==4.3.2 的变更），同时发布 checkpoint-conformance 0.0.3。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release adds transcript storage to the checkpoint saver interface and introduces a TranscriptChannel feature in LangGraph, expanding what persistence backends must support. It also drops Python 3.10 support, which is a concrete compatibility break for environments still running Python 3.10. The release notes list no security fixes or CVE advisories. / 该版本在 checkpoint saver 接口中新增 transcript 存储，并在 LangGraph 中引入 TranscriptChannel 功能，扩展了持久化后端需要支持的能力。同时该版本移除了 Python 3.10 支持，对仍运行 Python 3.10 的环境构成明确的兼容性破坏。发布说明中未列出安全修复或 CVE 公告。

**「Action Required（建议操作/修复命令）」** Before upgrading, confirm your runtime uses a Python version other than 3.10, since 3.10 support was dropped. If you maintain a custom checkpoint saver implementation, review the updated saver interface for the new transcript storage methods before adopting 4.4.0; otherwise pin to checkpoint==4.3.2 until your saver and runtime are compatible. The source provides no migration commands or patch instructions. / 升级前请确认运行时使用的 Python 版本不是 3.10，因为该版本已移除 3.10 支持。如果你维护自定义 checkpoint saver 实现，请在采用 4.4.0 前检查更新后的 saver 接口中新增的 transcript 存储方法；否则请先固定到 checkpoint==4.3.2，直到 saver 与运行时兼容。原文未提供迁移命令或补丁说明。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0

**Tags**: `#LangGraph`, `#New-Feature`, `#Breaking-Change`, `#Checkpoint`

---

<a id="item-ai-creator-5"></a>
### [langgraph-cli 0.5.2: \`langgraph up\` Deprecation Warning and Billing Notice / langgraph-cli 0.5.2：\`langgraph up\` 弃用警告与计费提示](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 15, 17:57

**「Affected Component（受影响组件）」** langgraph-cli version 0.5.2 \(changes since cli==0.5.1\), the LangGraph command-line interface. / langgraph-cli 0.5.2 版本（自 cli==0.5.1 以来的变更），即 LangGraph 命令行工具。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release adds a deprecation warning for the \`langgraph up\` command along with a billing notice, signaling a future breaking change for users of that command; the command is only warned about in 0.5.2 and is not yet removed. The release also patches minimatch in the JavaScript examples. / 本版本为 \`langgraph up\` 命令添加了弃用警告及计费提示，预示该命令未来将发生破坏性变更；在 0.5.2 中仅发出警告，尚未移除该命令。本版本还修补了 JavaScript 示例中的 minimatch。

**「Action Required（建议操作/修复命令）」** Review usage of \`langgraph up\` and plan migration away from the deprecated command before it is removed in a future release; note the billing notice when running it. If you rely on the JavaScript examples, update to 0.5.2 to pick up the minimatch patch. No exact replacement command is specified in the source. / 请检查 \`langgraph up\` 的使用情况，并在未来版本移除该弃用命令前规划迁移；运行该命令时请注意计费提示。若依赖 JavaScript 示例，请升级至 0.5.2 以获取 minimatch 修补。原文未给出确切的替代命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2

**Tags**: `#LangGraph`, `#CLI`, `#Deprecation`, `#Breaking-Change`

---

<a id="item-ai-creator-6"></a>
### [n8n 3.7.0: Workflow-ID Hardening, Legacy Expression Fallback Removal, MCP/AI Agent Fixes / n8n 3.7.0：工作流 ID 限制加固、移除旧版表达式回退、MCP/AI Agent 修复](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0) ⭐️ 5.5/10

rss · n8n Releases · Dec 15, 09:04

**「Affected Component（受影响组件）」** n8n release 3.7.0 \(published 2026-12-15\), covering core, editor, AI Agent Node, ai-builder, and MCP-related functionality. / n8n 3.7.0 版本（发布于 2026-12-15），涉及 core、editor、AI Agent Node、ai-builder 以及 MCP 相关功能。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a bug-fix release with no CVE or confirmed breaking change with migration notes. Security-relevant hardening includes restricting caller-set workflow IDs unless custom IDs are enabled \(\#46745\), matching only own keys in custom data and rejecting \_\_proto\_\_ \(\#47089\), hiding headers used by built-in authentication in Wait node resume output \(\#47034\), and rejecting HTTP 200 OAuth2 token responses that contain an error \(\#47447\). Behavior changes to review include removal of the legacy expression fallback in the editor \(\#47084\), refusal of MCP Server Trigger tool calls at the execution limit \(\#47052\), and not collecting traces of new agents by default \(\#47213\). / 本次为缺陷修复版本，未包含 CVE，也没有附带迁移说明的已确认破坏性变更。与安全相关的加固包括：除非启用自定义 ID，否则限制调用方设置的工作流 ID（\#46745）；自定义数据仅匹配自有键并拒绝 \_\_proto\_\_（\#47089）；在 Wait 节点恢复输出中隐藏内置认证使用的请求头（\#47034）；拒绝包含 error 字段的 HTTP 200 OAuth2 令牌响应（\#47447）。需要评估的行为变化包括：移除编辑器中的旧版表达式回退（\#47084）、在达到执行上限时拒绝 MCP Server Trigger 工具调用（\#47052），以及默认不收集新 Agent 的追踪数据（\#47213）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.7.0 and review workflows that rely on caller-supplied workflow IDs, the legacy expression fallback, or default agent tracing before rollout. If custom workflow IDs are required, confirm the custom-ID setting is enabled; otherwise expect caller-set IDs to be restricted. No exact CLI command is provided in the source. / 升级至 n8n 3.7.0，并在上线前检查依赖调用方指定工作流 ID、旧版表达式回退或默认 Agent 追踪的工作流。如需自定义工作流 ID，请确认已启用自定义 ID 设置；否则调用方设置的 ID 将受到限制。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0

**Tags**: `#n8n`, `#MCP`, `#AI-Agent`, `#Security-Hardening`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*