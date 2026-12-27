---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-27 (EN)"
date: 2026-12-27
lang: en
---

> From 2 items, 2 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Proxmox VE CVE-2026-157312 lets container console users escalate to host root, a high-risk but precondition-dependent flaw. CrewAI 1.15.55 replaces the MCP SDK with an in-house client and ships numerous SSRF, credential-handling, and OAuth2 validation fixes.

Proxmox VE 的 CVE-2026-157312 允许拥有容器控制台权限的用户提权至宿主机 root，属高风险但依赖前置条件的漏洞。CrewAI 1.15.55 以自研客户端替换 MCP SDK，并修复了大量 SSRF、凭据处理与 OAuth2 校验问题。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Proxmox VE Console Permission Flaw: Container Console Users Can Run Commands as Root on Host / Proxmox VE 控制台权限漏洞：容器控制台用户可在宿主机上以 root 执行命令](#item-ai-creator-1) ⭐️ 7.5/10
2. [CrewAI 1.15.55: In-House MCP Client, SSRF and Credential-Handling Fixes / CrewAI 1.15.55：自研 MCP 客户端、SSRF 与凭据处理修复](#item-ai-creator-2) ⭐️ 7.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Proxmox VE Console Permission Flaw: Container Console Users Can Run Commands as Root on Host / Proxmox VE 控制台权限漏洞：容器控制台用户可在宿主机上以 root 执行命令](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root) ⭐️ 7.5/10

hackernews · acossta · Dec 26, 17:35 · [Discussion](https://news.ycombinator.com/item?id=51063954)

**「Affected Component（受影响组件）」** Proxmox VE, specifically the container console \(VNC/SPICE\) permission handling. The flaw is tracked as CVE-2026-157312. No affected version range is stated in the supplied material. / Proxmox VE，具体为容器控制台（VNC/SPICE）权限处理逻辑。该漏洞编号为 CVE-2026-157312。所提供材料中未给出受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** A user who is logged in to the Proxmox host and holds read-console \(VNC/SPICE\) permission on a container can escalate to root on the host, per the source summary and community description. This is a host-level privilege escalation, not a container escape, and it requires prior host-level console access, which limits its blast radius. / 根据来源摘要与社区描述，已登录 Proxmox 宿主机并拥有某容器控制台只读（VNC/SPICE）权限的用户，可提权为宿主机 root。这是宿主机层面的权限提升，而非容器逃逸，且需要先具备宿主机层面的控制台访问权限，因此影响范围有限。

**「Action Required（建议操作/修复命令）」** No patch version or exact command is provided in the supplied material. The safest verified mitigation is to restrict container console \(VNC/SPICE\) permissions to trusted administrators only, and to review which accounts hold console read access on containers. Monitor the Proxmox VE advisory for CVE-2026-157312 and apply the vendor fix once published. / 所提供材料中未给出修复版本或具体命令。最稳妥的已验证缓解措施是：仅向可信管理员授予容器控制台（VNC/SPICE）权限，并审查哪些账户拥有容器的控制台只读权限。请关注 Proxmox VE 针对 CVE-2026-157312 的公告，并在厂商修复发布后及时应用。

**「Source（原文链接）」** Original Article / Advisory: https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root \| 原文链接：https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root

**Tags**: `#CVE`, `#Privilege-Escalation`, `#Proxmox`, `#Security`

---

<a id="item-ai-creator-2"></a>
### [CrewAI 1.15.55: In-House MCP Client, SSRF and Credential-Handling Fixes / CrewAI 1.15.55：自研 MCP 客户端、SSRF 与凭据处理修复](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55) ⭐️ 7.5/10

rss · crewAI Releases · Dec 26, 22:01

**「Affected Component（受影响组件）」** CrewAI Python package, release 1.15.55 \(tag 1.15.55\). The release touches the MCP integration layer, SeleniumScrapingTool, FileUrl and spreadsheet URL fetching, NL2SQLTool, OAuth2 token introspection, checkpoint/credential persistence, and OpenAICompletion parameter validation. / CrewAI Python 包 1.15.55 版本（tag 1.15.55）。本次发布涉及 MCP 集成层、SeleniumScrapingTool、FileUrl 与电子表格 URL 抓取、NL2SQLTool、OAuth2 令牌内省、检查点/凭据持久化以及 OpenAICompletion 参数校验。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release replaces the MCP SDK with CrewAI&\#x27;s own client, an architecture change that may alter MCP server connection and tool-listing behavior; the release notes give no migration guidance or explicit breaking-change notice. Security-relevant fixes include blocking private URLs in SeleniumScrapingTool, routing FileUrl and spreadsheet URLs through the SSRF guard \(moved to crewai-core, which now refuses hidden hosts\), keeping tool and MCP server keys out of checkpoints, hiding credentials in traces for crews, agents, and tasks, validating audience and issuer during OAuth2 token introspection, and keeping the NL2SQLTool database read-only. No CVE IDs or severity ratings are provided in the source. / 本次发布用 CrewAI 自研客户端替换了 MCP SDK，这一架构变动可能改变 MCP 服务器连接与工具列举行为；发布说明未提供迁移指引，也未明确标注破坏性变更。安全相关修复包括：在 SeleniumScrapingTool 中拦截私有 URL；将 FileUrl 与电子表格 URL 纳入 SSRF 防护（防护已迁移至 crewai-core，并拒绝隐藏主机）；避免工具与 MCP 服务器密钥写入检查点；在 crew、agent 与 task 的 trace 中隐藏凭据；在 OAuth2 令牌内省时校验 audience 与 issuer；保持 NL2SQLTool 数据库只读。原文未提供 CVE 编号或严重性评级。

**「Action Required（建议操作/修复命令）」** Upgrade to CrewAI 1.15.55 to pick up the SSRF, credential-handling, and OAuth2 validation fixes. Because the MCP SDK was replaced by an in-house client, test MCP server connections and tool discovery in a staging environment before rolling out, and review any code that depended on MCP SDK-specific behavior. Rotate credentials that may have been exposed in traces or checkpoints prior to this release, and verify OAuth2 configurations include correct audience and issuer values. The source provides no exact upgrade command; use your standard package manager to install crewai==1.15.55. / 升级至 CrewAI 1.15.55 以获取 SSRF、凭据处理与 OAuth2 校验修复。由于 MCP SDK 已被自研客户端替换，请在预发布环境中测试 MCP 服务器连接与工具发现，并检查依赖 MCP SDK 特定行为的代码。轮换在此版本之前可能已暴露于 trace 或检查点中的凭据，并确认 OAuth2 配置中的 audience 与 issuer 取值正确。原文未给出具体升级命令；请使用常规包管理器安装 crewai==1.15.55。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.55 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.55

**Tags**: `#CrewAI`, `#MCP`, `#Security-Fix`, `#New-Feature`, `#Performance`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*