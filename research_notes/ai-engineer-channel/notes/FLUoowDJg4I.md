# How I automate my own job at Hugging Face using agents — Niels Rogge, Hugging Face
- id: FLUoowDJg4I · url: https://www.youtube.com/watch?v=FLUoowDJg4I · date: unknown (meta has none) · minutes: 21
- speaker / org: Niels Rogge, machine learning engineer, community science team, Hugging Face
- substance: 3
- lessons: 42
## Gist
A non-coding job (find research whose weights sit on file-sharing sites, ask the authors to publish them on a model hub) was automated in two stages. Stage one was a fixed pipeline run by a nightly timer. Stage two, the follow-up to replies, became a free-roaming agent with one command-line tool and one skill. Result: thousands of outreach issues, two negative replies.
## Ideas the course can use
- Automate your own job by writing down the steps you already follow, then copy them as a pipeline. Start deterministic, loosen to an agent later when models improve. (→ lesson 42; → lesson 36 on workflow vs agent)
- Two stages, two designs: outbound step (predictable, cheap, on a timer) and follow-up step (open-ended replies, so an agent). Choose by how open the input is. (→ lesson 36 or 42)
- A small kit is enough: one command-line tool, one skill, one sandbox. Thousands of lines of custom workflow replaced by a short skill. (→ lesson 42)
- Fan-out: one container per item, all in parallel, each runs one agent loop on one issue. (→ lesson 37)
- A human stays at the trigger: the follow-up run is still started by hand, and results post to a team chat. (→ lesson 48)
- Slop control is evaluation, not a promise: he points to eval guides. (→ lesson 47)
## Evidence and numbers
- "out of the thousands of issues ... I've only had two negative comments" [~00:13:00] (fact candidate: acceptance of agent outreach; one team, self-reported)
- "more than 60 people actually upvoted that issue" for one popular paper [~00:13:00] (anecdote)
- Daily-papers account "crossed 90,000 followers without any involvement of me" [~00:18:00] (anecdote)
## Against the course
- He does not tell recipients the sender is an agent, because they might close it. Lessons on trust or disclosure may want to name this as a choice with a cost. (→ lesson 48)
- Workflow-vs-agent: he moved from workflow to agent as models improved, so "which is better" is time-dependent.
## Usable material
- Non-code example: outreach, community management, metadata clean-up.
- Prediction: "The follow-up replies are open-ended. Fixed pipeline or agent?"
- Explanation prompt: why is it fine for the outbound step to be a fixed script?
- Diagnosis idea: an outreach factory with no quality check sends spam; first wrong step is the missing evaluation.
