---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-30 (EN)"
date: 2026-12-30
lang: en
---

> From 8 items, 1 important content pieces were selected

---

## Executive TL;DR / 核心摘要

The only notable item today is a low-severity (5.5/10) release of langgraph-checkpoint-postgres 3.3.1, which adds support for pruning threads that use a DeltaChannel plus routine dependency bumps; no critical AI Agent or MCP vulnerabilities or breaking changes were reported.

今日唯一值得关注的是低风险（5.5/10）的 langgraph-checkpoint-postgres 3.3.1 发布，新增对使用 DeltaChannel 的线程进行清理的支持，并包含常规依赖升级；未报告任何严重的 AI Agent 或 MCP 漏洞或破坏性变更。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning Support / langgraph-checkpoint-postgres 3.3.1：新增 DeltaChannel 线程清理支持](#item-ai-creator-1) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning Support / langgraph-checkpoint-postgres 3.3.1：新增 DeltaChannel 线程清理支持](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1) ⭐️ 5.5/10

rss · LangGraph Releases · Dec 29, 05:17

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint-postgres, version 3.3.1 \(patch release since 3.3.0\). Related releases listed in the same changelog: langgraph-checkpoint 4.4.0, 4.4.1, 4.4.2, checkpoint-conformance 0.0.3, and langgraph 1.3.6. / 受影响组件：langgraph-checkpoint-postgres 3.3.1（自 3.3.0 起的补丁版本）。同一变更日志中列出的相关发布包括 langgraph-checkpoint 4.4.0、4.4.1、4.4.2，checkpoint-conformance 0.0.3，以及 langgraph 1.3.6。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory, CVE, or breaking change is indicated in the release notes. The substantive change is a new feature: pruning threads that use a DeltaChannel \(PR \#10351\), which affects how checkpoint storage is reclaimed for DeltaChannel-based threads. The remaining entries are routine dependency bumps \(httpx2 2.3.0 to 2.12.0, langsmith to 0.16.12 to drop orjson from the locks\) and related checkpoint releases. / 发布说明中未标明任何安全公告、CVE 或破坏性变更。实质性变更是新增功能：清理使用 DeltaChannel 的线程（PR \#10351），这会影响基于 DeltaChannel 的线程的检查点存储回收方式。其余条目为常规依赖升级（httpx2 从 2.3.0 升至 2.12.0，langsmith 升至 0.16.12 以从锁文件中移除 orjson）以及相关 checkpoint 发布。

**「Action Required（建议操作/修复命令）」** No urgent action is required. Teams managing checkpoint storage for DeltaChannel-based threads should review the new pruning behavior before relying on it, and pin langgraph-checkpoint-postgres to 3.3.1 if they want the feature. The release notes do not include exact upgrade commands; use your standard package manager to install the pinned version. / 无需紧急操作。管理基于 DeltaChannel 线程的检查点存储的团队应在依赖该功能前先审阅新的清理行为；如需该功能，可将 langgraph-checkpoint-postgres 固定到 3.3.1。发布说明未提供具体升级命令，请使用常规包管理器安装该固定版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1

**Tags**: `#LangGraph`, `#Checkpoint-Postgres`, `#New-Feature`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*