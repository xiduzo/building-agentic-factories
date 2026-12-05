# Batch 23 summary (22 talks, second pass over core talks)
All 22 had transcripts. Many are short or have coarse timestamps; notes mark estimates. Several vendor pitches (Windsurf, Lindy, Cohere, Bright Data, Wordware) give little beyond one idea each.

## Strongest ideas
1. **The tool output is where work goes wrong, silently.** Pipes hide failures: a failed test piped into head reports success; tail cuts the error; agents never file bug reports (rS36lYuvXQ8). Blocked web pages give no error and the agent answers from old training data (btxGmN8RvNU). An error caught upstream vanishes (sXXl3YMU7ZI). A model never saw a column in a 30,000-token markdown result (7MiFIhlkBoE). Target: lessons 9, 24, 31.
2. **Control flow belongs outside the model.** Harness plus state machine: model proposes, guard decides (m24UKZomm7k, OD13PiXw60o, R30col3UPUg keeps business rules in code, bjNYEc908oQ hard-codes plan checks). Rule of thumb: if reliability is a coin flip, take the flow out of the model. Target: lesson 8, 39.
3. **Tool count and shape.** Accuracy falls as the catalog grows (78% at 10, about 13% at 741, own benchmark) and routing keeps it up (vh2VGuQ3zhY); do not map 300 APIs to 300 tools (R30col3UPUg); return short markdown, not raw JSON (FCi4jT86gSw, 7MiFIhlkBoE); or make the tool an agent (lp0pswT_FEI, FCi4jT86gSw). Target: lesson 9, 15.
4. **Evaluation loop from production.** Every production miss becomes an offline task; same code both sides; absolute and relative scores (XyV6bSMyq-I). Golden set of expected calls (4J8-D0sgU9A). Agent transcripts as tests (rS36lYuvXQ8). Trajectory scoring (32nrHU6zHU8). Target: lessons 31, 58, 56.
5. **Agency as a ladder, with effectiveness as the second axis.** Code, call, chain, router, loop, agent (cwjs1WAG9CM); agency is not a goal (R30col3UPUg); "if you cannot build one loop, do not build many" (32nrHU6zHU8); team size five to eight, manager owns outcome (7MiFIhlkBoE). Target: lessons 6, 8.
6. **Design from the expert's procedure.** SOP borrowed from factories; interview an expert for hidden jumps (ro5HkZvzfiQ); domain experts must help reimagine the workflow, not just wrap tasks (xq9sz5MksVI). Good non-code route. Target: lessons 8, 44.
7. **Robotics view.** Model is 1% of the work; open versus closed loop; turns are an implicit choice; off-path copying fails; log-driven hill climbing (qqXdLf3wy1E). Target: lessons 6, 24.
8. **User-facing trust.** Focus modes, visible steps, personalisation, reversibility that bounds mistake cost (7CrPrHgoEYk). Target: lesson 24, 53.

## (a) Failure stories usable as diagnosis steps
- Pipe hides a failed test; tail trims the error; dead flag still obeyed 95 of 95 times (rS36lYuvXQ8).
- Chat message task: listed users, channels, posted in "general", five minutes (lp0pswT_FEI).
- Daily "new word" mail with invented words, none real (lFMKXnpbhpQ).
- Blocked page, stale answer from 2024 data, 404 citation (btxGmN8RvNU).
- Wrong column "not found" inside huge tool result; churn query on a schema that cannot define churn (7MiFIhlkBoE).
- 20 to 30 step run fails halfway, cannot say why (32nrHU6zHU8).
- Agent says done early, skips a step, loops (m24UKZomm7k).
- Error spreads through shared plan reasoning (bjNYEc908oQ).
- Over-calling agent, 20 queries where one would do (FCi4jT86gSw).
- Off-path pop-up cascade (qqXdLf3wy1E).

## (b) Contradictions
- Fine-tuning: Dougherty found it hurt reasoning; Cohere and Reyes use it for high failure rates or out-of-distribution decisions.
- What is an agent: Dougherty says a fixed chain is not one; Albada and Chase see a spectrum.
- Tool overload: Rastogi routes; Chandler and Cramer make fewer, smarter tools; Doshi runs 213 tools in one place.
- Big model first (Baku) versus small model plus harness (Bahidika).
- Hard-coding plans and checks (Reyes, Charlson) runs against any "let the planner run free" framing in lessons 6 and 18.
- Most course talk assumes chat turns; Hu says turn-taking is a design choice with costs.

## (c) Topics that may be new
- Reading agent transcripts as product analytics; "the workaround is the bug report" (rS36lYuvXQ8).
- Delegated permissions: user rights flow to the agent; who made the purchase (7MiFIhlkBoE, 32nrHU6zHU8).
- Nightly consolidation job and memory conflict rules (jtzh-GBXBWc); memory layers (32nrHU6zHU8).
- Tools that detect an agent caller and print differently (rS36lYuvXQ8).
- Turn-based versus continuous agents (qqXdLf3wy1E).
- Compensating steps to undo a failed multi-step action; replay of an event log (OD13PiXw60o).
- Fail-loudly rule for tool output.

## Proposed changes
- Lesson 9: new diagnosis "success shown, failure hidden" (pipe, blocked page); fact on tool catalog size and accuracy (vh2VGuQ3zhY, mark as one team's benchmark); tool-output shape lever (JSON versus short text).
- Lesson 24: diagnosis from btxGmN8RvNU and lFMKXnpbhpQ (confident wrong output); reversibility and visible steps from 7CrPrHgoEYk.
- Lesson 8: add harness-versus-planner prediction (m24UKZomm7k, OD13PiXw60o); ladder from cwjs1WAG9CM; SOP-from-expert explanation prompt (ro5HkZvzfiQ).
- Lesson 31/58: production-miss-to-task flywheel (XyV6bSMyq-I); golden set fields (4J8-D0sgU9A).
- Lesson 56: failure-rate ladder for fixes (4J8-D0sgU9A); provider fallback (sXXl3YMU7ZI).
- NEW step candidate: delegated authority for agents.
- Facts needing sources: 20% of web blocked (btxGmN8RvNU), 71% Fortune 500 mainframe (xq9sz5MksVI), 30-40% to 90-100% with human checkpoints (bjNYEc908oQ), 254% growth of agentic start-ups (R30col3UPUg). Do not use "10% model, 90% engineering" (Baku says he made it up).

## Tensions inside the batch
See (b). Most numbers are self-reported, unsourced or from synthetic benchmarks.
