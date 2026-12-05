# Designing Agents (The Floor Is the Frontier) — Ben Hylak, Raindrop
- id: jHMiYtjoJfA · url: https://www.youtube.com/watch?v=jHMiYtjoJfA · date: not in meta (2026 AI Engineer event) · minutes: 20
- speaker / org: Ben Hylak, CTO and co-founder, Raindrop (agent monitoring; talk contains product mentions)
- substance: 3
- lessons: 7, 24 (also module 9)
## Gist
Eval advice is still written for the chatbot era. For agents, the speaker says: write evals like code tests, keep them as code, and focus on raising the floor (the worst thing the agent can do), because the floor breaks user trust. For each production issue know when it started and how many users it hits. He gives three tactics for finding issues in traces. The talk planned Q&A and skipped most of it.

## Ideas the course can use
- Ceiling versus floor: ceiling is the most surprising thing the agent can do; floor is the worst (recommend a competitor, delete data, send a slop email). The floor breaks trust. (→ NEW: floor and ceiling, or lesson 24/module 9)
- "Evals" is a loose word: labs and companies do different jobs, so companies should not copy lab benchmarks. (→ lesson 7)
- Whether to build evals depends on user count and how much the user must catch errors; autocomplete errors are cheap to undo, a doctor agent is not. (→ NEW: responsibility shape)
- Big fixed eval sets rot: change the harness and many tool-call evals stop meaning anything. (→ lesson 24, guesses in the harness)
- Offline evals should look like tests, run locally, kept as code, because the prompt is now the whole harness. (→ lesson 26)
- For each issue ask two things: when did it start (what changed: model, prompt, downstream?) and what share of users. (→ NEW: diagnose by start time and reach)
- Clusters are not issues: clustering traces cannot be tracked over time and its boundaries are not yours (a cluster of "price issues" can hold different root causes). (→ diagnosis)
- Do not ask an agent to find anomalies; compute deterministic signals (keyword frequency spikes) and ask the agent to investigate those. (→ lesson 8)
- Write classifiers as code and run them over traces at scale. (→ NEW: code over traces)

## Evidence and numbers
- "you switch to Claude code CLI and now 80% of your evals suck" [00:04:21] (anecdote, not a measurement)
- "do you actually delay ... 2 weeks to update your evals or not? I think most people would say no." [chapter starting 00:05:16] (opinion)
- Experiments become valuable at tens of millions of messages a day; not for five to ten users [00:14:33] (opinion)

## Against the course
- Nuance for lesson 26: he distrusts big eval sets, favors small tests as code. Not a contradiction.
- Transcript says little on pitch items beyond tactics; no data shown.

## Usable material
- Diagnosis: "refund calculated wrong" and "wrong price quoted" land in one cluster though root causes differ.
- Prediction: an issue appeared three days ago and hits 2 percent of users; what is the first question? (what changed three days ago).
- Non-code: a report agent that sends a draft email to a customer is a floor failure.
