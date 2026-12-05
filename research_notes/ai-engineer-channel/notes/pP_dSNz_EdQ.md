# The Unreasonable Effectiveness of Prompt Learning – Aparna Dhinakaran, Arize
- id: pP_dSNz_EdQ · url: https://www.youtube.com/watch?v=pP_dSNz_EdQ · date: 2026-01 (approx; content looks mid or late 2025) · minutes: 11
- speaker / org: Aparna Dhinakaran, Arize (eval and observability vendor)
- substance: 3
- lessons: 27, 51, 12, 58
## Gist
Instead of training a model, learn the instruction file: run a coding agent on a set of tasks, check with tests, have a model judge explain each failure in words, feed those explanations to a meta prompt that writes rules, and append them to the agent's rules file. On a benchmark of 150 examples, two coding agents solved more issues. The claim is that the quality of the explanation from the judge is what makes it work.
## Ideas the course can use
- Learning from English feedback beats a bare score: a student who gets "70%" improves slowly; one who gets "you missed these concepts" improves faster. The same applies to agents' instruction files. (→ 12, → 27)
- Loop: agent writes patch, tests run, a model judge says pass or fail and why, a meta prompt turns the explanations into rules for the instruction file, rerun. System prompts of big coding agents are long and "repeatedly iterated on", not static. (→ 12, → 24, → 58)
- The judge's explanation is the key part; write the judge prompt with care, and name the categories of mistake (parsing errors, unhandled cases). (→ 27)
- A rule file as learned memory: "like the film about the man who writes down what he forgets". (→ 16, → 12)
## Evidence and numbers
- "SWE-bench Lite... 150 examples" used for learning [00:06:04]
- One agent about 30% issues resolved, another about 40% at baseline [00:04:25]
- After learning rules: "5% more GitHub issues resolved" for one, "15%" for the other [00:08:30] (vendor result; unclear whether on held-out data; do not use as fact without checking)
- Claims the method needed fewer loops than a prompt optimiser (named) [00:09:16]
## Against the course
- Compare with Ramp (WJTQBENv0KI), who tried automatic prompt tuning with a similar method and saw no gain on their task: two vendors, opposite results. Also lesson 12 (instruction files are advice): rules learned from failure may be advice that overfits the benchmark set. Lesson 58 (self-improving unproven) gets a contested data point.
- Missing from the talk: evidence of a held-out test set and of rules that would break other things.
## Usable material
- Prediction: "A rule file learned from 150 failures is added. What would you check before keeping it?" (held-out tasks)
- Explanation prompt: why does a reason from the judge help more than a number?
- No failure story; thin.
