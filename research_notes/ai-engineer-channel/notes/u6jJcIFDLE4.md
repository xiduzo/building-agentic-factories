# Why We Killed Our Multi-Agent Pipeline — Subbiah Sethuraman and Abhilash Asokan, ZS Associates
- id: u6jJcIFDLE4 · url: https://www.youtube.com/watch?v=u6jJcIFDLE4 · date: unknown (meta has no date) · minutes: 15
- speaker / org: Subbiah Sethuraman and Abhilash Asokan, AI engineering, ZS (a tech firm that serves pharma companies)
- substance: 5 (a clean failure story with a diagnosis that maps to lessons 8 and 39, plus a non-code domain)
- lessons: 8, 39 (also 17)
## Gist
A pharma analytics system copied a human analyst: one agent each to detect a signal, localize it, find the driver, and synthesize, joined by an orchestrator. Each agent found a correct fact, but the final answer was incoherent. They rebuilt it around what a plain coding agent did in an empty directory: one agent owns the reasoning, deterministic code finds signals, and a domain knowledge graph steers where the agent may look.
## Ideas the course can use
- Split the work by who owns judgment, not by how a human organized the job. "Not introducing human constraints or design constraints into architecture" [00:13:48]. (→ lesson 39)
- Failure shape: every agent is right locally, the whole answer is wrong, because "no single agent ... understands the end-to-end picture" [00:04:31]. The cause was right (payer moved the drug to a worse tier), the action ignored the payer, so the outlook did not fit the action. (→ lesson 39, handoff loses things)
- Three causes, in the speaker's words: a model doing a job statistics can do, context lost at each handoff, and no shared domain knowledge. (→ lesson 8, lesson 39)
- Put the deterministic part in plain code: a scheduled scan finds signals, applies thresholds and ranking, puts them on a queue, and the agent "wakes up" to investigate, "not to identify" [00:07:51]. (→ lesson 8; → lesson 44 stations)
- Keep parallelism, drop distributed judgment: sub-agents may do a focused investigation and return results, "not the reasoning or the judgment" [00:09:02]. (→ lesson 17, lesson 39)
- A domain knowledge graph used as a "control plane": it limits what the agent can look at and which hypotheses it can test; each edge is a hypothesis; the loop is entity, neighbours, hypothesis, check data, keep or drop. (→ NEW: domain map as a bound on investigation)
## Evidence and numbers
- Example output: prescriptions "dropped 18% in a territory" over about four weeks [00:03:27] (illustrative, from their sample packet)
- After "50 plus turns" the agent produces in "20 30 minutes" what an analyst needed "three or four weeks" for [00:13:28] (self-reported, no method given; fact candidate with a caveat)
- "it's not the LLM which failed. It's the way how we split the work" [00:04:44]
## Against the course
- Lesson 39 teaches planners with isolated workers for separable jobs. This talk says an investigation with linked causes should have one owner of judgment. Consistent with lesson 39's "one writer is the safe default", but a lesson should say that a pipeline mirroring human job steps is a trap.
- Speakers' first instinct, redesigning topology and handoff schemas, was rejected in favour of observing a simple agent. That nuances lesson 24 (every harness part is a guess) in a useful way.
## Usable material
- DIAGNOSIS: a four-agent figure (signal, source, driver, synthesis). Each box is correct; the work first goes wrong at the handoff into synthesis, where the weight of the payer cause is lost. Strong candidate.
- Non-code domain: sales analytics in pharma; also fits finance or marketing variance analysis.
- Prediction: "Signal detection is done by a model in every run. What do you move to plain code?" (answer: the detection, with thresholds)
- Explanation prompt: why does a correct cause plus a wrong action make the outlook wrong?
