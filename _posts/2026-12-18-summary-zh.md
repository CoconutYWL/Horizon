---
layout: default
title: "AI Agent & MCP Security Radar: 2026-12-18 (ZH)"
date: 2026-12-18
lang: zh
---

> 从 22 条内容中筛选出 11 条重要资讯。

---

## Executive TL;DR / 核心摘要

Today's top risks center on an 8.5/10 Keycloak authentication bypass/account takeover tied to a mutable authNotes session-state bug, plus PHP CVE-2026-128988 command injection via shell escaping bypass with legacy charsets, addressed in PHP 8.2–8.6 patch releases that also fix SQL injection and memory corruption flaws. For MCP deployments, the TypeScript SDK 1.32.3 brings breaking changes to compressed request handling and EventStore stream ID semantics, while 2.6.0 adds experimental Events, Tasks, and Skills features and deprecates attach().

今日最高风险包括 8.5/10 的 Keycloak 认证绕过/账户接管漏洞（与可变的 authNotes 会话状态缺陷相关），以及 PHP CVE-2026-128988 通过旧字符集绕过 shell 转义导致的命令注入，PHP 8.2–8.6 补丁版本已修复该问题及其他 SQL 注入和内存破坏漏洞。MCP 方面，TypeScript SDK 1.32.3 对压缩请求处理和 EventStore 流 ID 语义引入破坏性变更，2.6.0 则新增实验性 Events、Tasks、Skills 功能并弃用 attach()。

---

**AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达**
1. [Keycloak Authentication Bypass / Account Takeover Vulnerability / Keycloak 认证绕过与账户接管漏洞](#item-ai-creator-1) ⭐️ 8.5/10
2. [CVE-2026-128988: PHP Shell Escaping Bypass with Legacy Charsets Leads to Command Injection / CVE-2026-128988：PHP 旧版字符集 Shell 转义绕过导致命令注入](#item-ai-creator-2) ⭐️ 8.5/10
3. [PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37: Multiple High-Severity CVE Fixes / PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37：多项高危 CVE 修复](#item-ai-creator-3) ⭐️ 8.5/10
4. [MCP TypeScript SDK 1.32.3: Breaking Changes to Compressed Requests and EventStore Stream IDs / MCP TypeScript SDK 1.32.3：压缩请求与 EventStore 流 ID 的破坏性变更](#item-ai-creator-4) ⭐️ 7.5/10
5. [MCP TypeScript SDK v2.6.0: Experimental Events, Tasks, Skills Extensions and attach\(\) Deprecation / MCP TypeScript SDK v2.6.0：实验性 Events、Tasks、Skills 扩展与 attach\(\) 弃用](#item-ai-creator-5) ⭐️ 6.5/10
6. [@modelcontextprotocol/express@2.0.3: Request Body Decompression Disabled / @modelcontextprotocol/express@2.0.3：禁用请求体解压](#item-ai-creator-6) ⭐️ 6.5/10
7. [Claude Code v2.1.352: MCP Parameter-Level Permission Rules, Managed Plugin Redirects, Sandbox Localhost Controls / Claude Code v2.1.352：MCP 工具参数级权限规则、托管插件重定向与沙箱 localhost 端口控制](#item-ai-creator-7) ⭐️ 6.5/10
8. [OpenHands v1.55.0: Agent Session Keys, Device Pairing, Org Sharing, and Expanded Apps / OpenHands v1.55.0：Agent 会话密钥、设备配对、组织共享与扩展 Apps 能力](#item-ai-creator-8) ⭐️ 6.5/10
9. [@modelcontextprotocol/server-legacy@2.6.0: Express/OAuth Body Decompression Disabled / @modelcontextprotocol/server-legacy@2.6.0：Express/OAuth 请求体解压被禁用](#item-ai-creator-9) ⭐️ 6.0/10
10. [Whiteboard \(YC W26\): Cloud Code Review with MCP/CLI Agent Evidence / Whiteboard（YC W26）：支持 MCP/CLI 代理证据的云端代码审查](#item-ai-creator-10) ⭐️ 5.5/10
11. [@modelcontextprotocol/node 2.1.3: MCP Transport Reliability Fixes / @modelcontextprotocol/node 2.1.3：MCP 传输层可靠性修复](#item-ai-creator-11) ⭐️ 5.5/10

---

## AI Agent 与 MCP 生态安全漏洞及破坏性更新雷达

<a id="item-ai-creator-1"></a>
### [Keycloak Authentication Bypass / Account Takeover Vulnerability / Keycloak 认证绕过与账户接管漏洞](https://nvd.nist.gov/vuln/detail/cve-2026-127227) ⭐️ 8.5/10

hackernews · mahmoudimus · 12月17日 20:44 · [社区讨论](https://news.ycombinator.com/item?id=50942394)

**「Affected Component（受影响组件）」** Keycloak, specifically its authentication/session handling involving the mutable \`authNotes\` session-state map and federated \(external IdP\) login flows. Community discussion indicates the issue affects both passkeys and federated login. The supplied material does not state exact affected version ranges. / 受影响组件为 Keycloak，具体涉及其认证/会话处理中可变的 \`authNotes\` 会话状态映射以及联邦（外部 IdP）登录流程。社区讨论指出该问题同时影响 passkey 与联邦登录。所提供材料未给出确切的受影响版本范围。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** A Keycloak authentication bypass and account takeover vulnerability is reported. Community analysis points to a mutable \`authNotes\` session-state bug: when an external IdP returns a successful response, Keycloak sets an auth note \(e.g., \`authSession.setAuthNote\(authStateNoteKey, &quot;true&quot;\)\`\), and the mutability of this free-form string map is described as enabling user switching. The supplied content lacks full advisory details \(affected versions, CVE specifics, CVSS score\), so severity is assessed as high-risk rather than confirmed critical. / 报告称 Keycloak 存在认证绕过与账户接管漏洞。社区分析指向可变的 \`authNotes\` 会话状态缺陷：当外部 IdP 返回成功响应时，Keycloak 会设置认证备注（如 \`authSession.setAuthNote\(authStateNoteKey, &quot;true&quot;\)\`），该自由格式字符串映射的可变性被描述为可导致用户切换。所提供内容缺少完整公告细节（受影响版本、CVE 具体信息、CVSS 评分），因此严重性评估为高风险而非已确认的严重级别。

**「Action Required（建议操作/修复命令）」** Upgrade Keycloak to a patched release once the vendor advisory confirms the fixed version; the supplied material does not include an exact version or command. Community notes warn that upgrading from an old version may hit an \`EVENT\_ENTITY\` table index addition that can lock the database for hours—consider truncating that table if events are not needed and setting a sensible expiration before upgrading. Restrict exposure of federated login and passkey flows where feasible until patched. / 在厂商公告确认修复版本后，将 Keycloak 升级至已修复版本；所提供材料未包含确切版本或命令。社区提示从旧版本升级时可能因 \`EVENT\_ENTITY\` 表新增索引而长时间锁库——如不需要事件数据，可考虑在升级前清空该表并设置合理的过期策略。在修复前，尽可能限制联邦登录与 passkey 流程的暴露面。

**「Source（原文链接）」** Original Advisory / 原文公告：https://nvd.nist.gov/vuln/detail/cve-2026-127227 \| Community-referenced advisory / 社区引用公告：https://cert.europa.eu/publications/security-advisories/2026...

**标签**: `#Keycloak`, `#Authentication-Bypass`, `#Account-Takeover`, `#Security-Vulnerability`

---

<a id="item-ai-creator-2"></a>
### [CVE-2026-128988: PHP Shell Escaping Bypass with Legacy Charsets Leads to Command Injection / CVE-2026-128988：PHP 旧版字符集 Shell 转义绕过导致命令注入](https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp) ⭐️ 8.5/10

hackernews · petecooper · 12月17日 14:22 · [社区讨论](https://news.ycombinator.com/item?id=50936130)

**「Affected Component（受影响组件）」** PHP core, specifically shell escaping behavior when legacy \(non-UTF-8\) charsets are in use. The advisory GHSA-8w5p-3fr7-83xp is referenced in PHP changelogs for branches 8.2, 8.3, 8.4, 8.5, and 8.6, indicating affected production versions across those branches. / 受影响组件为 PHP 核心，具体是使用旧版（非 UTF-8）字符集时的 shell 转义行为。公告 GHSA-8w5p-3fr7-83xp 在 PHP 8.2、8.3、8.4、8.5、8.6 分支的变更日志中被引用，表明这些分支的生产版本受影响。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** CVE-2026-128988 is a shell escaping bypass that occurs with legacy charsets and can lead to command injection. The supplied material does not include the advisory&\#x27;s CVSS score, exact affected version ranges, or patch details, so severity cannot be confirmed as critical; it is treated here as a high-risk security issue. / CVE-2026-128988 是旧版字符集下发生的 shell 转义绕过，可导致命令注入。所提供材料未包含该公告的 CVSS 评分、确切受影响版本范围或补丁细节，因此无法确认其严重性为 critical；此处按高风险安全问题处理。

**「Action Required（建议操作/修复命令）」** Upgrade to the patched PHP release for your branch \(8.2, 8.3, 8.4, 8.5, or 8.6\) as referenced in the PHP changelogs and advisory GHSA-8w5p-3fr7-83xp. Where an immediate upgrade is not possible, avoid passing untrusted input through shell escaping under legacy charsets and restrict shell command execution paths. No exact patch version or command is provided in the supplied material. / 请升级到对应分支（8.2、8.3、8.4、8.5 或 8.6）的已修复 PHP 版本，具体见 PHP 变更日志与公告 GHSA-8w5p-3fr7-83xp。若无法立即升级，应避免在旧版字符集下将不可信输入经 shell 转义传递，并限制 shell 命令执行路径。所提供材料未给出确切的补丁版本或命令。

**「Source（原文链接）」** Original Advisory: https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp \| 原文公告链接：https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp

**标签**: `#CVE`, `#Security`, `#Command-Injection`, `#PHP`

---

<a id="item-ai-creator-3"></a>
### [PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37: Multiple High-Severity CVE Fixes / PHP 8.6.1 / 8.5.14 / 8.4.29 / 8.3.38 / 8.2.37：多项高危 CVE 修复](https://news.ycombinator.com/item?id=50936068) ⭐️ 8.5/10

hackernews · petecooper · 12月17日 14:18

**「Affected Component（受影响组件）」** PHP core runtime across the 8.2, 8.3, 8.4, 8.5, and 8.6 branches; fixed in patch releases 8.2.37, 8.3.38, 8.4.29, 8.5.14, and 8.6.1. Affected subsystems include the PHP Apache module \(SAPI\), shell escaping with legacy charsets, MySQL string escaping with the gb18030 charset, and the JIT compiler.

PHP 核心运行时 8.2、8.3、8.4、8.5、8.6 分支；已在补丁版本 8.2.37、8.3.38、8.4.29、8.5.14、8.6.1 中修复。受影响子系统包括 PHP Apache 模块（SAPI）、旧字符集下的 shell 转义、gb18030 字符集下的 MySQL 字符串转义，以及 JIT 编译器。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The releases address five high-severity CVEs: CVE-2026-151113 \(Apache module use-after-free during internal redirects\), CVE-2026-128988 \(shell escaping bypass with legacy charsets leading to command injection\), CVE-2026-150630 \(Apache module memory corruption after an included script is aborted\), CVE-2026-151070 \(MySQL string escaping bypass with the gb18030 charset leading to SQL injection\), and CVE-2026-150691 \(JIT memory corruption after a process is terminated during compilation\). These are memory-safety and injection classes of flaws that can be triggered by untrusted input in affected configurations.

本次发布修复五个高危 CVE：CVE-2026-151113（Apache 模块在内部重定向期间释放后使用）、CVE-2026-128988（旧字符集下 shell 转义绕过导致命令注入）、CVE-2026-150630（被包含脚本中止后 Apache 模块内存损坏）、CVE-2026-151070（gb18030 字符集下 MySQL 字符串转义绕过导致 SQL 注入）、CVE-2026-150691（编译期间进程被终止后 JIT 内存损坏）。这些属于内存安全与注入类缺陷，在受影响配置下可由不可信输入触发。

**「Action Required（建议操作/修复命令）」** Upgrade to the fixed patch release for your branch: 8.2.37, 8.3.38, 8.4.29, 8.5.14, or 8.6.1. Where the distribution has not yet shipped the update \(community reports note Ubuntu 26.04 LTS had not received it at release time, while Debian 13 had\), pin to the patched version or apply the distribution&\#x27;s security update once available. Review use of the Apache module, legacy-charset shell escaping, gb18030 MySQL connections, and JIT for exposure.

升级到对应分支的修复版本：8.2.37、8.3.38、8.4.29、8.5.14 或 8.6.1。若发行版尚未推送更新（社区反馈称发布时 Ubuntu 26.04 LTS 尚未获得更新，而 Debian 13 已发布修复），请固定到已修复版本，或在发行版安全更新可用后立即应用。同时评估 Apache 模块、旧字符集 shell 转义、gb18030 MySQL 连接及 JIT 的暴露面。

**「Source（原文链接）」** Original Release / Advisory: https://news.ycombinator.com/item?id=50936068 \| 原文公告链接：https://news.ycombinator.com/item?id=50936068
Release tags: https://github.com/php/php-src/releases/tag/php-8.6.1 , php-8.5.14 , php-8.4.29 , php-8.3.38 , php-8.2.37
Advisories: GHSA-6mvj-rw88-vq2q \(CVE-2026-151113\), GHSA-8w5p-3fr7-83xp \(CVE-2026-128988\), GHSA-q3c8-9r63-7m6r \(CVE-2026-150630\), GHSA-2pc2-jj6q-5rph \(CVE-2026-151070\), GHSA-72xx-jh52-448m \(CVE-2026-150691\)

**标签**: `#CVE`, `#Security`, `#PHP`, `#Memory-Corruption`, `#Injection`

---

<a id="item-ai-creator-4"></a>
### [MCP TypeScript SDK 1.32.3: Breaking Changes to Compressed Requests and EventStore Stream IDs / MCP TypeScript SDK 1.32.3：压缩请求与 EventStore 流 ID 的破坏性变更](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3) ⭐️ 7.5/10

rss · MCP TypeScript SDK Releases · 12月17日 18:34

**「Affected Component（受影响组件）」** MCP TypeScript SDK, release 1.32.3 \(upgrade notes relative to 1.32.2\). Affected areas: \`createMcpExpressApp\` JSON routes and OAuth handlers \(compressed request bodies\), \`EventStore\` stream ID semantics, and persisted sessions/stored events across upgrades or rollbacks. / MCP TypeScript SDK 1.32.3 版本（升级说明相对 1.32.2）。受影响范围：\`createMcpExpressApp\` 的 JSON 路由与 OAuth 处理器（压缩请求体）、\`EventStore\` 流 ID 语义，以及升级或回滚后仍保留的会话与已存储事件。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** Compressed request bodies now receive \`415\` on \`createMcpExpressApp\`&\#x27;s JSON routes and in the OAuth handlers, so deployments that previously sent compressed bodies will fail unless a custom parser is mounted. \`EventStore\` stream IDs have changed and a session&\#x27;s GET stream is no longer \`\_GET\_stream\`; a store must replay only the requested stream and return its ID unchanged, and if you copied the example store, replay in stored order or messages can repeat. If sessions and stored events survive your deploys, clients must start a new session after upgrading or rolling back, or they may stop getting notifications. Protocol validation errors are also shorter and may not list every invalid item. / 压缩请求体现在在 \`createMcpExpressApp\` 的 JSON 路由和 OAuth 处理器中会返回 \`415\`，此前发送压缩请求体的部署若不挂载自定义解析器将会失败。\`EventStore\` 流 ID 已变更，会话的 GET 流不再命名为 \`\_GET\_stream\`；存储实现必须只重放所请求的流并原样返回其 ID，若复制了示例存储，需按存储顺序重放，否则消息可能重复。若会话与已存储事件在部署后仍然保留，客户端必须在升级或回滚后开启新会话，否则可能收不到通知。协议校验错误信息也变得更简短，可能不会列出所有无效项。

**「Action Required（建议操作/修复命令）」** To accept compressed request bodies, mount your own parser on an outer app, after the Host check. Update any custom \`EventStore\` implementation to replay only the requested stream, return the stream ID unchanged, and replay in stored order. After upgrading or rolling back, have clients start a new session when sessions and stored events persist across deploys. Review any code that depends on the previous \`\_GET\_stream\` name or on full protocol validation error listings. / 如需接受压缩请求体，请在 Host 检查之后于外层应用上挂载自己的解析器。更新自定义 \`EventStore\` 实现，使其只重放所请求的流、原样返回流 ID，并按存储顺序重放。升级或回滚后，若会话与已存储事件在部署间保留，请让客户端开启新会话。检查依赖旧 \`\_GET\_stream\` 名称或依赖完整协议校验错误列表的代码。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/1.32.3

**标签**: `#MCP`, `#Breaking-Change`, `#TypeScript-SDK`, `#EventStore`, `#OAuth`

---

<a id="item-ai-creator-5"></a>
### [MCP TypeScript SDK v2.6.0: Experimental Events, Tasks, Skills Extensions and attach\(\) Deprecation / MCP TypeScript SDK v2.6.0：实验性 Events、Tasks、Skills 扩展与 attach\(\) 弃用](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0) ⭐️ 6.5/10

rss · MCP TypeScript SDK Releases · 12月17日 19:00

**「Affected Component（受影响组件）」** The MCP TypeScript SDK v2.6.0 \(\`@modelcontextprotocol/server\`, \`@modelcontextprotocol/client\`, \`@modelcontextprotocol/core\`, and the Node middleware package\) adds experimental \`ext/events\`, \`ext/tasks\`, and \`ext/skills\` subpaths. The Events extension is served and used on protocol 2026-07-28 only; the Tasks extension serves its methods on 2026-07-28 only \(\`-32601\` on 2025-11-25\). / MCP TypeScript SDK v2.6.0（\`@modelcontextprotocol/server\`、\`@modelcontextprotocol/client\`、\`@modelcontextprotocol/core\` 及 Node 中间件包）新增实验性 \`ext/events\`、\`ext/tasks\` 与 \`ext/skills\` 子路径。Events 扩展仅在协议 2026-07-28 上提供和使用；Tasks 扩展也仅在 2026-07-28 上提供其方法（在 2025-11-25 上返回 \`-32601\`）。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisories or hard breaking changes are described in the release. The notable compatibility change is that clients now send \`Mcp-Name\` on \`events/poll\`, \`events/stream\`, \`events/subscribe\`, and \`events/unsubscribe\`, and \`createMcpHandler\` requires it on 2026-07-28 \(\`400\` / \`-32020\` when missing or not matching \`params.name\`\), whether or not the server serves Events; SDK clients up to 2.5.0 do not send it. \`SkillsExtension.attach\(server\)\` is deprecated in favor of \`extensions: \[skills\]\`, and with \`extensions\` the skills \`ResourceTemplate\` is registered first, so an overlapping user template&\#x27;s read callback and \`scopeChallenge\` do not run for those URIs. / 本次发布未描述安全公告或硬性破坏性变更。值得注意的兼容性变化是：客户端现在会在 \`events/poll\`、\`events/stream\`、\`events/subscribe\` 和 \`events/unsubscribe\` 上发送 \`Mcp-Name\`，且 \`createMcpHandler\` 在 2026-07-28 上要求该头（缺失或与 \`params.name\` 不匹配时返回 \`400\` / \`-32020\`），无论服务器是否提供 Events；2.5.0 及更早的 SDK 客户端不会发送它。\`SkillsExtension.attach\(server\)\` 已弃用，改用 \`extensions: \[skills\]\`；使用 \`extensions\` 时 skills 的 \`ResourceTemplate\` 会先注册，因此重叠的用户模板的读取回调和 \`scopeChallenge\` 不会对这些 URI 执行。

**「Action Required（建议操作/修复命令）」** If you serve the Events methods with your own handlers, upgrade clients before the server, since SDK clients up to 2.5.0 do not send \`Mcp-Name\`. Migrate from \`SkillsExtension.attach\(server\)\` to \`new McpServer\(info, \{ extensions: \[skills\] \}\)\`; if you have a \`ResourceTemplate\` overlapping \`skill://\` or your \`baseUri\`, wrap the extension and register it before \`skills.setup\(ctx\)\` to keep your template first. Treat the Events, Tasks, and Skills extension APIs as experimental and pin the SDK version if you depend on them. / 如果你用自己的处理器提供 Events 方法，请先升级客户端再升级服务器，因为 2.5.0 及更早的 SDK 客户端不会发送 \`Mcp-Name\`。从 \`SkillsExtension.attach\(server\)\` 迁移到 \`new McpServer\(info, \{ extensions: \[skills\] \}\)\`；如果你有与 \`skill://\` 或 \`baseUri\` 重叠的 \`ResourceTemplate\`，请包装该扩展并在 \`skills.setup\(ctx\)\` 之前注册，以保持你的模板优先。将 Events、Tasks 和 Skills 扩展 API 视为实验性，如依赖它们请固定 SDK 版本。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0

**标签**: `#MCP`, `#TypeScript-SDK`, `#New-Feature`, `#Deprecation`, `#Protocol-Update`

---

<a id="item-ai-creator-6"></a>
### [@modelcontextprotocol/express@2.0.3: Request Body Decompression Disabled / @modelcontextprotocol/express@2.0.3：禁用请求体解压](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fexpress%402.0.3) ⭐️ 6.5/10

rss · MCP TypeScript SDK Releases · 12月17日 18:51

**「Affected Component（受影响组件）」** The npm package @modelcontextprotocol/express at version 2.0.3, specifically the Express helper \(createMcpExpressApp\) and the OAuth handlers, which now configure body-parser with \`inflate: false\`. The release also updates the dependency @modelcontextprotocol/server to 2.6.0. / 受影响组件为 npm 包 @modelcontextprotocol/express 2.0.3 版本，具体涉及 Express 辅助函数（createMcpExpressApp）与 OAuth 处理器，它们现在以 \`inflate: false\` 配置 body-parser。该版本同时将依赖 @modelcontextprotocol/server 更新至 2.6.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This patch release disables request body decompression for consistency with other adapters, since SDK clients do not compress request bodies. Any request handled by these parsers that carries a \`Content-Encoding\` other than \`identity\` now receives HTTP 415; in \`createMcpExpressApp\` this applies to all JSON routes of the app. Existing deployments that send compressed JSON request bodies will break until they add a custom parser. / 该补丁版本为与其他适配器保持一致而禁用请求体解压，因为 SDK 客户端不会压缩请求体。凡由这些解析器处理且带有非 \`identity\` 的 \`Content-Encoding\` 的请求，现在都会返回 HTTP 415；在 \`createMcpExpressApp\` 中，这适用于应用的所有 JSON 路由。现有发送压缩 JSON 请求体的部署将因此失效，直到添加自定义解析器。

**「Action Required（建议操作/修复命令）」** If your clients send compressed JSON, either stop compressing request bodies or mount your own body parser for the affected route on an outer Express app, ahead of the MCP app, as documented in the release notes. Otherwise, review your deployment before upgrading to 2.0.3, since compressed requests will now return 415. / 若客户端发送压缩 JSON，请停止压缩请求体，或按发布说明在外层 Express 应用上、MCP 应用之前为受影响路由挂载自定义 body parser。否则请在升级至 2.0.3 前评估部署，因为压缩请求现在会返回 415。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fexpress%402.0.3 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fexpress%402.0.3

**标签**: `#MCP`, `#SDK`, `#Breaking-Change`, `#Express`, `#OAuth`

---

<a id="item-ai-creator-7"></a>
### [Claude Code v2.1.352: MCP Parameter-Level Permission Rules, Managed Plugin Redirects, Sandbox Localhost Controls / Claude Code v2.1.352：MCP 工具参数级权限规则、托管插件重定向与沙箱 localhost 端口控制](https://github.com/anthropics/claude-code/releases/tag/v2.1.352) ⭐️ 6.5/10

rss · Claude Code Releases · 12月17日 18:35

**「Affected Component（受影响组件）」** Claude Code CLI v2.1.352 \(release tag v2.1.352\), including its MCP tool permission handling, managed settings \(\`pluginRedirects\`\), sandbox network configuration \(\`sandbox.network.allowLocalPorts\`\), OpenTelemetry logging, and session/transcript storage. / Claude Code CLI v2.1.352（发布标签 v2.1.352），涉及 MCP 工具权限处理、托管设置（\`pluginRedirects\`）、沙箱网络配置（\`sandbox.network.allowLocalPorts\`）、OpenTelemetry 日志以及会话/转录存储。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** No security advisory or breaking change is indicated in the release notes. The release adds security-relevant controls: deny/ask rules scoped to a single MCP tool parameter \(e.g. \`mcp\_\_github\_\_create\_pull\_request\(repo:acme\*\)\`\), a \`pluginRedirects\` managed setting that moves users to a vetted marketplace copy while preserving enabled state and non-secret options, \`sandbox.network.allowLocalPorts\` to permit sandboxed macOS commands to reach specific localhost ports, and \`OTEL\_LOG\_TOOL\_NAMES\` to log MCP, skill and plugin names without tool inputs. It also fixes data-loss and regression issues, including worktree removal deleting files of a mounted disk or folder \(Linux/WSL\), \`claude purge\` deleting another project&\#x27;s sessions with a similar path, and Claude Desktop overwriting the signed-in account in \`~/.claude.json\`. / 发布说明未标明安全公告或破坏性变更。本次发布新增了与安全相关的控制项：可限定到单个 MCP 工具参数的 deny/ask 规则（如 \`mcp\_\_github\_\_create\_pull\_request\(repo:acme\*\)\`）、可将用户迁移到受管市场审核副本并保留启用状态与非敏感选项的 \`pluginRedirects\` 托管设置、允许 macOS 沙箱内命令连接指定 localhost 端口的 \`sandbox.network.allowLocalPorts\`，以及在不记录工具输入的前提下记录 MCP、skill 与插件名称的 \`OTEL\_LOG\_TOOL\_NAMES\`。同时修复了数据丢失与回归问题，包括移除 worktree 时删除挂载磁盘或文件夹中的文件（Linux/WSL）、\`claude purge\` 删除路径相似的另一项目会话，以及 Claude Desktop 覆盖 \`~/.claude.json\` 中已登录账号。

**「Action Required（建议操作/修复命令）」** Upgrade to v2.1.352 to obtain the fixes and new controls; the release notes do not specify an exact install command. After upgrading, review any new \`pluginRedirects\` managed setting and \`sandbox.network.allowLocalPorts\` allowlist before enabling them, and consider adding parameter-level deny/ask rules for sensitive MCP tools. If you rely on \`OTEL\_LOG\_TOOL\_NAMES\`, confirm your telemetry pipeline handles the \`skill\_activated\` and \`plugin\_loaded\` events. / 升级到 v2.1.352 以获取修复与新控制项；发布说明未给出具体安装命令。升级后，在启用前请审查新增的 \`pluginRedirects\` 托管设置与 \`sandbox.network.allowLocalPorts\` 允许列表，并考虑为敏感 MCP 工具添加参数级 deny/ask 规则。若使用 \`OTEL\_LOG\_TOOL\_NAMES\`，请确认遥测管道能处理 \`skill\_activated\` 与 \`plugin\_loaded\` 事件。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/anthropics/claude-code/releases/tag/v2.1.352 \| 原文公告链接：https://github.com/anthropics/claude-code/releases/tag/v2.1.352

**标签**: `#Claude-Code`, `#MCP`, `#New-Feature`, `#Security-Controls`, `#Bug-Fix`

---

<a id="item-ai-creator-8"></a>
### [OpenHands v1.55.0: Agent Session Keys, Device Pairing, Org Sharing, and Expanded Apps / OpenHands v1.55.0：Agent 会话密钥、设备配对、组织共享与扩展 Apps 能力](https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0) ⭐️ 6.5/10

rss · OpenHands Releases · 12月18日 02:59

**「Affected Component（受影响组件）」** OpenHands v1.55.0 \(released 2026-12-18\), including the bundled agent-server 1.71.1, automation 1.41.1, and extensions 0.46.0. / OpenHands v1.55.0（2026-12-18 发布），包含随附的 agent-server 1.71.1、automation 1.41.1 与 extensions 0.46.0。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The release notes list no security advisory, CVE, or breaking change. The notable capability additions are: agents holding the session key can drive DigitalOcean sessions \(\#18707\); another device can be paired via a one-time link or QR code \(\#18711\); conversations can be shared with the org from the conversation list menu and opened inside the app shell \(\#20636, \#20637\); and Apps can add panels and start, follow, and message conversations \(\#20287\), with Apps storage on local and cloud \(\#20502\). These expand agent control and sharing surfaces, so review session-key handling, one-time pairing links, and org-wide conversation visibility before enabling them. / 发布说明未列出安全公告、CVE 或破坏性变更。值得关注的新增能力包括：持有会话密钥的 Agent 可驱动 DigitalOcean 会话（\#18707）；可通过一次性链接或二维码配对另一台设备（\#18711）；可从会话列表菜单将对话共享给组织并在应用外壳内打开（\#20636、\#20637）；Apps 可添加面板并启动、跟随和向对话发送消息（\#20287），且 Apps 在本地与云端具备存储（\#20502）。这些能力扩大了 Agent 控制与共享面，启用前应审查会话密钥处理、一次性配对链接及组织级对话可见性。

**「Action Required（建议操作/修复命令）」** No upgrade command or patch is specified in the source. Safest verified mitigation: review the release notes and the linked PRs \(\#18707, \#18711, \#20636, \#20637, \#20287, \#20502\) before adopting v1.55.0; restrict who can obtain session keys and one-time pairing links, and confirm org conversation sharing scope matches your data-handling policy. / 原文未给出升级命令或补丁。最稳妥的已验证缓解措施：在采用 v1.55.0 前审阅发布说明及相关 PR（\#18707、\#18711、\#20636、\#20637、\#20287、\#20502）；限制可获取会话密钥与一次性配对链接的人员范围，并确认组织对话共享范围符合你的数据处理策略。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0 \| 原文公告链接：https://github.com/OpenHands/OpenHands/releases/tag/v1.55.0

**标签**: `#OpenHands`, `#New-Feature`, `#Agent-Capability`, `#Release`

---

<a id="item-ai-creator-9"></a>
### [@modelcontextprotocol/server-legacy@2.6.0: Express/OAuth Body Decompression Disabled / @modelcontextprotocol/server-legacy@2.6.0：Express/OAuth 请求体解压被禁用](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fserver-legacy%402.6.0) ⭐️ 6.0/10

rss · MCP TypeScript SDK Releases · 12月17日 18:50

**「Affected Component（受影响组件）」** Package: @modelcontextprotocol/server-legacy@2.6.0 \(MCP TypeScript SDK legacy server\), which updates its dependency @modelcontextprotocol/core to 2.6.0. The change affects the Express helper \(createMcpExpressApp\) and OAuth handlers that use body-parser. / 受影响组件：@modelcontextprotocol/server-legacy@2.6.0（MCP TypeScript SDK 旧版服务端），该版本将依赖 @modelcontextprotocol/core 更新至 2.6.0。此次变更影响使用 body-parser 的 Express 辅助函数（createMcpExpressApp）以及 OAuth 处理器。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** The Express helper and OAuth handlers previously used body-parser&\#x27;s default behavior, which decompresses request bodies; this release sets inflate: false for consistency with SDK clients and other adapters that do not compress or decompress bodies. As a result, any request handled by these parsers with a Content-Encoding other than identity now receives HTTP 415, and in createMcpExpressApp this applies to all JSON routes of the app. This is a behavioral breaking change rather than a reported vulnerability; no CVE is identified in the source. / Express 辅助函数与 OAuth 处理器此前使用 body-parser 的默认行为，会对请求体进行解压；本版本为与不压缩/不解压请求体的 SDK 客户端及其他适配器保持一致，将 inflate 设为 false。因此，这些解析器处理的、Content-Encoding 不为 identity 的请求现在会返回 HTTP 415，且在 createMcpExpressApp 中该行为适用于应用的所有 JSON 路由。这属于行为层面的破坏性变更，而非已报告的安全漏洞；原文未给出 CVE 编号。

**「Action Required（建议操作/修复命令）」** If your clients send compressed JSON \(Content-Encoding other than identity\), either stop compressing request bodies or mount your own body parser for the affected route on an outer Express app, ahead of the SDK&\#x27;s app, as described in the release notes. Otherwise, verify that clients send uncompressed JSON to avoid 415 responses. No exact CLI command is provided in the source. / 若客户端发送压缩 JSON（Content-Encoding 不为 identity），请停止压缩请求体，或按发布说明在外层 Express 应用上、SDK 应用之前为受影响路由挂载自定义 body parser。否则请确认客户端发送未压缩 JSON，以避免 415 响应。原文未提供具体 CLI 命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fserver-legacy%402.6.0 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fserver-legacy%402.6.0

**标签**: `#MCP`, `#SDK`, `#Breaking-Change`, `#Express`, `#OAuth`

---

<a id="item-ai-creator-10"></a>
### [Whiteboard \(YC W26\): Cloud Code Review with MCP/CLI Agent Evidence / Whiteboard（YC W26）：支持 MCP/CLI 代理证据的云端代码审查](https://whiteboard.build/) ⭐️ 5.5/10

hackernews · sidharthkmenon · 12月17日 19:35 · [社区讨论](https://news.ycombinator.com/item?id=50941287)

**「Affected Component（受影响组件）」** Whiteboard \(YC W26\), a cloud-hosted, multiplayer code-review tool that converts pull requests into interactive RFCs. It exposes a CLI and an MCP path for agents to push traces and verification evidence alongside code, plus a hosted agent for generating interactive PR walkthroughs. No version numbers or release identifiers are stated in the source. / Whiteboard（YC W26）是一款云端多人协作代码审查工具，可将 Pull Request 转换为交互式 RFC。它提供 CLI 与 MCP 路径，供代理在提交代码的同时推送执行轨迹与验证证据，并提供托管代理用于生成交互式 PR 讲解。原文未给出具体版本号或发布标识。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a third-party product launch, not a security advisory: the source reports no CVE, no breaking change, and no benchmark data. The stated design rules require agents to link diagrams and animations to underlying code and to link claims about requirements or design decisions to evidence sources such as session instructions; however, the source does not describe any independent validation that these citations are accurate. A community commenter \(ericpruitt\) explicitly asks whether a decision model or judge LLM verifies that citations match generated content, and the source provides no answer. / 这是第三方产品发布，并非安全公告：原文未报告 CVE、破坏性变更或基准测试数据。其声明的设计规则要求代理将图表与动画链接到对应代码，并将关于需求或设计决策的论断链接到证据来源（如会话中的指令）；但原文未说明是否存在独立校验来确认这些引用准确。社区评论者 ericpruitt 明确询问是否有决策模型或裁判 LLM 验证引用与生成内容是否一致，原文未给出答复。

**「Action Required（建议操作/修复命令）」** No upgrade, pinning, or mitigation command is provided in the source. The source states that Whiteboard supports authentication via a GitHub App or via an individual token, and that sign-in is through GitHub. Teams evaluating the MCP/CLI path should treat agent-pushed traces and evidence as unverified until citation accuracy is independently checked, and should choose the GitHub App or token auth model deliberately. Onboarding starts at https://whiteboard.build or the quickstart at https://docs.whiteboard.build/quick-start. / 原文未提供升级、版本固定或缓解命令。原文说明 Whiteboard 支持通过 GitHub App 或独立令牌进行认证，登录通过 GitHub 完成。评估其 MCP/CLI 路径的团队在引用准确性得到独立核验前，应将代理推送的轨迹与证据视为未验证内容，并审慎选择 GitHub App 或令牌认证方式。上手入口为 https://whiteboard.build 或快速开始文档 https://docs.whiteboard.build/quick-start。

**「Source（原文链接）」** Original Source / 原文链接：https://whiteboard.build/ \| Hacker News discussion / Hacker News 讨论：https://news.ycombinator.com/item?id=49833867 \| Quickstart / 快速开始：https://docs.whiteboard.build/quick-start

**标签**: `#MCP`, `#AI-Agents`, `#Code-Review`, `#New-Feature`, `#DevTools`

---

<a id="item-ai-creator-11"></a>
### [@modelcontextprotocol/node 2.1.3: MCP Transport Reliability Fixes / @modelcontextprotocol/node 2.1.3：MCP 传输层可靠性修复](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.1.3) ⭐️ 5.5/10

rss · MCP TypeScript SDK Releases · 12月17日 18:50

**「Affected Component（受影响组件）」** @modelcontextprotocol/node version 2.1.3 \(patch release of the MCP TypeScript SDK Node transport package\), which also updates the dependency @modelcontextprotocol/server to 2.6.0. The fixes affect \`toNodeHandler\` and \`toWebRequest\`, including \`WebStandardStreamableHTTPServerTransport\` behavior. / @modelcontextprotocol/node 2.1.3（MCP TypeScript SDK 的 Node 传输包补丁版本），同时将依赖 @modelcontextprotocol/server 更新至 2.6.0。修复涉及 \`toNodeHandler\` 与 \`toWebRequest\`，包括 \`WebStandardStreamableHTTPServerTransport\` 的行为。

**「Breaking Change / Security Risk（破坏性变动/安全风险）」** This is a reliability patch, not a security vulnerability or a breaking change. \`toNodeHandler\` no longer treats a client that disconnects before its request body is read as a server failure: it does not call \`onerror\` and returns status \`499\` instead of \`500\`. \`toWebRequest\` \(and therefore \`toNodeHandler\`\) now passes an \`events/stream\` request, identified by its \`Mcp-Method\` header, through with its body as a stream; such a \`Request\` cannot replay its body on a 307 or 308 redirect and gets no default \`text/plain;charset=UTF-8\` \`Content-Type\`, while every other request is unchanged. \`toNodeHandler\` now cancels a session&\#x27;s response stream as soon as the client disconnects, preventing a reconnecting client from receiving \`409\` and missing notifications; a dropped POST stream is also noticed immediately, and a \`WebStandardStreamableHTTPServerTransport\` without an \`eventStore\` reports the undeliverable response to \`onerror\`. / 这是可靠性补丁，并非安全漏洞或破坏性变更。\`toNodeHandler\` 不再将请求体读取前断开的客户端视为服务器故障：不调用 \`onerror\`，并返回状态 \`499\` 而非 \`500\`。\`toWebRequest\`（以及 \`toNodeHandler\`）现在会依据 \`Mcp-Method\` 头将 \`events/stream\` 请求以流式请求体透传；此类 \`Request\` 在 307 或 308 重定向时无法重放请求体，且缺少 \`Content-Type\` 时不会获得默认的 \`text/plain;charset=UTF-8\`，其他请求行为不变。\`toNodeHandler\` 现在会在客户端断开时立即取消会话响应流，避免重连客户端收到 \`409\` 并漏收通知；被丢弃的 POST 流也会被立即感知，未配置 \`eventStore\` 的 \`WebStandardStreamableHTTPServerTransport\` 会将无法投递的响应上报给 \`onerror\`。

**「Action Required（建议操作/修复命令）」** Upgrade to @modelcontextprotocol/node 2.1.3 to pick up the disconnect, streaming, and session cancellation fixes; the release also pulls in @modelcontextprotocol/server 2.6.0. If you rely on \`events/stream\` requests through \`toWebRequest\`/\`toNodeHandler\`, review any 307/308 redirect handling and \`Content-Type\` assumptions, since those requests are now streamed and cannot replay their body. No exact install command is provided in the source. / 升级至 @modelcontextprotocol/node 2.1.3 以获取断连处理、流式传输与会话取消修复；该版本同时引入 @modelcontextprotocol/server 2.6.0。若通过 \`toWebRequest\`/\`toNodeHandler\` 使用 \`events/stream\` 请求，请检查 307/308 重定向处理与 \`Content-Type\` 相关假设，因为此类请求现为流式且无法重放请求体。原文未提供具体安装命令。

**「Source（原文链接）」** Original Release / Advisory: https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.1.3 \| 原文公告链接：https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.1.3

**标签**: `#MCP`, `#TypeScript-SDK`, `#Reliability`, `#Bug-Fix`, `#Streaming`

---


---

## Isolated Deployment & AI Security Gateway / 隔离部署与安全网关推荐

> **[Recommended / 推荐位预留]** Running AI Agents or third-party MCP servers in production? Isolate execution inside dedicated sandboxes/containers and enforce an AI Security Gateway for secret isolation, prompt-injection filtering, and outbound tool auditing. *(Sponsor / affiliate link slot reserved)*
>
> 在生产环境运行 AI Agent 或第三方 MCP Server 时，建议将运行时隔离在独立沙箱或容器中，并接入具备凭证隔离、提示词注入拦截与出站审计能力的 AI 安全网关。*（后续推广链接预留位）*