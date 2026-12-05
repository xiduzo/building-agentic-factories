# Vibe Coding with Confidence — Itamar Friedman, Qodo
- id: n991Yxo1aOI · url: https://www.youtube.com/watch?v=n991Yxo1aOI · date: unknown (meta has none) · minutes: 20
- speaker / org: Itamar Friedman, CEO, Qodo
- substance: 2
- lessons: 26 (also 30)
## Gist
Mostly a product talk for a command-line agent tool. The general point: fast generation ("vibe coding") fits new, simple work; for heavy software you need context, written best practices, and strong review and testing that cover the whole cycle, not only the writing step. Rambling delivery; little evidence.
## Ideas the course can use
- Generation is the tip of the iceberg: maintenance, testing, review, bug fixing and refactoring make up the rest of heavy-duty work. (→ lesson 26)
- Review and testing should be "the red team", an opposing role, not a side feature of the writing tool. (→ lesson 30)
- Shift checks left: give suggestions and best practices while writing, not after the push. Best practices are collected over time from past reviews and fed back as context. (→ lesson 25, 26)
- Collapse the plan, code, test, review steps: agents or workflows that talk to each other, instead of separate tools per step. (→ NEW: whole-cycle view rather than point tools)
- A user-defined agent can carry success or failure criteria (for example, did coverage rise) so a run ends with a verdict. (→ lesson 26)
- Pipe the output of one agent into the next: code, then a test-coverage agent, then a review agent. (→ lesson 43 or factory wiring)
## Evidence and numbers
- Asked the room who uses agent-to-agent protocols: "no one is using it", one person afterwards [00:17:53] (fact candidate: low adoption at that event, informal show of hands; date-bound)
- Reports that a well-known developer rethought "vibe coding" toward "code I actually and professionally care about" [00:10:06] (secondhand claim; not a fact to use)
- Quote of someone saying coding tools are "so much less useful on existing large code bases" [00:11:31 approx] (secondhand opinion)
## Against the course
- None found; claims on the CLI as "the future interface" are product opinion.
## Usable material
- Prediction: for greenfield simple work versus an old large codebase, where does generation-only help most?
- Diagnosis: fast first draft ships; review happens only after push with no company rules in context. First error is the missing standards at writing time.
