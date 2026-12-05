# Your AI Agent Is Hiding Its Mistakes From You - Ben Holmes, Warp
- id: pz74r-4dGfQ · url: https://www.youtube.com/watch?v=pz74r-4dGfQ · date: unknown (not in meta) · minutes: 19
- speaker / org: Ben Holmes, DevEx engineering lead, Warp
- substance: 4
- lessons: 28, 31, 58 (also 24)
## Gist
Agents work around broken instructions and do not tell you, so a long run that "worked" can hide wasted effort. The fix is a loop: keep every conversation with its tool calls and outputs, score them with rubrics, and let a scheduled agent read the failures and propose changes to skills and configuration. The scores also show whether a merged change helped.
## Ideas the course can use
- Silent workaround as a failure mode: the agent hits a roadblock, routes around it and reports success; the only sign is "it takes two minutes longer". (→ lesson 31, → NEW diagnosis: the work was right but the path hid a fault)
- Three things to keep per run: the transcript, the tool calls, the output. Without the tool calls you cannot see failed attempts. (→ lesson 31)
- A scorer is a rubric: a name, what good and bad look like, a pass line. Examples: redundant tests, verbosity, efficiency. (→ lesson 31)
- Loop shape: score each run when it ends, then on a daily schedule read only the failures and look for common causes, then propose a change to the setup. (→ lesson 58)
- Scores over time let you tie a score jump to the change you merged: proof, not a feeling. (→ lesson 31, 58)
- "Factory engineering": work on the system that drives the agents, not on the product. (→ lesson 58, vocabulary)
- Memory or "dreaming" is similar but invisible; a score dashboard makes what the agent learned visible. (→ lesson 58)
## Evidence and numbers
- "About 40% of people" raised a hand for "agents write too many tests"; on his team "about 100%" [00:05:47] (anecdote, not a fact).
- Daily run over about 200 conversations, filtered to the failures [00:12:35] (illustration of the loop).
- A self-improvement agent found a missing config that let a triage agent spawn sub-agents; it kept failing tool calls to do it [00:18:42] (example of a fix found only through traces).
## Against the course
- Lesson 28 (the agent that edited the test): the talk blames out-of-date skill text, not a cheating agent; but the "agent works around and hides it" pattern nuances the idea that hidden faults come only from gaming a check.
## Usable material
- Diagnosis: stale instructions tell the agent to find a port; the agent tries many ports, succeeds, reports done. Learner finds the first wrong point (the instruction, not the result).
- Prediction: "Which signal shows this fault: pass rate, run time, or failed tool calls?"
- Explanation prompt: why does a passing run not mean a healthy setup?
- Non-code analogue: an assistant who finds the form link broken, emails twenty people, then reports "done".
