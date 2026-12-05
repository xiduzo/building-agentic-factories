# We Trust AI Agents That Break Every Day
- id: mJ7q8CuVmbw · url: https://www.youtube.com/watch?v=mJ7q8CuVmbw · date: unknown · minutes: 22
- speaker / org: Shy Ruparel, Temporal (developer advocate)
- substance: 3 (survey numbers plus a clear crash-recovery demo; vendor framing)
- lessons: 45, 31
## Gist
A vendor survey of 554 engineers shows daily agent use is high but production use is about half, and failures are frequent even among people who trust the output. The top blockers are tracking state and debugging, not the model. The demo kills a worker in the middle of a payout workflow, and the workflow resumes without repeating model calls because every step is recorded.
## Ideas the course can use
- The goal is not zero failures; it is that failures cost nothing [~00:06:00]. (→ 45)
- Split roles: the workflow owns the money and the state and is deterministic; the model has a "really bounded" job, and if it fails the payout continues without the brief [00:19:23]. (→ 45, 49)
- Record each step with its result; after a crash, a new worker resumes from the last good step and does not pay for model calls again. (→ 45)
- Retries are a policy, not a loop in each step. A bad model output is just a failed step. (→ 45)
- A human approval is also an event that is stored, so it still counts when nothing is running; the wait can last a year. (→ 45, 49)
- Observing a failure is not recovering from it; the record you debug should be the record you replay [~00:20:30]. (→ 31)
## Evidence and numbers
- "80.8% of engineers use agents daily, but only 49.1% run them in production" (description; survey of 554, vendor report).
- 85.5% trust output at least somewhat [00:05:05]; 41.1% hit agent issues daily or more; 16.4% hourly [00:05:31].
- Top blockers: tracking state across services 35.7%, debugging 30.9%; 22.2% lose progress to crashes [~00:10:00]; only 13% "very confident" they can observe and debug at scale [00:10:28].
- Where people go for help when an agent breaks: YouTube was the top answer [00:09:56].
- Large firms (5,000+): about one in five take months to deploy an agent, others about one in 20 (as said).
- Success paradox: she says teams calling themselves successful hit issues more often, and agent count and issue frequency were not correlated.
## Against the course
- None found. Keep survey numbers as vendor-sourced facts.
## Usable material
- DIAGNOSIS (lesson 45): nine-stage payout; worker dies after funds are reserved; no record of the step. Fault is state kept in process memory.
- Prediction: "Worker dies after the model wrote a brief and before approval. What is repeated?" Options: nothing, the brief, the whole run.
- Finance non-code case already fits lesson 56.
