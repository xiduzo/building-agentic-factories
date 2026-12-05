# AI Agents, Meet Test Driven Development
- id: U3MVU6JpocU · url: https://www.youtube.com/watch?v=U3MVU6JpocU · date: unknown (meta has none) · minutes: 29
- speaker / org: Anita (first name only in transcript), growth and education lead at Vellum (workflow tooling vendor)
- substance: 3
- lessons: 26 (also 28, 51)
## Gist
A build cycle for AI products that mirrors test-driven development: experiment, evaluate against a test set, deploy, then monitor and feed real cases back. Then a five-level scale of how much an AI workflow decides on its own (L0 to L4), and a demo of a writer and editor agent loop. Ends with a product and SDK pitch. Transcript timestamps for this talk are coarse; times below are approximate (by position).
## Ideas the course can use
- Four-stage loop: experiment (prove the model can do it), evaluate (hundreds of examples, ground truth from domain experts), deploy with monitoring, capture production cases and feed them back into evaluation. (→ lesson 51, 26)
- Domain experts, not engineers, should tune prompts and write the test examples; this saves engineering time. (→ lesson 25, 51)
- Decide priorities early among quality, cost, speed, privacy; no system gets all of them. (→ NEW: trade-offs lever, lesson 51)
- A model can grade another model's output when there is no ground truth; use real expert data where possible, since synthetic benchmarks do not test your case. (→ lesson 27, 30)
- Check at every step, not only at the end: guardrails on internal steps. For agents, grade behaviour (right decision, right tool) as well as the answer. (→ lesson 26, 31)
- Production hygiene: log every call, retries and a fallback model for outages, versions and staged roll-out so a prompt change does not break another part, and release AI changes on their own schedule, not the app's. (→ lesson 57)
- Levels of autonomy: L0 model reasons inside one prompt; L1 chooses tools; L2 plans and runs a finite sequence of steps; L3 stays alive, watches mail or chat and acts or asks; L4 invents its own workflows (called out of reach now). (→ NEW: autonomy ladder for a factory)
- Writer and editor loop: an editor model grades the draft against written rules, feedback goes back via memory, loop ends on a pass criterion or a cap. (→ lesson 28, 30)
## Evidence and numbers
- "Cursor... just hit 100 million ARR in just 12 months... fastest growing SaaS" [00:00:30 approx] (do not use; pitch and dated)
- "two months ago OpenAI had four hours of downtime" as the reason for fallback logic [~00:12:00] (fact candidate: provider outages happen; date-bound, unverified)
- Demo article loop took "around 118" seconds, "usually around 300 seconds" with more rounds [~00:26:00] (demo figure only)
- Loop in the demo breaks when editor says "excellent", "which actually rarely happens"; capped at one round [~00:25:00] (illustrates pass criterion plus cap)
## Against the course
- Check which level scale lesson on autonomy exists before adding this one; the five levels are the vendor's own and "not set in stone".
- Says an LLM judge is "a very standard and reliable way"; later talks in this batch (xLxhT2ZI7UM, 7WUzHIF32vA) challenge that. Relevant to lesson 27.
## Usable material
- Non-code: SEO article process (research competitors, find gaps, write, edit); a marketer's presentation agent at L3.
- Prediction: a loop ends only when the judge says "excellent" and it almost never does; what stops it? (cap).
- Explanation prompt: why should subject experts write the test examples?
