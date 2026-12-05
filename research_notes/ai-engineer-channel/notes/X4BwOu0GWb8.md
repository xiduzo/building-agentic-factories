# Your Coding Agent Just Got Cloned And Your Brain Isn't Ready - Rustin Banks, Google Jules
- id: X4BwOu0GWb8 · url: https://www.youtube.com/watch?v=X4BwOu0GWb8 · date: unknown (about two weeks after a May developer event; mid-2025) · minutes: 14
- speaker / org: Rustin Banks, Google Labs (product manager for a background coding agent)
- substance: 3 (two forms of parallel work and a rule to make them safe; demo-led)
- lessons: 37, 48
## Gist
People are used to working one task at a time. With remote agents you can run many at once, but you need help at both ends: tasks created from a backlog, and merge and test at the end. The key to doing it without drowning in review is a clear, checkable definition of success, written before you start.
## Ideas the course can use
- Two kinds of parallel work: multitasking (ten different tasks) and multiple variations (the same task tried several ways, then pick the best). The second one was not expected, and users invented it. (→ 37)
- Variations need a test to choose: two test frameworks, pick by coverage (about 80% in the demo). (→ 37, → 48)
- Parallel work fails at the ends: writing many tasks by hand, and merging a pile of changes ("an octopus merge"). Use agents for task creation from a backlog and for merge and test. (→ 37, → 48)
- "A clear definition of success, because nobody wants to review PRs all day": say how you will verify before you start; tell the agent "do not stop until X". (→ 48, → 24)
- Write tests first so later changes in parallel are checked; the agent adds how to run tests to the readme so it remembers. (→ 48, → 33)
- Neglected work (accessibility and security audits) is a good job for agents. (→ 37)
- Prompt shape: brief task, how it will know it is right, context, a final line with the approach that you change between clones. (→ 24)
- Remote agents are not limited by your laptop; each has its own machine copy. (→ 37)
## Evidence and numbers
- "40,000 public commits" in two weeks after launch [00:02:11] (vendor figure, dated; fact candidate only with source)
- "about 80%" estimated test coverage in the demo [00:09:00]
- Demo took "about an hour" for tests, calendar link, summary, accessibility and speed fixes [00:11:00]
## Against the course
- Mild: "more context is better, just throw everything in" [00:13:09] runs against lessons that stress selecting context; he says it holds for this model family only ("maybe that's just for the Gemini models").
## Usable material
- Failure: the demo ended with a big merge that did not finish in time; the first run of a feature failed its tests, the agent fixed and passed. The merge bottleneck is the real-life story.
- Non-code: a communications team tries three versions of a press release in parallel and picks by a checklist.
- Prediction: if you run ten tasks in parallel with no checks, where do you spend your time? (review and merge)
- Explanation prompt: write the success check for a task before you hand it to an agent.
