# Is a Faster Model Actually Faster? Test the Whole Job — Morgan Suo, MiniMax
- id: YvQ4BVTWfHI · url: https://www.youtube.com/watch?v=YvQ4BVTWfHI · date: unknown (meta empty) · minutes: 18
- speaker / org: Morgan Suo, MiniMax (model vendor; the talk presents a new model's internals)
- substance: 3 (the "measure the finished job" frame is general; the model internals are vendor detail)
- lessons: 47, 32
## Gist
A faster model does not mean a faster job. Using one non-code task, an analyst checking whether circuit-board suppliers turn AI demand into cash across about 14 company reports, he walks through model speed-ups (sparse attention, 4-bit storage, 4-bit expert weights, speculative decoding, reasoning effort) and says each needs a check on the finished work: sources that open, numbers that recompute, time and cost to a usable report.
## Ideas the course can use
- Define "done" before comparing models: agree what makes a report acceptable, then test on the same reports [00:14:51]. (→ lesson 47)
- Count the cost of a finished, usable result: retrieval, tool calls, retries, failed attempts, and "if a person must fix the report before use, count that work, too" [00:15:30]. This fits cost per accepted result. (→ lesson 47)
- Fast and wrong: a report comes back quickly but "misses a very important source" and someone must find it and fix the report [00:01:24]. (→ lesson 47, diagnosis)
- Averages hide what the user cares about: an average score stayed almost the same after 4-bit storage while one fine-grained score dropped by about 6.6% [00:08:28]. (→ lesson 47, 32)
- Report earns trust when claims can be checked: open the source behind a claim, check a calculation, see what evidence could change the conclusion. A non-code acceptance standard. (→ lesson 55/56 style, NEW: acceptance checks for a report)
- Median hides the wait: when load doubled from 32 to 64 requests, output per second rose but the P95 wait for first token rose from about 1.5 s to 11.3 s; set a deadline for the usable report, then choose a load that meets it [00:12:12]. (→ lesson 47, lever)
- Less thinking is not always cheaper in effect: lower reasoning effort used fewer tokens but accuracy fell from 80% to 68% on one coding task; a blank effort setting defaulted to the maximum [00:13:35]. (→ lesson 47, lever)
- Make the comparison repeatable: save model and runtime versions, prompt, settings, sources; keep failure examples; roll out small with a way to switch back [00:15:59]. (→ lesson 47)
## Evidence and numbers
- "the average score actually is almost the same. But the fine score there, it drops like 6.6%" [00:08:35] (vendor's own paper).
- "accuracy actually fell from 80% to 68%" for lower reasoning effort on one coding task [00:13:55] (single task).
- P95 first-token wait rose from about 1.5 to 11.3 s while throughput grew [00:12:12]. (vendor demo)
- Retrieval test: the model passed "all 39 requests", longest inputs about 830K tokens [~00:06:00].
## Against the course
- None found. Note he sells a model, and the talk gives no measured result for the research job itself; it describes what to test, not what was found.
## Usable material
- Diagnosis: a research report arrives in half the time but cites no source for the key claim; first wrong step: nothing in the acceptance check required an openable source.
- Prediction: throughput doubles; does the slowest user's wait stay the same, double or grow far more?
- Lever: reasoning effort versus accuracy and tokens; goal: lowest cost at or above an accepted score.
- Explanation prompt: write three checks that make a report "usable" for the person who receives it.
