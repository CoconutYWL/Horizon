---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

> 从 5 条内容中筛选出 1 条重要资讯。

---

## Executive TL;DR / 核心摘要

The top alert is a 7.5/10 credential-leak vulnerability in mcp-server-git error messages, fixed in v2.10.0 (GHSA-wmqp-mjqx-wrvr), with updated MCP server packages published alongside. Teams running mcp-server-git should upgrade to v2.10.0 promptly to prevent secrets from being exposed in error output.

今日最高风险为 mcp-server-git 错误信息中的凭据泄露漏洞（GHSA-wmqp-mjqx-wrvr，评分 7.5/10），已在 v2.10.0 中修复，并同步发布了更新后的 MCP 服务器包。使用 mcp-server-git 的团队应尽快升级至 v2.10.0，避免敏感凭据通过错误输出泄露。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [MCP Servers v2.10.0: mcp-server-git Credential Leak Fix \(GHSA-wmqp-mjqx-wrvr\) / MCP Servers v2.10.0：mcp-server-git 凭据泄露修复（GHSA-wmqp-mjqx-wrvr）](#item-ai-creator-1) ⭐️ 7.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [MCP Servers v2.10.0: mcp-server-git Credential Leak Fix \(GHSA-wmqp-mjqx-wrvr\) / MCP Servers v2.10.0：mcp-server-git 凭据泄露修复（GHSA-wmqp-mjqx-wrvr）](https://github.com/modelcontextprotocol/servers/releases/tag/v2.10.0) ⭐️ 7.5/10

rss · MCP Servers Releases · 12月25日 23:44

**「Affected Component（受影响组件）」** Affected package: \`mcp-server-git\` \(PyPI\), versions through 2026.12.18; fixed in 2026.12.25, published as part of the MCP Servers v2.10.0 release. The same release also publishes \`@modelcontextprotocol/server-everything\` 2.5.1, \`@modelcontextprotocol/server-filesystem\` 2.6.0, \`mcp-server-fetch\` 2026.12.25, and \`mcp-server-time\` 2026.12.25; \`@modelcontextprotocol/server-memory\` 2.2.4 and \`@modelcontextprotocol/server-sequential-thinking\` 2.2.2 are unchanged.
受影响组件：\`mcp-server-git\`（PyPI），受影响版本为截至 2026.12.18 的版本；已在 2026.12.25 中修复，并随 MCP Servers v2.10.0 发布。同一版本还发布了 \`@modelcontextprotocol/server-everything\` 2.5.1、\`@modelcontextprotocol/server-filesystem\` 2.6.0、\`mcp-server-fetch\` 2026.12.25 和 \`mcp-server-time\` 2026.12.25；\`@modelcontextprotocol/server-memory\` 2.2.4 与 \`@modelcontextprotocol/server-sequential-thinking\` 2.2.2 未变更。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Credential exposure \(GHSA-wmqp-mjqx-wrvr\): \`git\_remote\` redacted the URLs it returned, but error messages from any other tool or from a prompt passed Git&\#x27;s own message through as written. When a partial clone failed to fetch a missing object, that message could quote the remote&\#x27;s URL with a token in its username, query, or fragment, and the token reached the model. Error messages are now redacted like \`git\_remote\` output; after a URL with a query or fragment, the rest of the message is withheld, so some errors no longer show Git&\#x27;s reason. The advisory details and severity rating are not provided in the source.
凭据泄露（GHSA-wmqp-mjqx-wrvr）：\`git\_remote\` 会对其返回的 URL 做脱敏，但其他工具或 prompt 产生的错误消息会原样透传 Git 自身的输出。当部分克隆（partial clone）获取缺失对象失败时，该消息可能引用远程 URL，其中用户名、查询参数或片段中带有令牌，令牌因此进入模型上下文。现在所有错误消息都按 \`git\_remote\` 输出的方式脱敏；在带查询参数或片段的 URL 之后，消息剩余部分也会被隐去，因此部分错误不再显示 Git 的原因。原文未提供公告细节与严重性评级。

**「Action Required（建议操作/修复命令）」** Upgrade \`mcp-server-git\` to 2026.12.25 \(the release states: &quot;Upgrade \`mcp-server-git\` to 2026.12.25&quot;\). No exact install command is given in the source; the safest verified mitigation is to pin \`mcp-server-git\` at 2026.12.25 or later and, if credentials may have been embedded in remote URLs, rotate those tokens. Note that the release also raises the Python floor to 3.11 for the Python servers.
将 \`mcp-server-git\` 升级到 2026.12.25（原文明确要求：&quot;Upgrade \`mcp-server-git\` to 2026.12.25&quot;）。原文未给出具体安装命令；最稳妥且可验证的缓解措施是将 \`mcp-server-git\` 固定到 2026.12.25 或更高版本，并且如果凭据可能曾嵌入远程 URL，应轮换这些令牌。另需注意，本次发布将 Python 服务的最低 Python 版本提升至 3.11。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/servers/releases/tag/v2.10.0 \| Advisory: https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-wmqp-mjqx-wrvr \| 原文公告链接：https://github.com/modelcontextprotocol/servers/releases/tag/v2.10.0 \| 安全公告：https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-wmqp-mjqx-wrvr

**标签**: `#MCP`, `#Security-Fix`, `#Credential-Exposure`, `#mcp-server-git`, `#GHSA`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*