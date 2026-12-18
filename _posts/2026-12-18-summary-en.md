---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-18 (EN)"
date: 2026-12-18
lang: en
---

> From 22 items, 11 important content pieces were selected

---

## Executive TL;DR / 核心摘要

Today's top risks center on an 8.5/10 Keycloak authentication bypass/account takeover tied to a mutable authNotes session-state bug, plus PHP CVE-2026-128988 command injection via shell escaping bypass with legacy charsets, addressed in PHP 8.2–8.6 patch releases that also fix SQL injection and memory corruption flaws. For MCP deployments, the TypeScript SDK 1.32.3 brings breaking changes to compressed request handling and EventStore stream ID semantics, while 2.6.0 adds experimental Events, Tasks, and Skills features and deprecates attach().

今日最高风险包括 8.5/10 的 Keycloak 认证绕过/账户接管漏洞（与可变的 authNotes 会话状态缺陷相关），以及 PHP CVE-2026-128988 通过旧字符集绕过 shell 转义导致的命令注入，PHP 8.2–8.6 补丁版本已修复该问题及其他 SQL 注入和内存破坏漏洞。MCP 方面，TypeScript SDK 1.32.3 对压缩请求处理和 EventStore 流 ID 语义引入破坏性变更，2.6.0 则新增实验性 Events、Tasks、Skills 功能并弃用 attach()。

---

