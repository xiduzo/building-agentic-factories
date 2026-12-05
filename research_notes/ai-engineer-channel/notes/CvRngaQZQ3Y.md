# Improving Agents is a Data Mining Problem — Vivek Trivedy, LangChain
- id: CvRngaQZQ3Y · url: https://www.youtube.com/watch?v=CvRngaQZQ3Y · date: unknown · minutes: 20
- speaker / org: Vivek Trivedy, LangChain (applied research)
- substance: 4 (a loop for improving agents from trace data, with cost points)
- lessons: 31
## Gist
Agents leave traces; the way to improve them is to ship, store traces, mine them (often with other agents), and run experiments that check each change against old traces. Reading traces at scale is costly and long traces do not fit in context, so you query them as an external object. Improvement has a ladder: prompts and harness first (feedback in minutes), then fine-tuning a cheaper model, then harness again.
## Ideas the course can use
- The loop: ship, collect traces, mine them, run experiments against what you saw. Observability and learning are the same data. (→ 31)
- You cannot read an agent like code; prompts, tools, hooks and sub-agents interact, and a prompt change acts differently in medicine and in law. So you need trace evidence. (→ 31)
- Questions to ask the traces: where do users get upset, does the agent get "dumb" after the first or second compaction of context, what if another model ran this task. (→ 31, → 20)
- Cost of mining: input price times traces times trace size; some traces do not fit in context, so treat them as an object to query. (→ 31)
- Start with the strongest model to see if the task is possible, then look back at the traces and try a cheaper open model. They report a cheaper model roughly matching a top model as trace judge, at "one or two orders of magnitude cheaper". (→ 31, → 53)
- Improve by cheapest feedback first: harness work gives feedback "in maybe 2 minutes"; fine-tune only after the harness ceiling. (→ 31)
- Dense feedback beats pass/fail: a bare number gives an agent no hint what to change; traces carry the dense signal. (→ 31)
- "You can define agent behaviour by the evals it ran": agents hill-climb their evals. (→ 31)
- Humans stay in the loop in legal and medical work; prepare digests so they can review. (→ 47)
- Memory is not an append-only log; it needs updating, and a "sleep time" pass over past traces. (→ NEW: memory upkeep from traces)
## Evidence and numbers
- "roughly yes at like an order or two orders of magnitude cheaper" [00:08:08] (cheap model matching a top model at judging legal traces; vendor claim)
- "harness engineering gives you feedback in maybe 2 minutes" [00:16:00] (speaker estimate)
## Against the course
- none found. Slight tension with "start cheap": he starts with the strongest model, then moves down.
## Usable material
- Diagnosis idea: agent gets worse late in long tasks; the traces show quality drop after the second context compaction. First wrong step: the summary dropped a rule.
- Lever idea: model size or cost against pass rate on your own traces; goal: lowest cost above a fixed pass rate.
- Explanation prompt: why is a pass/fail score a weak signal for improving an agent?
