# Claude Code & the evolution of agentic coding — Boris Cherny, Anthropic
- id: Lue8K2jqfKk · url: https://www.youtube.com/watch?v=Lue8K2jqfKk · date: unknown (2025) · minutes: 18
- speaker / org: Boris Cherny, creator of Claude Code, Anthropic
- substance: 2
- lessons: 6, 23, 34
## Gist
A history of programming UX, then the claim that the model improves exponentially while product lags, so Claude Code is deliberately minimal and unopinionated. The tips at the end are practical: plan first, write tests first, give the agent a target to iterate against, and give it context files. Dated early-2025 product talk.
## Ideas the course can use
- Plan before code: have the agent explore and propose a plan for your approval; plan mode makes the agent plan and wait. (→ 23)
- Give the agent a target to iterate on (a test, a screenshot, a camera on a 3D printer): the first try is fine, the second or third is good. (→ 6, → 34)
- Test-first with an agent: write tests that fail, commit, then write code and commit. (→ 23)
- Thinking helps most when context is already loaded; thinking up front wastes tokens. (→ NEW or → 11)
- Teach tools by documentation: run the tool's help, put what you learn in an instruction file. (→ 12, → 9)
- Instruction files at root, in subfolders (loaded on demand) and in the home folder. (→ 12)
- Parallel agents: several checkouts or work trees; to coordinate, have them write to a markdown file. (→ NEW: parallel agents)
- Bitter lesson: the more general model wins. (→ 6, thin harness)
## Evidence and numbers
- Onboarding "from like two or three weeks to like two days maybe" [00:12:27] (speaker estimate; fact candidate only with a source)
- Little else is measurable; mostly product description.
## Against the course
- Minimal tooling stance ("we're building the bare minimum", [00:01:18]) is vendor-specific; no conflict with a lesson found.
## Usable material
- Explanation prompt: why does a failing test written first help an agent?
- Non-code: "give it something to check against" applies to a report with a style checklist or a spreadsheet with a control total.
