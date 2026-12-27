---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-27 (ZH)"
date: 2026-12-27
lang: zh
---

> 从 2 条内容中筛选出 2 条重要资讯。

---

## Executive TL;DR / 核心摘要

Proxmox VE CVE-2026-157312 lets container console users escalate to host root, a high-risk but precondition-dependent flaw. CrewAI 1.15.55 replaces the MCP SDK with an in-house client and ships numerous SSRF, credential-handling, and OAuth2 validation fixes.

Proxmox VE 的 CVE-2026-157312 允许拥有容器控制台权限的用户提权至宿主机 root，属高风险但依赖前置条件的漏洞。CrewAI 1.15.55 以自研客户端替换 MCP SDK，并修复了大量 SSRF、凭据处理与 OAuth2 校验问题。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Proxmox VE Console Permission Flaw: Container Console Users Can Run Commands as Root on the Host / Proxmox VE 控制台权限缺陷：容器控制台用户可在宿主机上以 root 执行命令](#item-ai-creator-1) ⭐️ 7.5/10
2. [CrewAI 1.15.55: In-House MCP Client, SSRF and Credential-Handling Fixes / CrewAI 1.15.55：自研 MCP 客户端、SSRF 与凭据处理修复](#item-ai-creator-2) ⭐️ 7.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Proxmox VE Console Permission Flaw: Container Console Users Can Run Commands as Root on the Host / Proxmox VE 控制台权限缺陷：容器控制台用户可在宿主机上以 root 执行命令](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root) ⭐️ 7.5/10

hackernews · acossta · 12月26日 17:35 · [社区讨论](https://news.ycombinator.com/item?id=51063954)

**「Affected Component（受影响组件）」** Proxmox VE, specifically the container \(LXC\) VNC/SPICE console permission path. The flaw is tracked as CVE-2026-157312. The supplied material does not state an affected version range. / 受影响组件为 Proxmox VE，具体涉及容器（LXC）的 VNC/SPICE 控制台权限路径。该缺陷编号为 CVE-2026-157312。所提供材料未给出受影响的版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** A user who is already logged in to the Proxmox host and holds read console \(VNC/SPICE\) permission on a container can escalate to root on the host. Per community analysis, this is not a container escape: it requires prior host-level console access, so the blast radius is limited to accounts with that permission. The risk is high for environments that grant console read access broadly, but the precondition narrows the affected population. / 已登录 Proxmox 宿主机、且对某容器拥有控制台读取（VNC/SPICE）权限的用户，可提权为宿主机 root。据社区分析，这并非容器逃逸：它需要事先具备宿主机层面的控制台访问权限，因此影响范围仅限于拥有该权限的账户。对于广泛授予控制台读取权限的环境风险较高，但该前置条件缩小了受影响人群。

**「Action Required（建议操作/修复命令）」** The supplied material contains no patch version or exact command. Safest verified mitigations: restrict container VNC/SPICE console read permissions to trusted administrators only, review and revoke unnecessary console access on the Proxmox host, and apply the vendor update for CVE-2026-157312 once available. / 所提供材料未包含修复版本或确切命令。最稳妥的已验证缓解措施：将容器 VNC/SPICE 控制台读取权限仅授予可信管理员，审查并撤销 Proxmox 宿主机上不必要的控制台访问权限，并在厂商针对 CVE-2026-157312 的更新发布后及时应用。

**「Source（原文链接）」** Original Article / Advisory: https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root \| 原文链接：https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root

**标签**: `#CVE`, `#Privilege-Escalation`, `#Proxmox`, `#Security`

---

<a id="item-ai-creator-2"></a>
### [CrewAI 1.15.55: In-House MCP Client, SSRF and Credential-Handling Fixes / CrewAI 1.15.55：自研 MCP 客户端、SSRF 与凭据处理修复](https://github.com/crewAIInc/crewAI/releases/tag/1.15.55) ⭐️ 7.5/10

rss · crewAI Releases · 12月26日 22:01

**「Affected Component（受影响组件）」** CrewAI release 1.15.55 \(Python agent framework\), including its MCP integration, SeleniumScrapingTool, FileUrl/spreadsheet URL fetching, OAuth2 token introspection, checkpointing, and trace export. / CrewAI 1.15.55 版本（Python Agent 框架），涉及 MCP 集成、SeleniumScrapingTool、FileUrl/电子表格 URL 抓取、OAuth2 令牌内省、检查点与追踪导出。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release replaces the MCP SDK with CrewAI&\#x27;s own client, an architecture change that may alter MCP server behavior and compatibility; no migration notes or CVE are provided. Security-relevant fixes include blocking private URLs in SeleniumScrapingTool, routing FileUrl and spreadsheet URLs through the SSRF guard \(moved to crewai-core and now refusing hidden hosts\), hiding credentials in traces for crews, agents, and tasks, keeping tool and MCP server keys out of checkpoints, and validating audience and issuer when introspecting OAuth2 tokens. / 该版本用 CrewAI 自研客户端替换 MCP SDK，属于可能改变 MCP 服务器行为与兼容性的架构变动，且未提供迁移说明或 CVE。安全相关修复包括：在 SeleniumScrapingTool 中阻止私有 URL；将 FileUrl 与电子表格 URL 纳入 SSRF 防护（防护已迁移至 crewai-core 并拒绝隐藏主机）；在 crews、agents、tasks 的追踪中隐藏凭据；避免工具与 MCP 服务器密钥进入检查点；在内省 OAuth2 令牌时校验 audience 与 issuer。

**「Action Required（建议操作/修复命令）」** Upgrade to CrewAI 1.15.55 to obtain the SSRF, credential-handling, checkpoint, and OAuth2 validation fixes. Because the MCP SDK was replaced by an in-house client, test existing MCP server integrations before rollout and pin the previous version if compatibility issues appear. Review traces and checkpoints for previously exposed credentials and rotate any affected keys. / 升级至 CrewAI 1.15.55 以获取 SSRF、凭据处理、检查点与 OAuth2 校验修复。由于 MCP SDK 已被自研客户端替换，上线前应测试现有 MCP 服务器集成；如出现兼容性问题，可固定回上一版本。同时检查历史追踪与检查点中是否曾暴露凭据，并轮换受影响的密钥。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/crewAIInc/crewAI/releases/tag/1.15.55 \| 原文公告链接：https://github.com/crewAIInc/crewAI/releases/tag/1.15.55

**标签**: `#CrewAI`, `#MCP`, `#Security-Fix`, `#New-Feature`, `#Performance`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*