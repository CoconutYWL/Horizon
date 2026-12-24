---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-24 (ZH)"
date: 2026-12-24
lang: zh
---

> 从 12 条内容中筛选出 2 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top items are low-severity: n8n 2.50.19 switches the Calendly node's OAuth2 connections to PKCE, a modest hardening step, while OpenHands v1.59.0 ships only minor chat queuing, UI placement, and dependency fixes. No critical AI Agent or MCP vulnerabilities or breaking changes were reported.

今日重点均为低危更新：n8n 2.50.19 将 Calendly 节点的 OAuth2 连接切换为 PKCE，属于小幅加固；OpenHands v1.59.0 仅包含聊天排队、界面布局和依赖修复等小改动。未发现严重的 AI Agent 或 MCP 漏洞及破坏性变更。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [n8n 2.50.19: Calendly OAuth2 Now Uses PKCE / n8n 2.50.19：Calendly OAuth2 连接改用 PKCE](#item-ai-creator-1) ⭐️ 5.5/10
2. [OpenHands v1.59.0: Routine Release with Chat Queuing and Factories Card Features / OpenHands v1.59.0：常规版本，新增聊天排队与 Factories 卡片功能](#item-ai-creator-2) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [n8n 2.50.19: Calendly OAuth2 Now Uses PKCE / n8n 2.50.19：Calendly OAuth2 连接改用 PKCE](https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.19) ⭐️ 5.5/10

rss · n8n Releases · 12月23日 09:31

**「Affected Component（受影响组件）」** n8n 2.50.19 \(released 2026-12-23\), specifically the Calendly node&\#x27;s OAuth2 connection flow, plus minor core and editor fixes. / n8n 2.50.19（2026-12-23 发布），主要涉及 Calendly 节点的 OAuth2 连接流程，以及若干 core 与 editor 的小型修复。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a bug-fix patch release; the most security-relevant change is that the Calendly node now uses PKCE for OAuth2 connections \(\#48486\), hardening the authorization code flow. The release notes state no CVE, advisory, or breaking change. Other fixes cover execution data visibility for sub-workflows using team project credentials \(\#48484\), hiding Insights on Shared with you pages \(\#48163\), and opening the delete dialog for credential resolvers \(\#48515\). / 这是一个缺陷修复补丁版本；与安全最相关的变更是 Calendly 节点的 OAuth2 连接改用 PKCE（\#48486），从而加固授权码流程。发布说明未提及 CVE、安全公告或破坏性变更。其余修复包括：使用团队项目凭据的子工作流执行数据可见性（\#48484）、在“Shared with you”页面隐藏 Insights（\#48163），以及凭据解析器的删除对话框（\#48515）。

**「Action Required（建议操作/修复命令）」** Upgrade to n8n 2.50.19 to pick up the PKCE hardening for Calendly OAuth2 connections and the accompanying fixes. After upgrading, re-authorize existing Calendly OAuth2 credentials if the connection flow requires it, and verify that Calendly workflows still authenticate correctly. No specific CLI command is provided in the source. / 建议升级至 n8n 2.50.19，以获取 Calendly OAuth2 连接的 PKCE 加固及相关修复。升级后，如连接流程需要，请重新授权现有的 Calendly OAuth2 凭据，并验证 Calendly 工作流仍可正常认证。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.19 \| 原文公告链接：https://github.com/n8n-io/n8n/releases/tag/n8n%402.50.19

**标签**: `#n8n`, `#OAuth2`, `#PKCE`, `#Bug-Fix`, `#Security-Hardening`

---

<a id="item-ai-creator-2"></a>
### [OpenHands v1.59.0: Routine Release with Chat Queuing and Factories Card Features / OpenHands v1.59.0：常规版本，新增聊天排队与 Factories 卡片功能](https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0) ⭐️ 5.5/10

rss · OpenHands Releases · 12月23日 20:26

**「Affected Component（受影响组件）」** OpenHands v1.59.0 \(released 2026-12-23\), including the bundled agent-server 1.73.1, automation 2.3.0, and extensions 0.46.0. / OpenHands v1.59.0（2026-12-23 发布），包含随附的 agent-server 1.73.1、automation 2.3.0 与 extensions 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisories, CVEs, or breaking changes are described in this release. The changes are minor UI features \(queuing a chat message in the browser until the agent finishes; placing the same factories card more than once per page; saving card options per placement; overriding installed metric cards&\#x27; declared options\), small bug fixes \(composer draft Send state, ingress socket reuse for plain-HTTP backends causing 502 after a 500, table card edit controls\), and dependency bumps. / 本版本未描述任何安全公告、CVE 或破坏性变更。变更内容为小型 UI 功能（在浏览器中排队聊天消息直至 agent 完成；同一 factories 卡片可在页面中多次放置；按放置位置保存卡片选项；覆盖已安装指标卡片声明的选项）、小型缺陷修复（composer 草稿的 Send 状态、ingress 对纯 HTTP 后端复用上游 socket 导致 500 后出现 502、表格卡片编辑控件）以及依赖升级。

**「Action Required（建议操作/修复命令）」** No mandatory action is required; upgrade to v1.59.0 if you want the listed fixes and features. macOS users: the app is not yet signed with an Apple Developer ID, so Gatekeeper may report a downloaded build as &quot;damaged&quot;; after moving the app to Applications, clear the quarantine flag once and open normally: \`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`. Signing and notarization is tracked in issue \#16774. / 无需强制操作；如需上述修复与功能可升级至 v1.59.0。macOS 用户：该应用尚未使用 Apple Developer ID 签名，Gatekeeper 可能将下载的构建标记为“已损坏”；将应用移至 Applications 后，清除一次隔离标记再正常打开：\`xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;\`。签名与公证事宜跟踪于 issue \#16774。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.59.0

**标签**: `#OpenHands`, `#Release`, `#New-Feature`, `#Bug-Fix`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*