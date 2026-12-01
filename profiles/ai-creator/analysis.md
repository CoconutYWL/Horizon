# Evaluation Goal / 评估目标

Evaluate whether an item is a high-risk security vulnerability, a concrete breaking change, or a notable capability release in the AI Agent and Model Context Protocol (MCP) ecosystem that engineering teams should know about.

Filtering rule: Items scored below 5.5 are discarded. In addition to high-risk security vulnerabilities and breaking changes, important new feature releases, notable SDK/protocol updates, and meaningful performance optimizations are allowed to pass. Compute the score on a 10-point scale and assign the final numeric score as a decimal where appropriate (e.g. 5.5, 6.5, 7.5).

# Scoring Rubric (0-10) / 评分标准

- **9-10: Critical Security Vulnerability or Severe Breaking Change (严重漏洞 / 重大破坏性更新)**
  - Confirmed CVE with high/critical severity (RCE, sandbox escape, arbitrary file read/write, credential/token exposure, malicious MCP server/supply-chain compromise).
  - High-impact breaking change in core MCP SDKs, Claude Code, LangGraph, LlamaIndex, n8n, OpenHands, or crewAI that breaks existing production deployments, auth flows, or tool schemas without backward compatibility.
- **7-8.9: High-Risk Security Issue or Notable Breaking Change (高危安全风险 / 明确破坏性变更)**
  - Medium-to-high security advisory, prompt-injection exploit vector with real privilege escalation, or dangerous default configuration change.
  - Concrete breaking change, deprecated CLI flag/parameter removal, or dependency conflict requiring version pinning or code/config migration.
- **5.5-6.9: Important Release / Notable Update (重要发布 / 值得关注更新 — 达到 5.5 即可入选)**
  - Significant new feature or capability release with real engineering impact (new tool/agent capability, new integration, major SDK/protocol update, notable API addition).
  - Meaningful performance, reliability, or scalability optimization with measurable or clearly described benefit, or a notable non-breaking architecture change.
  - Notable ecosystem change worth tracking even without an actionable vulnerability or breaking change.
- **4-5.4: Minor Routine Update (次要日常更新，低于 5.5 过滤)**
  - Ordinary bug fixes, trivial documentation tweaks, minor non-breaking additions, or general ecosystem discussions without notable engineering impact.
- **0-3: Noise (噪音，严格过滤)**
  - Documentation typos, dependency bump chatter without breakage, routine marketing news, unverified rumors, or off-topic posts.

# Evaluation Rules / 评估要求

Base the score strictly on concrete evidence in the release notes, security advisory, or discussion (CVE IDs, GHSA IDs, affected versions, removed flags/APIs, migration notes, new features, benchmarks). Do not inflate scores for trivial releases, but do not under-score a substantial feature release, protocol/SDK update, or performance improvement that engineering teams would want to know about. Provide 3-5 concise tags (e.g. `MCP`, `CVE`, `Breaking-Change`, `New-Feature`, `Performance`, `LangGraph`).
