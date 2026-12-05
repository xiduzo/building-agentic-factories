# Stop Making Your Customers Click Approve - Emil Chetty, Wise
- id: V2UqEUA8NjM · url: https://www.youtube.com/watch?v=V2UqEUA8NjM · date: unknown (meta.json has no date) · minutes: 16
- speaker / org: Emil Chetty, leads data and AI product at Wise (international payments)
- substance: 5 (a lesson-grade pattern: approve the job once, as a fixed agreement that software enforces, not each step; non-code domain)
- lessons: 19, 49 (also 18, 20)
## Gist
Asking a person to approve every step turns the person into the agent's interface. Coding tools reduced this with rules and classifiers that ask "does this look safe?". A payment needs another question: "did this customer authorize this payment, to this recipient, on these terms?" His answer: the customer agrees to the job once, the agreement is fixed, the agent picks the steps, and ordinary trusted services enforce the agreement at every action.
## Ideas the course can use
- Approve the job, not the steps. The customer sees a proposal in plain words; services get a machine-readable twin of the same agreement. (→ lesson 19)
- Two ways to ask about risk: "is this action safe?" (a classifier) versus "did the owner agree to this?" (an agreement check). Different jobs, both needed. (→ lesson 19, 18)
- Prepare with read-only access: the agent explores and drafts, but the draft grants no right to act. Missing or conflicting details get resolved before the agreement becomes fixed. (→ lesson 19, 49)
- Authority is the overlap of three things, computed by code: the confirmed job, what the company permits the agent, and the person's current rights. Execution agents get only that overlap. (→ lesson 20)
- Split workers by duty (a payment worker, a reconciliation worker). (→ lesson 17)
- Replans stay free inside the agreement; changed terms (such as a quote that expired) need a new proposal and a new decision. The agent can prepare the new proposal but cannot approve it. (→ lesson 19, 49)
- A fixed agreement helps recovery: after a crash, a retry follows the existing job instead of creating a second payment. (→ lesson 49)
- Injection defence that does not need the model to spot the scam: even if the agent believes a fake "payment details changed" message, the service check fails against the agreement. "The agent can't rewrite its own agreement." (→ lesson 18, 20)
- One chain of evidence answers: who authorized, what could the agent do, what happened, what can we stop. (→ lesson 52)
## Evidence and numbers
- "Over 243 billion" cross-border volume last year, "nearly 19 million active customers", "more than 80 different licenses", "over 90" local banks and providers [00:01:36] (fact candidates: scale of one payments firm; all company claims, year not stated)
- Example job: weekly supplier payments, three suppliers, "$775" plus fees [00:07:55] (illustration only)
## Against the course
- If lesson 19 presents approval gates as per-step or per-risk checkpoints, this talk argues that step-by-step approval is a design failure for non-technical users. It nuances, rather than denies, lesson 19: keep human decisions at the points where the agreement changes.
## Usable material
- DIAGNOSIS: an agent reads a fake message "supplier bank details changed" and pays a new account. First wrong place: the payment step checked nothing against what the customer agreed.
- PREDICTION: a quote expires mid-job. Does the agent (a) re-plan alone, (b) ask the customer, (c) approve a new quote itself?
- LEVER: number of approvals the customer sees versus risk left; slide from per-step to per-job.
- EXPLANATION: "what does the customer agree to, and what does the agent decide?"
- Non-code domain: payments, expense runs, bookkeeping.
