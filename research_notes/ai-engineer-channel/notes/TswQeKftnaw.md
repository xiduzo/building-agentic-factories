# AI powered entomology: Lessons from millions of AI code reviews — Tomas Reimers, Graphite
- id: TswQeKftnaw · url: https://www.youtube.com/watch?v=TswQeKftnaw · date: unknown · minutes: 10
- speaker / org: Tomas Reimers, Graphite (co-founder)
- substance: 4 (a two-axis way to sort reviewer comments, plus a measure that is not a model score)
- lessons: 30, 48
## Gist
An AI reviewer first produced many comments that were correct but unwelcome. The team sorted ten thousand real review comments on two axes: can a model catch this, and do people want to get it from a model. They then measured success by upvotes and by how many comments led to a code change.
## Ideas the course can use
- A reviewer can be right and still fail: "add a comment", "extract a function", "add tests" are always correct and often unwelcome. Judge a review by what the person wants to receive, not only by what is true. (→ 30)
- Two axes for review comments: model can catch / cannot catch, human wants it / does not want it. Only one quadrant is worth automating. (→ 30)
- Some review feedback is "tribal knowledge" ("we used to do it this way because ..."): it lives in senior heads, not in any file, so a model cannot find it. The fix is to write it down. (→ 30, → 44)
- The goal of a review comment is a change in the work. Measure "share of comments that lead to a change", not only a count of comments. (→ 30)
- A downvote spike shows the reviewer has gone past what it can do; use a cheap human signal as an alarm. (→ 30)
- People accept a comment from a human that they reject from a model, so trust is part of the design. (→ 48)
## Evidence and numbers
- "only about 50% of human comments lead to changes" [00:08:37] (fact candidate: baseline action rate of human review comments, within the same PR)
- "as of March, we're at 52%" for the bot's comments [00:09:33] (fact candidate: AI review can match human action rate)
- "less than a 4% downvote rate these days" [00:08:20] (fact candidate: reviewer quality signal)
- Taxonomy built from 10,000 comments, sorted by several models, several times [00:03:50].
## Against the course
- none found. It nuances any lesson that says "review finds faults": a review that finds true but unwanted faults trains people to ignore it.
## Usable material
- Diagnosis idea: a review step passes everything because it lists correct but low-value comments; learner finds that the real defect (a crash from an uninstantiated class) was buried among style notes. The earlier failure: the prompt asked the model to "leave all comments a reviewer might leave".
- Non-code: an editor who comments "add a summary" on every report. Same two axes apply.
- Prediction: "If you lower the allowed comment types to only bugs, will the share of comments that lead to a change go up or down?"
- Recall: what is the purpose of a review comment? (a change in the work)
