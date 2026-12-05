# Tokens Are the Cheap Part — Steve Jamison, Jellyfish
- id: U7ZYBCcdJPg · url: https://www.youtube.com/watch?v=U7ZYBCcdJPg · date: unknown (data quoted as of August 2026) · minutes: 18
- speaker / org: Steve Jamison, AI research and engineering leader, Jellyfish (engineering analytics)
- substance: 5
- lessons: 47, 41
## Gist
Judge AI spend by the total cost of a delivered unit of work, with salary and AI in one bucket, not by the token bill or by output alone. In his data, AI is about 2.5% of the cost of a merged PR; salary is the rest. AI spend rose 60x in a year while the dollar cost per merged PR fell 26%, because throughput gains spread salary over more PRs faster than AI costs grew. Heavy spenders did best, with diminishing but not zero returns.
## Ideas the course can use
- Two numbers, spend up 60x and output up 43%, cannot say whether spend is right. The metric that can: cost per delivered unit (human cost plus AI cost, divided by merged work), tracked each month beside the AI bill and throughput. "The bill tells you what you spent. Cost per PR tells you whether it worked." [00:15:18] (→ 47, → 48)
- The biggest cost line is people: "AI is about 2 and 1/2% of the cost ... salary is the other 97 and 1/2%". So a small rise in output pays for a large rise in tokens. (→ 47)
- Diminishing returns, not no returns: the top tenth of company months used 8x the median tokens and had 25% lower cost per PR; there is a "steep drop at the beginning". (→ 47)
- Watch quality next to speed: reverts (a PR that undoes an earlier one) stayed flat or fell slightly, "just slightly below the noise"; PRs were not smaller, they grew in lines. (→ 41, → 48)
- Larger PRs raise the review burden: "doesn't mesh well with the PR review stress folks are feeling". (→ 48)
- Same effect within one developer: heavy-skill weeks vs their own other weeks used about twice the tokens, merged 27% more PRs, each about 18% cheaper. (→ 47)
- Reframe what to do next: control token cost (routers, limits, own models) or invest in what raises throughput. (→ 47)
## Evidence and numbers
- "AI costs ... up 60x from this time last year"; merged PRs per engineer "up 43%"; cost of a merged PR "fell 26%"; "83% of the companies ... showed a drop" [00:00:02, 00:03:03, 00:04:37] (vendor dataset; fact candidates need a source and date, data as of mid-2026).
- AI share of PR cost: lightest fifth 0.3% (about 60 million tokens per developer per month); heaviest fifth 8.5% (about 2.5 billion) [00:04:37].
- Throughput: bottom four fifths about 40% gain, heaviest fifth 67%; cost per PR down 32% for the heaviest fifth, about 25% for others [00:06:12].
## Against the course
- Directly counter to the cost-control talks in this batch (OutRival, Microsoft cost control, AWS tips, Notion): he says the reflex to cap tokens is probably wrong at the spend levels in his data. A lesson on cost should show both: waste is real (runaways, wrong model), but the unit to optimise is cost per delivered work, not tokens.
- Merged-PR count as the output measure is a code-world proxy; it ignores PR size and value. He acknowledges size but not value.
## Usable material
- Lever: move AI spend and throughput gain and watch cost per delivered unit cross over; add "salary share" as a hidden dial.
- Prediction: "AI spend goes up 60x. Does the cost per delivered item go up or down?"
- Failure: none first-hand. Non-code analogue: cost per resolved ticket, per published report.
