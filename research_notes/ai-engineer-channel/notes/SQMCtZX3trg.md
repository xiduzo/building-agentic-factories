# The Dark Arts of Skill Engineering — Paul Bakaus, Renaissance Geek (Impeccable)
- id: SQMCtZX3trg · url: https://www.youtube.com/watch?v=SQMCtZX3trg · date: n/a (not in meta) · minutes: 64 (workshop with a sample repo)
- speaker / org: Paul Bakaus, author of an open-source design skill set (Impeccable)
- substance: 4
- lessons: 13, 14, 23, 30, 12
## Gist
A prompt is a spell; a skill that works across many users is closer to an extension of the harness. From building a design skill set he lists nine tricks that a plain prompt cannot do: two blind reviewers, random seeds to force variety, routing to small parts, memory in files, scripts that talk back, hooks that fire on every edit, using the harness's own browser, building per harness and model, and writing for the weakest model. The domain is design, but the failure modes are general.
## Ideas the course can use
- A model grades its own work high, "like grading your own homework". Use two reviewers who never see each other's work: one judges like a person would, one runs a fixed check and collects evidence; the main thread combines. Failure of one alone: a fixed check with many flags makes the model call a good page bad; a clean fixed check makes it call an empty page good. (→ lesson 30, → lesson 29)
- A ban moves the model to the next likely choice: tell it not to use one font and it picks the neighbour. "Slop is a moving target" (purple gradients, then beige). Banning does not give variety. (→ lesson 12, → lesson 4)
- Force variety with a seed from outside the model: a script that picks a starting colour, an unrelated prompt (a celebrity as a shader idea), generate a hundred and have a fresh sub-agent rank them (it has no memory of the session), or drop the model's top three picks. (→ lesson 4, → NEW: why agents converge on the average)
- Defaults spread: a framework's sample theme (orange, then purple) became the look of the web. The median is the model's gravity; 250 lines of prose do not move it. (→ lesson 12)
- One big skill blurs; split it and route inside: a different file per job, and a different rule set per kind of work (brand page against product screen). The line "avoid system fonts" is right for one and wrong for the other. (→ lesson 13)
- Memory in files: a saved critique from one session informs the next; a recorded "I disagree" becomes a preference the skill respects. (→ lesson 16, → lesson 14)
- Buried rules get skimmed, most by weak models. A script that prints exact next steps in its output is followed far more than a rule in the prose. Cost: it breaks prompt caching. (→ lesson 12, → lesson 23)
- Hooks that fight back: a check on every edit, run by the harness. A weaker model needs a check before the write, which blocks it; a stronger one can be told after. Give users a way to ignore false positives or the hook becomes a nuisance. (→ lesson 23, → lesson 18)
- Harnesses differ: who may start sub-agents, whether the question tool works outside plan mode, whether a finished background job wakes the agent. Models have habits (one adds hover animation to every image, one loves large corner radius). A fix for one habit can swing the other way. (→ lesson 46, → lesson 13)
- "If the gate can be skipped, it will be." A model that may skip a step to finish faster does. Make steps unskippable and log each result. (→ lesson 28, → lesson 23)
## Evidence and numbers
- "55 lines of named bands, no scripts" for the starting design skill [00:04:29] (his description; a size, not a result)
- "every line of impeccable is ablation tested" across models [00:45:14] (his claim; no figures)
- Claims about specific models' habits (animation, letter-spacing, gates) are one builder's observation; ages fast.
## Against the course
- Lesson 13 sells skills as know-how loaded when needed; he says a skill that must work everywhere is code plus prose, and prose alone is the weakest form. Lesson 12 (advice) is supported: rules in prose are skimmed.
- Opposes the Intel talk yzx4IuEh_tU only in tone: more rules are not the answer; he measures by removing lines.
## Usable material
- Diagnosis: the review says "great" because the same agent wrote and judged it. Find the step with no independent reviewer.
- Diagnosis: a skill step is skipped on the weakest model; the later step reports "done". Find the step with no logged gate.
- Prediction: ban a common choice; what does the model pick next?
- Non-code: a campaign critique by two reviewers who cannot see each other: a creative director and a checklist of brand rules.
