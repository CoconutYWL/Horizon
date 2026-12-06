---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-06 (EN)"
date: 2026-12-06
lang: en
---

> From 4 items, 2 important content pieces were selected

---

## Executive TL;DR / 核心摘要

The most severe alert is MCP servers v2.7.0, which patches 32 security advisories (5 critical, 11 high) in the official reference servers, including remote code execution and path-escape flaws in mcp-server-git. Separately, OpenAI's release of mcpfs, an MCP filesystem tools project, sparked community discussion on FUSE latency and SELinux/xattr considerations.

最严重的警报是 MCP servers v2.7.0，它在官方参考服务器中修复了 32 个安全公告（5 个严重、11 个高危），包括 mcp-server-git 中的远程代码执行和路径逃逸漏洞。此外，OpenAI 发布 MCP 文件系统工具项目 mcpfs，引发社区对 FUSE 延迟及 SELinux/xattr 相关问题的讨论。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [MCP Reference Servers v2.7.0: 32 Security Advisories Patched, Critical RCE in mcp-server-git / MCP 参考服务器 v2.7.0：修复 32 个安全公告，mcp-server-git 存在严重 RCE](#item-ai-creator-1) ⭐️ 9.5/10
2. [OpenAI mcpfs: MCP Filesystem Tools / OpenAI mcpfs：MCP 文件系统工具](#item-ai-creator-2) ⭐️ 6.0/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [MCP Reference Servers v2.7.0: 32 Security Advisories Patched, Critical RCE in mcp-server-git / MCP 参考服务器 v2.7.0：修复 32 个安全公告，mcp-server-git 存在严重 RCE](https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0) ⭐️ 9.5/10

rss · MCP Servers Releases · Dec 5, 09:08

**「Affected Component（受影响组件）」** Official MCP reference servers: \`mcp-server-git\` \(PyPI, fixed in 2026.12.5\), \`@modelcontextprotocol/server-filesystem\` \(npm, fixed in 2.4.2\), \`mcp-server-fetch\` \(PyPI, fixed in 2026.12.5\), \`@modelcontextprotocol/server-memory\` \(npm, fixed in 2.2.3\), and \`@modelcontextprotocol/server-everything\` \(npm, fixed in 2.4.1\). Earlier versions remain affected. / 官方 MCP 参考服务器：\`mcp-server-git\`（PyPI，修复于 2026.12.5）、\`@modelcontextprotocol/server-filesystem\`（npm，修复于 2.4.2）、\`mcp-server-fetch\`（PyPI，修复于 2026.12.5）、\`@modelcontextprotocol/server-memory\`（npm，修复于 2.2.3）以及 \`@modelcontextprotocol/server-everything\`（npm，修复于 2.4.1）。更早版本仍受影响。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This release fixes 32 security advisories \(5 critical, 11 high, 9 medium, 7 low\). The critical issues are in \`mcp-server-git\`: arbitrary command execution via a repository&\#x27;s \`gpg.program\` in \`git\_merge\`/\`git\_branch\` \(GHSA-3r4g-w7c3-fqrx\), submodule filter commands run by \`git\_add\` \(GHSA-72h3-v69g-xwxj, GHSA-crwj-9h86-9238\), repository-defined filters run despite \`harden\_repo\` \(GHSA-pjvq-3c9r-6h2q\), and a hidden \`.git\` filter run under \`--repository\` \(GHSA-xg98-h8vw-5545\). High-severity issues include file writes/leaks outside \`--repository\` via symlinks, hooks, and transport helpers. / 本版本修复 32 个安全公告（5 个严重、11 个高危、9 个中危、7 个低危）。严重问题位于 \`mcp-server-git\`：通过仓库的 \`gpg.program\` 在 \`git\_merge\`/\`git\_branch\` 中执行任意命令（GHSA-3r4g-w7c3-fqrx）、\`git\_add\` 运行子模块过滤器命令（GHSA-72h3-v69g-xwxj、GHSA-crwj-9h86-9238）、尽管有 \`harden\_repo\` 仍运行仓库定义的过滤器（GHSA-pjvq-3c9r-6h2q），以及在 \`--repository\` 下运行隐藏 \`.git\` 的过滤器（GHSA-xg98-h8vw-5545）。高危问题包括通过符号链接、钩子和传输助手在 \`--repository\` 之外写入/泄露文件。

**「Action Required（建议操作/修复命令）」** Upgrade to the fixed versions listed above; earlier versions remain affected. For npm packages: \`npm install @modelcontextprotocol/server-filesystem@2.4.2 @modelcontextprotocol/server-memory@2.2.3 @modelcontextprotocol/server-everything@2.4.1\`. For PyPI packages: \`pip install --upgrade mcp-server-git==2026.12.5 mcp-server-fetch==2026.12.5\`. Review each advisory page for affected version ranges and credit details. / 升级到上述修复版本；更早版本仍受影响。对于 npm 包：\`npm install @modelcontextprotocol/server-filesystem@2.4.2 @modelcontextprotocol/server-memory@2.2.3 @modelcontextprotocol/server-everything@2.4.1\`。对于 PyPI 包：\`pip install --upgrade mcp-server-git==2026.12.5 mcp-server-fetch==2026.12.5\`。请查看每个公告页面以了解受影响版本范围和致谢详情。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0 \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0

**Tags**: `#MCP`, `#Security`, `#CVE`, `#mcp-server-git`, `#Breaking-Change`

---

<a id="item-ai-creator-2"></a>
### [OpenAI mcpfs: MCP Filesystem Tools / OpenAI mcpfs：MCP 文件系统工具](https://github.com/openai/mcpfs) ⭐️ 6.0/10

hackernews · tosh · Dec 5, 13:06 · [Discussion](https://news.ycombinator.com/item?id=50773105)

**「Affected Component（受影响组件）」** OpenAI mcpfs, an MCP filesystem tools project hosted at github.com/openai/mcpfs, which exposes filesystem-backed MCP tools via FUSE. The supplied material does not specify a package name, release version, or supported platform range. / OpenAI mcpfs 是托管于 github.com/openai/mcpfs 的 MCP 文件系统工具项目，通过 FUSE 提供基于文件系统的 MCP 工具。所提供材料未说明包名、发布版本或受支持平台范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, vulnerability, or breaking change is identified in the supplied material; this is a new project release rather than a security advisory. Community discussion raises unresolved implementation questions, including SELinux handling and xattr management under FUSE \(including allow\_other usage\), and FUSE-related latency overhead versus a code-mode approach. These are open questions from commenters, not confirmed defects. / 所提供材料未识别任何 CVE、漏洞或破坏性变更；这是新项目发布而非安全公告。社区讨论提出了尚未解决的实现问题，包括 FUSE 下的 SELinux 处理与 xattr 管理（含 allow\_other 的使用），以及相较 code-mode 方案的 FUSE 延迟开销。这些是评论者提出的开放问题，并非已确认的缺陷。

**「Action Required（建议操作/修复命令）」** No upgrade, pinning, or mitigation command is specified in the supplied material. Until platform support and security behavior are documented, evaluate mcpfs in an isolated environment, review FUSE mount options \(including allow\_other\) and SELinux/xattr behavior before deployment, and restrict filesystem paths exposed to MCP tools. / 所提供材料未给出升级、版本固定或缓解命令。在平台支持与安全行为有文档说明之前，请在隔离环境中评估 mcpfs，部署前审查 FUSE 挂载选项（含 allow\_other）及 SELinux/xattr 行为，并限制暴露给 MCP 工具的文件系统路径。

**「Source（原文链接）」** Original Project / Discussion: https://github.com/openai/mcpfs \| 原文项目/讨论链接：https://github.com/openai/mcpfs

**Tags**: `#MCP`, `#New-Feature`, `#OpenAI`, `#Filesystem`, `#FUSE`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*