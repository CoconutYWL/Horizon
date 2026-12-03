---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-03 (EN)"
date: 2026-12-03
lang: en
---

> From 8 items, 2 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.336 introduces enterprise managed-settings and Bedrock/cloud connection capabilities alongside reliability fixes, including a fix for MCP server tool-loading delays. v2.1.335 adds remote MCP connector support via CLI, new hook events, and mod capabilities, with no security advisories or breaking changes reported.

Claude Code v2.1.336 新增企业托管设置与 Bedrock/云连接能力，并修复了 MCP 服务器工具加载延迟等可靠性问题。v2.1.335 通过 CLI 支持远程 MCP 连接器，新增钩子事件与 mod 能力，未报告安全公告或破坏性变更。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Claude Code v2.1.336: Enterprise Managed Settings, Cloud Base URLs, and MCP Tool-Loading Fix / Claude Code v2.1.336：企业托管设置、云连接 Base URL 与 MCP 工具加载修复](#item-ai-creator-1) ⭐️ 6.5/10
2. [Claude Code v2.1.335: Remote MCP Connectors, New Hook Events, and MCP OAuth Token Refresh Fix / Claude Code v2.1.335：远程 MCP 连接器、新 Hook 事件与 MCP OAuth 令牌刷新修复](#item-ai-creator-2) ⭐️ 6.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.336: Enterprise Managed Settings, Cloud Base URLs, and MCP Tool-Loading Fix / Claude Code v2.1.336：企业托管设置、云连接 Base URL 与 MCP 工具加载修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 3, 20:16

**「Affected Component（受影响组件）」** Claude Code CLI/Desktop, release v2.1.336 \(published 2026-12-03\). Affects users of Anthropic&\#x27;s Enterprise Admin Console managed settings, Amazon Bedrock / Mantle / Google Cloud Agent Platform / Microsoft Foundry connections, HTTP MCP servers, Remote Control, cloud and Agent SDK sessions, and Windows/macOS desktop builds. / 受影响组件：Claude Code CLI/Desktop 版本 v2.1.336（发布于 2026-12-03）。涉及 Anthropic Enterprise Admin Console 托管设置、Amazon Bedrock / Mantle / Google Cloud Agent Platform / Microsoft Foundry 连接、HTTP MCP 服务器、Remote Control、云会话与 Agent SDK 会话，以及 Windows/macOS 桌面端构建。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release is a feature and reliability update, not a disclosed CVE or breaking change. Security-relevant items: the new \`allowedAdminConsoleOrgUUIDs\` managed setting applies an Enterprise Admin Console organization&\#x27;s settings after sign-in while still permitting API keys and tokens \(unlike \`forceLoginOrgUUID\`\), and managed settings now propagate hooks and a status line from the console, which expands the surface of centrally pushed configuration. Reliability fixes include an up-to-25-second delay before tools appear from HTTP MCP servers whose change-notification stream is never acknowledged \(\#91414\), plus fixes for worktree/git-slowness hangs and a rare no-response regression from 2.1.335. / 本次发布属于功能与可靠性更新，未披露 CVE 或破坏性变更。与安全相关的要点：新增 \`allowedAdminConsoleOrgUUIDs\` 托管设置，在登录后应用 Enterprise Admin Console 组织设置，同时仍允许 API key 与 token（不同于 \`forceLoginOrgUUID\`）；托管设置现在会从控制台下发 hooks 与状态栏，扩大了集中推送配置的影响面。可靠性修复包括：当 HTTP MCP 服务器的变更通知流始终未被确认时，工具出现最多延迟 25 秒（\#91414），以及 worktree/git 缓慢导致的卡死和 2.1.335 引入的偶发无响应回归。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.336 to obtain the MCP tool-loading and hang fixes. Administrators using the Enterprise Admin Console should review the newly applied hooks, status line, and base URL settings, and audit use of \`allowedAdminConsoleOrgUUIDs\` since it does not block API keys or tokens. For Bedrock proxy IdP sign-in, an admin must first register the \`/gateway-sign-in/callback\` address, then users run \`/login\`. No exact upgrade command is provided in the source; use your normal package manager or installer to move to v2.1.336. / 升级至 v2.1.336 以获得 MCP 工具加载与卡死修复。使用 Enterprise Admin Console 的管理员应审查新下发的 hooks、状态栏与 base URL 设置，并审计 \`allowedAdminConsoleOrgUUIDs\` 的使用，因为它不会阻止 API key 或 token。Bedrock 代理的 IdP 登录需管理员先注册 \`/gateway-sign-in/callback\` 地址，随后用户运行 \`/login\`。原文未提供确切的升级命令；请通过常规包管理器或安装程序升级到 v2.1.336。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.336 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.336

**Tags**: `#Claude-Code`, `#MCP`, `#Enterprise`, `#New-Feature`, `#Reliability`

---

<a id="item-ai-creator-2"></a>
### [Claude Code v2.1.335: Remote MCP Connectors, New Hook Events, and MCP OAuth Token Refresh Fix / Claude Code v2.1.335：远程 MCP 连接器、新 Hook 事件与 MCP OAuth 令牌刷新修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 3, 00:17

**「Affected Component（受影响组件）」** Claude Code CLI v2.1.335 \(release tag v2.1.335\), including its MCP client, hooks system, mods/plugin system, and cloud/Remote Control session handling. / Claude Code CLI v2.1.335（发布标签 v2.1.335），涵盖其 MCP 客户端、hooks 系统、mods/插件系统以及云会话/Remote Control 会话处理。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or explicit breaking change is stated in the release notes. Notable behavioral changes: cloud sessions now load plugins and mods from a repository&\#x27;s \`.claude/skills\`, and a hook that reaches outside its plugin folder with \`../\` fails there and can block shell commands; organizations managed in Anthropic&\#x27;s Enterprise Admin Console now stop local MCP servers when &quot;Allow local MCP servers&quot; is off unless an admin allowlist names them; and MCP servers with five-minute OAuth access tokens no longer refresh before every request \(short-lived tokens are used for half their lifetime\). / 发布说明中未提及 CVE、安全公告或明确的破坏性变更。值得注意的行为变化包括：云会话现在会从仓库的 \`.claude/skills\` 加载插件和 mods，使用 \`../\` 越出插件目录的 hook 在云会话中会失败并可能阻塞 shell 命令；在 Anthropic Enterprise Admin Console 中管理的组织在关闭“Allow local MCP servers”时会停止本地 MCP 服务器，除非管理员允许列表明确列出；使用五分钟 OAuth 访问令牌的 MCP 服务器不再在每次请求前刷新令牌（短生命周期令牌仅在其一半生命周期内使用）。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.335 to receive the listed fixes. Review any plugin hooks that use \`../\` to reach outside their plugin folder before relying on them in cloud sessions, since they fail there and can block shell commands. If you operate MCP servers with short-lived OAuth tokens, verify token refresh behavior after upgrading. Administrators using the Enterprise Admin Console should confirm local MCP server allowlists if local MCP servers are expected to run. / 升级至 v2.1.335 以获取所列修复。在云会话中依赖插件 hook 前，请检查任何使用 \`../\` 越出插件目录的 hook，因为它们在云会话中会失败并可能阻塞 shell 命令。若运行使用短生命周期 OAuth 令牌的 MCP 服务器，升级后请验证令牌刷新行为。使用 Enterprise Admin Console 的管理员如需运行本地 MCP 服务器，应确认本地 MCP 服务器允许列表。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.335 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.335

**Tags**: `#MCP`, `#Claude-Code`, `#New-Feature`, `#Hooks`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*