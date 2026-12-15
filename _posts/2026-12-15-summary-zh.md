---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-15 (ZH)"
date: 2026-12-15
lang: zh
---

> 从 15 条内容中筛选出 6 条重要资讯。

---

## Executive TL;DR / 核心摘要

The highest-severity item is OpenAI Agents SDK v1.0.0-alpha.7, which introduces breaking approval and MCP output-schema validation behavior that could disrupt existing agent integrations. Mainstream MCP adoption is accelerating as Nubank prepares to expose customer accounts to AI agents, raising account-access and authorization risk, while Claude Code and langgraph-checkpoint ship notable MCP and breaking-change updates.

最高风险项是 OpenAI Agents SDK v1.0.0-alpha.7，其审批与 MCP 输出模式校验行为发生破坏性变更，可能影响现有智能体集成。Nubank 将向 AI 智能体开放客户账户的 MCP 服务，主流银行采用 MCP 加速的同时也带来账户访问与授权风险；Claude Code 与 langgraph-checkpoint 亦发布了重要的 MCP 及破坏性变更更新。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [OpenAI Agents SDK v1.0.0-alpha.7: Breaking Approval and MCP Output-Schema Validation / OpenAI Agents SDK v1.0.0-alpha.7：审批与 MCP 输出 Schema 校验的破坏性变更](#item-ai-creator-1) ⭐️ 7.5/10
2. [Nubank Launches MCP Server for AI Agent Account Access / Nubank 推出面向 AI 智能体的 MCP 服务器](#item-ai-creator-2) ⭐️ 6.5/10
3. [Claude Code v2.1.347: MCP Skills, Long-Running MCP Tasks, and Breaking Security Changes / Claude Code v2.1.347：MCP 技能、长时 MCP 任务与破坏性安全变更](#item-ai-creator-3) ⭐️ 6.5/10
4. [langgraph-checkpoint 4.4.0: Transcript Storage &amp; Python 3.10 Dropped / langgraph-checkpoint 4.4.0：新增 Transcript 存储并移除 Python 3.10 支持](#item-ai-creator-4) ⭐️ 6.5/10
5. [langgraph-cli 0.5.2: \`langgraph up\` Deprecation Warning and minimatch Patch / langgraph-cli 0.5.2：\`langgraph up\` 弃用警告与 minimatch 补丁](#item-ai-creator-5) ⭐️ 5.5/10
6. [n8n 3.7.0: AI Agent/MCP Fixes, Workflow-ID Hardening, Legacy Expression Fallback Removal / n8n 3.7.0：AI Agent/MCP 修复、工作流 ID 加固与旧版表达式回退移除](#item-ai-creator-6) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.7: Breaking Approval and MCP Output-Schema Validation / OpenAI Agents SDK v1.0.0-alpha.7：审批与 MCP 输出 Schema 校验的破坏性变更](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · 12月14日 18:56

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, package version \`1.0.0a7\` \(release v1.0.0-alpha.7\), including the Codex adapter for the Model Context Protocol \(MCP\) via \`openai\_agents.codex.extensions.mcp.mcp\_tools\(\)\`, the POSIX sandbox gateway, and the experimental Temporal adapter. Codex stays at \`0.173.0\`; Python dependency requirements and existing public parameter defaults are unchanged. / 受影响组件为 OpenAI Agents SDK for Python，包版本 \`1.0.0a7\`（发布版本 v1.0.0-alpha.7），包括通过 \`openai\_agents.codex.extensions.mcp.mcp\_tools\(\)\` 使用的 Codex MCP 适配器、POSIX 沙箱网关以及实验性 Temporal 适配器。Codex 仍为 \`0.173.0\`；Python 依赖要求与现有公共参数默认值未变。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Command approval is now per attempt: a retry with broader permissions can reuse \`request.call\_id\` and the command text but receives a new \`request.details\[&quot;approval\_id&quot;\]\`, and the request can change from \`use\_default\` to \`require\_escalated\`, so any cache that reuses a decision by command or call ID can silently grant escalated sandbox permissions. The Codex MCP adapter now validates declared output schemas and response sizes before \`output\_transform\` runs, rejecting previously accepted responses \(unsupported rules such as \`pattern\`, \`uniqueItems: true\`, remote references and recursion; missing or schema-failing \`structuredContent\`; payloads exceeding \`max\_output\_chars\`\). The POSIX sandbox gateway now restarts Python in isolated mode \(\`-I\`\), ignoring the working directory, \`PYTHONPATH\` and user-site packages. / 命令审批现按单次尝试生效：权限更宽的 retry 可复用 \`request.call\_id\` 与命令文本，但会获得新的 \`request.details\[&quot;approval\_id&quot;\]\`，且请求可从 \`use\_default\` 变为 \`require\_escalated\`，因此任何按命令或 call ID 复用决策的缓存都可能静默授予升级后的沙箱权限。Codex MCP 适配器现会在 \`output\_transform\` 运行前校验声明的输出 schema 与响应大小，拒绝此前可接受的响应（不支持的规则如 \`pattern\`、\`uniqueItems: true\`、远程引用与递归；缺失或不符合 schema 的 \`structuredContent\`；超过 \`max\_output\_chars\` 的载荷）。POSIX 沙箱网关现以隔离模式（\`-I\`）重启 Python，忽略工作目录、\`PYTHONPATH\` 与用户级 site 包。

**「Action Required（建议操作/修复命令）」** Remove any approval-decision cache keyed by command or call ID, and in \`request.details\` review \`command\`, \`cwd\`, \`sandbox\_permissions\`, \`effective\_sandbox\` and \`additional\_permissions\`; deny any scope you cannot verify, and do not rely on \`proposed\_execpolicy\_amendment\` to allow future runs. Rediscover MCP tools after schema changes, simplify schemas to the supported JSON Schema Draft 2020-12 subset with local nonrecursive references such as \`\#/$defs/name\`, page large results on the server, and raise \`max\_output\_chars\` only if the app can handle larger payloads; check for side effects before retrying a rejected result because the tool may have run. Install the wheel in the interpreter or virtual environment that starts the POSIX gateway. For Codex, pass \`max\_turns=10\` to each \`run\(\)\` or \`stream\(\)\` to restore the ten-call limit. Upgrade every worker that reads sessions or resumes approvals before enabling \`direct\_only=True\`, back up existing sessions first, and keep the original Temporal worker build for open workflows. / 移除任何按命令或 call ID 缓存的审批决策，并在 \`request.details\` 中检查 \`command\`、\`cwd\`、\`sandbox\_permissions\`、\`effective\_sandbox\` 与 \`additional\_permissions\`；对无法核实的权限范围一律拒绝，且不要依赖 \`proposed\_execpolicy\_amendment\` 放行后续运行。schema 变更后需重新发现 MCP 工具，将 schema 简化为受支持的 JSON Schema Draft 2020-12 子集并使用 \`\#/$defs/name\` 等本地非递归引用，在服务端对大结果分页，仅在应用可处理更大载荷时提高 \`max\_output\_chars\`；重试被拒绝的结果前先检查副作用，因为工具可能已执行。将 wheel 安装到启动 POSIX 网关的解释器或虚拟环境中。对 Codex，在每个 \`run\(\)\` 或 \`stream\(\)\` 传入 \`max\_turns=10\` 以恢复十次调用上限。在启用 \`direct\_only=True\` 前先升级所有读取会话或恢复审批的 worker，先备份现有会话，并为进行中的 Temporal 工作流保留原 worker 构建。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.7

**标签**: `#OpenAI-Agents-SDK`, `#MCP`, `#Breaking-Change`, `#Security`, `#New-Feature`

---

<a id="item-ai-creator-2"></a>
### [Nubank Launches MCP Server for AI Agent Account Access / Nubank 推出面向 AI 智能体的 MCP 服务器](https://nu-mcp.nubank.com.br/?lang=en) ⭐️ 6.5/10

hackernews · vilasa · 12月15日 01:24 · [社区讨论](https://news.ycombinator.com/item?id=50899739)

**「Affected Component（受影响组件）」** Nubank \(Brazil&\#x27;s largest digital bank\) MCP server, announced at https://nu-mcp.nubank.com.br/?lang=en, intended to let AI agents access customer accounts. No version numbers, SDK details, or supported client list are provided in the source. / 巴西最大数字银行 Nubank 的 MCP 服务器（公告地址：https://nu-mcp.nubank.com.br/?lang=en），旨在允许 AI 智能体访问客户账户。原文未提供版本号、SDK 细节或支持的客户端列表。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a new capability/integration release, not a breaking change or a disclosed vulnerability. The source provides no technical detail on authentication, OAuth scopes, consent flow, or rate limiting, so the security model of exposing customer account access to agentic tools cannot be assessed from the supplied material. Community comments note that other banks \(Up in Australia, LHV in Estonia, Scalable in Germany\) already offer similar MCP access, indicating this is an ecosystem adoption milestone rather than a novel risk disclosure. / 这是一项新能力/集成发布，并非破坏性变更或已披露漏洞。原文未提供认证方式、OAuth 权限范围、授权同意流程或速率限制等技术细节，因此无法依据现有材料评估将客户账户访问暴露给智能体工具的安全模型。社区评论指出其他银行（澳大利亚 Up、爱沙尼亚 LHV、德国 Scalable）已提供类似 MCP 访问，表明这是生态采用里程碑而非新的风险披露。

**「Action Required（建议操作/修复命令）」** No upgrade or patch command is applicable; the source contains no CLI or package instructions. Until Nubank publishes authentication and scope documentation, developers integrating this MCP server should treat it as unverified: review the official page for OAuth/consent details before connecting, grant the minimum scopes available, avoid storing long-lived credentials in agent configs, and require explicit human confirmation for any write or transfer action. / 无需升级或打补丁命令，原文未包含任何 CLI 或软件包指令。在 Nubank 发布认证与权限范围文档之前，集成该 MCP 服务器的开发者应将其视为未验证：连接前查阅官方页面确认 OAuth/授权细节，仅授予可用的最小权限范围，避免在智能体配置中保存长期凭证，并对任何写入或转账操作要求人工明确确认。

**「Source（原文链接）」** Original Announcement / 原文公告：https://nu-mcp.nubank.com.br/?lang=en

**标签**: `#MCP`, `#New-Feature`, `#Integration`, `#Fintech`, `#Ecosystem`

---

<a id="item-ai-creator-3"></a>
### [Claude Code v2.1.347: MCP Skills, Long-Running MCP Tasks, and Breaking Security Changes / Claude Code v2.1.347：MCP 技能、长时 MCP 任务与破坏性安全变更](https://github.com/anthropics/claude-code/releases/tag/v2.1.347) ⭐️ 6.5/10

rss · Claude Code Releases · 12月14日 19:55

**「Affected Component（受影响组件）」** Claude Code v2.1.347 \(CLI, VS Code extension, Claude Desktop integration, Agent SDK apps, and Claude Code GitHub Actions\). The release affects MCP server integrations \(Bedrock, Vertex, Foundry, and other clouds\), authentication flows, TLS certificate validation, Bash permission rules, and \`CLAUDE\_CONFIG\_DIR\` instruction loading. / 受影响组件为 Claude Code v2.1.347（CLI、VS Code 扩展、Claude Desktop 集成、Agent SDK 应用及 Claude Code GitHub Actions）。本次发布涉及 MCP 服务器集成（Bedrock、Vertex、Foundry 及其他云）、认证流程、TLS 证书校验、Bash 权限规则以及 \`CLAUDE\_CONFIG\_DIR\` 指令加载。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE is documented, but the release lists four breaking changes with security impact: \(1\) TLS now refuses trusted root and intermediate certificates not marked as a certificate authority or limited to another use, so affected certificates must be reissued; \(2\) Bash allow rules such as \`Bash\(rm \*\)\` and \`Bash\(sed \*\)\` no longer cover commands run through \`xargs\`, which now prompt or are refused in \`claude -p\`; \(3\) Agent SDK apps and GitHub Actions now require an app permission or \`Bash\` allow rule for read-only Bash commands containing shell syntax such as \`$\` or brackets; \(4\) when \`CLAUDE\_CONFIG\_DIR\` is set, \`~/.claude\` instructions stop loading. Security hardening also adds a macOS/Linux/WSL check that refuses \`rm\` of the home folder, whole disk, or top-level system folder even in scripts \(not on self-hosted runners or with a temporary config folder\), and warnings when MCP server logins cannot be revoked on logout. / 本次发布未记录 CVE，但列出四项具有安全影响的破坏性变更：（1）TLS 现在拒绝未标记为证书颁发机构或用途受限的可信根证书与中间证书，受影响证书需重新签发；（2）\`Bash\(rm \*\)\`、\`Bash\(sed \*\)\` 等 Bash 允许规则不再覆盖通过 \`xargs\` 执行的命令，此类命令现在会询问或在 \`claude -p\` 中被拒绝；（3）Agent SDK 应用与 GitHub Actions 中，含 \`$\` 或方括号等 shell 语法的只读 Bash 命令现在需要应用权限或 \`Bash\` 允许规则；（4）设置 \`CLAUDE\_CONFIG\_DIR\` 后，\`~/.claude\` 指令不再加载。安全加固还包括在 macOS/Linux/WSL 上拒绝 \`rm\` 主目录、整块磁盘或顶层系统文件夹（即使在脚本中；自托管 runner 或使用临时配置文件夹时不生效），以及在登出时提示无法撤销的 MCP 服务器登录。

**「Action Required（建议操作/修复命令）」** Review the breaking changes before upgrading: reissue any TLS root or intermediate certificates that are not marked as a certificate authority or are limited to another use, and remove old copies. Update Bash allow rules and Agent SDK/GitHub Actions permissions for commands invoked via \`xargs\` or containing shell syntax. If you rely on \`~/.claude\` instructions with \`CLAUDE\_CONFIG\_DIR\`, add \`@~/.claude/CLAUDE.md\` to its \`CLAUDE.md\` and link its \`rules\` to \`~/.claude/rules\`. Administrators enabling MCP skills from servers must set \`disableDirectMcpSkills\` to \`false\` in managed settings; MCP tasks can be disabled with \`CLAUDE\_CODE\_DISABLE\_MCP\_TASKS=1\`. For MCP re-authentication, choose Clear authentication first to revoke the old token. / 升级前请评估破坏性变更：重新签发未标记为证书颁发机构或用途受限的 TLS 根证书与中间证书，并移除旧副本；为通过 \`xargs\` 执行或含 shell 语法的命令更新 Bash 允许规则及 Agent SDK/GitHub Actions 权限；若在设置 \`CLAUDE\_CONFIG\_DIR\` 时依赖 \`~/.claude\` 指令，请在其 \`CLAUDE.md\` 中添加 \`@~/.claude/CLAUDE.md\` 并将 \`rules\` 链接到 \`~/.claude/rules\`。管理员如需启用来自 MCP 服务器的技能，须在托管设置中将 \`disableDirectMcpSkills\` 设为 \`false\`；可通过 \`CLAUDE\_CODE\_DISABLE\_MCP\_TASKS=1\` 关闭 MCP 任务。MCP 重新认证时请先选择 Clear authentication 以撤销旧令牌。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.347 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.347

**标签**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Security-Hardening`, `#Release`

---

<a id="item-ai-creator-4"></a>
### [langgraph-checkpoint 4.4.0: Transcript Storage &amp; Python 3.10 Dropped / langgraph-checkpoint 4.4.0：新增 Transcript 存储并移除 Python 3.10 支持](https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0) ⭐️ 6.5/10

rss · LangGraph Releases · 12月14日 22:29

**「Affected Component（受影响组件）」** langgraph-checkpoint 4.4.0 \(released from checkpoint==4.3.2\), together with checkpoint-conformance 0.0.3 and the langgraph package&\#x27;s TranscriptChannel feature. / 受影响组件为 langgraph-checkpoint 4.4.0（自 checkpoint==4.3.2 升级而来），同时涉及 checkpoint-conformance 0.0.3 以及 langgraph 包中的 TranscriptChannel 功能。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release adds transcript storage to the checkpoint saver interface \(PR \#9725\) and a TranscriptChannel feature in langgraph \(PR \#10089\), which changes the saver interface surface that custom checkpoint savers must implement. It also drops Python 3.10 support \(PR \#9983\), so environments pinned to Python 3.10 are no longer supported. The release notes list no security fixes or CVEs. / 本次发布在 checkpoint saver 接口中新增 transcript 存储（PR \#9725），并在 langgraph 中新增 TranscriptChannel 功能（PR \#10089），这会改变自定义 checkpoint saver 需要实现的接口面。同时该版本移除了 Python 3.10 支持（PR \#9983），因此固定在 Python 3.10 的环境将不再受支持。发布说明中未列出任何安全修复或 CVE。

**「Action Required（建议操作/修复命令）」** Upgrade to Python 3.11+ before adopting langgraph-checkpoint 4.4.0, and review any custom checkpoint saver implementations against the updated saver interface that now includes transcript storage. If you cannot move off Python 3.10, pin langgraph-checkpoint to 4.3.2. The source provides no exact migration commands. / 在采用 langgraph-checkpoint 4.4.0 前先升级到 Python 3.11+，并对照已包含 transcript 存储的新 saver 接口检查自定义 checkpoint saver 实现。若无法脱离 Python 3.10，请将 langgraph-checkpoint 固定为 4.3.2。原文未提供具体迁移命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpoint%3D%3D4.4.0

**标签**: `#LangGraph`, `#New-Feature`, `#Breaking-Change`, `#Checkpoint`

---

<a id="item-ai-creator-5"></a>
### [langgraph-cli 0.5.2: \`langgraph up\` Deprecation Warning and minimatch Patch / langgraph-cli 0.5.2：\`langgraph up\` 弃用警告与 minimatch 补丁](https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2) ⭐️ 5.5/10

rss · LangGraph Releases · 12月15日 17:57

**「Affected Component（受影响组件）」** langgraph-cli version 0.5.2 \(changes since cli==0.5.1\), including the \`langgraph up\` CLI command and the JavaScript examples shipped in the repository. / 受影响组件为 langgraph-cli 0.5.2（相对 cli==0.5.1 的变更），涉及 \`langgraph up\` CLI 命令以及仓库中的 JavaScript 示例。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release adds a deprecation warning for the \`langgraph up\` command together with a billing notice, signaling a future breaking change for workflows that depend on \`langgraph up\`; the command is only warned about in 0.5.2 and is not removed. It also patches minimatch in the JavaScript examples, addressing a dependency issue in those examples. / 本版本为 \`langgraph up\` 命令新增弃用警告并附带计费提示，预示依赖 \`langgraph up\` 的工作流未来将面临破坏性变更；在 0.5.2 中该命令仅发出警告，尚未移除。同时修复了 JavaScript 示例中的 minimatch 依赖问题。

**「Action Required（建议操作/修复命令）」** Upgrade to langgraph-cli 0.5.2 to receive the deprecation and billing notices and the minimatch patch, and begin migrating workflows away from \`langgraph up\` before it is removed. The source does not provide an exact replacement command, so verify the recommended alternative in the LangGraph CLI documentation before changing production workflows. / 建议升级至 langgraph-cli 0.5.2 以获取弃用与计费提示及 minimatch 补丁，并在 \`langgraph up\` 被移除前开始迁移相关工作流。原文未给出确切的替代命令，调整生产工作流前请先在 LangGraph CLI 文档中确认推荐的替代方案。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.5.2

**标签**: `#LangGraph`, `#CLI`, `#Deprecation`, `#Breaking-Change`

---

<a id="item-ai-creator-6"></a>
### [n8n 3.7.0: AI Agent/MCP Fixes, Workflow-ID Hardening, Legacy Expression Fallback Removal / n8n 3.7.0：AI Agent/MCP 修复、工作流 ID 加固与旧版表达式回退移除](https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0) ⭐️ 5.5/10

rss · n8n Releases · 12月15日 09:04

**「Affected Component（受影响组件）」** n8n 3.7.0 \(released 2026-12-15\), covering core, editor, AI Agent Node, ai-builder, the MCP Server Trigger, and the Public API. / n8n 3.7.0（2026-12-15 发布），涉及 core、editor、AI Agent Node、ai-builder、MCP Server Trigger 以及 Public API。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a bug-fix release with no CVE or documented breaking change, but it contains behavior-affecting hardening: caller-set workflow IDs are now restricted unless custom IDs are enabled \(\#46745\), and the legacy expression fallback in the editor is removed \(\#47084\), which may change how previously tolerated expressions resolve. Additional security-relevant fixes include rejecting \`\_\_proto\_\_\` in custom data \(\#47089\), hiding built-in authentication headers in Wait node resume output \(\#47034\), refusing MCP Server Trigger tool calls at the execution limit \(\#47052\), and rejecting HTTP 200 OAuth2 token responses that contain an error \(\#47447\). / 本次为缺陷修复版本，未包含 CVE 或已记录的破坏性变更，但包含影响行为的加固：除非启用自定义 ID，否则限制调用方设置的工作流 ID（\#46745）；同时移除编辑器中的旧版表达式回退（\#47084），可能改变此前可容忍表达式的解析结果。其他与安全相关的修复包括：在自定义数据中拒绝 \`\_\_proto\_\_\`（\#47089）、在 Wait 节点恢复输出中隐藏内置认证使用的请求头（\#47034）、在达到执行上限时拒绝 MCP Server Trigger 工具调用（\#47052），以及拒绝包含 error 字段的 HTTP 200 OAuth2 令牌响应（\#47447）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 3.7.0 and verify workflows that rely on caller-supplied workflow IDs or on the legacy expression fallback before rollout; enable custom IDs explicitly if that behavior is required. Review MCP Server Trigger and AI Agent tool-call limits and OAuth2 credential flows after upgrading. The source provides no exact CLI commands, so use your standard n8n upgrade procedure. / 升级至 n8n 3.7.0，并在上线前验证依赖调用方指定工作流 ID 或旧版表达式回退的工作流；如确需该行为，请显式启用自定义 ID。升级后请复核 MCP Server Trigger 与 AI Agent 的工具调用上限以及 OAuth2 凭据流程。原文未提供具体 CLI 命令，请按常规 n8n 升级流程操作。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%403.7.0

**标签**: `#n8n`, `#MCP`, `#AI-Agent`, `#Security-Hardening`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*