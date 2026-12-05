# How to Get Your Org to Adopt Coding Agents (Without Shipping Garbage) — Eyal Blum, Figma
- id: 5Bn0xro2ol8 · url: https://www.youtube.com/watch?v=5Bn0xro2ol8 · date: unknown · minutes: 18
- speaker / org: Eyal Blum, software engineer, Figma
- substance: 4 (first-hand adoption lessons: verification first, plans, scarce attention, skeptics as a roadmap)
- lessons: 53, 48, 49, 42
## Gist
Adoption goes in three acts: quick wins, then failure on bigger work that breaks trust, then the real skill of guardrails and context. The engineers slowest to adopt are the best ones, because they hold unwritten context together by hand and see every failure first. Treat their complaints as the ordered list of where verification is missing. Invest in verification, write the plan carefully, and label what AI wrote.
## Ideas the course can use
- Three acts of adoption: easy win, big failure, learn guardrails. Teams sit in different acts at once and must coexist. (→ 53)
- The best engineers hold "mental duct tape" and unwritten context; they become bottlenecks and resist. Their objections are the roadmap for safe agents. (→ 53, people who can explain)
- Verification is the best investment: move every check you can from human to machine; when an agent finds a useful check, encode it as a deterministic flow, cheaper and repeatable. (→ 48, 26)
- Test first (red, green): write the test, then let the agent aim at it; tests written after the code fit the code to itself. (→ 44)
- Pyramid of checks: lint, compiler, unit tests at the base; agent review against written standards in the middle; human review at the top for "is this the right thing to build". (→ 49)
- Plan, not prompt: a plan has the "why" at the top (prevents drift), phases small enough for one sitting of review ("need a coffee before I read this" means too big), and a gate per phase so later phases do not rest on an unchecked one. (→ 42)
- Attention is scarce: mark what a person wrote and what AI wrote; PR description starts with a hand-written part. Documents have grown 3-4 times longer and say the same. (→ 48, 53)
- Lower the entry cost: tag an agent in a Slack thread and let it close the loop. (→ 53)
- Loss of agency and craft joy cause burnout; writing a detailed plan gives the craft back. (→ 53)
## Evidence and numbers
- "six weeks of coding work ... only took 1 week, so that's where I got the 5x speed up" including the review cycle; about 20 pull requests, none bigger than about 100 lines [00:11:28] (one person's anecdote after a week of planning and another week aligning with three teams).
- Design docs and messages "three or four times as long" with two or three times as many emails [00:04:15] (his observation).
## Against the course
- Nuance: the 5x figure leaves out the plan week and the alignment week; compare lesson 47 (cost per accepted result) so do not quote 5x alone.
- Writing "a week-long plan" shows the human stays upstream; it supports lesson 42.
## Usable material
- Failure story for lesson 53 or 48: he sent senior engineers an analysis written by AI without saying which part was his. They were upset by the "sloppy" text. Fix: label the writer. Fits a diagnosis where the clue is a missing writer label on the record.
- Failure story: a plan with five stages where stage one was written but not validated and the rest rest on it (diagnosis: first wrong step is the missing gate).
- Non-code: a campaign brief with a hand-written "why" at the top and AI draft below.
