# Designing CLIs for Agents, Not Humans - Pedro Lopez, Airbyte
- id: 3wj6sgbi1YA · url: https://www.youtube.com/watch?v=3wj6sgbi1YA · date: unknown (meta has no publish date) · minutes: 18
- speaker / org: Pedro Lopez, software engineer, Airbyte
- substance: 3
- lessons: 9

## Gist
A practical report from building both an MCP server and a CLI over one data platform. Both are thin interfaces on shared APIs. Each fits a different user, and each needs design for an agent reader, not a human one.

## Ideas the course can use
- Thin interfaces: tool surfaces only present a command and format the result; the platform holds the logic, and an API spec is the source of truth so surfaces stay current [00:03:31]. (→ lesson 9)
- Keep the tool count small. Instead of one tool per entity and action, two tools: describe (get the schema) and execute (read, write, delete), with progressive discovery; less text in tool descriptions helps performance [00:05:50]. (→ lesson 9, the "two dozen tools" setup)
- Take JSON in, return JSON out: agents build structured input more directly than many flags, and JSON output can be trimmed with pipes [00:11:30]. (→ lesson 9)
- Consistency: noun-verb everywhere (connectors list, workspace list) so an agent finds the right way without reading docs [00:12:42]. (→ lesson 9)
- If agents repeat the same mistake, treat it as a contract fault and make the right way the obvious way [00:13:23]. (→ lesson 9 diagnosis: a tool misuse is a design fault)
- Ship a skill with the CLI, so an agent can discover the tool; split the skill into a main file and references to save context [00:13:50]. (→ NEW: discovery of tools, or lesson 9)
- No interactive prompts: a CLI that waits for typing leaves the agent stuck; set credentials by flags, environment variables or config, out of band [00:15:26]. (→ lesson 9)
- Credentials must not reach the model: authenticate third-party services without exposing credentials to the agent [~00:02:10]. (→ NEW: secrets and the agent boundary)

## Evidence and numbers
- "our platform changes like over 10 times a day" [00:03:31] (vendor claim; fact candidate only if cited as an example).
- "Claude has a 2 kilobyte limit on server and tool call descriptions" [00:16:18] (provider limit, ages fast; do not use without a source).
- MCP client support for spec features varies (URL-mode elicitation unsupported in one desktop client) (ages fast).

## Against the course
- None found. It supports lesson 9. Nuance: it says a CLI with no call limits can let an agent "spin" in loops, while MCP limits (run time) block long tasks.

## Usable material
- Diagnosis: an agent calls the wrong command again and again; first fault is the unclear command contract, not the model.
- Diagnosis: a CLI asks for a prompt; the agent hangs.
- Non-code example: a cross-system question (paying customers with open support tickets) answered by joining two sources.
- Prediction: 40 per-entity tools versus describe plus execute; which makes fewer wrong picks?
- Pitch parts (MCP for non-technical users, CLI for long output and files) are product-specific.
