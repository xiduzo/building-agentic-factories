# What It Actually Takes to Deploy GenAI Applications to Enterprises: Arjun Bansal and Trey Doig
- id: 42q8OmAF_Gw · url: https://www.youtube.com/watch?v=42q8OmAF_Gw · date: 2024 (AI Engineer World's Fair 2024) · minutes: 21
- speaker / org: Trey Doig (Echo AI, call analysis) and Arjun Bansal (Log10, evaluation tools)
- substance: 2 (two vendor pitches; one useful point on judge bias and on building trust in week one)
- lessons: 53, 56, 51
## Gist
Echo AI reads every customer conversation with models, instead of a small human sample, and says enterprise buyers care most about trusting the accuracy. Log10 shows an "auto feedback" judge, trained from a few human-graded examples, that closely tracks human grading, and a workflow where solution engineers override scores and feed fine-tuning data.
## Ideas the course can use
- Sampling versus full coverage: a human can check about 5% of conversations; a model can read all, and surfaces things you did not know to look for. (→ 56, 54)
- Build trust early: show the buyer insights within seven days, then work toward an agreed accuracy by sampling together. (→ 53, 49)
- Judges have known biases: prefer their own output, favour the first option shown, favour long answers. (→ 51)
- Use judge output for three jobs: monitor quality, triage what humans look at, build good datasets; a human can override a score and that becomes training data. (→ 51)
- Public mishaps used as examples: an airline chat bot invented a refund policy and the airline was made to honour it; a dealer's bot was persuaded to sell a truck for a dollar. (→ 18, 49; well-known cases that need a source)
## Evidence and numbers
- "45% improvement in evaluation accuracy" from per-annotator models, a stronger base model and fine-tuning, on a summary grading task [00:12:54] (vendor research).
- Equal to "1,000" labelled examples using "just 50" [00:12:54]; "20 F1 point improvement" in one use case [~00:14:30] (vendor claims).
- "we like to say 95% accurate" [00:08:00] (vendor).
## Against the course
- None found. The 2024 date makes the model names and numbers old.
## Usable material
- Non-code: a customer-support lead who samples 5% of calls, versus every call scored by a model; the manager's trust needs a human-checked sample.
- Failure story (second-hand, public): the refund policy invented by a chat bot (an airline, a tribunal ordered the airline to honour it). Needs a source before use.
