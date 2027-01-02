---
layout: default
title: "AI Agent & MCP Security Radar: 2027-01-02 (ZH)"
date: 2027-01-02
lang: zh
---

> 从 7 条内容中筛选出 1 条重要资讯。

---

## Executive TL;DR / 核心摘要

A high-severity release (8.5/10) patches two MCP server security advisories while introducing breaking strict-argument and strict-option validation in server-filesystem 3.0.0, so existing tool calls with loose or extra parameters may now fail.

本次高危更新（8.5/10）修复了两个 MCP 服务器安全公告，同时在 server-filesystem 3.0.0 中引入破坏性的严格参数与严格选项校验，现有传入宽松或多余参数的调用可能因此失败。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [MCP Servers v2.11.0: Two Security Advisories Patched and server-filesystem 3.0.0 Breaking Validation / MCP Servers v2.11.0：修复两项安全公告，server-filesystem 3.0.0 引入破坏性参数校验](#item-ai-creator-1) ⭐️ 8.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [MCP Servers v2.11.0: Two Security Advisories Patched and server-filesystem 3.0.0 Breaking Validation / MCP Servers v2.11.0：修复两项安全公告，server-filesystem 3.0.0 引入破坏性参数校验](https://github.com/modelcontextprotocol/servers/releases/tag/v2.11.0) ⭐️ 8.5/10

rss · MCP Servers Releases · 1月1日 21:21

**「Affected Component（受影响组件）」** Affected packages in this release: \`mcp-server-git\` \(PyPI\) through 2026.12.25, fixed in 2027.1.1; \`mcp-server-fetch\` \(PyPI\) through 2026.12.25, fixed in 2027.1.1; and \`@modelcontextprotocol/server-filesystem\` \(npm\) 3.0.0, which introduces breaking changes. \`@modelcontextprotocol/server-memory\` 2.2.5 is also published; \`server-everything\` 2.5.1 and \`server-sequential-thinking\` 2.2.2 are unchanged.
本次发布受影响组件：\`mcp-server-git\`（PyPI）截至 2026.12.25 的版本，已在 2027.1.1 修复；\`mcp-server-fetch\`（PyPI）截至 2026.12.25 的版本，已在 2027.1.1 修复；以及 \`@modelcontextprotocol/server-filesystem\`（npm）3.0.0，该版本引入破坏性变更。\`@modelcontextprotocol/server-memory\` 2.2.5 同步发布；\`server-everything\` 2.5.1 与 \`server-sequential-thinking\` 2.2.2 未变更。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Security: \`mcp-server-git\` 2027.1.1 completes GHSA-wmqp-mjqx-wrvr by withholding remote-helper addresses that could contain a credential, fixing GHSA-767g-jfjh-q6cm where a failed fetch in a partial clone could still quote a token when an \`insteadOf\` rule built the remote&\#x27;s \`http::…\` address or the remote was defined in \`.git/remotes\` or \`.git/branches\`. \`mcp-server-fetch\` 2027.1.1 fixes GHSA-787h-3pcj-2q7j, where Windows path spellings such as \`/private./page\`, \`/private.txt::$DATA\`, or short names like \`/PRIVAT~1\` bypassed \`robots.txt\`; trailing dots/spaces and the default NTFS stream suffix are now dropped, short names are checked against possible names, and rules match case-insensitively, so some previously allowed pages may now be refused. Breaking: \`@modelcontextprotocol/server-filesystem\` 3.0.0 makes every tool reject undeclared arguments \(\#6045\) — previously ignored, so \`edit\_file\` with \`dry\_run: true\` instead of \`dryRun: true\` actually edited the file — and the server refuses to start on an unknown option \(\#6068\), where a mistyped \`--readonly\` previously started the server writable.
安全方面：\`mcp-server-git\` 2027.1.1 完成 GHSA-wmqp-mjqx-wrvr 的修复，通过隐藏可能包含凭据的 remote-helper 地址来修复 GHSA-767g-jfjh-q6cm——此前在部分克隆中 fetch 失败时，若 \`insteadOf\` 规则构造了远程的 \`http::…\` 地址，或远程定义在 \`.git/remotes\`、\`.git/branches\` 文件中，错误信息仍可能引用令牌。\`mcp-server-fetch\` 2027.1.1 修复 GHSA-787h-3pcj-2q7j：Windows 路径写法（如 \`/private./page\`、\`/private.txt::$DATA\` 或短名 \`/PRIVAT~1\`）可绕过 \`robots.txt\`；现在会先去除末尾点/空格与默认 NTFS 流后缀，短名会按其可能代表的名称检查，规则匹配不区分大小写，因此部分此前允许的页面可能被拒绝。破坏性变更：\`@modelcontextprotocol/server-filesystem\` 3.0.0 使所有工具拒绝未声明的参数（\#6045）——此前这类参数被忽略，导致 \`edit\_file\` 使用 \`dry\_run: true\` 而非 \`dryRun: true\` 时实际修改了文件；服务器遇到未知选项时拒绝启动（\#6068），此前拼错的 \`--readonly\` 会被跳过并以可写模式启动。

**「Action Required（建议操作/修复命令）」** Upgrade \`mcp-server-git\` and \`mcp-server-fetch\` to 2027.1.1. For \`@modelcontextprotocol/server-filesystem\`, upgrade to 3.0.0 only after auditing clients: remove any extra/undeclared tool arguments \(e.g., use \`dryRun\` not \`dry\_run\`\), and fix startup flags so no unknown option is passed; to allow a directory whose name starts with a dash, pass it after \`--\` or as a path such as \`./--name\`. The release also requires minimatch 11.0.25 or later \(three advisories\) for server-filesystem.
将 \`mcp-server-git\` 与 \`mcp-server-fetch\` 升级至 2027.1.1。对于 \`@modelcontextprotocol/server-filesystem\`，请在审计客户端后再升级至 3.0.0：移除任何多余/未声明的工具参数（例如使用 \`dryRun\` 而非 \`dry\_run\`），并修正启动参数以避免传入未知选项；如需允许以短横线开头的目录名，请在 \`--\` 之后传入，或使用 \`./--name\` 这类路径形式。该发布还要求 server-filesystem 使用 minimatch 11.0.25 或更高版本（涉及三项公告）。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.11.0 \| GHSA-767g-jfjh-q6cm: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-767g-jfjh-q6cm \| GHSA-787h-3pcj-2q7j: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-787h-3pcj-2q7j \| GHSA-wmqp-mjqx-wrvr: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-wmqp-mjqx-wrvr \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.11.0

**标签**: `#MCP`, `#Security-Fix`, `#Breaking-Change`, `#GHSA`, `#server-filesystem`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*