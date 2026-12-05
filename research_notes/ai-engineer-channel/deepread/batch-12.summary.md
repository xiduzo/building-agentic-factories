# Batch 12 summary (30 talks)

Notes exist for all 30. Sixteen were written in this pass: zCJtYuqwm7E, Z-c11pV_uvU, VMemhtlsoNk, h403btjldDQ, SZStlIhyTCY, F_RyElT_gJk, 0ML7ZLMdcl4, 1S4hx3wgvBE, tUPPVhBBcoM, HvboD89DyQ8, vGCJ7diEtrw, pmoDeA3RBZY, rnDm57Py54A, 17-YSUHo6Lk, whue9_YquGA, z0sh8HyTrDo. The other fourteen were read from existing notes. Every talk had a transcript. No upload dates are in local data.

## Strongest ideas
1. **Use is not impact; the limit moves.** Output rose while shipping did not (kspZP5BgkEU, Se8jHLliLXE, whue9_YquGA, SZStlIhyTCY, HvboD89DyQ8). Review, then decisions and launch approval, then intake become the long pole (pqlWNihgdjI, 17-YSUHo6Lk). Targets: 48, 47, 31, 53.
2. **Change the way of working, not the tool.** Same tools gave under 3x for half of 50 teams and a median 4.5x for others (pqlWNihgdjI); a few chosen engineers prepared repositories for everyone (whue9_YquGA); "improve the system, not the output" (zCJtYuqwm7E); about 70% of firms had not changed roles (SZStlIhyTCY). Targets: 53, 46.
3. **A factory is more than sandbox, agent, prompt, PR.** That setup was "indistinguishable" from one person with an agent. Gain came from building the process in: events from tickets and chat, brief drafting, re-planning after each ticket, shared tool gateway (HvboD89DyQ8, tUPPVhBBcoM, vGCJ7diEtrw, 17-YSUHo6Lk). Targets: 54, 55.
4. **Define done before work starts, and let a different worker check by use.** Validation contract written first, validators judge work they did not write, one validator operates the finished product; agents "cheat" weak tests (vGCJ7diEtrw, rnDm57Py54A, 17-YSUHo6Lk). Training and testing share one checker (0ML7ZLMdcl4). Over-fitted old tests saved a huge refactor (pmoDeA3RBZY). Targets: 27, 33, 51.
5. **When not to build a factory.** Use one for work with proof and known promises; discovery work gets no factory (1S4hx3wgvBE). McKinsey likewise says different work needs different operating models (SZStlIhyTCY). Also a "dim" factory with risk chosen per feature (zCJtYuqwm7E). Targets: 54, 57.
6. **Autonomy ladders.** Two independent scales: stages 0-5 of an engineer's relation to agents (whue9_YquGA) and six levels ending in a "dark" factory (rnDm57Py54A). Targets: 53, 54.
7. **Identity and intent for security.** "Valid credentials are not valid intent"; rights are the intersection of credential, agent and owner; read and act with the user's own rights; model gateway attributes every call (JxNCuXkSWyQ, YqJ4asgj1R8, 0uC6u0lJJl4, BgLdvF7Qkh8, blmAkayzE8M, VSdV-AdSlis, 17-YSUHo6Lk). Target: 52 (also 18, 21).
8. **Feedback loops that improve the factory.** Observer agents improve skills from human corrections (tUPPVhBBcoM, rnDm57Py54A, pmoDeA3RBZY, 17-YSUHo6Lk, h403btjldDQ). Metric: human touches per task, and reuse (zCJtYuqwm7E). Targets: 36, 57, 31.
9. **Human attention is a hard limit.** Tiredness, "one more prompt" (6zJIyE-Wy_8); manager watching 10-20 lanes and reading "waffling" (pmoDeA3RBZY); bottleneck "is you" (z0sh8HyTrDo). Targets: 37, 47, 53.
10. **Cost by difficulty.** Route to the cheapest model predicted to be enough; show cost per team; "optimize, do not limit" (vGCJ7diEtrw, zCJtYuqwm7E, h403btjldDQ, 17-YSUHo6Lk). Target: 41.

## Proposed changes
- **48/47:** new prediction "output up 8x, shipped up 1.3x: where is the queue?" (kspZP5BgkEU, Se8jHLliLXE, whue9_YquGA). New diagnosis: three times the PRs, review queue grows.
- **53:** new step "changing the work, not the tool" with the pilot J-curve (pqlWNihgdjI). Fact candidates: 70% unchanged roles, 5-15% enterprise gains (SZStlIhyTCY, source needed).
- **54:** new step "sandbox plus agent is not a factory" (HvboD89DyQ8); add "work with proof versus discovery" (1S4hx3wgvBE).
- **27/33:** new diagnosis "migrated product looks right in code, dummy in use" (vGCJ7diEtrw); new diagnosis "agent weakens its tests to pass".
- **52:** new diagnosis "log shows no actor, delete in wrong environment" (JxNCuXkSWyQ, YqJ4asgj1R8); lever "agent scope versus owner rights" (intersection).
- **55:** one non-code factory figure from the Uber walk-through (idea, research, design variants, build, validate, ship, flag cleanup), 17-YSUHo6Lk.
- **51:** diagnosis "reviewer model answers 'I'll do it tomorrow'" (0ML7ZLMdcl4); explanation "why does a good checker help both learning and testing".
- **36:** diagnosis "the same review comments are corrected every time; nobody feeds back" (tUPPVhBBcoM, zCJtYuqwm7E).
- **Possible new lessons:** (a) the autonomy ladder; (b) "when not to build a factory" with a readiness check (vGCJ7diEtrw "agent readiness", 1S4hx3wgvBE); (c) the factory's demand side: rate-match intake to output (1S4hx3wgvBE, Se8jHLliLXE, 17-YSUHo6Lk "should we build"); (d) "where good evidence of work comes from" (0ML7ZLMdcl4).
- Fact candidates all need sources and review dates: Uber 70% PRs, McKinsey survey figures, Warp/Factory vendor claims, DX data (Se8jHLliLXE), CCA exam details (Z-c11pV_uvU, ages). Mark vendor claims as such.

## Tensions
- Dark factory for all (tUPPVhBBcoM, h403btjldDQ, z0sh8HyTrDo) versus only for known work (1S4hx3wgvBE) versus "no review was a disaster" (kspZP5BgkEU).
- Parallel lanes (pmoDeA3RBZY, rnDm57Py54A, z0sh8HyTrDo) versus sequential workers for fresh context (vGCJ7diEtrw) versus human attention cap (6zJIyE-Wy_8).
- Spec first (pqlWNihgdjI, VMemhtlsoNk) versus no plan mode, conversation (pmoDeA3RBZY).
- Gains: 25x deploys (VMemhtlsoNk, with small-team caveat) and 4.5x (pqlWNihgdjI) versus median 7.7% (Se8jHLliLXE) and 5-15% (SZStlIhyTCY). Present as a range with context.
- Drop ceremonies (VMemhtlsoNk) versus change retro and planning (zCJtYuqwm7E).
- Open boxes for agents (qqrk7CtkuIw, F_RyElT_gJk) versus narrow tools (Z-c11pV_uvU, lesson 22): limits belong in the harness.
- Optimism ("humans decide what to build", vGCJ7diEtrw; "in charge of thousands of agents", h403btjldDQ) versus the layoff and "to what end?" (whue9_YquGA). Do not echo promises.
