---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-13 (EN)"
date: 2026-12-13
lang: en
---

> From 3 items, 1 important content pieces were selected

---

## Executive TL;DR / 核心摘要

OpenHands v1.54.0 introduces ACP provider/model discovery, conversation budget limits, and self-hosted GitLab support, a moderate-severity change (6.0/10) that alters agent configuration and cost-control behavior. No critical AI Agent or MCP vulnerabilities were reported today, but teams should review the new budget-limit and discovery settings for unintended exposure or cost overruns.

OpenHands v1.54.0 引入 ACP 提供商/模型发现、对话预算限制和自托管 GitLab 支持，属于中等风险变更（6.0/10），会影响代理配置与成本控制行为。今日未报告严重的 AI Agent 或 MCP 漏洞，但团队应审查新的预算限制与发现设置，以防意外暴露或成本超支。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [OpenHands v1.54.0: ACP Provider Discovery, Conversation Budgets, Self-Hosted GitLab / OpenHands v1.54.0：ACP 提供商发现、会话预算、自托管 GitLab](#item-ai-creator-1) ⭐️ 6.0/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [OpenHands v1.54.0: ACP Provider Discovery, Conversation Budgets, Self-Hosted GitLab / OpenHands v1.54.0：ACP 提供商发现、会话预算、自托管 GitLab](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0) ⭐️ 6.0/10

rss · OpenHands Releases · Dec 12, 19:52

**「Affected Component（受影响组件）」** OpenHands Agent Canvas, release v1.54.0 \(changelog range v1.53.0...v1.54.0\). Bundled component bumps in this release: agent-server to 1.69.0, automation to 1.40.0, extensions to 0.46.0. / OpenHands Agent Canvas，版本 v1.54.0（变更范围 v1.53.0...v1.54.0）。本次发布同时升级的组件：agent-server 至 1.69.0、automation 至 1.40.0、extensions 至 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature release with no security advisories or documented breaking changes in the source. Notable capability changes: all SDK ACP providers are now surfaced with generalized model discovery \(\#20341\), a new Conversation limits page sets a default conversation budget \(\#19741\), and the git panel/composer chips now use the self-hosted GitLab host for merge requests, issues, and links \(\#19742, \#20643\). The macOS build is still unsigned and unnotarized, so Gatekeeper may report downloaded builds as &quot;damaged&quot; \(tracked in \#16774\). / 本次为功能发布，原文未包含安全公告或明确的破坏性变更。主要能力变化：现在会展示所有 SDK ACP 提供商并支持通用模型发现（\#20341）；新增 Conversation limits 页面可设置默认会话预算（\#19741）；git 面板与输入框标签改用自托管 GitLab 主机处理合并请求、议题和链接（\#19742、\#20643）。macOS 构建仍未签名且未公证，Gatekeeper 可能将下载的构建标记为“已损坏”（跟踪于 \#16774）。

**「Action Required（建议操作/修复命令）」** Upgrade to v1.54.0 to obtain the new ACP discovery, conversation budget, and self-hosted GitLab behavior; review the new Conversation limits default before rollout since it applies a default budget to conversations. On macOS, after moving the app to Applications, clear the quarantine flag once as documented in the release notes: xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;. No security patch is required by this release. / 升级至 v1.54.0 以获得新的 ACP 发现、会话预算和自托管 GitLab 行为；上线前请先审阅新的 Conversation limits 默认值，因为它会为会话应用默认预算。macOS 上，将应用移动到 Applications 后，按发布说明清除一次隔离标记：xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;。本次发布无需安全补丁。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0

**Tags**: `#OpenHands`, `#New-Feature`, `#ACP`, `#GitLab`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*