# BDD, ADR, PRD, WTF: Capturing Decisions for Humans and AI Alike — Michal Cichra, Safe Intelligence
- id: 504PvfXou5Y · url: https://www.youtube.com/watch?v=504PvfXou5Y · date: unknown (not in meta) · minutes: 13
- speaker / org: Michal Cichra, Safe Intelligence
- substance: 4
- lessons: 25, 53
## Gist
Both people and agents forget why things are the way they are (people leave, agents compact). Write down the decision (ADR), the reason and journey of a feature (PRD) and the behaviour in readable executable scenarios (BDD), then enforce them in a loop of hooks, CI and linters that point the agent back to the document.
## Ideas the course can use
- The monkeys-and-ladder story: a rule survives after everyone who knew its reason has gone. People forget, agents compact; both need the reason written down. (→ lesson 53)
- A decision record states why, and how it is enforced. The check fails with a message that links to the record, so the agent reads the reason and fixes it. (→ lesson 25, 53)
- A short requirements note: why, the problem, the goal, the user journey. "Also for you six weeks from now." (→ lesson 25)
- Spec-driven work leaves a loop open: a markdown spec says how it should work, but nothing proves the product does. Readable executable scenarios close it; "harder than reading AI code is reading AI tests". (→ lesson 25, link to 26)
- Same checks as git hooks and in CI, so an agent that skips them is caught. Style arguments leave review; humans talk about high-level concepts. (→ lesson 25)
- Prevent a defect class by structure, not by finding it each time: layers and import limits make N+1 queries impossible; the end-to-end suite may not import the database. (→ lesson 25)
- One loop, different focus: skills switch the loop for product, UI, back end. UI loop skips checks to iterate fast. (→ NEW: one loop, several focus modes)
- Design system as shared language: define a primary button, a rule (only one per page), then enforce it. (→ lesson 25)
## Evidence and numbers
- "in my sessions there 20-50 context compacts and it's okay" because the important things survive and are looked up again [00:11:22] (fact candidate: one practitioner's report, not a benchmark)
- "another like 50 ADRs that define architecture of the product" [00:02:18]
## Against the course
- none found. He is calm about context compaction, which nuances any lesson that says compaction loses rules: it holds only if rules live in files and are re-found.
## Usable material
- DIAGNOSIS: team keeps rejecting a flow nobody can explain; the reason was never written down (the monkeys). Find where the knowledge was lost.
- Non-code: a campaign brand rule ("one primary call to action per page") checked automatically.
- Explanation prompt: why should a failed check link to the decision record?
- Note: he launched a product for testing agents; pitch is light.
