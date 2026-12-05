# Full Walkthrough: Workflow for AI Coding — Matt Pocock
- id: -QFHIoCo-Ko · url: https://www.youtube.com/watch?v=-QFHIoCo-Ko · date: 2026-05 (approx) · minutes: 97
- speaker / org: Matt Pocock, independent teacher (TypeScript, AI coding courses)
- substance: 5
- lessons: 25, 29, 43, 16, 17, 34, 35, 38, 44, 30, 26
## Gist
A two-hour live workshop of one workflow: grill the person until the model and the human share a design concept, write a destination document (PRD), cut it into a board of thin vertical slices with blocking links, let an agent loop take tasks while the person is away, then QA by hand. The thesis: classic software fundamentals (small tasks, feedback loops, deep modules, tracer bullets) work for agents too; it is not a "new paradigm". He argues against spec-to-code where nobody looks at the code.
## Ideas the course can use
- Smart zone and dumb zone: attention cost grows with every token (like matches in a league that grow as teams are added); quality drops past roughly 100K tokens "whether you use a 1 million or 200K window"; a larger window "ships you more dumb zone", good for retrieval, less for coding. Size tasks to stay in the smart zone. (→ 2, → 16)
- Clear beats compact: a cleared session returns to the same base state every time; compaction keeps sediment. "The guy from Memento" is a feature. Show the exact token count in a status line. (→ 16, → 33)
- Grill-me: before a plan, the agent interviews the person one question at a time, with its recommended answer, until a shared "design concept". The goal is shared understanding, not a plan. 40 to 100 questions is normal; one example question was "should points be retroactive?", which neither client nor builder had thought of. (→ 25, → 36)
- Two documents: a destination (PRD with user stories, decisions, out-of-scope list) and a journey (a board of tickets). The out-of-scope section keeps rejected ideas. (→ 25, → 35)
- Board over sequential plan: a numbered multi-phase plan can be picked up by one agent; tickets with blocking links (a directed graph) let agents work in parallel. Each ticket is marked human-in-the-loop or AFK (away from keyboard). Planning and alignment must be human; implementation can be AFK. (→ 35, → 43, → 38)
- Vertical slices (tracer bullets): AI codes layer by layer, so feedback arrives late; ask for thin slices through all layers, so each ends with something testable. The first proposed slice was "too horizontal" and he had to send it back. (→ 25, → 26, → 35)
- Day shift and night shift: human plans by day, agent loop works by night. The loop gets all open issues and the last five commits as context, picks the next task by priority (bugs, infrastructure, tracer bullets, polish), uses test-first, runs type check and tests, commits. (→ 34, → 54)
- Test-first stops an agent cheating on tests: it writes a failing test, then code; layer-by-layer it tends to write tests to fit the code. (→ 26, → 28)
- Feedback-loop quality is the ceiling: "if your code base doesn't have feedback loops you're never going to get decent output". Bad code bases make bad agents. (→ 26, → 46)
- Deep modules (small interface, much inside) are easy to test with one boundary; shallow modules in a web of dependencies are hard for an agent to navigate and give bad tests. Design the interface yourself, delegate the inside ("gray boxes"), to keep a sense of the code base. (→ 46, → 48)
- Review in a fresh window: a reviewer that follows the implementer in the same window works in the dumb zone, so clear first. Push coding standards to the reviewer; let the implementer pull them (skills). Implementer a cheaper model, reviewer a stronger one. (→ 30, → 13, → 12)
- Do not keep a finished PRD in the repo: doc rot misleads the next agent; close the ticket instead. (→ 12, → 16)
- A human QA step "imposes taste"; teams that automate every step get apps that "lack taste". (→ 29, → 48)
## Evidence and numbers
- "around 100K is kind of my new marker" for the smart zone [00:03:27] (fact candidate: his own rule of thumb, not a measurement)
- Grill sessions of 22 self-answered questions; others 40, 80, 100 [00:20:52] (anecdote)
- A sub-agent spent "93.7k tokens" and barely moved the parent's count [00:17:07] (illustrates 17)
- 744 closed issues in his own app, about a thousand videos recorded [00:34:22]
- "Raise your hand if you feel like you're doing more code review now" [00:58:54] and "I don't honestly know what the answer to this yet" [00:59:50]
## Against the course
- Lesson 29 "Review the plan, not the diff": he does not read the PRD ("I'm only checking the LLM's ability to summarise") and reviews code and QA instead. A direct tension. Also lesson 25 may assume a spec is the source of truth; he calls spec-to-code "vibe coding by another name".
- Lesson 16: he prefers clear over compact; check what the lesson says.
- He keeps plans from the repo after use; the course may promote a plan file (35).
## Usable material
- DIAGNOSIS (first-hand): horizontal slicing. Agent builds all database, then all API, then front end; nothing runs end to end until phase three; first sign: the first ticket has no visible result. Also a DIAGNOSIS: tests the agent wrote to fit its own code.
- DIAGNOSIS (first-hand): a feature "passes" tests but the first manual login crashes on a missing table ("point events"); found only by QA.
- DIAGNOSIS: old plan file in the repo misleads a later agent (doc rot).
- Prediction: "A 5-phase plan versus a board with blocking links: how many agents can work at once?"
- Non-code: grill-me works for a campaign brief or a report; the "client brief" is a chat message and the retroactivity question has a non-code twin.
