---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-28 (EN)"
date: 2026-12-28
lang: en
---

> From 2 items, 1 important content pieces were selected

---

## Executive TL;DR / 核心摘要

CrewAI 1.15.56 introduces per-model LLM settings and model notes, but the security-relevant change is hardening schema handling and restricting SeleniumScrapingTool cookies to its own site, closing a cross-site cookie leakage risk. No other high-severity alerts were reported today.

CrewAI 1.15.56 新增按模型配置的 LLM 设置与模型备注，安全相关的改动是加固 schema 处理，并将 SeleniumScrapingTool 的 cookie 限制在自身站点，从而降低跨站 cookie 泄露风险。今日未报告其他高危告警。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [CrewAI 1.15.56: Schema Hardening and Cookie Scoping / CrewAI 1.15.56：Schema 加固与 Cookie 作用域限制](#item-ai-creator-1) ⭐️ 6.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [CrewAI 1.15.56: Schema Hardening and Cookie Scoping / CrewAI 1.15.56：Schema 加固与 Cookie 作用域限制](https://github.com/crewAIInc/crewAI/releases/tag/1.15.56) ⭐️ 6.5/10

rss · crewAI Releases · Dec 27, 21:56

**「Affected Component（受影响组件）」** CrewAI Python framework, release 1.15.56. The release touches \`create\_model\_from\_schema\`, \`SeleniumScrapingTool\`, the LLM object \(per-model settings and model notes\), deployment checks, and planned chat turn tool-result handling. / CrewAI Python 框架 1.15.56 版本。本次发布涉及 \`create\_model\_from\_schema\`、\`SeleniumScrapingTool\`、LLM 对象（按模型独立设置与模型备注）、部署检查以及计划聊天轮次的工具结果处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release hardens \`create\_model\_from\_schema\` against untrusted schemas and fixes \`SeleniumScrapingTool\` so cookies are sent only to its own site, reducing schema-abuse and cross-site cookie exposure risk. It also fixes project files replacing NumPy and other libraries during deployment checks, and ensures a planned chat turn retains and can use earlier tool results. No CVE, breaking change, or migration requirement is stated in the release notes. / 本次发布加固了 \`create\_model\_from\_schema\` 以抵御不可信 schema，并修复 \`SeleniumScrapingTool\` 使其仅向自身站点发送 Cookie，从而降低 schema 滥用与跨站 Cookie 泄露风险。同时修复了部署检查期间项目文件替换 NumPy 等库的问题，并确保计划聊天轮次保留且可使用先前的工具结果。发布说明中未声明 CVE、破坏性变更或迁移要求。

**「Action Required（建议操作/修复命令）」** Upgrade to CrewAI 1.15.56 to pick up the schema hardening and cookie-scoping fix; no specific command is given in the source. If upgrading is not immediately possible, treat \`create\_model\_from\_schema\` input as untrusted and avoid passing cookies to \`SeleniumScrapingTool\` for cross-site scraping. / 建议升级至 CrewAI 1.15.56 以获取 schema 加固与 Cookie 作用域修复；原文未给出具体命令。若暂无法升级，应将 \`create\_model\_from\_schema\` 的输入视为不可信，并避免在跨站抓取时向 \`SeleniumScrapingTool\` 传递 Cookie。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.56 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.56

**Tags**: `#CrewAI`, `#Security-Hardening`, `#New-Feature`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*