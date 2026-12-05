# The Multi-Agent Architecture That Actually Ships — Luke Alvoeiro, Factory
- id: ow1we5PzK-o · url: https://www.youtube.com/watch?v=ow1we5PzK-o · date: unknown · minutes: 18
- speaker / org: Luke Alvoeiro, lead of the core agent harness, Factory (earlier created Goose at Block)
- substance: 5
- lessons: 38, 39, 26, 33, 41
## Gist
The bottleneck is human attention, not model intelligence. Factory's "missions" run a goal for hours or days with three roles (orchestrator plans, workers build with clean context, validators check behaviour), a validation contract written before any code, structured handoffs, and serial execution of features. Parallel agents conflicted too much to pay off.
## Ideas the course can use
- Five multi-agent patterns: delegation, creator and verifier, direct communication, negotiation over a shared resource, broadcast. Direct communication fragments state with no single source of truth. (→ lesson 39, 40)
- Creator-verifier: the builder is biased to want it to work; a fresh agent with fresh context finds more. Validators never saw the code, so checking is adversarial by design. (→ lesson 30)
- Validation contract: what "done" means written during planning, before code, as hundreds of assertions; each feature must satisfy some and all together cover all. "Tests written after implementation confirm decisions, they do not catch bugs." (→ lesson 25, 26, 28)
- Two validators per milestone: a scrutiny pass (tests, types, lint, one code-review agent per feature) and a user-testing pass (drives the live app like QA). Most wall-clock time goes to waiting on real execution, not tokens. (→ lesson 26, 27)
- Structured handoff: done, left undone, commands run with exit codes, issues found, did it follow procedure. Errors caught at milestone boundaries; corrective work is scoped. (→ lesson 39, 33)
- Features run one at a time; only read-only work (search, research, review) fans out. "Seems slower on paper, error rate drops dramatically." (→ lesson 38; supports it strongly)
- Right model per seat: planning wants slow reasoning, building wants fast code fluency, validating wants precise instruction following; validation may use a different provider to avoid shared bias. (→ lesson 4, 30)
- Keep orchestration in prompts and skills, not a hard-coded state machine, so it improves with each model; only thin deterministic code does bookkeeping and blocks progress when handoff issues are open. (→ lesson 8, 24)
- Mission control view: progress, budget burned, active worker, handoff summaries, so a human can look in asynchronously. (→ lesson 53)
## Evidence and numbers
- "Longest mission ran for 16 days" and "we believe they can run for 30" [00:07:49] (fact candidate for lesson 32/33; vendor claim).
- Slack-clone example: about 60 percent of time and tokens on implementation; validation never passed first time; about 50 percent of final lines were tests, 90 percent covered [00:12:28] (fact candidate, vendor case).
- Team of five might run 10 work streams, "maybe with missions 30" [00:15:32] (claim, hedged).
- Orchestration logic about 700 lines of text; four sentences can change the strategy [00:14:00].
## Against the course
- Lesson 37 (many sessions in parallel) is the opposite default; this talk and lesson 38 agree on serial writing. Lesson 8 (workflow versus agent): this talk leans on prompts over fixed state machines, but with thin hard gates.
## Usable material
- Prediction: "ten workers build ten features at once; what happens to the error rate and the cost?"
- Lever: number of parallel writers versus conflicts.
- Non-code: a campaign where the checking brief is written before drafting.
- Diagnosis: tests that pass because they were written from the code.
