# Why 80% Reliability Isn't Good Enough
- id: Emo5FGGY-wM · url: https://www.youtube.com/watch?v=Emo5FGGY-wM · date: unknown · minutes: 18
- speaker / org: Felipe Blanes, Amazon AGI Lab
- substance: 3 (a useful trust threshold and a closed-loop eval cycle; no data)
- lessons: 7, 31
## Gist
Static evals built from public benchmarks and invented data leave you hoping after launch. He proposes an eval flywheel: define success as the customer sees it, capture signals (and talk to people), sort gaps into model, engineering and product, decide, and repeat quickly. He also argues customers treat reliability as a switch, not a slope.
## Ideas the course can use
- Trust cliff: at about 80% the customer still has to watch the agent and do manual work, so it is more work, not less; around 92% "I can actually trust this" and hand over the workflow [00:09:34]. Reliability is judged as zero or one. (→ 7, NEW: when does a team hand over)
- Eval cases come "from production, not imagination" [00:14:51]. (→ 31)
- Sort each gap by owner: model, harness (engineering), or product positioning. (→ 31, 44)
- Tell users what works, what you are improving, and what is out of scope; "transparent on product limitation increase trust more than higher benchmarks" [00:12:22]. (→ 7)
- If evals do not get smarter every week they are stale [00:16:03]. (→ 31)
- Cache successful runs and fall back to the model on failure to cut cost (customer example). (→ 45)
## Evidence and numbers
- Thresholds "around 92%" and "80%" are his experience, not a study [00:10:41].
- Timeline of his product (March, July, December launches) is context only.
## Against the course
- Lesson 7 (who says done) may treat done as a pass or fail; his point is that the team's trust threshold, not a single pass, decides handover. The 92% number is anecdotal: do not use as a fact without a source.
## Usable material
- PREDICTION (lever): move a reliability dial from 70 to 95; at which point does the reviewer drop out? The shape is a step, not a line.
- Explanation prompt: why is 80% reliable often worse than a manual process?
- Non-code: an invoice-matching agent that is right 4 times in 5 still needs every invoice checked.
