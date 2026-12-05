# Lessons From A Year Building With LLMs
- id: qBHfQT3YtyY · url: https://www.youtube.com/watch?v=qBHfQT3YtyY · date: unknown (not in local data) · minutes: 35
- speaker / org: six co-authors of one white paper (Bryan Bischof, Charles Frye, Hamel Husain, Jason Liu, Shreya Shankar, Eugene Yan)
- substance: 3
- lessons: 51, 53, 12, 31
## Gist
A keynote with three parts: strategy (the model is not your moat; build what keeps quality under uncertainty), operations (talent and the eval skill set), tactics (assertions, judges, looking at data, guardrails). The thread is one loop: measure, look at real data, improve. It is advice from 2024-era LLM apps, not factories.
## Ideas the course can use
- Evals are "objectives": the way you state what the system should do. Any system that captures that is good enough to start. (→ lesson 51)
- The improvement loop is old (Toyota "genchi genbutsu": go and see). For agents, "go and see" means read real runs. "Value is only created when metal gets bent." (→ lesson 31)
- Break a vague output into checkable parts: instead of grading a "summary blob", check factual consistency, relevance, density; for extraction check title, price, rating. (→ lesson 26, 27)
- Judge model vs small trained checker: judge is quick to prototype but hard to align and slow (chain of thought, seconds); a small checker is fast but needs data. Choice depends on resources and stage. (→ lesson 27)
- Look at data regularly, not once: one team opens a new channel with all outputs of each new agent, then moves to daily batches. Look at slices that are easy to describe (source, keyword, topic). (→ lesson 31)
- Tie every trace to the version that made it (commit, model version, prompt version); pin model versions. (→ lesson 53, 31)
- Reference-free checks (does the summary contradict its source?) can run as guardrails on all new output. (→ lesson 18)
- Brandolini adapted: effort to catch and fix a defect is an order of magnitude more than to produce it. (→ lesson 48)
- Model is a small part of the system; the rest (data checks, monitoring, evals) must be kept up. (→ lesson 24)
## Evidence and numbers
- "an order of magnitude decrease every 12 to 18 months" in cost at three capability levels [00:12:08] (fact candidate: cost trend; speaker's claim from 2024, ages fast, review)
- Chain-of-thought judge "5 to 8 seconds" vs classifier "10 milliseconds" per request [00:27:16] (fact candidate, ages)
- Evals and data skills reachable with "four to six weeks of deliberate practice" [00:19:40] (speaker's consulting experience)
- Hire a machine-learning engineer only after you have data [00:22:43]
## Against the course
- Lesson 51/31 are consistent. The talk favors human binary feedback first; lesson 27 on work with no pass/fail should check that it says judges need alignment to people. Nothing contradicts.
## Usable material
- Satire segment ("how to ruin your business": buy more tools, hire a fine-tuner with no data, vague job titles) could turn into a diagnosis: a team keeps swapping tools while nobody reads outputs.
- Prediction: "Where do you look first when quality drops: the vector store, the model, or the outputs?"
- Explanation prompt: break a "good campaign brief" into three checks a script could run.
