# Mousepower: agents that can't be measured, can't be managed. — Maximillian Piras, Yutori
- id: 8KkibGU_DDY · url: https://www.youtube.com/watch?v=8KkibGU_DDY · date: unknown · minutes: 21
- speaker / org: Maximillian Piras, Yutori (founding designer, computer-use agents)
- substance: 4 (a usable frame for which tasks suit an agent, and why token cost needs an outcome)
- lessons: 31, 47
## Gist
People who do not live in agents cannot judge whether the token cost is worth it. As James Watt made "horsepower" to compare a steam engine to a horse, an agent seller must give a measure of value in the buyer's terms. Tokens are an input; link them to outcomes such as bugs fixed or requests closed. He adds a two-axis picture: how uncertain are the steps, and how uncertain is the acceptance test.
## Ideas the course can use
- Tokens are an output of the system; tie spend to an outcome (bugs fixed, support requests closed), else value is unclear. (→ 31, → 47)
- "Doom loop" of over-spend then under-use: heavy token use, a surprise bill, drop out, FOMO, try again. (→ 47)
- Cheaper defaults: start with a cheaper model by default and keep the best model for the hardest tasks; a CEO chart showed spend diverging from token use. (→ 53)
- Bottleneck moves to review: "dying by a thousand pull requests"; code gen is fast, review does not scale. (→ 48)
- Task fit matrix. X axis: uncertainty in the steps. Y axis: uncertainty in the acceptance test. Low step uncertainty: write a script, not an agent. Very high step uncertainty: out of the model's training range and rewards are sparse. High acceptance uncertainty: checking is as costly as doing, so no gain. The sweet spot: middling step uncertainty and an easy-to-check result ("easier to verify than to execute"). (→ 2, → 31)
- Build the agent that verifies the agent when the pattern of checking is repeatable. (→ 31)
- Customers must be helped to build their own verification, not only handed the agent. (→ 47)
## Evidence and numbers
- "Even Anthropic ... have also admitted that they've not solved code review" [00:11:55] (his paraphrase; weak)
- No data of his own; the matrix is "a thought starter".
## Against the course
- none found. It nuances a lesson that treats "more automation" as the aim: low-uncertainty tasks should be scripts.
## Usable material
- Prediction/sorting exercise using the matrix: book a flight (script), paint a masterpiece (no), summarize competitor sites (sweet spot), write a legal opinion (checking = redoing).
- Non-code: marketing report where the acceptance test is "feels right": verification equals doing it again.
- Explanation prompt: why is "how many tokens did we use" a poor measure of agent value?
- Note: the founding-designer view; a computer-use agent is the use case.
