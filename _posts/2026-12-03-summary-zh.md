---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-03 (ZH)"
date: 2026-12-03
lang: zh
---

> 从 8 条内容中筛选出 2 条重要资讯。

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.336 introduces enterprise managed-settings and Bedrock/cloud connection capabilities alongside reliability fixes, including a fix for MCP server tool-loading delays. v2.1.335 adds remote MCP connector support via CLI, new hook events, and mod capabilities, with no security advisories or breaking changes reported.

Claude Code v2.1.336 新增企业托管设置与 Bedrock/云连接能力，并修复了 MCP 服务器工具加载延迟等可靠性问题。v2.1.335 通过 CLI 支持远程 MCP 连接器，新增钩子事件与 mod 能力，未报告安全公告或破坏性变更。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Claude Code v2.1.336: Enterprise Managed Settings, Bedrock/Cloud Base URL Support, and MCP Tool-Loading Fix / Claude Code v2.1.336：企业托管设置、Bedrock/云连接 Base URL 支持与 MCP 工具加载修复](#item-ai-creator-1) ⭐️ 6.5/10
2. [Claude Code v2.1.335: Remote MCP Connectors, New Hook Events, and MCP OAuth Token Refresh Fix / Claude Code v2.1.335：远程 MCP 连接器、新增 Hook 事件与 MCP OAuth 令牌刷新修复](#item-ai-creator-2) ⭐️ 6.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.336: Enterprise Managed Settings, Bedrock/Cloud Base URL Support, and MCP Tool-Loading Fix / Claude Code v2.1.336：企业托管设置、Bedrock/云连接 Base URL 支持与 MCP 工具加载修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) ⭐️ 6.5/10

rss · Claude Code Releases · 12月3日 20:16

**「Affected Component（受影响组件）」** Claude Code CLI/Desktop, Agent SDK, and cloud/Remote Control sessions at release v2.1.336. This release also touches MCP server integration \(HTTP MCP servers\), plugin tooling \(\`claude plugin validate/update/eval\`\), and Enterprise Admin Console managed settings. / 受影响组件为 Claude Code CLI/Desktop、Agent SDK 以及云/Remote Control 会话，版本为 v2.1.336。该版本还涉及 MCP 服务器集成（HTTP MCP 服务器）、插件工具链（\`claude plugin validate/update/eval\`）以及 Enterprise Admin Console 托管设置。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a feature and reliability release, not a disclosed CVE or breaking change. Security-relevant changes include a new \`allowedAdminConsoleOrgUUIDs\` managed setting that applies an Enterprise Admin Console organization&\#x27;s settings after sign-in while still permitting API keys and tokens \(unlike \`forceLoginOrgUUID\`\), new IdP sign-in for an Amazon Bedrock proxy via \`/gateway-sign-in/callback\`, and base URL support for Bedrock/Mantle/GCP/Microsoft Foundry connections. Reliability fixes include an HTTP MCP server tool-appearance delay of up to 25 seconds \(\#91414\), a worktree exit hang, and a rare no-response regression from 2.1.335. / 这是一个功能与可靠性版本，并非已披露的 CVE 或破坏性变更。与安全相关的改动包括：新增 \`allowedAdminConsoleOrgUUIDs\` 托管设置，在登录后应用 Enterprise Admin Console 组织设置，同时仍允许 API 密钥和令牌（不同于 \`forceLoginOrgUUID\`）；为 Amazon Bedrock 代理新增通过 \`/gateway-sign-in/callback\` 的 IdP 登录；以及为 Bedrock/Mantle/GCP/Microsoft Foundry 连接提供 Base URL 支持。可靠性修复包括：HTTP MCP 服务器工具出现延迟最长 25 秒（\#91414）、worktree 退出挂起，以及 2.1.335 引入的罕见无响应回归。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.336 to obtain the MCP tool-loading and reliability fixes. Administrators using Enterprise Admin Console managed settings should review the new \`allowedAdminConsoleOrgUUIDs\` setting and, for Bedrock proxy IdP sign-in, register the \`/gateway-sign-in/callback\` address before users run \`/login\`. No exact upgrade command is provided in the source; use your standard Claude Code update mechanism. / 升级至 v2.1.336 以获取 MCP 工具加载与可靠性修复。使用 Enterprise Admin Console 托管设置的管理员应审查新增的 \`allowedAdminConsoleOrgUUIDs\` 设置，并为 Bedrock 代理 IdP 登录在用户运行 \`/login\` 前注册 \`/gateway-sign-in/callback\` 地址。原文未提供确切的升级命令，请使用你惯用的 Claude Code 更新方式。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.336 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.336

**标签**: `#Claude-Code`, `#MCP`, `#Enterprise`, `#New-Feature`, `#Reliability`

---

<a id="item-ai-creator-2"></a>
### [Claude Code v2.1.335: Remote MCP Connectors, New Hook Events, and MCP OAuth Token Refresh Fix / Claude Code v2.1.335：远程 MCP 连接器、新增 Hook 事件与 MCP OAuth 令牌刷新修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) ⭐️ 6.5/10

rss · Claude Code Releases · 12月3日 00:17

**「Affected Component（受影响组件）」** Claude Code CLI, version v2.1.335 \(release tag\). This release affects the CLI&\#x27;s MCP integration \(\`claude mcp add --web\`\), the hooks/mod system \(\`Interrupt\` hook event, \`on\(\)\` in \`session.start\`, \`session.stop\` metadata\), and MCP OAuth token handling. / Claude Code CLI，版本 v2.1.335（发布标签）。本次发布涉及 CLI 的 MCP 集成（\`claude mcp add --web\`）、hooks/mods 系统（\`Interrupt\` hook 事件、\`session.start\` 中的 \`on\(\)\`、\`session.stop\` 元数据）以及 MCP OAuth 令牌处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or explicit breaking change is stated in the release notes. Two behavior changes warrant attention: \(1\) cloud sessions now load plugins and mods from a repository&\#x27;s \`.claude/skills\`, and a hook that reaches outside its plugin folder with \`../\` fails there and can block shell commands; \(2\) for organizations managed in Anthropic&\#x27;s Enterprise Admin Console, Claude Code now stops local MCP servers when &quot;Allow local MCP servers&quot; is off, unless an admin allowlist names them. Additionally, MCP servers with five-minute OAuth access tokens no longer refresh before every request; short-lived tokens are now used for half their lifetime. / 发布说明中未提及 CVE、安全公告或明确的破坏性变更。有两项行为变化值得关注：（1）云会话现在会加载仓库 \`.claude/skills\` 中的插件和 mods，使用 \`../\` 越出插件目录的 hook 在该环境中会失败，并可能阻塞 shell 命令；（2）对于在 Anthropic Enterprise Admin Console 中管理的组织，当“Allow local MCP servers”关闭时，Claude Code 现在会停止本地 MCP 服务器，除非管理员允许列表明确列出它们。此外，使用五分钟 OAuth 访问令牌的 MCP 服务器不再在每次请求前刷新令牌；短生命周期令牌现在按其生命周期的一半使用。

**「Action Required（建议操作/修复命令）」** No specific upgrade command is given in the source. Verified mitigations: review any plugin hooks that use \`../\` to reach outside their plugin folder before relying on them in cloud sessions, since they fail there and can block shell commands; for Enterprise Admin Console organizations, confirm the &quot;Allow local MCP servers&quot; setting and admin allowlist match intended local MCP usage; and verify MCP servers with short-lived OAuth tokens still behave correctly under the new half-lifetime refresh policy. / 原文未给出具体升级命令。经验证的缓解措施：在云会话中依赖插件 hook 前，检查任何使用 \`../\` 越出插件目录的 hook，因为它们在云会话中会失败并可能阻塞 shell 命令；对于 Enterprise Admin Console 管理的组织，确认“Allow local MCP servers”设置与管理员允许列表符合预期的本地 MCP 使用方式；并验证使用短生命周期 OAuth 令牌的 MCP 服务器在新的“半生命周期刷新”策略下仍正常工作。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.335 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.335

**标签**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Hooks`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*