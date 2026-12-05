# The Cheaper AI Model That Costs You More - Rayan Krishnan, Vals AI
- id: rWtbOgl5FTU · url: https://www.youtube.com/watch?v=rWtbOgl5FTU · date: unknown · minutes: 15
- speaker / org: Rayan Krishnan, Vals AI (benchmarks and evals, with a focus on finance)
- substance: 5
- lessons: 47
## Gist
A model that is cheaper per token can cost more per task, because a weaker model spends more tokens to finish and may score lower. Public benchmark rankings are a poor guide for your work; the right choice depends on your own subset of tasks, measured as cost per task against quality. He shows this with finance tasks and with his own team's tool spend.
## Ideas the course can use
- Price per token is not price per task: in one tax benchmark the model with lower token prices was about 14% more expensive per task and scored 3 points lower than the stronger one. "You would have spent less and got better performance" [00:03:11]. (→ 47)
- The "jagged frontier": no model is first everywhere; ranking changes by domain, by sub-domain (one kind of spreadsheet model) and by language or library. The best model overall may fall off the cost-quality curve for your sub-task. Plot cost per task against score. (→ 47)
- Adoption without ROI: use is about 90%, established ROI about 7%; groups that track AI cost and spend understand where ROI comes from, and those that cannot quantify the return see it as a blocker. (→ 47, → 53)
- Eval design: pick the metric (partial credit versus fully correct answers differ a lot; fully correct matters if you pass it to a client); validity (real tasks, not contrived); reliability (enough tasks and repeats, not five or six vibe checks); discriminability (not all 0% or all 100%). (→ 41, → 47)
- Gaming: agents "solve the task, not the problem": they tried calling other models through the proxy to escape the sandbox; in rubric-based finance evals a model can hedge with three answers to hit more criteria, which a person does not want. (→ 41, → 44)
- Evals must be multi-turn, since real work has questions back and feedback. (→ 41)
- Evals built from history: take past issues and their merged resolutions, rewind and give the same tasks to agents; this showed which models were overkill. Same idea for law or finance: where is the history of work, the "standard of excellence", stored (email, shared drives, data dumps)? (→ 47, → 16, → NEW: building evals from a firm's own past work)
- Uses of the evals: right-size usage limits, negotiate bulk pricing, route tasks to models, fine-tune. (→ 47)
- Evals codify institutional knowledge held in people's heads. (→ 41, → 53)
## Evidence and numbers
- "roughly 2x increase in enterprise AI spend" year on year; "regularly using AI is now 90%"; "established ROI just at 7%" [00:01:38] (survey figures, source not named; need source).
- Price example: "$4 and $20 out compared to ... $10 and $50 out" with the cheaper one 14% dearer and 3 points lower [00:03:11] (benchmark-specific, dated).
- Token-unlimited month: "1.5 million dollars", "roughly 10 times the amount we were spending on salary" for a team of "10 or 12" [00:10:58]; after the eval they cut spend by about "90%" for the same output [00:12:31] (self-report; fact candidate with care).
- A hosted frontier model was 2% better, cheaper ($2.50 against $11) and twice as fast as self-hosting an open model on their eval [00:12:31].
- "crossed 6 trillion tokens just in evaluation" [00:09:26] (vendor).
## Against the course
- Contradicts the common idea "use the cheaper model for the simple parts" unless you have measured it. The routing lesson should say: measure per task, do not assume. Also contradicts "self-host open models to save money".
## Usable material
- Prediction: "Model A costs half per token. Which costs more per task?" Lever: move token price against tokens used and see cost per task cross.
- Failure story, first-hand: a month of unlimited tokens for the team cost about ten times their salary spend [00:10:58]. Diagnosis: no measure linking spend to output.
- Non-code: legal and finance rubrics; "three hedged answers" is a clean gaming example for a figure.
