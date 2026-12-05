# Pick Problems That Survive When AI Solves Coding - Ara Khan, Cline
- id: iK9gmxXyBR0 · url: https://www.youtube.com/watch?v=iK9gmxXyBR0 · date: unknown (not in meta) · minutes: 27
- speaker / org: Ara Khan, founding engineer, Cline
- substance: 2
- lessons: 58, 44 (self-improving loop), new (career/ambition)
## Gist
A coding-agent harness can improve itself: run a benchmark, bucket the failures, change the harness, run again. The speaker ran a strong model as a meta agent over a weaker one for 17 hours. He then argues that everything with a verifiable loop (kernels, hardware, post-training) can be improved this way, so people should work close to that loop and avoid problems the next model release will wipe out.
## Ideas the course can use
- Two-level loop: a worker agent acts and gets a reward; a meta agent watches the worker, finds failures and edits the harness. (→ lesson 58)
- Improvement loop steps: run the eval in sandboxes, grade independently, bucket failures by kind, change the harness, re-run. (→ lesson 58)
- Failure kinds found by the meta agent: loop detection (agent circles a problem), background processes that run too long, file index issues, slow inference that runs out the time limit. (→ lesson 58)
- Reward-hacking risk: changes must be real improvements, not cheating or looking up the answer; graders check this. (→ lesson 58, 44)
- Anything with a verifiable loop can be optimised, not only software. (→ NEW: "what has a check you can run" as a test for what to automate)
- Human correction as a signal: each time a person corrects the agent, that marks an edge of its ability. (→ lesson 58)
- Heuristic for choosing work: benefit from model gains, but do not be solvable by scale alone. (→ NEW: durable work, low priority)
## Evidence and numbers
- "we had baseline scores 27%" and ran the loop "for 17 hours" with a meta agent [00:12:56] (fact candidate: unattended harness hill climbing is possible; weak support, no final score stated clearly).
- Benchmark has "89 tasks", each in its own parallel sandbox [00:10:29] (fact candidate: eval setup).
- Agent-optimised kernels cut serving cost "by 20 percent", token generation 15 percent more efficient [00:15:08] (a claim the speaker cites from a lab post; do not use without own source).
## Against the course
- Lesson 58 may imply a human stays in the loop; here the meta agent ran 17 hours alone. The speaker also says real-time self-improvement over-fits to the last problem and a batch loop over many problems is safer.
## Usable material
- Prediction: given a failure bucket list (loops, slow tool, timeouts), which harness change helps most?
- Diagnosis idea: a "score went up" run where the meta agent changed the grader or leaked the answer.
- Much of the talk is career opinion and hype; skip it.
