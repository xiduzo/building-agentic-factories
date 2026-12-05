# Your AI Agent Wants Your Data. Here's How to Lock It Down - Jeff Smith, Oracle
- id: LnQce-eHm8k · url: https://www.youtube.com/watch?v=LnQce-eHm8k · date: unknown (meta.json has no date; mentions a protocol update "in July") · minutes: 22
- speaker / org: Jeff Smith, Oracle (database tools)
- substance: 3 (a few strong ideas on safer data access; wrapped in a product tour)
- lessons: 20, 52
## Gist
Letting an agent write free SQL against company data is risky, because a query can run and look right while asking the wrong thing, and brute-force searches are slow and costly. His answers: give the agent a menu of pre-approved, described reports (fixed code, parameters only), keep read-only and standby copies for risky investigations, document the data in plain language so the agent need not guess, and enforce permissions in the database itself, using the person's identity from single sign-on.
## Ideas the course can use
- "If it compiles, ship it" for data questions: a query that returns rows is not a query that answered the question. (→ lesson 20, 26)
- Menu of vetted reports instead of free-form queries: the model can pick the wrong report but cannot write wrong SQL; one less place to fail. Only two tools (find a report, run a report), not 500, so the tool list stays small. (→ lesson 20)
- Advise, do not act: let the agent investigate on a read-only standby copy and recommend; a person applies the change to production. (→ lesson 20)
- Enforce security at the place where the data lives, not only in the agent's tools; otherwise another tool pointed at the same store goes straight in. (→ lesson 20, 52)
- Act as the person, not as a service account: the agent signs in through the company's single sign-on, receives that person's roles, and the data store removes what that person may not see before results reach the agent. (→ lesson 20)
- Write down the "break room diagram": codewords, odd table names, units. A new employee suffers without it and so does an agent. Annotated schema in plain language helps people too. (→ lesson 16)
- Fewer, broader tools with options beat many single-use tools. (→ lesson 17)
## Evidence and numbers
- Cheap claim only: "500 reports, that's not 500 tools. That would blow out context" [00:09:12] (illustration, not measured)
- A protocol feature for interface apps was "introduced in the spec in July" [00:10:49] (fact candidate; date and spec unverified)
- No measured results.
## Against the course
- None found. It leans on one product's features; the principle (enforce at the data, act with the user's identity) is vendor-neutral. Keep vendor names out.
## Usable material
- DIAGNOSIS: a manager asks "how many widgets did we sell last month" and the agent returns a number from a join that duplicates rows. First wrong place: the agent generated its own query and nobody checked meaning.
- DIAGNOSIS: security lives only in the agent's tool; an engineer points a different tool at the same store and reads salaries.
- PREDICTION: free queries or a menu of reports: which has fewer wrong answers, which has fewer unanswered questions?
- Non-code: finance reports, HR data, any "ask the data" assistant.
