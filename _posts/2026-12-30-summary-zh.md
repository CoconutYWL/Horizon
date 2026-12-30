---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-30 (ZH)"
date: 2026-12-30
lang: zh
---

> 从 8 条内容中筛选出 1 条重要资讯。

---

## Executive TL;DR / 核心摘要

The only notable item today is a low-severity (5.5/10) release of langgraph-checkpoint-postgres 3.3.1, which adds support for pruning threads that use a DeltaChannel plus routine dependency bumps; no critical AI Agent or MCP vulnerabilities or breaking changes were reported.

今日唯一值得关注的是低风险（5.5/10）的 langgraph-checkpoint-postgres 3.3.1 发布，新增对使用 DeltaChannel 的线程进行清理的支持，并包含常规依赖升级；未报告任何严重的 AI Agent 或 MCP 漏洞或破坏性变更。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning Support / langgraph-checkpoint-postgres 3.3.1：新增 DeltaChannel 线程清理支持](#item-ai-creator-1) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [langgraph-checkpoint-postgres 3.3.1: DeltaChannel Thread Pruning Support / langgraph-checkpoint-postgres 3.3.1：新增 DeltaChannel 线程清理支持](https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1) ⭐️ 5.5/10

rss · LangGraph Releases · 12月29日 05:17

**「Affected Component（受影响组件）」** Package: langgraph-checkpoint-postgres, version 3.3.1 \(patch release since 3.3.0\). Related releases listed in the same changelog: checkpoint 4.4.0, 4.4.1, 4.4.2, checkpoint-conformance 0.0.3, and langgraph 1.3.6. / 受影响组件：langgraph-checkpoint-postgres 3.3.1（自 3.3.0 起的补丁版本）。同一变更日志中列出的相关发布包括 checkpoint 4.4.0、4.4.1、4.4.2，checkpoint-conformance 0.0.3，以及 langgraph 1.3.6。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory, CVE, or breaking change is indicated in the release notes. The substantive change is a new capability: pruning threads that use a DeltaChannel \(PR \#10351\), which affects checkpoint storage management for teams using DeltaChannel-based threads. The release also includes routine dependency bumps: httpx2 from 2.3.0 to 2.12.0 and langsmith to 0.16.12 to drop orjson from the locks. / 发布说明中未提及安全公告、CVE 或破坏性变更。实质性变更为新增能力：支持清理使用 DeltaChannel 的线程（PR \#10351），这对使用基于 DeltaChannel 线程的团队的检查点存储管理有实际影响。该版本还包含常规依赖升级：httpx2 从 2.3.0 升至 2.12.0，langsmith 升至 0.16.12 以从锁文件中移除 orjson。

**「Action Required（建议操作/修复命令）」** No urgent action is required based on the supplied release notes. Teams that manage checkpoint storage for DeltaChannel-based threads should evaluate upgrading to 3.3.1 to gain the pruning capability, and should verify compatibility with the bumped httpx2 \(2.12.0\) and langsmith \(0.16.12\) dependencies in their environment. The source does not provide exact install commands; pin the version in your dependency manifest if you need reproducible builds. / 根据所提供的发布说明，无需紧急操作。管理基于 DeltaChannel 线程的检查点存储的团队可评估升级至 3.3.1 以获得清理能力，并应验证其环境与升级后的 httpx2（2.12.0）和 langsmith（0.16.12）依赖的兼容性。原文未提供具体安装命令；如需可复现构建，请在依赖清单中固定版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1 \| 原文公告链接：https://github.com/langchain-ai/langgraph/releases/tag/checkpointpostgres%3D%3D3.3.1

**标签**: `#LangGraph`, `#Checkpoint-Postgres`, `#New-Feature`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*