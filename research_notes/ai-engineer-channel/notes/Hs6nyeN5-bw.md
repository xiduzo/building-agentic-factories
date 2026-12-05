# Fighting Slop
- id: Hs6nyeN5-bw · url: https://www.youtube.com/watch?v=Hs6nyeN5-bw · date: n/a · minutes: 24
- speaker / org: Ankit Jain, Aviator (sells a tool for this; says so)
- substance: 5
- lessons: 48, 30 (also 25, 29, 49, 53)
## Gist
A nine-engineer team went from about 100 to about 400 merged pull requests a week and stopped reading diffs. Review is split into parts: agents argue before the pull request, intent and decisions are captured, repeated comments become rules, a plan proves behaviour with evidence, and people debate decisions and own the rules. Humans review intent, evidence and decisions, not lines.
## Ideas the course can use
- Three failed attempts first: an AI reviewer (mostly nice-to-have), spec-only (specs went stale and drift went unflagged), a self-review skill (better, still reading diffs). (→ lesson 30, 25)
- Review is for shared understanding, not only bug finding; humans still need a mental model. (→ lesson 48, 29)
- Two kinds of comment: quality (correct, standards) and decisions (opinion, trade-off). Automating all review loses the decisions. (→ lesson 48)
- Author agent and reviewer agent with opposed goals; write down what they disagree on, including accepted risks and follow-ups. (→ lesson 30)
- Every repeated review comment is a guardrail not yet written: mine old comments into rules, each with scope, verified-by, provenance and an owner (no owner, rule rots). (→ lesson 49)
- Run a rule as a model check and as a script in shadow mode, then promote the script. (→ lesson 49, 24)
- Own the rules that check the code, not the code line by line; "context debt" if people lose understanding. (→ lesson 53)
- Replace spec with intent plus acceptance criteria; a broken spec you do not fix is waterfall. (→ lesson 25)
- Evidence (screenshots, requests, traces) also serves auditors. (→ lesson 53)
## Evidence and numbers
- "About 100 PRs per week ... now about 400", nine engineers [00:01:06].
- A 2013 study: 44% say review is to find bugs; only 14% of comments were bugs [00:04:01]. Past 400 lines review quality drops (a 2006 study) [00:04:59]. Median agent PR over 600 lines.
- One scan: 200 candidate comments gave "64 rules"; 19 became deterministic [00:11:56, 00:13:42].
- Median time to merge "3.4 hours" from "2.1 days"; reverts and review threads fell [00:19:57]. Own team data, no control.
- First 90 days are hardest: month one is double work [00:21:40].
## Against the course
- Lesson 25 may present a spec as the review target; he found specs drift. Add the "keep it fixed or it is waterfall" caveat.
- Keeps humans in the loop by design ("do not completely remove"), unlike dark-factory framing.
## Usable material
- DIAGNOSIS: spec-driven team, code drifts from stale spec; first fault is the unmaintained spec, clue is nobody flagged drift.
- Prediction: "pull requests quadruple, reviewers same: what happens to merge time?"
- Explanation prompt: why is "every repeated comment is a guardrail not yet written"?
- Non-code: a campaign team turns repeated editor notes into a brand-rule checklist with an owner.
