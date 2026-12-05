# Anthropic's CCA Exam as a Field-Guide for Agentic Engineering — Frank Coyle, UC Berkeley
- id: Z-c11pV_uvU · url: https://www.youtube.com/watch?v=Z-c11pV_uvU · date: unknown · minutes: 20
- speaker / org: Frank Coyle, lecturer, UC Berkeley
- substance: 3
- lessons: 53
## Gist
A teacher walks through the scenarios of a vendor certification exam and names, for each, the anti-pattern the exam punishes: unchecked loops, one agent with every tool, shared context that fills with sub-task output, and interactive prompts in a pipeline. His frame: learning what not to do leads to what to do.
## Ideas the course can use
- Anti-patterns as a teaching device, as patterns are: each failure has a name and a fix. (→ 53, → diagnoses in general)
- A loop must read why the model stopped (wants a tool, finished, ran out of tokens) and act on it; the model never runs a tool itself, your code does. (→ 4 or 5, whichever covers the loop; → 22)
- Check confidence at the end of a loop and escalate to a human when low: a place to put a human. (→ 21)
- Do not give one worker every tool; one job, one or two tools, like hiring a specialist instead of someone who "can do anything". (→ 17 or the lesson on roles)
- Give a critic only the claim and the evidence, not the maker's reasoning, to avoid agents drifting to one view ("group think"). (→ 33 or the lesson on review by a separate worker)
- Fork a side task so its tokens do not pollute the main context; bring back only a summary; compact when the context passes a limit. (→ 46)
- Rules in layers: project level, folder level, directory level. (→ 46, → 53)
- A pipeline must not ask questions: run without interactive prompts. Batch mode costs less in return for slower results. (→ 41, → 47)
- Loops are the third building block, after sequence and choice; he cites a 1966 proof that sequence, choice and loop suffice to compute anything. (→ NEW: why a loop is what makes it an agent)
## Evidence and numbers
- Exam: five domains, "agentic architecture, 27%", Claude Code configuration 20% [00:03:11] (fact candidate, will age)
- "released in March", $99, once every 6 months [00:02:30] (will age; vendor-specific, keep out of lessons)
- Batch mode: "50% fewer token cost" for a result "in at least 24 hours" [00:18:40] (fact candidate, vendor claim, ages)
- Compact above "150,000 tokens" as an example limit [00:16:30] (illustration only)
## Against the course
- None found. He frames "loops are the new thing" as old: it is the loop that gives power, which matches the course's agent definition.
## Usable material
- Diagnosis: a research system whose agents all agree; the critic saw the maker's notes. First wrong: what the critic was given.
- Diagnosis: a CI job hangs overnight; the agent waited for a permission answer.
- Prediction: one worker with ten tools versus three workers with three tools: which picks the wrong tool more often?
- Non-code: log scanning forked to a side worker that returns a summary.
