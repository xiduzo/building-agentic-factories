# How to Get Frontier Coding Results at 70% Lower Cost — Nouha Dziri, Cohere
- id: maitMe9HCvw · url: https://www.youtube.com/watch?v=maitMe9HCvw · date: unknown (meta empty) · minutes: 31
- speaker / org: Nouha Dziri, senior research scientist, Cohere (also Mila, Allen Institute)
- substance: 5 (controlled experiments on team design with cost; lesson-grade evidence)
- lessons: 47, 4 (also 32 and the multi-agent lessons)
## Gist
A lead agent that splits a hard coding task among workers with fresh contexts can beat a solo agent, but costs several times more. Treating team design as a compute-allocation problem ("where does the next dollar buy the most reward") they find: put workers on the stage that bottlenecks the task, use a strong lead with cheap workers, and do not expect workers to talk to each other. One benchmark, a minimal harness, one research setup.
## Ideas the course can use
- Teams buy a new axis of compute: instead of thinking longer or sampling more, split the task so each worker has a fresh context and returns a compact result [00:01:09]. (→ lesson 4, 47)
- Judge a team by reward per added dollar over the solo agent, not by reward alone [00:04:20]. (→ lesson 47)
- Where you put agents matters more than how many: scale the stage that bottlenecks. On a reverse-engineering task discovery and planning was the bottleneck; on another benchmark with docs and tests given, implementation was [00:28:37, 00:18:31]. (→ lesson 47; NEW: find the bottleneck stage before adding workers)
- One early burst of delegation for discovery paid; delegating "all the way through" bought nothing: "another 830 calls and they buy nothing", about $500 [00:16:19]. (→ lesson 47, diagnosis)
- "The lead sets the ceiling and the workers set the price": strong lead with cheap workers reached the same result as all-strong at far lower cost; a mid lead with cheap workers fell short of the strong model alone [00:21:46]. (→ lesson 47, model routing)
- Implementation workers failed from a weak plan, narrow slices, scope creep when given more context, and no coordination; the lead paid for stitching and duplicated work. (→ lesson 32, diagnosis)
- A blocking lead waits for results; an async lead "doesn't know when to wait", builds on guesses, then ignores late reports or submits before workers finish [00:08:23]. A heavy prompt fixed it. (→ lesson 32, diagnosis)
- Peer messaging did not help: 84% of messages went worker to lead, workers barely talked to each other; more talk did not mean more reward [00:17:51, 00:25:30]. She cautions this may result from the harness (workers could not see who else exists). (→ lesson 32)
- Prompt guidance mattered: heavy instructions gave a solo agent about six points; she calls this tuning "not ideal". (→ lesson 46)
## Evidence and numbers
- Team beat solo by almost 10 points at "four to seven times the cost" [00:07:57]; with heavy prompt six to seven times (fact candidate: cost of teams).
- Planning-only workers: similar reward at "half the cost" of the heavy-prompt team [00:13:06]; strong lead plus cheap workers "60% less cost" [00:20:39]; 16 cheap planners 38% cheaper than all-strong planning and 70% cheaper than workers at every stage [00:22:45].
- Task examples: best model passes 10% of tests on one program [00:07:31]. Model names are given as invented family names; use none in lessons.
- Weak lead: 51% versus 57% for the strong model alone [~00:21:50].
## Against the course
- Lesson 32 (if it says teams of agents should coordinate by messages): here peer talk was mostly overhead. Check its wording.
- Lesson 4 (if it implies more agents or more thinking is better): teams cost several times more and gain only when the work splits.
## Usable material
- Lever: team size on the bottleneck stage versus on a non-bottleneck stage; show reward flat, cost rising.
- Prediction: strong lead with cheap workers versus cheap lead with strong workers; which wins?
- Non-code analogue: research team where scouts each read part of the archive, then one editor writes.
- Explanation prompt: for your factory, which stage is the bottleneck, and where would an extra worker add only cost?
