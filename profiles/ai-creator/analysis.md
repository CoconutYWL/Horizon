# Evaluation Goal / 评估目标

Evaluate whether an item represents a high-risk security vulnerability or a concrete breaking change in the AI Agent and Model Context Protocol (MCP) ecosystem that engineering teams must act on immediately.

Strict filtering rule: Items scored below 7.0 will be strictly discarded. Score routine updates, minor bug fixes, doc typos, and general tech news below 7.

# Scoring Rubric (0-10) / 评分标准

- **9-10: Critical Security Vulnerability or Severe Breaking Change (严重漏洞 / 重大破坏性更新)**
  - Confirmed CVE with high/critical severity (RCE, sandbox escape, arbitrary file read/write, credential/token exposure, malicious MCP server/supply-chain compromise).
  - High-impact breaking change in core MCP SDKs, Claude Code, LangGraph, LlamaIndex, n8n, OpenHands, or crewAI that breaks existing production deployments, auth flows, or tool schemas without backward compatibility.
- **7-8: High-Risk Security Issue or Notable Breaking Change (高危安全风险 / 明确破坏性变更)**
  - Medium-to-high security advisory, prompt-injection exploit vector with real privilege escalation, or dangerous default configuration change.
  - Concrete breaking change, deprecated CLI flag/parameter removal, or dependency conflict requiring version pinning or code/config migration.
- **4-6: Routine Update / Low Impact (常规更新，严格低于 7 分以便过滤)**
  - Ordinary bug fixes, performance improvements, minor new features, non-breaking additions, or general ecosystem discussions without actionable vulnerability or breaking-change details.
- **0-3: Noise (噪音，严格过滤)**
  - Documentation typos, dependency bump chatter without breakage, routine marketing news, unverified rumors, or off-topic posts.

# Evaluation Rules / 评估要求

Base the score strictly on concrete evidence in the release notes, security advisory, or discussion (CVE IDs, GHSA IDs, affected versions, removed flags/APIs, migration notes). Do not inflate scores for minor releases or general news. Provide 3-5 concise tags (e.g. `MCP`, `CVE`, `Breaking-Change`, `Sandbox-Escape`, `LangGraph`).
