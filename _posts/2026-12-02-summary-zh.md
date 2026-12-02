---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-02 (ZH)"
date: 2026-12-02
lang: zh
---

> 从 16 条内容中筛选出 7 条重要资讯。

---

## Executive TL;DR / 核心摘要

OpenAI Agents SDK v1.0.0-alpha.3 is the top risk (7.5/10): it makes the compiled Codex engine the default root API and removes the `agents` alias, forcing migration to `openai_agents.classic`/`realtime`. Also notable: openai-agents-python v0.26.2 patches a tool-approval bypass where previously rejected tool calls could execute after approval-default changes, and n8n 2.50.5 fixes a workflow redaction policy issue while enabling self-healing by default.

OpenAI Agents SDK v1.0.0-alpha.3 是今日最高风险（7.5/10）：它将编译版 Codex 引擎设为默认根 API 并移除 `agents` 别名，需迁移至 `openai_agents.classic`/`realtime`。此外，openai-agents-python v0.26.2 修复了工具审批绕过漏洞（此前被拒绝的调用在审批默认值变更后可能执行），n8n 2.50.5 修复工作流脱敏策略问题并默认启用自愈功能。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [OpenAI Agents SDK v1.0.0-alpha.3: Codex Engine Becomes Default Root API, \`agents\` Alias Removed / OpenAI Agents SDK v1.0.0-alpha.3：Codex 引擎成为默认根 API，移除 \`agents\` 别名](#item-ai-creator-1) ⭐️ 7.5/10
2. [GoModel Open-Source AI Gateway: MCP Proxy, Guardrails, and LiteLLM Migration Claims / GoModel 开源 AI 网关：MCP 代理、护栏与 LiteLLM 迁移声明](#item-ai-creator-2) ⭐️ 6.5/10
3. [openai-agents-python v0.26.2: Tool-Approval Bypass Fix / openai-agents-python v0.26.2：工具审批绕过修复](#item-ai-creator-3) ⭐️ 6.5/10
4. [n8n 2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](#item-ai-creator-4) ⭐️ 6.0/10
5. [Claude Code v2.1.334: Routine Bug-Fix Release with Minor UX Additions / Claude Code v2.1.334：常规缺陷修复版本，附带少量 UX 增强](#item-ai-creator-5) ⭐️ 5.5/10
6. [LangGraph 1.2.25 Patch Release: Tool Event Streaming and Message ID Fixes / LangGraph 1.2.25 补丁版本：工具事件流式传输与消息 ID 修复](#item-ai-creator-6) ⭐️ 5.5/10
7. [n8n 2.50.6: Credential Resolution Fix, CLI NODE\_ENV Default, and 2.x npm Deprecation Notice / n8n 2.50.6：凭据解析修复、CLI NODE\_ENV 默认值变更与 2.x npm 弃用通知](#item-ai-creator-7) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [OpenAI Agents SDK v1.0.0-alpha.3: Codex Engine Becomes Default Root API, \`agents\` Alias Removed / OpenAI Agents SDK v1.0.0-alpha.3：Codex 引擎成为默认根 API，移除 \`agents\` 别名](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3) ⭐️ 7.5/10

rss · OpenAI Agents Python Releases · 12月2日 08:37

**「Affected Component（受影响组件）」** OpenAI Agents SDK for Python, prerelease v1.0.0-alpha.3 \(GitHub-only, not published to PyPI\). The root \`openai\_agents\` import now selects the compiled Codex engine; the prior Python implementation is available under \`openai\_agents.classic\`, and speech-to-speech under \`openai\_agents.realtime\`. The \`agents\` alias and root provider switch are removed. / OpenAI Agents SDK for Python 预发布版 v1.0.0-alpha.3（仅 GitHub 发布，未发布到 PyPI）。根 \`openai\_agents\` 导入现在选择编译后的 Codex 引擎；原有 Python 实现位于 \`openai\_agents.classic\`，语音到语音位于 \`openai\_agents.realtime\`。\`agents\` 别名和根级 provider 切换已被移除。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a breaking architectural change: \`from openai\_agents import Agent, Runner\` now runs the same agent loop as the Codex CLI inside the Python process, and there is no \`agents\` alias or provider switch at the root. Existing workflows importing from \`agents\` must migrate to \`openai\_agents.classic\` \(or \`openai\_agents.realtime\` for Realtime\), and Codex agents read \`result.output\_text\` instead of Classic&\#x27;s \`result.final\_output\`. Code and saved conversations do not migrate automatically; the release notes do not describe a specific CVE or vulnerability. / 这是一项破坏性架构变更：\`from openai\_agents import Agent, Runner\` 现在在 Python 进程内运行与 Codex CLI 相同的 agent 循环，根级不再有 \`agents\` 别名或 provider 切换。现有从 \`agents\` 导入的工作流必须迁移到 \`openai\_agents.classic\`（Realtime 应用迁移到 \`openai\_agents.realtime\`），Codex agent 读取 \`result.output\_text\` 而非 Classic 的 \`result.final\_output\`。代码和已保存的对话不会自动迁移；发布说明未描述具体的 CVE 或漏洞。

**「Action Required（建议操作/修复命令）」** Pin the exact wheel and SHA-256 digest for your platform; an unpinned install by distribution name can select v0. Example \(Linux x86-64, glibc 2.28+\): \`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`. For existing workflows, change \`from agents import Agent, Runner\` to \`from openai\_agents.classic import Agent, Runner\`; move Realtime imports to \`openai\_agents.realtime\`; for Codex, import \`Agent\`/\`Runner\` from \`openai\_agents\` and Codex tools from \`openai\_agents.codex\`. Test in a separate environment and keep existing conversations on their original loop until compatibility is verified. / 请为你的平台固定确切的 wheel 和 SHA-256 摘要；按发行版名称进行未固定版本的安装可能会选中 v0。示例（Linux x86-64，glibc 2.28+）：\`python -m pip install --only-binary=:all: &quot;https://github.com/openai/openai-agents-python/releases/download/v1.0.0-alpha.3/openai\_agents-1.0.0a3-cp310-abi3-manylinux\_2\_28\_x86\_64.whl\#sha256=69aa2d66eb0fa87e480e6e563adb6e4b3676e004c1387833dbb27cf0f1e2d2d8&quot;\`。对于现有工作流，将 \`from agents import Agent, Runner\` 改为 \`from openai\_agents.classic import Agent, Runner\`；将 Realtime 导入迁移到 \`openai\_agents.realtime\`；使用 Codex 时，从 \`openai\_agents\` 导入 \`Agent\`/\`Runner\`，从 \`openai\_agents.codex\` 导入 Codex 工具。请在独立环境中测试，并在验证兼容性之前将现有对话保留在原有循环上。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3

**标签**: `#OpenAI-Agents-SDK`, `#Breaking-Change`, `#Codex`, `#SDK-Release`, `#Migration`

---

<a id="item-ai-creator-2"></a>
### [GoModel Open-Source AI Gateway: MCP Proxy, Guardrails, and LiteLLM Migration Claims / GoModel 开源 AI 网关：MCP 代理、护栏与 LiteLLM 迁移声明](https://gomodel.enterpilot.io/) ⭐️ 6.5/10

hackernews · santiago-pl · 12月1日 14:24 · [社区讨论](https://news.ycombinator.com/item?id=50715415)

**「Affected Component（受影响组件）」** GoModel, an open-source AI gateway by ENTERPILOT, positioned as a LiteLLM alternative. Shipped capabilities include an MCP proxy, guardrails, a plugin system, Anthropic-compatible \(messages\) API, rate limits, a LiteLLM migration command, and 25+ new providers. No specific version numbers or affected version ranges are stated in the source. / GoModel 是 ENTERPILOT 推出的开源 AI 网关，定位为 LiteLLM 的替代方案。已发布能力包括 MCP 代理、护栏（guardrails）、插件系统、Anthropic 兼容（messages）API、速率限制、LiteLLM 迁移命令以及 25+ 新提供商。原文未给出具体版本号或受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release, not a CVE or breaking change; no vulnerability IDs, affected versions, or advisories are provided. The post cites context that LiteLLM was compromised twice and that PortkeyAI and TensorZero discontinued their open-source efforts, but these are background claims without advisory identifiers and should not be treated as verified security advisories. The performance figures \(17x smaller image, 26x lower p50 gateway overhead, 23x lower memory vs LiteLLM\) and adoption numbers \(145K+ Docker pulls, 45+ contributors\) are self-reported by the author. / 这是一次功能发布，并非 CVE 或破坏性变更；原文未提供漏洞编号、受影响版本或安全公告。文中提到 LiteLLM 曾两次被入侵、PortkeyAI 与 TensorZero 停止开源项目，但这些属于背景性说法，没有公告标识，不应视为已核实的安全公告。性能数据（镜像小 17 倍、网关 p50 开销低 26 倍、内存占用低 23 倍，对比 LiteLLM）与采用数据（145K+ Docker 拉取、45+ 贡献者）均为作者自述。

**「Action Required（建议操作/修复命令）」** No exact upgrade or mitigation commands are provided in the source. Teams evaluating GoModel should independently review the GitHub repository and the reproducible benchmark before production use, and treat the self-reported performance and adoption claims as unverified until reproduced. If migrating from LiteLLM, validate the migration command&\#x27;s output and re-check guardrail, rate-limit, and MCP proxy configurations in a staging environment. / 原文未提供确切的升级或缓解命令。评估 GoModel 的团队应在生产使用前独立审查其 GitHub 仓库与可复现基准，并将自述的性能与采用数据视为未经核实、需自行复现。若从 LiteLLM 迁移，应在预发布环境中验证迁移命令的输出，并重新检查护栏、速率限制与 MCP 代理配置。

**「Source（原文链接）」** Original post / 原文链接：https://gomodel.enterpilot.io/ \| GitHub: https://github.com/ENTERPILOT/GoModel/ \| April thread: https://news.ycombinator.com/item?id=47849097 \| Benchmark: https://github.com/ENTERPILOT/ai-gateway-reproducible-benchm...

**标签**: `#AI-Gateway`, `#MCP`, `#New-Feature`, `#Performance`, `#Open-Source`

---

<a id="item-ai-creator-3"></a>
### [openai-agents-python v0.26.2: Tool-Approval Bypass Fix / openai-agents-python v0.26.2：工具审批绕过修复](https://github.com/openai/openai-agents-python/releases/tag/v0.26.2) ⭐️ 6.5/10

rss · OpenAI Agents Python Releases · 12月1日 18:47

**「Affected Component（受影响组件）」** The Python package \`openai-agents-python\` \(OpenAI Agents SDK for Python\), affected versions prior to v0.26.2 \(the fix is included in v0.26.2, released 2026-12-01\). The release notes state v0.26.2 is compatible with the 0.26.1 public API and released checkpoints.

Python 包 \`openai-agents-python\`（OpenAI Agents SDK for Python），受影响版本为 v0.26.2 之前的版本（修复包含在 2026-12-01 发布的 v0.26.2 中）。发布说明指出 v0.26.2 与 0.26.1 公共 API 及已发布的 checkpoint 兼容。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Security-relevant bug fix: a previously rejected tool call could be executed after a change to the tool&\#x27;s approval default. The release credits Luca Franco for disclosing this risk \(original report issue \#6072; Python fix PR \#6293\), and the changelog entry is &quot;preserve per-call decisions when changing tool approval defaults&quot; \(commit f59a089\). This is an approval/privilege bypass in an agent SDK; the source does not assign a CVE ID or severity rating. The release also includes sandbox fixes \(omit unmaterialized eager skills when manifest owns skills path, \#6146; resend the same Cloudflare workspace archive on hydrate retry\) and routine dependency bumps.

与安全相关的缺陷修复：在更改工具的审批默认值后，先前已被拒绝的工具调用可能被执行。发布说明感谢 Luca Franco 披露该风险（原始报告 issue \#6072；Python 修复 PR \#6293），变更日志条目为“preserve per-call decisions when changing tool approval defaults”（提交 f59a089）。这是 Agent SDK 中的审批/权限绕过问题；原文未分配 CVE 编号或严重性评级。该版本还包含沙箱修复（当 manifest 拥有 skills 路径时省略未物化的 eager skills，\#6146；hydrate 重试时重新发送相同的 Cloudflare workspace 归档）以及常规依赖升级。

**「Action Required（建议操作/修复命令）」** Upgrade to \`openai-agents-python\` v0.26.2 or later to obtain the tool-approval fix. The source does not provide an exact install command; the safest verified mitigation is to pin the package to v0.26.2+ in your dependency manifest and re-run your test suite. If you cannot upgrade immediately, avoid changing tool approval defaults at runtime for tools whose calls were previously rejected, and review any persisted run state \(schema 1.26\) for tool decisions. Note the release guidance: upgrade readers before the first 0.26.2 checkpoint, and during rollback keep compatible workers available for pending 1.26 runs.

升级到 \`openai-agents-python\` v0.26.2 或更高版本以获取工具审批修复。原文未提供确切的安装命令；最安全的已验证缓解措施是在依赖清单中将该包固定为 v0.26.2+ 并重新运行测试套件。若无法立即升级，请避免在运行时更改此前调用已被拒绝的工具的审批默认值，并检查已持久化的运行状态（schema 1.26）中的工具决策。注意发布指引：在首个 0.26.2 checkpoint 之前先升级读取方，回滚期间为待处理的 1.26 运行保留兼容 worker。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/openai/openai-agents-python/releases/tag/v0.26.2 \| Original report: https://github.com/openai/openai-agents-python/issues/6072 \| Python fix PR: https://github.com/openai/openai-agents-python/pull/6293 \| 原文公告链接：https://github.com/openai/openai-agents-python/releases/tag/v0.26.2

**标签**: `#Security`, `#Tool-Approval`, `#Agent-SDK`, `#OpenAI`, `#Patch-Release`

---

<a id="item-ai-creator-4"></a>
### [n8n 2.50.5: Workflow Suggestions and Self-Healing Enabled by Default / n8n 2.50.5：工作流建议与自愈功能默认启用](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5) ⭐️ 6.0/10

rss · n8n Releases · 12月2日 06:31

**「Affected Component（受影响组件）」** n8n core, release n8n@2.50.5 \(dated 2026-11-30\), the patch release following n8n@2.50.4. Affects self-hosted and instance-level deployments that pull workflows and rely on redaction policy settings, and all instances that will now receive workflow suggestions and self-healing behavior by default.

n8n 核心组件，版本 n8n@2.50.5（发布日期 2026-11-30），为 n8n@2.50.4 之后的补丁版本。影响会拉取工作流并依赖脱敏（redaction）策略配置的自托管及实例级部署，以及所有将默认获得工作流建议与自愈行为的实例。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release contains one core bug fix: a pulled workflow&\#x27;s redaction policy is now raised to the instance floor, meaning instance-level redaction settings can override a lower policy carried by a pulled workflow. It also enables workflow suggestions and self-healing by default, a behavior change that activates these capabilities on instances without explicit opt-in. No CVE, explicit breaking change, or migration notes are stated in the release.

本次发布包含一项核心缺陷修复：拉取的工作流其脱敏策略现会被提升至实例下限，即实例级脱敏设置可覆盖拉取工作流所携带的较低策略。同时，工作流建议与自愈功能默认启用，这属于行为变更，会在未显式开启的实例上激活这些能力。发布说明中未提及 CVE、明确的破坏性变更或迁移说明。

**「Action Required（建议操作/修复命令）」** Review the default-on workflow suggestions and self-healing behavior before upgrading, and confirm it matches your instance&\#x27;s data-handling and approval expectations; disable it at the instance level if not desired. Verify that instance-level redaction policy settings are set to the intended floor, since pulled workflows will now be raised to that floor. No exact CLI commands are provided in the source; pin to n8n@2.50.5 or hold at n8n@2.50.4 until validated.

升级前请评估默认启用的工作流建议与自愈行为，确认其符合实例的数据处理与审批预期；如不需要，可在实例级别关闭。请确认实例级脱敏策略已设置为预期下限，因为拉取的工作流现会被提升至该下限。原文未提供具体 CLI 命令；可将版本固定为 n8n@2.50.5，或在验证前保持在 n8n@2.50.4。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.5

**标签**: `#n8n`, `#New-Feature`, `#Default-Config`, `#Bug-Fix`

---

<a id="item-ai-creator-5"></a>
### [Claude Code v2.1.334: Routine Bug-Fix Release with Minor UX Additions / Claude Code v2.1.334：常规缺陷修复版本，附带少量 UX 增强](https://github.com/anthropics/claude-code/releases/tag/v2.1.334) ⭐️ 5.5/10

rss · Claude Code Releases · 12月1日 22:12

**「Affected Component（受影响组件）」** Claude Code CLI, version v2.1.334 \(release tag\). This release also touches the self-hosted runner/orchestrator, the Claude apps gateway, the Agent SDK \(PreCompact callback hooks\), and MCP server interaction paths. / Claude Code CLI，版本 v2.1.334（发布标签）。本次发布同时涉及自托管 runner/orchestrator、Claude apps gateway、Agent SDK（PreCompact 回调钩子）以及 MCP 服务器交互路径。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisories or breaking changes are documented in this release. The changes are incremental and backward compatible: new modelPricing keys \(cacheWrite5m, cacheWrite1h, longPrompt\) and gateway pricing.overrides keys \(cache\_write\_5m, cache\_write\_1h, long\_prompt\) are added while old keys still work. Notable reliability fixes include mTLS client certificates no longer switching to expired/unusable files after a temporary HTTP 400, and MCP servers no longer causing high CPU use or memory growth when they request zero retry delay and repeatedly close their event stream. / 本版本未记录任何安全公告或破坏性变更。改动为增量式且向后兼容：新增 modelPricing 键（cacheWrite5m、cacheWrite1h、longPrompt）及 gateway pricing.overrides 键（cache\_write\_5m、cache\_write\_1h、long\_prompt），旧键仍然有效。值得注意的可靠性修复包括：mTLS 客户端证书在出现一次临时 HTTP 400 后不再切换到已过期或不可用的磁盘证书文件；MCP 服务器在请求零重试延迟并反复关闭事件流时，不再导致高 CPU 占用或内存增长。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.334 through your normal Claude Code update channel; no migration steps are required since old pricing keys remain valid. If you operate a gateway that rewrites API errors and sessions get stuck, the release notes state that CLAUDE\_CODE\_DISABLE\_REPLAYED\_THINKING\_PROBE=1 disables the new resend probe. Operators of self-hosted runners should note that calls now end after 60 seconds by default. / 通过常规 Claude Code 更新渠道升级至 v2.1.334；由于旧定价键仍然有效，无需迁移步骤。若你运营会重写 API 错误的 gateway 且会话出现卡住，发布说明指出可设置 CLAUDE\_CODE\_DISABLE\_REPLAYED\_THINKING\_PROBE=1 关闭新的重发探测。自托管 runner 运营者需注意：调用现在默认在 60 秒后结束。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.334 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.334

**标签**: `#Claude-Code`, `#Release`, `#Bug-Fix`, `#New-Feature`

---

<a id="item-ai-creator-6"></a>
### [LangGraph 1.2.25 Patch Release: Tool Event Streaming and Message ID Fixes / LangGraph 1.2.25 补丁版本：工具事件流式传输与消息 ID 修复](https://github.com/langchain-ai/langgraph/releases/tag/1.2.25) ⭐️ 5.5/10

rss · LangGraph Releases · 12月1日 15:43

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.2.25 \(patch release; changes since 1.2.24\). Affects the \`stream\_mode=&quot;tools&quot;\` streaming path, the public \`StreamMode\` type, and message-id handling in \`add\_messages\` / \`StateGraph\` inputs. / LangGraph Python 包，版本 1.2.25（补丁版本，变更基于 1.2.24）。涉及 \`stream\_mode=&quot;tools&quot;\` 流式路径、公开的 \`StreamMode\` 类型，以及 \`add\_messages\` / \`StateGraph\` 输入中的消息 ID 处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security vulnerability or breaking change is indicated in the release notes. The release contains bug fixes: tool events now stream live when \`stream\_mode=&quot;tools&quot;\` is used alone, \`&quot;tools&quot;\` is added to the public \`StreamMode\` type, and message IDs are assigned to \`add\_messages\` writes and \`StateGraph\` input messages before they are saved. Remaining items are a \`\_\_root\_\_\` channel naming refactor and a dependency bump. / 发布说明未指出任何安全漏洞或破坏性变更。本次发布包含缺陷修复：单独使用 \`stream\_mode=&quot;tools&quot;\` 时工具事件可实时流式输出，\`&quot;tools&quot;\` 被加入公开的 \`StreamMode\` 类型，\`add\_messages\` 写入与 \`StateGraph\` 输入消息在保存前即被分配消息 ID。其余为 \`\_\_root\_\_\` 通道命名重构与依赖升级。

**「Action Required（建议操作/修复命令）」** Upgrade to 1.2.25 to obtain the streaming and message-id fixes; no security mitigation is required per the release notes. If you depend on the previous behavior of \`stream\_mode=&quot;tools&quot;\` or on message IDs being assigned only at save time, validate your pipeline before upgrading. The source does not provide an exact install command; use your standard package upgrade process for the \`langgraph\` package. / 升级至 1.2.25 以获取流式传输与消息 ID 修复；根据发布说明无需安全缓解措施。若依赖 \`stream\_mode=&quot;tools&quot;\` 的旧行为，或依赖消息 ID 仅在保存时分配的行为，请在升级前验证流水线。原文未提供确切安装命令，请按常规流程升级 \`langgraph\` 包。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.2.25 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.2.25

**标签**: `#LangGraph`, `#Release`, `#Bug-Fix`, `#Streaming`

---

<a id="item-ai-creator-7"></a>
### [n8n 2.50.6: Credential Resolution Fix, CLI NODE\_ENV Default, and 2.x npm Deprecation Notice / n8n 2.50.6：凭据解析修复、CLI NODE\_ENV 默认值变更与 2.x npm 弃用通知](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.6) ⭐️ 5.5/10

rss · n8n Releases · 12月2日 08:21

**「Affected Component（受影响组件）」** n8n core, patch release 2.50.6 \(2026-12-02\), building on 2.50.5. Affects credential resolution logic and CLI environment handling; the npm deprecation notice applies to the entire 2.x release line. / n8n 核心，补丁版本 2.50.6（2026-12-02），基于 2.50.5。涉及凭据解析逻辑与 CLI 环境变量处理；npm 弃用通知适用于整个 2.x 发布线。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Two core bug fixes: display value types are now checked when resolving active credentials \(\#45873\), and the CLI now defaults NODE\_ENV to production \(\#45867\). The NODE\_ENV default is a behavior change that may alter runtime behavior in deployments that previously relied on an unset or non-production NODE\_ENV. A separate feature adds an npm deprecation notice to the 2.x release line \(\#45887\), signaling an ecosystem transition; no CVE, RCE, sandbox escape, or removed API is reported in this release. / 两项核心修复：解析活动凭据时现在会检查显示值类型（\#45873），CLI 现在将 NODE\_ENV 默认设为 production（\#45867）。NODE\_ENV 默认值属于行为变更，可能影响此前依赖未设置或非 production NODE\_ENV 的部署。另一项功能为 2.x 发布线添加 npm 弃用通知（\#45887），表明生态正在过渡；本版本未报告 CVE、RCE、沙箱逃逸或 API 移除。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.6 to obtain the credential resolution and NODE\_ENV fixes. Before upgrading, review deployments that depend on a specific NODE\_ENV value, since the CLI now defaults it to production. Note the npm deprecation notice on the 2.x line and plan for the indicated transition; no exact migration command is provided in the source. / 升级至 n8n 2.50.6 以获取凭据解析与 NODE\_ENV 修复。升级前请检查依赖特定 NODE\_ENV 值的部署，因为 CLI 现在默认将其设为 production。注意 2.x 发布线的 npm 弃用通知并规划相应过渡；原文未提供确切的迁移命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.6 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.6

**标签**: `#n8n`, `#Bug-Fix`, `#Deprecation`, `#Config-Change`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*