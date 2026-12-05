# 1 Trillion Phone Calls/yr, 10% Error rate: The Crisis in Voice AI - Sumanyu Sharma, Hamming AI
- id: qStB9GbppMU · url: https://www.youtube.com/watch?v=qStB9GbppMU · date: unknown (not in meta) · minutes: about 15
- speaker / org: Sumanyu Sharma, founder and CEO, Hamming (voice agent testing)
- substance: 4
- lessons: 56, 58, 48, new (error rate at scale, blast radius)
## Gist
Voice agents sound confident even when wrong, so errors cost trust and sometimes safety. At scale a small error rate means huge numbers of bad calls, and one prompt change touches every caller. He gives a loop: find problems, rank by frequency and severity, fix, check the fix and regressions, keep monitoring. He also reports that adversarial callers can break many agents.
## Ideas the course can use
- Confident wrong answers: the agent said "booked" and nothing was booked. The cost depends on who is hurt (checkup against procedure). (→ lesson 56, NEW: diagnosis "claimed done, not done")
- Blast radius: a centralised agent means one prompt or architecture change hits all users, unlike local failures. (→ lesson 48, 57)
- Frequency against severity grid: one-off low impact is ignored; systematic and high impact is P0 (example: failing to freeze a stolen card). (→ lesson 56, NEW: prioritising failures; fits a 2x2 figure)
- Coverage ladder of review: listen manually first, then rubric spreadsheet, then judge model, then cross-conversation analysis that finds new patterns, not only known ones. (→ lesson 56, 58)
- Check a fix: replay the failing case many times for a pass probability; better, keep the intent and vary wording, accent and style. Some fixes (first five seconds of an outbound call) need live A/B tests. (→ lesson 58)
- Red teaming runs all the time, because capability and tool access widen the attack surface. (→ lesson 48)
## Evidence and numbers
- "at least a trillion calls" a year; at 1 percent error that is "10 billion incidents" [00:02:50 approx] (illustration of scale).
- "we currently monitor 10,000 agents and the error rate is closer to 10%" [about 00:03:30] (fact candidate: vendor-measured error rate; needs source and date).
- Red teaming "can probably break one in five agents" across finance, health and consumer [about 00:11:00] (fact candidate: vendor claim; date April).
- Failure kinds he lists: skipped eligibility or verification steps, discounts applied wrongly, misheard input, wrong information, claimed booking not made.
## Against the course
- none found.
## Usable material
- Diagnosis: appointment "booked" but absent from the schedule; find where the claim and the system of record parted.
- Prediction: place four failures on the frequency/severity grid and pick the first to fix.
- Explanation: why is replaying the one failing call not enough proof?
- The speaker's crime-app comparison is mostly colour.
