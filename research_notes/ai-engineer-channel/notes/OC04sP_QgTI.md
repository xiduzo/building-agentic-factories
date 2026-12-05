# Ensure AI Agents Work: Evaluation Frameworks for Scaling Success — Aparna Dhinkaran, CEO Arize
- id: OC04sP_QgTI · url: https://www.youtube.com/watch?v=OC04sP_QgTI · date: unknown (2024-25) · minutes: 15
- speaker / org: Aparna Dhinkaran, Arize (vendor)
- substance: 3
- lessons: 51, 31
## Gist
Every agent has a router (decides the next step), skills (the chains that do the work) and memory (state). Each is a place to fail, so each needs its own evals, so you can say at which layer a failure began. Voice agents add audio-level evals.
## Ideas the course can use
- Router, skill, memory as a vocabulary for agent parts, independent of framework. "The router is the boss": it picks which skill to call and with which parameters. (→ lesson 31; lesson 51)
- Router evals: did it pick the right skill, and the right arguments? Skill evals: relevance of retrieved chunks, correctness of the answer, plus code checks. (→ lesson 51)
- Convergence: the same task should take a similar, small number of steps each time; the same skill built on two vendors can take very different step counts. Count steps. (→ lesson 51; → NEW: path length as a metric)
- Put evals at every layer of the trace so you can tell whether the fault began at the router, the skill or elsewhere. (→ lesson 51; → diagnose)
- Voice: evaluate the audio chunk itself (intent, speech quality, transcription accuracy, tone), not only the transcript. (→ lesson 51)
- Leaders should ask: what is the control flow, do we evaluate the router, and is it passing right parameters? (→ lesson 51)
## Evidence and numbers
- "over 1 billion calls made in call centers" with voice assistants [~00:01:30] (vague; vendor claim, would need a source)
## Against the course
- none found.
## Usable material
- Diagnosis: user asks for leggings, the agent hands them to customer service. First wrong part: router (right tool, wrong skill).
- Prediction/lever: "Same task, step count varies from 5 to 12 across runs: is that a quality problem?" (convergence)
- Non-code: e-commerce returns vs product search.
