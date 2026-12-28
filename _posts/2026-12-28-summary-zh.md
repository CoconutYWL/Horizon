---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-28 (ZH)"
date: 2026-12-28
lang: zh
---

> 从 2 条内容中筛选出 1 条重要资讯。

---

## Executive TL;DR / 核心摘要

CrewAI 1.15.56 introduces per-model LLM settings and model notes, but the security-relevant change is hardening schema handling and restricting SeleniumScrapingTool cookies to its own site, closing a cross-site cookie leakage risk. No other high-severity alerts were reported today.

CrewAI 1.15.56 新增按模型配置的 LLM 设置与模型备注，安全相关的改动是加固 schema 处理，并将 SeleniumScrapingTool 的 cookie 限制在自身站点，从而降低跨站 cookie 泄露风险。今日未报告其他高危告警。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [CrewAI 1.15.56: Schema Hardening and Selenium Cookie Scoping / CrewAI 1.15.56：Schema 加固与 Selenium Cookie 作用域限制](#item-ai-creator-1) ⭐️ 6.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [CrewAI 1.15.56: Schema Hardening and Selenium Cookie Scoping / CrewAI 1.15.56：Schema 加固与 Selenium Cookie 作用域限制](https://github.com/crewAIInc/crewAI/releases/tag/1.15.56) ⭐️ 6.5/10

rss · crewAI Releases · 12月27日 21:56

**「Affected Component（受影响组件）」** CrewAI Python framework, release 1.15.56 \(GitHub release tag 1.15.56\). The release touches \`create\_model\_from\_schema\`, \`SeleniumScrapingTool\`, the LLM object \(per-model settings and model notes\), deployment checks, and planned chat turn tool-result handling. / CrewAI Python 框架 1.15.56 版本（GitHub release tag 1.15.56）。本次发布涉及 \`create\_model\_from\_schema\`、\`SeleniumScrapingTool\`、LLM 对象（按模型独立设置与模型备注）、部署检查，以及计划聊天轮次的工具结果处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes describe two security hardening fixes: \`create\_model\_from\_schema\` is hardened against untrusted schemas, and \`SeleniumScrapingTool\` is fixed to send cookies only to its own site, limiting cookie exposure to third-party domains. It also fixes project files replacing NumPy and other libraries during deployment checks, and ensures a planned chat turn retains its tool results and can use earlier results. No CVE, breaking change, or migration requirement is stated in the release notes. / 发布说明描述了两项安全加固修复：\`create\_model\_from\_schema\` 针对不可信 schema 进行了加固，\`SeleniumScrapingTool\` 修复为仅向自身站点发送 cookie，从而限制 cookie 暴露给第三方域名。同时修复了部署检查期间项目文件替换 NumPy 等库的问题，并确保计划聊天轮次保留其工具结果且可使用先前结果。发布说明中未声明 CVE、破坏性变更或迁移要求。

**「Action Required（建议操作/修复命令）」** Upgrade to CrewAI 1.15.56 to obtain the schema hardening and Selenium cookie scoping fixes; the release notes provide no specific command, so use your normal package upgrade path \(e.g., \`pip install -U crewai==1.15.56\`\). If you cannot upgrade immediately, avoid passing untrusted schemas to \`create\_model\_from\_schema\` and restrict \`SeleniumScrapingTool\` usage to trusted sites. / 升级至 CrewAI 1.15.56 以获取 schema 加固与 Selenium cookie 作用域修复；发布说明未提供具体命令，请使用常规包升级方式（例如 \`pip install -U crewai==1.15.56\`）。若无法立即升级，请避免向 \`create\_model\_from\_schema\` 传入不可信 schema，并将 \`SeleniumScrapingTool\` 的使用限制在可信站点。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.56 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.56

**标签**: `#CrewAI`, `#Security-Hardening`, `#New-Feature`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*