**AI Agent &amp; MCP Security / Breaking Change Radar**
1. [Keycloak Authentication Bypass / Account Takeover Vulnerability / Keycloak 身份验证绕过/账户接管漏洞](#item-ai-creator-1) ⭐️ 8.5/10
2. [CVE-2026-128988: PHP Shell Escaping Bypass with Legacy Charsets Enables Command Injection / CVE-2026-128988：PHP 旧版字符集 Shell 转义绕过导致命令注入](#item-ai-creator-2) ⭐️ 8.5/10
3. [PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37 Security Patch Releases: Command Injection, SQL Injection, and Memory Corruption CVEs / PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37 安全补丁发布：命令注入、SQL 注入与内存破坏漏洞](#item-ai-creator-3) ⭐️ 8.5/10
4. [MCP TypeScript SDK 1.32.3: Breaking Changes to Compressed Requests and EventStore Stream IDs / MCP TypeScript SDK 1.32.3：压缩请求与 EventStore 流 ID 的破坏性变更](#item-ai-creator-4) ⭐️ 7.5/10
5. [MCP TypeScript SDK v2.6.0: Experimental Events, Tasks, Skills Extensions and attach\(\) Deprecation / MCP TypeScript SDK v2.6.0：实验性 Events、Tasks、Skills 扩展及 attach\(\) 弃用](#item-ai-creator-5) ⭐️ 6.5/10
6. [@modelcontextprotocol/express@2.0.3: Request Body Decompression Disabled / @modelcontextprotocol/express@2.0.3：禁用请求体解压](#item-ai-creator-6) ⭐️ 6.5/10
7. [Claude Code v2.1.352: MCP Parameter-Level Permission Rules, Sandbox Localhost Port Controls, and Data-Loss Fixes / Claude Code v2.1.352：MCP 参数级权限规则、沙箱 localhost 端口控制与数据丢失修复](#item-ai-creator-7) ⭐️ 6.5/10
8. [OpenHands v1.55.0: New Agent Control, Device Pairing, and Apps Capabilities / OpenHands v1.55.0：新增 Agent 控制、设备配对与 Apps 能力](#item-ai-creator-8) ⭐️ 6.5/10
9. [@modelcontextprotocol/server-legacy@2.6.0: Express/OAuth Body Decompression Disabled / @modelcontextprotocol/server-legacy@2.6.0：Express/OAuth 请求体解压被禁用](#item-ai-creator-9) ⭐️ 6.0/10
10. [Whiteboard \(YC W26\): Cloud Code-Review Tool with MCP/CLI Agent Trace Upload / Whiteboard（YC W26）：支持 MCP/CLI 上传 Agent 轨迹的云端代码评审工具](#item-ai-creator-10) ⭐️ 5.5/10
11. [@modelcontextprotocol/node 2.1.3: MCP Transport Disconnect and Streaming Fixes / @modelcontextprotocol/node 2.1.3：MCP 传输层断连与流式处理修复](#item-ai-creator-11) ⭐️ 5.5/10

---

## AI Agent &amp; MCP Security / Breaking Change Radar

<a id="item-ai-creator-1"></a>
### [Keycloak Authentication Bypass / Account Takeover Vulnerability / Keycloak 身份验证绕过/账户接管漏洞](https://nvd.nist.gov/vuln/detail/cve-2026-127227) ⭐️ 8.5/10

hackernews · mahmoudimus · Dec 17, 20:44 · [Discussion](https://news.ycombinator.com/item?id=50942394)

**「Affected Component（受影响组件）」** Keycloak, an identity and access management server. The supplied material does not specify the affected version range or the exact CVE identifier. / Keycloak（身份与访问管理服务器）。所提供材料未明确受影响版本范围或具体 CVE 编号。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** A Keycloak authentication bypass and account takeover vulnerability is reported. Community discussion attributes the issue to a mutable session-state bug involving the free-form authNotes map, where an external IdP success response sets an authNote, and notes that the flaw appears to affect both passkeys and federated login. The supplied content lacks full advisory details \(affected versions, CVE specifics, CVSS score\), so severity is assessed as high-risk rather than confirmed critical. / 据报道存在 Keycloak 身份验证绕过与账户接管漏洞。社区讨论将该问题归因于涉及自由格式 authNotes 映射的可变会话状态缺陷：外部 IdP 成功响应会设置 authNote，并指出该缺陷似乎同时影响 passkey 与联合登录。所提供内容缺少完整公告细节（受影响版本、CVE 具体信息、CVSS 评分），因此严重性评估为高风险而非已确认的严重级别。

**「Action Required（建议操作/修复命令）」** No exact patch version or command is provided in the supplied material. The safest verified mitigations are to monitor the Keycloak security advisory and upgrade to a fixed release once identified, restrict exposure of Keycloak to trusted networks where feasible, and review federated login and passkey configurations. Community comments also warn that upgrading from an old version may require truncating a large EVENT\_ENTITY table and setting a sensible event expiration before upgrading to avoid index-creation lock issues. / 所提供材料未给出确切补丁版本或命令。最安全的已验证缓解措施是：关注 Keycloak 安全公告并在确认修复版本后升级；在可行情况下限制 Keycloak 仅对可信网络暴露；审查联合登录与 passkey 配置。社区评论还提醒，从旧版本升级时可能需要先截断较大的 EVENT\_ENTITY 表并设置合理的事件过期时间，以避免创建索引时的锁表问题。

**「Source（原文链接）」** Original Advisory / 原文公告：https://nvd.nist.gov/vuln/detail/cve-2026-127227 \| Referenced CERT-EU advisory / 引用的 CERT-EU 公告：https://cert.europa.eu/publications/security-advisories/2026...

**Tags**: `#Keycloak`, `#Authentication-Bypass`, `#Account-Takeover`, `#Security-Vulnerability`

---

<a id="item-ai-creator-2"></a>
### [CVE-2026-128988: PHP Shell Escaping Bypass with Legacy Charsets Enables Command Injection / CVE-2026-128988：PHP 旧版字符集 Shell 转义绕过导致命令注入](https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp) ⭐️ 8.5/10

hackernews · petecooper · Dec 17, 14:22 · [Discussion](https://news.ycombinator.com/item?id=50936130)

**「Affected Component（受影响组件）」** PHP core shell-escaping functionality when legacy \(non-UTF-8\) charsets are in use. The advisory GHSA-8w5p-3fr7-83xp is referenced in the PHP 8.2, 8.3, 8.4, 8.5, and 8.6 changelogs, indicating fixes across those branches; the supplied material does not state exact affected version ranges. / PHP 核心的 shell 转义功能在旧版（非 UTF-8）字符集环境下受影响。公告 GHSA-8w5p-3fr7-83xp 在 PHP 8.2、8.3、8.4、8.5 和 8.6 的变更日志中被引用，表明这些分支均有修复；所提供材料未给出确切的受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-128988 is a shell escaping bypass that occurs when legacy charsets are used, which can lead to command injection. The supplied material does not include a CVSS score, affected version ranges, or patch details, so severity cannot be confirmed as critical. / CVE-2026-128988 是在使用旧版字符集时发生的 shell 转义绕过，可能导致命令注入。所提供材料未包含 CVSS 评分、受影响版本范围或补丁细节，因此无法确认其严重级别为严重。

**「Action Required（建议操作/修复命令）」** Upgrade to the patched PHP releases referenced in the 8.2–8.6 changelogs. Where upgrading is not immediately possible, avoid passing untrusted input through shell-escaping functions under legacy charsets and use UTF-8 locales. No exact patch version or command is provided in the supplied material. / 升级至 8.2–8.6 变更日志中引用的已修复 PHP 版本。若无法立即升级，应避免在旧版字符集下将不可信输入传入 shell 转义函数，并使用 UTF-8 locale。所提供材料未给出确切的补丁版本或命令。

**「Source（原文链接）」** Original Advisory: https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp \| 原文公告链接：https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp

**Tags**: `#CVE`, `#Security`, `#Command-Injection`, `#PHP`

---

<a id="item-ai-creator-3"></a>
### [PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37 Security Patch Releases: Command Injection, SQL Injection, and Memory Corruption CVEs / PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37 安全补丁发布：命令注入、SQL 注入与内存破坏漏洞](https://news.ycombinator.com/item?id=50936068) ⭐️ 8.5/10

hackernews · petecooper · Dec 17, 14:18

**「Affected Component（受影响组件）」** PHP core, including the Apache module, shell escaping functions, MySQL string escaping, and the JIT compiler, across the patch releases PHP 8.6.1, 8.5.14, 8.4.29, 8.3.38, and 8.2.37. The source lists five critical CVEs affecting these branches: CVE-2026-151113, CVE-2026-128988, CVE-2026-150630, CVE-2026-151070, and CVE-2026-150691. / 受影响组件为 PHP 核心，包括 Apache 模块、shell 转义函数、MySQL 字符串转义以及 JIT 编译器，涉及补丁版本 PHP 8.6.1、8.5.14、8.4.29、8.3.38 和 8.2.37。原文列出影响这些分支的五个严重 CVE：CVE-2026-151113、CVE-2026-128988、CVE-2026-150630、CVE-2026-151070 和 CVE-2026-150691。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The releases address high-severity memory-safety and injection flaws: a use-after-free in the PHP Apache module during internal redirects \(CVE-2026-151113\), memory corruption after an included script is aborted \(CVE-2026-150630\), and JIT memory corruption after a process is terminated during compilation \(CVE-2026-150691\). They also fix a shell escaping bypass with legacy charsets that can lead to command injection \(CVE-2026-128988\) and a MySQL string escaping bypass with the gb18030 charset that can lead to SQL injection \(CVE-2026-151070\). / 这些版本修复了高危内存安全与注入缺陷：PHP Apache 模块在内部重定向期间的释放后使用（CVE-2026-151113）、被包含脚本中止后的内存破坏（CVE-2026-150630），以及编译期间进程被终止后的 JIT 内存破坏（CVE-2026-150691）。同时修复了旧字符集下可导致命令注入的 shell 转义绕过（CVE-2026-128988），以及 gb18030 字符集下可导致 SQL 注入的 MySQL 字符串转义绕过（CVE-2026-151070）。

**「Action Required（建议操作/修复命令）」** Upgrade to the fixed patch release for your branch: PHP 8.6.1, 8.5.14, 8.4.29, 8.3.38, or 8.2.37, or apply the corresponding distribution package update. The source notes that Debian 13 has already shipped the fixes, while a community comment reports that Ubuntu 26.04 LTS had not yet published a new PHP release at the time of discussion. If immediate upgrade is not possible, avoid relying on shell escaping with legacy charsets and MySQL escaping with gb18030, and restrict exposure of PHP Apache module deployments. / 请升级到对应分支的修复版本：PHP 8.6.1、8.5.14、8.4.29、8.3.38 或 8.2.37，或应用相应的发行版软件包更新。原文指出 Debian 13 已发布修复，而社区评论称讨论时 Ubuntu 26.04 LTS 尚未发布新的 PHP 版本。若无法立即升级，应避免依赖旧字符集下的 shell 转义和 gb18030 下的 MySQL 转义，并限制 PHP Apache 模块部署的暴露面。

**「Source（原文链接）」** Original discussion: https://news.ycombinator.com/item?id=50936068 \| Release notes: https://www.php.net/ChangeLog-8.php\#PHP\_8\_6 \| Advisories: https://github.com/php/php-src/security/advisories/GHSA-6mvj-rw88-vq2q, https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp, https://github.com/php/php-src/security/advisories/GHSA-q3c8-9r63-7m6r, https://github.com/php/php-src/security/advisories/GHSA-2pc2-jj6q-5rph, https://github.com/php/php-src/security/advisories/GHSA-72xx-jh52-448m \| 原文讨论链接：https://news.ycombinator.com/item?id=50936068 \| 发布说明：https://www.php.net/ChangeLog-8.php\#PHP\_8\_6 \| 安全公告：https://github.com/php/php-src/security/advisories/GHSA-6mvj-rw88-vq2q, https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp, https://github.com/php/php-src/security/advisories/GHSA-q3c8-9r63-7m6r, https://github.com/php/php-src/security/advisories/GHSA-2pc2-jj6q-5rph, https://github.com/php/php-src/security/advisories/GHSA-72xx-jh52-448m

**Tags**: `#CVE`, `#Security`, `#PHP`, `#Memory-Corruption`, `#Injection`

---

<a id="item-ai-creator-4"></a>
### [MCP TypeScript SDK 1.32.3: Breaking Changes to Compressed Requests and EventStore Stream IDs / MCP TypeScript SDK 1.32.3：压缩请求与 EventStore 流 ID 的破坏性变更](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3) ⭐️ 7.5/10

rss · MCP TypeScript SDK Releases · Dec 17, 18:34

**「Affected Component（受影响组件）」** The \`@modelcontextprotocol/sdk\` TypeScript SDK release 1.32.3, specifically \`createMcpExpressApp\` JSON routes, OAuth handlers, \`EventStore\` stream ID handling, and protocol validation error output. / 受影响组件为 \`@modelcontextprotocol/sdk\` TypeScript SDK 1.32.3，具体涉及 \`createMcpExpressApp\` 的 JSON 路由、OAuth 处理器、\`EventStore\` 流 ID 处理以及协议校验错误输出。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Compressed request bodies now receive \`415\` on \`createMcpExpressApp\` JSON routes and in OAuth handlers, so deployments relying on compressed payloads must mount their own parser on an outer app after the Host check. \`EventStore\` stream IDs have changed and a session&\#x27;s GET stream is no longer \`\_GET\_stream\`; stores must replay only the requested stream and return its ID unchanged, and copied example stores that replay in stored order may repeat messages. If sessions and stored events survive deploys, clients must start a new session after upgrading or rolling back or they may stop receiving notifications. / 压缩请求体现在会在 \`createMcpExpressApp\` 的 JSON 路由和 OAuth 处理器中返回 \`415\`，依赖压缩载荷的部署必须在 Host 检查之后于外层应用挂载自定义解析器。\`EventStore\` 流 ID 已变更，会话的 GET 流不再命名为 \`\_GET\_stream\`；存储必须仅重放所请求的流并原样返回其 ID，照搬示例存储并按存储顺序重放可能导致消息重复。若会话和已存储事件在部署后仍然保留，客户端必须在升级或回滚后启动新会话，否则可能停止接收通知。

**「Action Required（建议操作/修复命令）」** If you need compressed request bodies, mount your own parser on an outer app after the Host check. Update any \`EventStore\` implementation to replay only the requested stream, return the stream ID unchanged, and avoid replaying in stored order if it can duplicate messages. After upgrading or rolling back, have clients start a new session when sessions and stored events persist across deploys. Note that protocol validation errors are now shorter and may not list every invalid item. / 如需接收压缩请求体，请在 Host 检查之后于外层应用挂载自定义解析器。更新所有 \`EventStore\` 实现，使其仅重放所请求的流、原样返回流 ID，并避免在可能重复消息时按存储顺序重放。升级或回滚后，若会话和已存储事件跨部署保留，应让客户端启动新会话。注意协议校验错误现已更简短，可能不会列出所有无效项。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3

**Tags**: `#MCP`, `#Breaking-Change`, `#TypeScript-SDK`, `#EventStore`, `#OAuth`

---

<a id="item-ai-creator-5"></a>
### [MCP TypeScript SDK v2.6.0: Experimental Events, Tasks, Skills Extensions and attach\(\) Deprecation / MCP TypeScript SDK v2.6.0：实验性 Events、Tasks、Skills 扩展及 attach\(\) 弃用](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0) ⭐️ 6.5/10

rss · MCP TypeScript SDK Releases · Dec 17, 19:00

**「Affected Component（受影响组件）」** The MCP TypeScript SDK v2.6.0 release, covering the server, client, core, and Node middleware packages. New experimental subpaths include \`@modelcontextprotocol/server/ext/events\`, \`@modelcontextprotocol/server/ext/events/node\`, \`@modelcontextprotocol/client/ext/events\`, \`@modelcontextprotocol/core/ext/events\`, and the \`ext/tasks\` subpaths of server, client, and core. The Skills extension is now wired through \`McpServer\`&\#x27;s \`extensions\` option. / 受影响组件为 MCP TypeScript SDK v2.6.0 发布版本，涵盖 server、client、core 与 Node middleware 包。新增实验性子路径包括 \`@modelcontextprotocol/server/ext/events\`、\`@modelcontextprotocol/server/ext/events/node\`、\`@modelcontextprotocol/client/ext/events\`、\`@modelcontextprotocol/core/ext/events\`，以及 server、client、core 的 \`ext/tasks\` 子路径。Skills 扩展现通过 \`McpServer\` 的 \`extensions\` 选项接入。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or hard breaking change is described in the release. The main compatibility risk is that clients now send \`Mcp-Name\` on \`events/poll\`, \`events/stream\`, \`events/subscribe\`, and \`events/unsubscribe\`, and \`createMcpHandler\` requires it on protocol 2026-07-28, returning \`400\` / \`-32020\` when it is missing or does not match \`params.name\`; SDK clients up to 2.5.0 do not send it, so custom handlers serving these methods should upgrade clients before the server. \`SkillsExtension.attach\(server\)\` is deprecated and will be removed in a later minor release, and moving to \`extensions\` changes resource-template precedence for overlapping \`skill://\` or \`baseUri\` URIs. / 该发布未描述安全公告或硬性破坏性变更。主要兼容性风险在于：客户端现在会在 \`events/poll\`、\`events/stream\`、\`events/subscribe\` 和 \`events/unsubscribe\` 上发送 \`Mcp-Name\`，且 \`createMcpHandler\` 在协议 2026-07-28 上要求该字段，缺失或与 \`params.name\` 不匹配时返回 \`400\` / \`-32020\`；2.5.0 及更早的 SDK 客户端不会发送该字段，因此自行处理这些方法的服务端应先升级客户端再升级服务端。\`SkillsExtension.attach\(server\)\` 已弃用并将在后续次版本移除，迁移到 \`extensions\` 会改变与 \`skill://\` 或 \`baseUri\` 重叠的资源模板优先级。

**「Action Required（建议操作/修复命令）」** Upgrade clients before servers when serving the Events methods with custom handlers, because SDK clients up to 2.5.0 do not send \`Mcp-Name\`. Migrate Skills wiring from \`SkillsExtension.attach\(server\)\` to \`new McpServer\(info, \{ extensions: \[skills\] \}\)\`; if you have a \`ResourceTemplate\` overlapping \`skill://\` or your \`baseUri\`, wrap the extension and register it before \`skills.setup\(ctx\)\` to preserve your template&\#x27;s precedence. Treat the Events and Tasks APIs as experimental and pin the SDK version if you depend on them. / 若使用自定义处理器提供 Events 方法，应先升级客户端再升级服务端，因为 2.5.0 及更早的 SDK 客户端不会发送 \`Mcp-Name\`。将 Skills 接入方式从 \`SkillsExtension.attach\(server\)\` 迁移到 \`new McpServer\(info, \{ extensions: \[skills\] \}\)\`；若存在与 \`skill://\` 或 \`baseUri\` 重叠的 \`ResourceTemplate\`，请包装该扩展并在 \`skills.setup\(ctx\)\` 之前注册，以保留自有模板的优先级。Events 与 Tasks API 为实验性功能，依赖它们时建议固定 SDK 版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0

**Tags**: `#MCP`, `#TypeScript-SDK`, `#New-Feature`, `#Deprecation`, `#Protocol-Update`

---

<a id="item-ai-creator-6"></a>
### [@modelcontextprotocol/express@2.0.3: Request Body Decompression Disabled / @modelcontextprotocol/express@2.0.3：禁用请求体解压](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fexpress%402.0.3) ⭐️ 6.5/10

rss · MCP TypeScript SDK Releases · Dec 17, 18:51

**「Affected Component（受影响组件）」** @modelcontextprotocol/express version 2.0.3, including the Express helper and OAuth handlers, and the createMcpExpressApp JSON routes. This release also updates the dependency @modelcontextprotocol/server to 2.6.0. / @modelcontextprotocol/express 2.0.3，包括 Express helper、OAuth handlers 以及 createMcpExpressApp 的 JSON 路由。此版本同时将依赖 @modelcontextprotocol/server 更新至 2.6.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The Express helper and OAuth handlers now set body-parser \`inflate: false\`, so requests handled by these parsers with a \`Content-Encoding\` other than \`identity\` receive HTTP 415. In \`createMcpExpressApp\`, this applies to all JSON routes of the app. The change is for consistency because SDK clients do not compress request bodies and other adapters do not decompress them. / Express helper 和 OAuth handlers 现在设置 body-parser 的 \`inflate: false\`，因此这些解析器处理的、\`Content-Encoding\` 不是 \`identity\` 的请求会收到 HTTP 415。在 \`createMcpExpressApp\` 中，这适用于应用的所有 JSON 路由。此变更旨在保持一致，因为 SDK 客户端不压缩请求体，其他适配器也不解压请求体。

**「Action Required（建议操作/修复命令）」** If clients send compressed JSON request bodies, stop sending non-identity \`Content-Encoding\` or mount your own body parser for the route on an outer Express app ahead of the MCP app. No exact CLI command is provided in the source. / 如果客户端发送压缩的 JSON 请求体，请停止发送非 \`identity\` 的 \`Content-Encoding\`，或在 MCP 应用之前的外层 Express 应用上为该路由挂载自定义 body parser。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fexpress%402.0.3 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fexpress%402.0.3

**Tags**: `#MCP`, `#SDK`, `#Breaking-Change`, `#Express`, `#OAuth`

---

<a id="item-ai-creator-7"></a>
### [Claude Code v2.1.352: MCP Parameter-Level Permission Rules, Sandbox Localhost Port Controls, and Data-Loss Fixes / Claude Code v2.1.352：MCP 参数级权限规则、沙箱 localhost 端口控制与数据丢失修复](https://github.com/anthropics/claude-code/releases/tag/v2.1.352) ⭐️ 6.5/10

rss · Claude Code Releases · Dec 17, 18:35

**「Affected Component（受影响组件）」** Claude Code CLI, desktop app, VS Code extension, SDK, and headless/cloud sessions at release v2.1.352. The release also references regressions introduced in 2.1.333, 2.1.348, and 2.1.349. / Claude Code CLI、桌面应用、VS Code 扩展、SDK 以及无头/云会话，版本为 v2.1.352。该版本还修复了 2.1.333、2.1.348 和 2.1.349 引入的回归问题。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or breaking change is indicated in the release notes. The release adds security-relevant controls: parameter-level deny/ask rules for MCP tools \(e.g., \`mcp\_\_github\_\_create\_pull\_request\(repo:acme\*\)\`\), a managed \`pluginRedirects\` setting for organizations, \`sandbox.network.allowLocalPorts\` for macOS sandboxed commands, and \`OTEL\_LOG\_TOOL\_NAMES\` for logging MCP, skill, and plugin names without tool inputs. It also fixes data-loss issues, including worktree removal deleting files of a mounted disk or folder \(Linux/WSL\), \`claude purge\` deleting another project&\#x27;s sessions with a similar path, and Claude Desktop sessions overwriting the signed-in account in \`~/.claude.json\`. / 发布说明未标明安全公告或破坏性变更。该版本新增了与安全相关的控制项：MCP 工具的参数级 deny/ask 规则（如 \`mcp\_\_github\_\_create\_pull\_request\(repo:acme\*\)\`）、面向组织的托管 \`pluginRedirects\` 设置、macOS 沙箱命令的 \`sandbox.network.allowLocalPorts\`，以及在不记录工具输入的情况下记录 MCP、skill 和插件名称的 \`OTEL\_LOG\_TOOL\_NAMES\`。同时修复了数据丢失问题，包括移除 worktree 时删除挂载磁盘或文件夹中的文件（Linux/WSL）、\`claude purge\` 删除路径相似的另一项目会话，以及 Claude Desktop 会话覆盖 \`~/.claude.json\` 中已登录账号。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.352 to receive the regression and data-loss fixes. Review the new \`pluginRedirects\` managed setting and parameter-level MCP deny/ask rules before deploying to managed environments, and restrict \`sandbox.network.allowLocalPorts\` to only the localhost ports required. If you use \`CLAUDE\_CONFIG\_DIR\` with a leading \`~\`, note that it is not expanded and each project gets its own config folder. / 升级至 v2.1.352 以获取回归与数据丢失修复。在托管环境中部署前，请审查新的 \`pluginRedirects\` 托管设置和 MCP 参数级 deny/ask 规则，并将 \`sandbox.network.allowLocalPorts\` 限制为仅必要的 localhost 端口。如果 \`CLAUDE\_CONFIG\_DIR\` 以 \`~\` 开头，请注意它不会被展开，每个项目会获得独立的配置文件夹。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.352 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.352

**Tags**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Security-Controls`, `#Bug-Fix`

---

<a id="item-ai-creator-8"></a>
### [OpenHands v1.55.0: New Agent Control, Device Pairing, and Apps Capabilities / OpenHands v1.55.0：新增 Agent 控制、设备配对与 Apps 能力](https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0) ⭐️ 6.5/10

rss · OpenHands Releases · Dec 18, 02:59

**「Affected Component（受影响组件）」** OpenHands v1.55.0 \(released 2026-12-18\). The release also bumps agent-server to 1.71.1, automation to 1.41.1, and extensions to 0.46.0. / OpenHands v1.55.0（2026-12-18 发布）。该版本同时将 agent-server 升级至 1.71.1、automation 升级至 1.41.1、extensions 升级至 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or breaking change is indicated in the release notes. The release adds capabilities with security-relevant surface area: agents holding the session key can drive DigitalOcean sessions, another device can be paired via a one-time link or QR code, conversations can be shared with an organization, and Apps can add panels and start, follow, and message conversations. These are feature additions; the release notes do not describe vulnerabilities, removed flags, or incompatible API/schema changes. / 发布说明中未标明安全公告或破坏性变更。该版本新增了具有安全相关面的能力：持有 session key 的 Agent 可驱动 DigitalOcean 会话、可通过一次性链接或二维码配对另一台设备、可将会话共享给组织，以及 Apps 可添加面板并启动、跟进和向会话发送消息。这些属于功能新增；发布说明未描述漏洞、移除的 flag 或不兼容的 API/schema 变更。

**「Action Required（建议操作/修复命令）」** No upgrade command or mitigation is specified in the source. Review the new capabilities before enabling them: restrict who can obtain session keys for DigitalOcean sessions, treat one-time pairing links/QR codes as credentials and avoid sharing them broadly, confirm org conversation sharing matches your data-handling policy, and review Apps permissions for panel and conversation actions. If you need to avoid these changes, pin to the prior release. / 原文未给出升级命令或缓解措施。启用前请评估新增能力：限制可获取 DigitalOcean 会话 session key 的人员，将一次性配对链接/二维码视为凭据并避免广泛传播，确认组织会话共享符合你的数据处理策略，并审查 Apps 的面板与会话操作权限。如需规避这些变更，可固定到上一版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0

**Tags**: `#OpenHands`, `#New-Feature`, `#Agent-Capability`, `#Release`

---

<a id="item-ai-creator-9"></a>
### [@modelcontextprotocol/server-legacy@2.6.0: Express/OAuth Body Decompression Disabled / @modelcontextprotocol/server-legacy@2.6.0：Express/OAuth 请求体解压被禁用](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fserver-legacy%402.6.0) ⭐️ 6.0/10

rss · MCP TypeScript SDK Releases · Dec 17, 18:50

**「Affected Component（受影响组件）」** The legacy MCP TypeScript SDK server package \`@modelcontextprotocol/server-legacy\` at version 2.6.0, specifically the Express helper \(\`createMcpExpressApp\`\) and OAuth handlers that use body-parser. The release also updates the dependency \`@modelcontextprotocol/core\` to 2.6.0. / 受影响组件为旧版 MCP TypeScript SDK 服务端包 \`@modelcontextprotocol/server-legacy\` 2.6.0，具体涉及使用 body-parser 的 Express 辅助函数（\`createMcpExpressApp\`）与 OAuth 处理器；该版本同时将依赖 \`@modelcontextprotocol/core\` 更新至 2.6.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The Express helper and OAuth handlers previously relied on body-parser&\#x27;s default behavior, which decompresses request bodies; this release sets \`inflate: false\` for consistency with SDK clients and other adapters that do not compress or decompress bodies. As a result, any request handled by these parsers with a \`Content-Encoding\` other than \`identity\` now receives HTTP 415, and in \`createMcpExpressApp\` this applies to all JSON routes of the app. This is a behavioral breaking change rather than a reported vulnerability, though disabling automatic decompression also reduces exposure to compressed-payload parsing paths. / Express 辅助函数与 OAuth 处理器此前依赖 body-parser 的默认行为，即会解压请求体；本版本设置 \`inflate: false\`，以与不压缩/不解压请求体的 SDK 客户端及其他适配器保持一致。因此，这些解析器处理的任何 \`Content-Encoding\` 非 \`identity\` 的请求现在会返回 HTTP 415，且在 \`createMcpExpressApp\` 中该变更适用于应用的所有 JSON 路由。这属于行为层面的破坏性变更，而非已报告的安全漏洞，但禁用自动解压也减少了压缩载荷解析路径的暴露面。

**「Action Required（建议操作/修复命令）」** If your clients send compressed JSON to routes handled by \`createMcpExpressApp\` or the OAuth handlers, either stop sending compressed request bodies or mount your own body parser for the affected route on an outer Express app, ahead of the SDK&\#x27;s app, as described in the release notes. Otherwise, no action is required beyond reviewing clients for \`Content-Encoding\` headers other than \`identity\`. / 若客户端向 \`createMcpExpressApp\` 或 OAuth 处理器处理的路由发送压缩 JSON，请停止发送压缩请求体，或按发布说明在外层 Express 应用上、SDK 应用之前为受影响路由挂载自定义 body parser。否则除检查客户端是否发送 \`identity\` 以外的 \`Content-Encoding\` 头外，无需其他操作。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fserver-legacy%402.6.0 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fserver-legacy%402.6.0

**Tags**: `#MCP`, `#SDK`, `#Breaking-Change`, `#Express`, `#OAuth`

---

<a id="item-ai-creator-10"></a>
### [Whiteboard \(YC W26\): Cloud Code-Review Tool with MCP/CLI Agent Trace Upload / Whiteboard（YC W26）：支持 MCP/CLI 上传 Agent 轨迹的云端代码评审工具](https://whiteboard.build/) ⭐️ 5.5/10

hackernews · sidharthkmenon · Dec 17, 19:35 · [Discussion](https://news.ycombinator.com/item?id=50941287)

**「Affected Component（受影响组件）」** Whiteboard, a cloud-hosted, multiplayer code-review product that converts pull requests into interactive RFCs, with a CLI and MCP integration for agents to push traces and verification evidence alongside code, plus a hosted agent that can generate walkthroughs. The launch post does not state a version number or a supported language/framework list; a community commenter explicitly asked which languages and frameworks are supported and no answer appears in the supplied material. / Whiteboard 是一款云端多人协作的代码评审产品，可将 Pull Request 转为交互式 RFC，并提供 CLI 与 MCP 集成，供 Agent 在提交代码的同时上传轨迹与验证证据，另有一个托管 Agent 可代为生成讲解。发布帖未给出具体版本号，也未列出支持的语言/框架；有社区评论明确询问支持哪些语言与框架，但所提供材料中没有答复。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No CVE, security advisory, or breaking change is reported in the source; this is a third-party product launch. The relevant risk surface is trust in agent-generated review artifacts: the post states two rules—agent-created diagrams and animations must link to the underlying code, and claims about requirements or design decisions must link to evidence sources such as the instructions given in a session—but it does not describe any independent validation that those citations actually match the generated content. A community commenter raised exactly this hallucination concern and asked whether a decision model or LLM judge validates citations; no answer is present in the supplied material. The post also notes the product is &quot;a work in progress.&quot; / 原文未报告任何 CVE、安全公告或破坏性变更，这是一次第三方产品发布。相关风险面在于对 Agent 生成的评审产物的信任：帖子给出两条规则——Agent 创建的图表与动画必须链接到底层代码，关于需求或设计决策的论断必须链接到证据来源（如会话中给出的指令）——但未说明是否存在独立校验来确认这些引用与生成内容确实一致。有社区评论正是提出了这一幻觉担忧，并询问是否有决策模型或 LLM 裁判来校验引用；所提供材料中没有答复。帖子同时说明该产品仍处于“进行中（work in progress）”状态。

**「Action Required（建议操作/修复命令）」** No upgrade or patch command is applicable, since no vulnerability or breaking change is reported. For teams evaluating the MCP/CLI path, the source states that sign-in is via GitHub and that authentication is supported either through a GitHub App or an individual token, so teams without a GitHub App setup can still connect using a personal token. Onboarding starts at https://whiteboard.build or the quickstart at https://docs.whiteboard.build/quick-start. Given the stated work-in-progress status and the unresolved citation-validation question, treat agent-generated walkthroughs as review aids rather than verified evidence, and confirm cited code and instruction sources manually before approving changes. / 由于未报告漏洞或破坏性变更，无需执行升级或补丁命令。对于评估 MCP/CLI 路径的团队，原文说明通过 GitHub 登录，认证支持 GitHub App 或单独的个人令牌两种方式，因此尚未配置 GitHub App 的团队仍可用个人令牌接入。上手入口为 https://whiteboard.build 或快速开始文档 https://docs.whiteboard.build/quick-start。鉴于原文所述“进行中”状态以及尚未解答的引用校验问题，建议将 Agent 生成的讲解视为评审辅助材料而非已核实证据，并在批准变更前人工核对所引用的代码与指令来源。

**「Source（原文链接）」** Original Launch Post / 原文发布帖: https://whiteboard.build/ \| Hacker News discussion / Hacker News 讨论: https://news.ycombinator.com/item?id=49833867 \| Quickstart / 快速开始: https://docs.whiteboard.build/quick-start

**Tags**: `#MCP`, `#AI-Agents`, `#Code-Review`, `#New-Feature`, `#DevTools`

---

<a id="item-ai-creator-11"></a>
### [@modelcontextprotocol/node 2.1.3: MCP Transport Disconnect and Streaming Fixes / @modelcontextprotocol/node 2.1.3：MCP 传输层断连与流式处理修复](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.1.3) ⭐️ 5.5/10

rss · MCP TypeScript SDK Releases · Dec 17, 18:50

**「Affected Component（受影响组件）」** Package: @modelcontextprotocol/node, patch release 2.1.3 \(TypeScript SDK\). The release also updates the dependency @modelcontextprotocol/server to 2.6.0. Affected code paths are toNodeHandler and toWebRequest, including WebStandardStreamableHTTPServerTransport behavior. / 受影响组件：@modelcontextprotocol/node 补丁版本 2.1.3（TypeScript SDK）。该版本同时将依赖 @modelcontextprotocol/server 更新至 2.6.0。涉及的代码路径为 toNodeHandler 与 toWebRequest，包括 WebStandardStreamableHTTPServerTransport 的行为。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a reliability patch, not a security vulnerability or a breaking change. toNodeHandler no longer treats a client that disconnects before its request body is read as a server failure: it does not call onerror and returns status 499 instead of 500. toWebRequest \(and therefore toNodeHandler\) passes an events/stream request, identified by its Mcp-Method header, through with its body as a stream, so an open Events stream retains none of its body once read; such a Request cannot replay its body on a 307 or 308 redirect and gets no default text/plain;charset=UTF-8 Content-Type when the header is absent, while every other request is unchanged. toNodeHandler now cancels a session&\#x27;s response stream as soon as the client disconnects, preventing a reconnecting client from receiving 409 and missing notifications; a dropped POST stream is also noticed immediately, and a WebStandardStreamableHTTPServerTransport without an eventStore reports the undeliverable response to onerror. / 这是可靠性补丁，并非安全漏洞或破坏性变更。toNodeHandler 不再将请求体读取前断开的客户端视为服务器故障：不调用 onerror，并返回状态码 499 而非 500。toWebRequest（以及 toNodeHandler）会依据 Mcp-Method 请求头将 events/stream 请求以流式请求体透传，因此已读取的 Events 流不再保留请求体；此类 Request 在 307 或 308 重定向时无法重放请求体，且缺少 Content-Type 头时不会获得默认的 text/plain;charset=UTF-8，其他请求行为不变。toNodeHandler 现在会在客户端断开时立即取消会话响应流，避免重连客户端收到 409 并漏收通知；被丢弃的 POST 流也会被立即感知，未配置 eventStore 的 WebStandardStreamableHTTPServerTransport 会将无法投递的响应上报给 onerror。

**「Action Required（建议操作/修复命令）」** Upgrade @modelcontextprotocol/node to 2.1.3 for production MCP servers using toNodeHandler or toWebRequest, and review any code that depends on 500 responses or onerror callbacks for pre-body client disconnects, since these now yield 499 without onerror. If you rely on events/stream requests being replayable across 307/308 redirects or on a default Content-Type, set the header explicitly or avoid redirecting those requests. No exact CLI command is provided in the source. / 使用 toNodeHandler 或 toWebRequest 的生产 MCP 服务器应升级 @modelcontextprotocol/node 至 2.1.3，并检查依赖请求体读取前断连返回 500 或触发 onerror 的代码，因为现在会返回 499 且不调用 onerror。若依赖 events/stream 请求在 307/308 重定向时可重放或依赖默认 Content-Type，请显式设置该头或避免重定向此类请求。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.1.3 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.1.3

**Tags**: `#MCP`, `#TypeScript-SDK`, `#Reliability`, `#Bug-Fix`, `#Streaming`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*