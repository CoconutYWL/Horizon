---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-23 (ZH)"
date: 2026-12-23
lang: zh
---

> 从 15 条内容中筛选出 2 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top risks are moderate: pydantic-ai v2.84.0 introduces authority-gating and tool-availability tracking, which changes how agent tool permissions are enforced and may break existing permission assumptions. LangGraph 1.3.6 alters TranscriptChannel behavior and thread message retention, a breaking change for agents relying on channel-based history.

今日主要风险为中等：pydantic-ai v2.84.0 新增权限门控与工具可用性追踪，改变了 Agent 工具权限的执行方式，可能破坏既有权限假设。LangGraph 1.3.6 修改了 TranscriptChannel 行为与线程消息保留逻辑，对依赖通道历史的 Agent 构成破坏性变更。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [pydantic-ai v2.84.0: Tool Availability Tracking, Compaction Survival, and Authority Gating / pydantic-ai v2.84.0：工具可用性追踪、压缩存活与权限门控](#item-ai-creator-1) ⭐️ 6.5/10
2. [LangGraph 1.3.6: TranscriptChannel Search Text and Thread Message Retention Fix / LangGraph 1.3.6：TranscriptChannel 搜索文本与线程消息保留修复](#item-ai-creator-2) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [pydantic-ai v2.84.0: Tool Availability Tracking, Compaction Survival, and Authority Gating / pydantic-ai v2.84.0：工具可用性追踪、压缩存活与权限门控](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · 12月22日 23:46

**「Affected Component（受影响组件）」** pydantic-ai v2.84.0 \(released 2026-12-22\), including the Pydantic AI Harness and Pax 1.0 components. / pydantic-ai v2.84.0（2026-12-22 发布），包含 Pydantic AI Harness 与 Pax 1.0 组件。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release with no security advisory or explicit breaking change indicated. Notable agent-capability changes include recording tools that leave a run in \`ToolAvailabilityDeltaPart.tools\_removed\`, telling every model, refusing calls to them, and keeping an unloaded capability&\#x27;s tool withdrawn after compaction; lowering a stored \`SystemPromptPart\` above \`sanitize\_messages\(max\_authority=...\)\` to framed data; and lowering a capability&\#x27;s tool definitions with \`with\_authority\(\)\` so its tools are offered through a gate tool. / 本次为功能发布，未标明安全公告或明确的破坏性变更。值得关注的代理能力变更包括：将离开运行的工具记录在 \`ToolAvailabilityDeltaPart.tools\_removed\` 中、告知所有模型并拒绝调用这些工具，且在压缩后保持已卸载能力的工具处于撤回状态；将高于 \`sanitize\_messages\(max\_authority=...\)\` 的已存储 \`SystemPromptPart\` 降级为带框数据；以及通过 \`with\_authority\(\)\` 降低能力工具定义的权限，使其工具通过门控工具提供。

**「Action Required（建议操作/修复命令）」** Review the release notes and upgrade to v2.84.0 if the new tool-availability, compaction-survival, and authority-gating behaviors are desired; verify that existing agents relying on removed-tool calls or stored system prompts behave as expected under the new authority lowering. No exact upgrade command is provided in the source. / 请查阅发布说明，如需新的工具可用性、压缩存活与权限门控行为，可升级至 v2.84.0；并验证依赖已移除工具调用或已存储系统提示的现有代理在新的权限降级下行为符合预期。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0

**标签**: `#pydantic-ai`, `#New-Feature`, `#Agent-Capabilities`, `#Compaction`, `#Pax`

---

<a id="item-ai-creator-2"></a>
### [LangGraph 1.3.6: TranscriptChannel Search Text and Thread Message Retention Fix / LangGraph 1.3.6：TranscriptChannel 搜索文本与线程消息保留修复](https://github.com/langchain-ai/langgraph/releases/tag/1.3.6) ⭐️ 5.5/10

rss · LangGraph Releases · 12月22日 18:54

**「Affected Component（受影响组件）」** LangGraph Python package, version 1.3.6 \(changes since 1.3.5\); the release also includes checkpoint 4.4.2. / LangGraph Python 包 1.3.6 版本（相对 1.3.5 的变更）；该版本同时包含 checkpoint 4.4.2。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security vulnerability or breaking change is identified in the release notes. The release adds a feature allowing TranscriptChannel to give each entry its own search text, and fixes a data-loss bug where a thread&\#x27;s messages were not retained when its channel changed to or from TranscriptChannel. / 发布说明中未发现安全漏洞或破坏性变更。该版本新增一项功能，允许 TranscriptChannel 为每个条目提供各自的搜索文本，并修复了一个数据丢失缺陷：当线程的 channel 切换为 TranscriptChannel 或从 TranscriptChannel 切换出去时，线程消息未被保留。

**「Action Required（建议操作/修复命令）」** Upgrade to LangGraph 1.3.6 to obtain the message-retention fix and the new TranscriptChannel search-text capability; no specific CLI command is provided in the source. If you use TranscriptChannel and channel switching, verify thread message retention after upgrading. / 建议升级至 LangGraph 1.3.6 以获取消息保留修复及新的 TranscriptChannel 搜索文本能力；原文未提供具体 CLI 命令。若使用 TranscriptChannel 及 channel 切换，升级后请验证线程消息是否保留。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.6 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.6

**标签**: `#LangGraph`, `#New-Feature`, `#Bug-Fix`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*