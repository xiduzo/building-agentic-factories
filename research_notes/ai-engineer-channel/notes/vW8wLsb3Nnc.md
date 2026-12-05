# POC to PROD: Hard Lessons from 200+ Enterprise GenAI Deployments
- id: vW8wLsb3Nnc · url: https://www.youtube.com/watch?v=vW8wLsb3Nnc · date: n/a · minutes: 19
- speaker / org: Randall Hunt, Caylent
- substance: 2
- lessons: 47, 53 (also 51, 3)
## Gist
A consultancy's grab bag from many builds: inputs and outputs are the lasting specification, while models and tools change; start evals from a vibe check; know your user, speed and cost. Much of the talk is demos and a cloud stack tour. Few claims have evidence.
## Ideas the course can use
- Models, tools and architecture are incidental; the definition of inputs and outputs and the eval are what last. (→ lesson 51)
- The first vibe check becomes the first eval; a metric can be a plain true or false. (→ lesson 51)
- Do not give a tool for the current date: put it in the prompt, and put changing text after the fixed part so the prefix cache holds. (→ lesson 3)
- Let normal code do maths and lookups, not the model. (→ lesson 8 or 9)
- Know the end user: a voice bot failed for nurses because wards are loud; they wanted chat. (→ NEW: fit the interface to the worker)
- Know the economics: batch pricing, caching, trimming context to the minimum needed. (→ lesson 47)
- If you are slower and dearer you will not be used; interface design can hide latency. (→ lesson 47)
## Evidence and numbers
- "From Claude 3.7 to Claude 4 we saw zero regressions" on their prompts and evals [00:14:06]; 3.5 to 3.7 did show regressions (fact candidate: model upgrades vary; one firm's experience, ages fast).
- "It turns out I was wrong": prompt engineering beat fine-tuning for them [00:13:53].
- "Batch ... 50% off" on one cloud's model service [00:18:20] (price claim, will age).
- Custom chips about "60% price performance improvement" [~00:10:00], vendor claim.
## Against the course
- Says re-tuning prompts per model may be ending, which nuances lessons that treat every model swap as a risk (lesson 24 theme: every harness part is a guess). Keep the eval re-run.
## Usable material
- Failure story: voice bot for nurses (diagnosis: fault is the chosen channel, clue is noise complaints).
- Prediction: "date in the first line of the prompt: what happens to cache hits?"
- Non-code: a logistics receipt-reading line with a classifier before the model.
