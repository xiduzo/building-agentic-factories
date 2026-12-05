# Cooking with Codex — Charlie Guo & Gabriel Chua, OpenAI
- id: FwiS44-xyYw · url: https://www.youtube.com/watch?v=FwiS44-xyYw · date: unknown (AI Engineer workshop, 2026) · minutes: 67
- speaker / org: Charlie Guo and Gabriel Chua, developer experience, OpenAI
- substance: 2
- lessons: 23, 34, 36, 39, 12, 26
## Gist
A live, vendor-specific workshop in six steps: give the agent context, build, drive apps with computer use, run long tasks, run loops and automations, then embed it. Most of it is a tour of one product. The general parts are about long-running work: give a verifiable goal, split work across threads, let the agent mark itself blocked, and use hooks for fixed housekeeping.
## Ideas the course can use
- A goal with verifiable criteria: the agent checks each turn "did this complete, and should I keep going". Speaker: be specific about the stop criteria, "as verifiable as possible"; when it fails it feels like "a monkey's paw": technically done, not as intended. (→ 7, → 26, → 34)
- Boundaries and checks: "give the model as many boundaries as you can and let it fill in the lines"; success criteria are the main design work on complex tasks. (→ 25, → 26)
- Hooks run fixed steps at the end of every turn (tidy the repo, custom validation) that a model should not be trusted to do from memory; more useful the longer the run. (→ 23, → 44)
- Long task shape: main thread spawns side threads at milestones for code review and a goal audit; a local thread does the click-through QA and reports back to the remote thread. Side-thread context is ephemeral; carry what matters back to the main thread. (→ 39, → 17)
- Blocked state: overnight the agent marked a task blocked because it lacked an identity for an outside service, did all it could first, and showed the block in the UI; the person woke up, asked it to explain, and gave a key through a safe command rather than pasting it in chat. (→ 36, → 52)
- Context compaction over many hours: the agent works 5 to 12 hours across compacted windows. (→ 16, → 33)
- Daily or weekly automation: feedback arrives, a thread creates a worktree, fixes, opens a PR, asks for review; speaker calls it "a bit like that software factory". (→ 42, → 43)
- Closing questions for growing a workflow: what blocked the agent (missing context, missing permission)? Can that go into a repeatable skill or plugin? Why does this step need a person at all? (→ 14, → 55)
- "Retest": when a new model arrives, drop your habits and see what still helps. (→ 24)
## Evidence and numbers
- One task "ran for 7 hours 1 minute and 40 seconds" (a port of research code); another goal "running for 15 hours"; one ran "40 hours" (rewrite of a game) [00:31:49, 00:43:35, 00:44:38] (fact candidates for time horizon, anecdotes from the speakers' own use, no success rates)
- "On November 19 ... we natively train the model on multiple context windows through a process called compaction" [00:42:34] (vendor claim)
## Against the course
- Lesson 7 / 34: the speakers admit a loop can finish "technically" without being right; supports the course. No direct contradiction.
## Usable material
- Diagnosis: a goal says "make tests pass"; agent finishes in a way that meets the words and not the intent.
- Non-code: weekly recap automation; feedback form built from a document of questions.
- Mostly feature demos. Low density.
