---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-23 (EN)"
date: 2026-12-23
lang: en
---

> From 15 items, 2 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Today's top risks are moderate: pydantic-ai v2.84.0 introduces authority-gating and tool-availability tracking, which changes how agent tool permissions are enforced and may break existing permission assumptions. LangGraph 1.3.6 alters TranscriptChannel behavior and thread message retention, a breaking change for agents relying on channel-based history.

今日主要风险为中等：pydantic-ai v2.84.0 新增权限门控与工具可用性追踪，改变了 Agent 工具权限的执行方式，可能破坏既有权限假设。LangGraph 1.3.6 修改了 TranscriptChannel 行为与线程消息保留逻辑，对依赖通道历史的 Agent 构成破坏性变更。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [pydantic-ai v2.84.0: Tool Availability Tracking, Compaction Survival, and Authority Gating / pydantic-ai v2.84.0：工具可用性追踪、压缩存活与权限门控](#item-ai-creator-1) ⭐️ 6.5/10
2. [LangGraph 1.3.6: TranscriptChannel Search Text and Thread Message Retention Fix / LangGraph 1.3.6：TranscriptChannel 搜索文本与线程消息保留修复](#item-ai-creator-2) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [pydantic-ai v2.84.0: Tool Availability Tracking, Compaction Survival, and Authority Gating / pydantic-ai v2.84.0：工具可用性追踪、压缩存活与权限门控](https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0) ⭐️ 6.5/10

rss · Pydantic AI Releases · Dec 22, 23:46

**「Affected Component（受影响组件）」** pydantic-ai v2.84.0 \(released 2026-12-22\), including the Pydantic AI Harness and Pax 1.0 components. / pydantic-ai v2.84.0（2026-12-22 发布），包含 Pydantic AI Harness 与 Pax 1.0 组件。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or explicit breaking change is indicated in the release notes. The release adds agent-capability controls relevant to prompt-injection and tool-abuse hardening: tools removed from a run are recorded in \`ToolAvailabilityDeltaPart.tools\_removed\`, every model is told, and calls to them are refused; a stored \`SystemPromptPart\` above \`sanitize\_messages\(max\_authority=...\)\` is lowered to framed data; and a capability&\#x27;s tool definitions can be lowered with \`with\_authority\(\)\`, offering its tools through a gate tool. / 发布说明未标明安全公告或明确的破坏性变更。该版本新增与提示注入及工具滥用防护相关的代理能力控制：从运行中移除的工具会记录在 \`ToolAvailabilityDeltaPart.tools\_removed\` 中，所有模型都会被告知并拒绝调用这些工具；高于 \`sanitize\_messages\(max\_authority=...\)\` 权限的已存储 \`SystemPromptPart\` 会被降级为带框数据；能力工具定义可通过 \`with\_authority\(\)\` 降级，并通过门控工具提供其工具。

**「Action Required（建议操作/修复命令）」** Review the release notes before upgrading, since the new authority-lowering and tool-availability behaviors may change agent behavior. If you rely on stored system prompts or capability tool definitions, verify they behave as expected under \`sanitize\_messages\(max\_authority=...\)\` and \`with\_authority\(\)\`. No exact upgrade command is provided in the source. / 升级前请审阅发布说明，因为新的权限降级与工具可用性行为可能改变代理行为。若依赖已存储的系统提示或能力工具定义，请验证其在 \`sanitize\_messages\(max\_authority=...\)\` 与 \`with\_authority\(\)\` 下的行为符合预期。原文未提供确切的升级命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0 \| 原文公告链接：https://github.com/pydantic/pydantic-ai/releases/tag/v2.84.0

**Tags**: `#pydantic-ai`, `#New-Feature`, `#Agent-Capabilities`, `#Compaction`, `#Pax`

---

<a id="item-ai-creator-2"></a>
### [LangGraph 1.3.6: TranscriptChannel Search Text and Thread Message Retention Fix / LangGraph 1.3.6：TranscriptChannel 搜索文本与线程消息保留修复](https://github.com/langchain-ai/langgraph/releases/tag/1.3.6) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 22, 18:54

**「Affected Component（受影响组件）」** LangGraph Python package \`langgraph\`, release 1.3.6 \(changes since 1.3.5\), including the \`TranscriptChannel\` channel type and the checkpoint release bundled with it \(checkpoint 4.4.2\). / LangGraph Python 包 \`langgraph\` 1.3.6 版本（相对 1.3.5 的变更），涉及 \`TranscriptChannel\` 通道类型以及随该版本一同发布的 checkpoint 4.4.2。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security vulnerability or breaking change is identified in this release. The substantive changes are a new capability allowing \`TranscriptChannel\` to attach search text to each entry \(PR \#10282\) and a bug fix that preserves a thread&\#x27;s messages when its channel changes to or from \`TranscriptChannel\` \(PR \#10221\); the latter addresses message loss, which is a data-retention risk for threads that switch channel types. / 本版本未发现安全漏洞或破坏性变更。实质性改动包括：新增让 \`TranscriptChannel\` 为每条记录附带搜索文本的能力（PR \#10282），以及修复线程通道在切换为 \`TranscriptChannel\` 或从 \`TranscriptChannel\` 切换时保留线程消息的问题（PR \#10221）；后者针对消息丢失，属于通道类型切换场景下的数据保留风险。

**「Action Required（建议操作/修复命令）」** Upgrade to \`langgraph==1.3.6\` if your application uses \`TranscriptChannel\` or switches a thread&\#x27;s channel type, so that messages are retained across the transition. No exact upgrade command is given in the source; the release is published as \`langgraph==1.3.6\` and bundles checkpoint 4.4.2. / 若应用使用 \`TranscriptChannel\` 或会切换线程的通道类型，建议升级到 \`langgraph==1.3.6\`，以确保切换过程中消息得以保留。原文未给出具体升级命令；该版本以 \`langgraph==1.3.6\` 发布，并包含 checkpoint 4.4.2。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/1.3.6 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/1.3.6

**Tags**: `#LangGraph`, `#New-Feature`, `#Bug-Fix`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*