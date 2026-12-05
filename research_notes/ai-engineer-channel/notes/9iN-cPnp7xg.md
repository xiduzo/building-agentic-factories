# [Evals Workshop] Mastering AI Evaluation: From Playground to Production
- id: 9iN-cPnp7xg · url: https://www.youtube.com/watch?v=9iN-cPnp7xg · date: unknown (meta has none) · minutes: 85
- speaker / org: two solutions engineers at Braintrust (eval platform vendor)
- substance: 4
- lessons: 26, 31, 51 (also 27)
## Gist
A hands-on workshop on one vendor tool, but the concepts are general: an eval is a task, a test set and a score; run it offline before release and online on live traffic; feed bad live cases back into the test set; keep humans in the loop to check the judge. Much of the time goes to setup problems and tool clicks, which the course can ignore.
## Ideas the course can use
- Eval = task + dataset + score. A task is anything with an input and an output, one prompt or a whole workflow. Dataset needs only an input; "expected" and notes are optional. Score returns 0 to 1. (→ lesson 51)
- Offline (before release) versus online (grading live traffic, with a sampling rate you can start low and raise as you trust the metric, plus an alert if the score drops). (→ lesson 51, 31)
- Four-box reading of score against your own judgment: good output and high score is fine; good output but low score or bad output but high score means fix the eval; bad output and low score means the eval works and the app needs fixing. (→ lesson 51; strong candidate for a prediction or diagnosis step)
- Two kinds of score: model judge for subjective criteria, code for exact ones; use both. Give a judge one narrow criterion, explain the steps, give it only relevant input, and test the judge against human opinion. A strict code check that disagrees with the judge shows where to look. (→ lesson 27, 30)
- Judge scores vary: customers run trials, for example five runs, and average. Read the judge's stated reason; if it gives 100% to everything, fix the eval. What matters is the baseline you compare with, not an absolute number such as 80%. (→ lesson 31, 51)
- Flywheel: log live runs, find low scores or thumbs down, add those cases to the dataset, change, evaluate again. (→ lesson 51)
- Start small: a handful of rows and one or two scores is "tremendously helpful"; do not wait for a golden dataset; start synthetic, then move to real traffic. (→ lesson 51)
- Experts (clinicians, product staff) review and label; they are ground truth for both dataset and judge. (→ lesson 27)
- Evals are like tests: write ones that last months and measure stable qualities as the app changes; point them at the live task. (→ lesson 51)
- Change without data is a "vibe check"; a prompt that looks better can regress. (→ lesson 51)
## Evidence and numbers
- Four-box matrix of output quality versus score [00:10:39] (concept; no number)
- "do trial evals... run it maybe five times and then take the average" [00:43:05] (fact candidate: practice to average noisy judge scores; vendor customers)
- "if you have one or two scores and you have 10 rows in a data set, it's going to be tremendously helpful" [~01:12:00] (advice, not data)
- The vendor shipped its own AI feature only after a model finally reached the bar on its benchmark, rechecked every few months [~00:45:00] (anecdote)
## Against the course
- None found. The talk claims judge scores can be trusted if checked by humans; the course should keep that condition.
- Playground versus experiment, SDK and setup detail: tool-specific, skip.
## Usable material
- Diagnosis: judge gives 100% on every output, release looks good; first error is the unchecked judge.
- Prediction: good output, low score. What do you fix? (four-box)
- Non-code: a changelog writer scored on accuracy, completeness and format (one judge each, format by code).
- Explanation prompt: why compare to yesterday's score and not to 80%?
