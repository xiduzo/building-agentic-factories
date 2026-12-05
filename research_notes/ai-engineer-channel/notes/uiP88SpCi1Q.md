# Your Agent Is Wasting Tokens and You Don't Know It - Erik Hanchett, AWS
- id: uiP88SpCi1Q · url: https://www.youtube.com/watch?v=uiP88SpCi1Q · date: unknown · minutes: 6
- speaker / org: Erik Hanchett, developer advocate, AWS
- substance: 3
- lessons: 47
## Gist
Five quick ways to cut the tokens an agent uses: cache the fixed prompt, send easy tasks to a cheaper model, keep large tool results out of the context, cap tool loops, and trim the history. The code shown is from one agent library, but the ideas do not depend on it.
## Ideas the course can use
- Cache the fixed part of the prompt (system prompt, tool descriptions): the full prompt goes in the first call, a much reduced one in the calls after. (→ 47, → 12)
- Route by difficulty: a cheap model for simple tasks, a stronger one for hard tasks; even a very cheap model can choose the route. "Don't use the most expensive model for everything" [00:01:31]. (→ 47, → 15)
- Offload big tool results: store them outside and pass a summary, so each pass through the loop does not carry them again. (→ 47, → 12)
- Cap the tool loop with a maximum number of iterations; he has seen an agent call one tool "10, 20 times" and could run forever. Check, before deploying, how often each tool runs and for how long. (→ 47, → 45)
- Trim the history to a sliding window (for example the last 10 messages); the cost is that you lose the start, so add a summary of what scrolled off. (→ 47, → 12)
## Evidence and numbers
- None measured. Gives no savings figures.
## Against the course
- none found.
## Usable material
- Five levers, each easy to turn into a lever lesson item: window size against what the agent forgets; loop cap against tasks that need many steps.
- Prediction idea: "You trim history to the last 10 messages. What does the agent now not know?" (the early instructions or decisions).
- No failure story beyond the passing remark on endless tool calls.
