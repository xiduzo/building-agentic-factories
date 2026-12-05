# How Coding Agents change Software Development Forever - Hailong Zhang
- id: EUHx5ooJHuQ · url: https://www.youtube.com/watch?v=EUHx5ooJHuQ · date: unknown · minutes: 9
- speaker / org: Hailong Zhang, Gru.ai (unit-test agent)
- substance: 2 (one agent in production with an acceptance rate; short)
- lessons: 53
## Gist
He separates synchronous helpers (inside the editor, work as you type) from asynchronous agents (a bot in the workflow that takes a trigger, finishes alone and submits a pull request). His unit-test agent opens a pull request for each code change, and humans review it. Building one means: a concrete problem, an evaluation set and harness, then context, then a shared runtime.
## Ideas the course can use
- Two ways to work with an agent: beside you as you type, or as a bot that takes a trigger and returns a deliverable. The second needs review at the end. (→ 53, factory entry points)
- A good agent problem is concrete: "unit tests" is one, "software engineering" is not. (→ 42, 51)
- Build the evaluation data set and harness before the context work. (→ 51)
- Use a different model per stage after measuring each stage. (→ NEW: pick a model per stage; check course coverage)
- Generated code is quick and easy to get wrong; more of it makes tests more important, as the person cannot read every tab-completion. (→ 48)
## Evidence and numbers
- "over 50% of the pull requests are merged and accepted by humans" [00:04:49] (one agent, self-reported; fact candidate for "acceptance rate of a narrow agent", weak).
- The agent "handles around 80% of the unit test itself in its own repo" and is "the first contributor in our team" by commit count [00:04:49-00:05:42] (vendor claim on its own repo).
## Against the course
- None found. He calls 50% acceptance "meaningful in production"; compare lesson 47 (cost per accepted result): a 50% accept rate means half the cost is wasted unless review is cheap.
## Usable material
- Lever idea for lesson 47: acceptance rate at 50% vs 80% with fixed cost per attempt.
- No failure story.
