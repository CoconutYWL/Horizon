---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-16 (EN)"
date: 2026-12-16
lang: en
---

> From 12 items, 1 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Claude Code v2.1.348 is a moderate-severity release (5.5/10) that expands UserPromptSubmit hooks to receive attachment data and adds a config-backup restore option, while fixing numerous 2.1.347 regressions in MCP servers, gateway/proxy requests, auto mode, and session resume/rewind. Teams relying on MCP integrations or proxy setups should upgrade promptly to avoid the prior version's breakage.

Claude Code v2.1.348 属于中等风险更新（5.5/10），为 UserPromptSubmit 钩子新增附件数据传递，并加入配置备份恢复选项，同时修复了 2.1.347 中影响 MCP 服务器、网关/代理请求、自动模式以及会话恢复/回退的多项回归问题。依赖 MCP 集成或代理配置的团队应尽快升级，以规避上一版本的故障。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Claude Code v2.1.348: Hook Attachment Data, Config Backup Restore, and 2.1.347 Regression Fixes / Claude Code v2.1.348：Hook 附件数据、配置备份恢复与 2.1.347 回归修复](#item-ai-creator-1) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Claude Code v2.1.348: Hook Attachment Data, Config Backup Restore, and 2.1.347 Regression Fixes / Claude Code v2.1.348：Hook 附件数据、配置备份恢复与 2.1.347 回归修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.348) ⭐️ 5.5/10

rss · Claude Code Releases · Dec 15, 20:07

**「Affected Component（受影响组件）」** Claude Code CLI v2.1.348 \(release tag v2.1.348\), including its MCP client/server integration, UserPromptSubmit hooks, gateway/proxy request handling, auto mode, session resume/rewind, plugin marketplace, and Remote Control features. The release also fixes regressions introduced in v2.1.347 \(and some in v2.1.346\). / Claude Code CLI v2.1.348（发布标签 v2.1.348），涵盖其 MCP 客户端/服务端集成、UserPromptSubmit hooks、网关/代理请求处理、auto mode、会话恢复/回退、插件市场及 Remote Control 功能。该版本同时修复了 v2.1.347（以及部分 v2.1.346）引入的回归问题。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE or explicit breaking change is stated in the release notes. Security-relevant changes include: UserPromptSubmit hooks now receive \`attachments\` \(images and documents sent with the prompt, with a file path per image\), expanding hook input data; \`CLAUDE\_CODE\_RESTORE\_CONFIG\_FROM\_BACKUP\` lets \`claude -p\` restore a damaged \`~/.claude.json\` from its newest good backup; a Windows check refuses an \`rm\` of the home folder typed directly in a Git Bash command \(not in scripts, \`bash -c\`, or PowerShell\); a fix prevents Claude Code from signing you out of GitHub CLI \(\`gh\` 2.103+\) when a \`gh\` call is stopped during token renewal; and signing out in a container that mounts \`.credentials.json\` now also signs out the host and erases its saved plugin secrets. / 发布说明未声明 CVE 或明确的破坏性变更。与安全相关的变动包括：UserPromptSubmit hooks 现在会收到 \`attachments\`（随提示发送的图片和文档，每张图片附带文件路径），扩大了 hook 输入数据；\`CLAUDE\_CODE\_RESTORE\_CONFIG\_FROM\_BACKUP\` 允许 \`claude -p\` 从最新的完好备份恢复损坏的 \`~/.claude.json\`；Windows 上新增检查，拒绝在 Git Bash 命令中直接输入的删除主目录的 \`rm\`（不覆盖脚本、\`bash -c\` 或 PowerShell）；修复了在令牌续期期间停止 \`gh\` 调用导致 Claude Code 将你从 GitHub CLI（\`gh\` 2.103+）登出的问题；在挂载 \`.credentials.json\` 的容器中登出现在也会登出宿主机并清除其保存的插件密钥。

**「Action Required（建议操作/修复命令）」** Upgrade to Claude Code v2.1.348 to pick up the 2.1.347 regression fixes \(HTTP MCP servers losing tools after short network loss, 403 beta-header failures behind gateways/proxies, gateway retry storms, session resume/rewind and file-overwrite bugs\). If you use \`CLAUDE\_CODE\_SUBPROCESS\_ENV\_SCRUB\` on Linux, also update \`gh\` to 2.104+. Review any UserPromptSubmit hooks that consume hook input, since \`attachments\` is now included. To keep third-party plugin and skill names out of OpenTelemetry cost/token/API request data, set \`OTEL\_LOG\_TOOL\_DETAILS=0\`. / 升级至 Claude Code v2.1.348 以获取 2.1.347 回归修复（HTTP MCP 服务器在短暂网络中断后丢失工具、网关/代理后 403 beta 头失败、网关重试风暴、会话恢复/回退及文件覆盖缺陷）。若在 Linux 上使用 \`CLAUDE\_CODE\_SUBPROCESS\_ENV\_SCRUB\`，请同时将 \`gh\` 更新至 2.104+。请检查消费 hook 输入的 UserPromptSubmit hooks，因为现在会包含 \`attachments\`。若希望 OpenTelemetry 成本/令牌/API 请求数据中不出现第三方插件及技能名称，请设置 \`OTEL\_LOG\_TOOL\_DETAILS=0\`。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.348 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.348

**Tags**: `#Claude-Code`, `#MCP`, `#Hooks`, `#Bug-Fix`, `#Release`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*