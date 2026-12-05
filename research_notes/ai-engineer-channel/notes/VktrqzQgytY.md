# CI/CD Is Dead, Agents Need Continuous Compute and Computers
- id: VktrqzQgytY · url: https://www.youtube.com/watch?v=VktrqzQgytY · date: unknown · minutes: 19
- speaker / org: Hugo Santos (Namespace) and Madison Faulkner (NEA, investor)
- substance: 3 (a clear picture of the change from PR flow to agent loops; infrastructure pitch)
- lessons: 44, 45
## Gist
Pull requests and CI assume a human who sends one or two changes a week. With agents, change is cheap and constant, so checks move inside the agent loop, human approval moves to the end and looks at intent and result instead of code, and merging becomes a serial bottleneck like a locked database. They argue for fast, stateful, cached compute.
## Ideas the course can use
- The PR is a unit of work built for human review and delayed feedback [00:08:42]. When agents work, checking each iteration replaces a separate CI phase. (→ 44)
- Their flow: intent and plan (spec), a loop with a known start commit, internal checks, then external checks by other agents (security, API conformance), then a pre-merge queue, then human approval. (→ 44, 40)
- The human reviews "not the code, but that this was the intent and this was the result", maybe a video of the feature working, grouped across many changes [~00:14:30]. (→ 48)
- Merging as a serial ledger: time to lock matters; machines make the lock short, so time to merge matters more [00:09:32]. (→ 40)
- State matters: starting fresh each time delays the loop; keep the environment and cache warm. (→ 45)
- Invariants still hold, but are checked continuously: start from a known commit, no unvetted code. (→ 44)
## Evidence and numbers
- "our volume of what we would call PRs from the past is four times as big as before" [00:15:07] (one team's claim; fact candidate for review load).
- "you cannot go and spend 15 minutes running your tests or 45 minutes" inside the loop [00:12:22] (opinion on speed).
- Speculation: agents may work from several start commits at once ("the multiverse") [00:15:20]; resource use "will blow up".
## Against the course
- Lesson 48 (review is the bottleneck) fits. Lesson 40 queue: they say a queue is needed because parallel changes touch the same code; consistent. They say "there are no PRs", which may clash with lessons that use the PR as the handover; note it as one view.
## Usable material
- PREDICTION (lever): raise agent count while merge time stays fixed; where does the queue grow? Goal: keep wait under a limit.
- Explanation prompt: why must checks inside the loop be fast, and what do they give up if they are slow?
- Non-code: a legal team where many drafts edit one contract; a pre-merge queue is the editor who reconciles them.
