# Your Sub-Agents Are a Distributed System. Treat Them Like One. - Girish Konda, Microsoft
- id: DxP5aW4VknQ · url: https://www.youtube.com/watch?v=DxP5aW4VknQ · date: unknown · minutes: 23
- speaker / org: Girish Konda, principal software engineer, Microsoft (speaks for himself)
- substance: 5
- lessons: 38, 39, 40, 45, 49
## Gist
An orchestrator with workers that share state and merge results is a distributed system, and it fails in the old known ways: partial failure that looks like success, dirty reads, unbounded fan-out, retries that repeat side effects. He proposes a "safe handoff" model: every fact carries its source, writes happen at most once, fan-out has a budget, and every handoff ends in a named state.
## Ideas the course can use
- A sub-agent that did half the job returns fluent text of the same shape as success. The orchestrator can read the conclusion but not how much work was behind it. Make failure a value: a handoff holds status, what was done, what was not, evidence, side effects. (→ lesson 39, 7)
- Dirty read: one worker writes a guess into shared context, two others read it as fact, the merge shows "three artifacts agree" but it is one unsupported sentence counted three times. (→ lesson 40, 38; strong diagnosis)
- Voting among sub-agents only helps if they are independent; agents reading the same context are not independent copies. (→ lesson 30, 31)
- Timeout means "unknown", not "failed": the worker may be slow, dead, or finished with the reply lost. Record it as unknown and keep the real cause. (→ lesson 45)
- Retry of a sub-agent re-runs the whole task including side effects (a PR created twice). Give every side effect an identity; approval is for one exact action, used once; after the call read back, because "submitted is not confirmed". (→ lesson 45, 18)
- Pause and resume: restore context, not side effects. Treat an approval like a fencing token (one action, one use, checked at a gate, not remembered in the prompt). (→ lesson 45, 23)
- Fan-out budget: a number per downstream, a bounded weight, a refusal the orchestrator can see. Failures can arrive as plain text the orchestrator code never reads. (→ lesson 41, 40)
- Treat agent output as untrusted input; the orchestrator checks in code (schema, evidence, freshness, recompute the numbers). If the same model can skip a check and declare it passed, it is a request, not a boundary. (→ lesson 18, 26)
- Observation versus inference: an observation has a source and a read time; an inference has none. (→ lesson 31)
## Evidence and numbers
- Worked example: error "fell" from 10 in 1,000 to 6 in 600 requests, but both are 1 percent; recompute and refuse [00:18:40] (a ready worked case for a lesson step).
- Three alerts all labelled benign with the same confidence; one did the work, one matched a title, one did nothing [00:03:05].
- Cites the 1985 result that agreement can fail with even one faulty process, and the 1984 RPC semantics (at most once, at least once) [00:04:38, 00:13:56] (fact candidates only if a lesson names them; sources are papers).
- Own limits: not needed if a sub-agent only drafts text a person reads first; assumes one orchestrator [00:20:14].
## Against the course
- Lesson 38 and 39 may treat handoffs as passing a summary; this says a summary without status and evidence is unsafe. Extends rather than contradicts.
## Usable material
- Diagnosis step: a figure with three workers reading one shared note; find the first place a guess became a fact.
- Prediction: "the call times out; which of three things happened?"
- Non-code: finance close, where one agent's estimate is read by two others as an actual.
- Explanation prompt: "Why is a retry not safe for an agent that sent an email?"
