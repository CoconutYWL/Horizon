---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-13 (ZH)"
date: 2026-12-13
lang: zh
---

> 从 3 条内容中筛选出 1 条重要资讯。

---

## Executive TL;DR / 核心摘要

OpenHands v1.54.0 introduces ACP provider/model discovery, conversation budget limits, and self-hosted GitLab support, a moderate-severity change (6.0/10) that alters agent configuration and cost-control behavior. No critical AI Agent or MCP vulnerabilities were reported today, but teams should review the new budget-limit and discovery settings for unintended exposure or cost overruns.

OpenHands v1.54.0 引入 ACP 提供商/模型发现、对话预算限制和自托管 GitLab 支持，属于中等风险变更（6.0/10），会影响代理配置与成本控制行为。今日未报告严重的 AI Agent 或 MCP 漏洞，但团队应审查新的预算限制与发现设置，以防意外暴露或成本超支。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [OpenHands v1.54.0: ACP Provider Discovery, Conversation Budgets, Self-Hosted GitLab / OpenHands v1.54.0：ACP 提供方发现、会话预算与自托管 GitLab 支持](#item-ai-creator-1) ⭐️ 6.0/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [OpenHands v1.54.0: ACP Provider Discovery, Conversation Budgets, Self-Hosted GitLab / OpenHands v1.54.0：ACP 提供方发现、会话预算与自托管 GitLab 支持](https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0) ⭐️ 6.0/10

rss · OpenHands Releases · 12月12日 19:52

**「Affected Component（受影响组件）」** OpenHands Agent Canvas, release v1.54.0 \(changelog range v1.53.0...v1.54.0\). Bundled component bumps in this release: agent-server to 1.69.0, automation to 1.40.0, extensions to 0.46.0. / OpenHands Agent Canvas，版本 v1.54.0（变更范围 v1.53.0...v1.54.0）。本次发布同步升级的组件：agent-server 至 1.69.0、automation 至 1.40.0、extensions 至 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes contain no security advisories, CVE identifiers, or declared breaking changes; the changes are feature additions and routine fixes. Relevant capability changes for agent operators: all SDK ACP providers are now surfaced with generalized model discovery \(\#20341\), a new Conversation limits page sets a default conversation budget \(\#19741\), and the git panel/composer chips now use the self-hosted GitLab host for merge requests, issues, and links \(\#19742, \#20643\). Note that broader ACP provider exposure and default budget settings change agent configuration surface and cost/usage boundaries, so review them before rollout. / 发布说明中未包含任何安全公告、CVE 编号或明确声明的破坏性变更，内容为功能新增与常规修复。对 Agent 运维方相关的变更包括：现在会展示所有 SDK ACP 提供方并泛化模型发现（\#20341）；新增 Conversation limits 页面用于设置默认会话预算（\#19741）；git 面板与输入框 git 标签改用自托管 GitLab 主机处理合并请求、议题与链接（\#19742、\#20643）。需注意，ACP 提供方暴露范围扩大与默认预算设置会改变 Agent 配置面与成本/用量边界，上线前应予以评估。

**「Action Required（建议操作/修复命令）」** No security patch is required by this release. Recommended: upgrade to v1.54.0 and review the new Conversation limits default budget and the newly surfaced ACP providers before enabling them for teams. macOS users: the build is not signed with an Apple Developer ID, so Gatekeeper may report the app as &quot;damaged&quot;; after moving it to Applications, clear the quarantine flag once with: xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot; \(signing/notarization tracked in issue \#16774\). / 本次发布无需安全补丁。建议：升级至 v1.54.0，并在为团队启用前检查新的 Conversation limits 默认预算与新增暴露的 ACP 提供方。macOS 用户：该构建尚未使用 Apple Developer ID 签名，Gatekeeper 可能提示应用“已损坏”；将应用移至 Applications 后，执行一次以下命令清除隔离标记：xattr -dr com.apple.quarantine &quot;/Applications/OpenHands Agent Canvas.app&quot;（签名与公证进度见 issue \#16774）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0 \| Full changelog: https://github.com/OpenHands/OpenHands/compare/v1.53.0...v1.54.0 / 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0 \| 完整变更日志：https://github.com/OpenHands/OpenHands/compare/v1.53.0...v1.54.0

**标签**: `#OpenHands`, `#New-Feature`, `#ACP`, `#GitLab`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*