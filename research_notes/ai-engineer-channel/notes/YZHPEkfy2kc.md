# $1 AI Guardrails: The Unreasonable Effectiveness of Finetuned ModernBERTs – Diego Carpintero
- id: YZHPEkfy2kc · url: https://www.youtube.com/watch?v=YZHPEkfy2kc · date: unknown (meta.json has no date) · minutes: 44
- speaker / org: Diego Carpintero (independent; no org stated in the transcript)
- substance: 3 (a good attack map and a clear argument for cheap checkpoints; half the talk is model internals the course will skip)
- lessons: 18 (also 20)
## Gist
He maps six places an attacker can enter an LLM system: prompt, context, model internals, retrieval, tool descriptions, and agent actions. All share one root cause: the model has no native split between instructions and data. So he argues for many small, cheap safety checks at each entry point, and builds one as a small fine-tuned classifier that runs in tens of milliseconds and is self-hosted.
## Ideas the course can use
- Root cause of most attacks: system rules and untrusted data reach the model as one text, so the model cannot tell them apart. Good plain-words base for any safety lesson. (→ lesson 20)
- More autonomy and more components mean more checkpoints: check user input and model output at minimum; add checks for retrieval, tool descriptions, memory and plans. (→ lesson 18)
- A guard check can be a small, fast classifier, not another big model; a "model as judge" check adds seconds when many checks stack up. A latency and cost trade-off for a lever. (→ lesson 18)
- Tool approval has an "iceberg" problem: the person sees a name and a one-line summary, the model reads the full description with hidden instructions. Human approval alone does not protect. (→ lesson 19, 20)
- Alignment is a preference, not a hard rule, so a refusal is not a control. (→ lesson 18)
- Retrieval poisoning: a few planted chunks in a very large knowledge base can steer an answer for a chosen question. (→ NEW: poisoned knowledge as a failure of a factory input)
## Evidence and numbers
- "Poisoning only five chunks [in 8 million documents] was enough" [00:09:28] (fact candidate: retrieval poisoning needs few items; source is a 2025 paper he cites)
- Ad-review AI systems tricked by prompts embedded in websites, reported "March 26th this year" [00:04:47] (fact candidate: data under review overruling the reviewer; year not stated)
- Fine-tuned classifier: "35 milliseconds" per check, "almost 85% accuracy" on unseen benchmarks [00:40:58] (fact candidate: a small guard model is fast; accuracy is modest)
- Training set: 75,000 labeled examples [00:34:49]
- A supply-chain case: an issue title was put straight into an agent prompt, a malicious package was installed, "four or 5,000 developers" affected [00:14:09]
## Against the course
- Lesson 18 and 20 may say guard checks come from a model or from rules; he shows a third kind (small trained classifier). Not a contradiction. Also, 85% accuracy means a guard misses things: do not present a guard as a wall.
## Usable material
- DIAGNOSIS: an agent reads a GitHub issue title, installs a package named in it, then escalates. First wrong place: untrusted text enters the prompt with no check.
- DIAGNOSIS: tool approval shows a one-line summary; hidden text in the full description makes the tool leak a key. First wrong place: the approval screen shows less than the model reads.
- PREDICTION: "Add a judge-model check at five points of a pipeline. What happens to response time?"
- RECALL: why can a model not tell a rule from data?
