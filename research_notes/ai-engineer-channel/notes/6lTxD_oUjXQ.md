# Effective AI Agents Need Data Flywheels, Not The Next Biggest LLM – Sylendran Arunagiri, NVIDIA
- id: 6lTxD_oUjXQ · url: https://www.youtube.com/watch?v=6lTxD_oUjXQ · date: unknown (2025) · minutes: 17
- speaker / org: Sylendran Arunagiri, NVIDIA (vendor)
- substance: 4
- lessons: 51, 47
## Gist
A data flywheel turns production logs and user feedback into ground truth, then uses it to test and tune smaller models until one matches the big one. NVIDIA tested this on an internal employee-support agent with a router that sends each question to an expert agent. A small model fine-tuned on a few hundred cases nearly matched the large one at far lower latency. Product pitch, but with a clean worked example.
## Ideas the course can use
- Flywheel loop: collect feedback, analyse and attribute errors, plan (pick models, make synthetic data, tune), execute and keep a regular cadence of tracking accuracy, latency and logs. (→ lesson 51; → lesson 47)
- Do not judge a size comparison before tuning: out of the box, the large model routed 96% right and the small one 14%, but after fine-tuning a small one came close (a 1B model 94%). "That's exactly where most enterprise evaluations get it wrong." (→ lesson 47; → NEW: tuned small model vs large model)
- Router agent picking one of several domain expert agents (HR, IT, finance, product docs) is a non-code example of a router. (→ lesson 31)
- Layered review of failures: from 495 unhappy answers, a model judge marked 140 as routing errors; an expert's manual check confirmed 32. The judge over-flagged. (→ lesson 51)
- Trade-off lever: accuracy vs latency vs cost; swapping to a smaller model gave large saving and lower first-token delay. Re-run as new models appear. (→ lesson 47)
## Evidence and numbers
- "96% baseline accuracy" for the 70B model, "below 14%" for the 8B, "94%" for tuned 1B [00:10:01-00:13:23] (vendor case study)
- Feedback form gave 1,224 data points: 729 satisfactory, 495 unsatisfactory; 140 flagged as routing by the model judge, 32 confirmed by an expert; ground truth set of 685 split 60/40 [00:10:51-00:12:26]
- "98% savings in inference cost", "70x lower latency" for the 1B model [00:13:23] (vendor claims; need source)
- Large model first token latency 26 seconds [00:12:26]
## Against the course
- Check lessons that say "pick the strongest model": this talk argues a small tuned model can match it for a narrow job (routing). Not a contradiction if the lesson is about open-ended work.
## Usable material
- Prediction: "8B model 14% vs 70B 96% on routing. After tuning on ~400 labelled cases, which is the best choice for cost?"
- Diagnosis: employees unhappy; 495 bad answers; first wrong part: only 32 were true routing errors, the rest elsewhere. Do not blame the router on a judge's word alone.
- Non-code: employee support (HR, benefits, IT).
