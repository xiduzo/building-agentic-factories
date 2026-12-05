# From Stateless Nightmares to Durable Agents
- id: flf_IKnFYnE · url: https://www.youtube.com/watch?v=flf_IKnFYnE · date: unknown (meta empty) · minutes: 22
- speaker / org: Samuel Colvin, Pydantic
- substance: 3 (the clearest short account of replay)
- lessons: 45, 34
## Gist
A demo with two agents playing twenty questions, then a deep research agent. Without durability, a killed process restarts from zero and pays for every call again. With a durable engine the workflow code replays and gets saved answers back at once, then continues at the first call it has not done.
## Ideas the course can use
- Replay: the earlier calls return in about 5 ms because the engine hands back the saved result. "As if you've set up caching on each individual call." The agent code has no resume code. (→ lesson 45, step 5)
- Split: workflow code does no I/O and no randomness; anything that does I/O is an activity that is recorded with its inputs and outputs. (→ lesson 45)
- The call that was running at the crash must run again from scratch: "activities have to run again". Only finished calls are saved. (→ lesson 45, step 6)
- Deep research is the same loop as twenty questions: plan, parallel searches, one analysis. (→ lesson 34)
- An agent is a small task, and a bigger agent is built from several; durable execution replaces graph snapshots with finer ones. (→ NEW: agents as parts)
- Evals can mislead: a model looked faster and cheaper because it "just invents an answer that's wrong and I wasn't checking it". (→ lesson 48 or the evals lesson)
## Evidence and numbers
- "even very intelligent LLMs get themselves completely confused"; a run can take "up to like 50 steps" [00:02:57] (speaker's demo, not a measured rate)
- "the first bunch of calls to the LLM responded in like 5 milliseconds ... not actually sent to the LLM" [00:09:58]
- "I added 20% of the time it's going to break" [00:07:15] (demo setting)
- Eight cents spent so far on one analysis run [00:16:36] (demo, not general)
## Against the course
- None found.
## Usable material
- Failure story for a diagnosis: the eval table shows a cheaper, faster model; the cause was that it made up answers and nobody checked them.
- Prediction: the process dies in the analysis step; which earlier steps run again? (none) Which step runs again? (analysis)
- Non-code: sales research list, a market report.
