---
layout: default
title: "AI Agent & MCP Security Radar: 2027-01-02 (EN)"
date: 2027-01-02
lang: en
---

> From 7 items, 1 important content pieces were selected

---

## Executive TL;DR / 核心摘要

A high-severity release (8.5/10) patches two MCP server security advisories while introducing breaking strict-argument and strict-option validation in server-filesystem 3.0.0, so existing tool calls with loose or extra parameters may now fail.

本次高危更新（8.5/10）修复了两个 MCP 服务器安全公告，同时在 server-filesystem 3.0.0 中引入破坏性的严格参数与严格选项校验，现有传入宽松或多余参数的调用可能因此失败。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [MCP Servers v2.11.0: Two Security Advisories Fixed and server-filesystem 3.0.0 Breaking Validation / MCP Servers v2.11.0：修复两项安全公告并引入 server-filesystem 3.0.0 破坏性校验](#item-ai-creator-1) ⭐️ 8.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [MCP Servers v2.11.0: Two Security Advisories Fixed and server-filesystem 3.0.0 Breaking Validation / MCP Servers v2.11.0：修复两项安全公告并引入 server-filesystem 3.0.0 破坏性校验](https://github.com/modelcontextprotocol/servers/releases/tag/v2.11.0) ⭐️ 8.5/10

rss · MCP Servers Releases · Jan 1, 21:21

**「Affected Component（受影响组件）」** Affected packages: \`mcp-server-git\` through 2026.12.25 \(fixed in 2027.1.1\), \`mcp-server-fetch\` through 2026.12.25 \(fixed in 2027.1.1\), and \`@modelcontextprotocol/server-filesystem\` 3.0.0, which introduces breaking changes. The release also publishes \`@modelcontextprotocol/server-memory\` 2.2.5. / 受影响包：\`mcp-server-git\` 至 2026.12.25（2027.1.1 修复）、\`mcp-server-fetch\` 至 2026.12.25（2027.1.1 修复），以及引入破坏性变更的 \`@modelcontextprotocol/server-filesystem\` 3.0.0。本次发布还发布了 \`@modelcontextprotocol/server-memory\` 2.2.5。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Security fixes: \`mcp-server-git\` 2027.1.1 completes GHSA-wmqp-mjqx-wrvr via GHSA-767g-jfjh-q6cm, preventing error messages from returning credentials in remote-helper addresses built by Git \(including \`insteadOf\` rules and \`.git/remotes\` or \`.git/branches\` definitions\). \`mcp-server-fetch\` 2027.1.1 fixes GHSA-787h-3pcj-2q7j, where Windows path spellings such as \`/private./page\`, \`/private.txt::$DATA\`, or short names like \`/PRIVAT~1\` could bypass \`robots.txt\`; matching is now case-insensitive and may refuse some pages the rules allow. Breaking changes in \`@modelcontextprotocol/server-filesystem\` 3.0.0: every tool now refuses undeclared arguments \(previously ignored, so \`edit\_file\` with \`dry\_run: true\` instead of \`dryRun: true\` could still edit a file\), and the server refuses to start with an unknown option \(a mistyped \`--readonly\` previously started the server writable\). / 安全修复：\`mcp-server-git\` 2027.1.1 通过 GHSA-767g-jfjh-q6cm 完成 GHSA-wmqp-mjqx-wrvr，防止错误消息返回 Git 自行构造的 remote-helper 地址中的凭据（包括 \`insteadOf\` 规则以及 \`.git/remotes\` 或 \`.git/branches\` 定义）。\`mcp-server-fetch\` 2027.1.1 修复 GHSA-787h-3pcj-2q7j，此前 \`/private./page\`、\`/private.txt::$DATA\` 或 \`/PRIVAT~1\` 等 Windows 路径拼写可绕过 \`robots.txt\`；现在匹配不区分大小写，可能拒绝部分规则允许的页面。\`@modelcontextprotocol/server-filesystem\` 3.0.0 的破坏性变更：所有工具现在拒绝未声明的参数（此前会被忽略，因此 \`edit\_file\` 使用 \`dry\_run: true\` 而非 \`dryRun: true\` 仍可能编辑文件），且服务器遇到未知启动选项时拒绝启动（此前拼错的 \`--readonly\` 会以可写模式启动）。

**「Action Required（建议操作/修复命令）」** Upgrade \`mcp-server-git\` and \`mcp-server-fetch\` to 2027.1.1. For \`@modelcontextprotocol/server-filesystem\` 3.0.0, update clients to stop sending undeclared tool arguments and correct startup options; to allow a directory whose name starts with a dash, pass it after \`--\` or as a path such as \`./--name\`. The release also requires \`minimatch\` 11.0.25 or later. / 将 \`mcp-server-git\` 和 \`mcp-server-fetch\` 升级至 2027.1.1。对于 \`@modelcontextprotocol/server-filesystem\` 3.0.0，更新客户端以停止发送未声明的工具参数并修正启动选项；如需允许以短横线开头的目录名，请在 \`--\` 之后传入，或使用 \`./--name\` 这样的路径。本次发布还要求 \`minimatch\` 11.0.25 或更高版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.11.0 \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.11.0

**Tags**: `#MCP`, `#Security-Fix`, `#Breaking-Change`, `#GHSA`, `#server-filesystem`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*