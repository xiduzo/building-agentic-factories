# Leadership in AI Assisted Engineering – Justin Reock, DX (acq. Atlassian)
- id: PmZDupFP3UM · url: https://www.youtube.com/watch?v=PmZDupFP3UM · date: unknown · minutes: 18
- speaker / org: Justin Reock, DX (developer productivity measurement; later part of Atlassian)
- substance: 3 (measurement evidence: averages hide huge variance between companies; the system is the bottleneck)
- lessons: 53, 47, 48, 51
## Gist
Average effects of AI on quality are small and positive, but per company they range from large gains to large losses. Mandates for use do not move results; clear policy, time to learn, a gatekeeper for the instruction files, and fixing the real bottleneck do. Measure speed and quality together, using system data, sampled experience and surveys.
## Ideas the course can use
- An average hides spread: per company, change confidence and failure rate moved by about plus or minus 20% and 2 points; a rise of 2 points on a 4% base is up to 50% more defects. (→ 31, 48)
- Use by itself says little: "update my file every morning and I will be compliant". Utilization shows the tech is used, not that outcomes improved. (→ 47, 53)
- Measure speed and quality together; otherwise you "kick the bottleneck down the road". (→ 47, 48)
- Three kinds of data: telemetry (accept counts are weak: a person may rewrite every accepted line), experience sampling (a field on the pull request: "I used AI to generate this"), surveys. (→ 51, 53)
- A gatekeeper owns the feedback loop for instruction files: if the model keeps giving an old framework version, a group fixes the instruction file for everyone. (→ 46)
- "An hour saved on something that isn't the bottleneck is worthless" (theory of constraints). Context switching and meetings can eat the saving. (→ 48)
- Measure in three layers: utilization, impact, cost. (→ 47)
- Teams with psychological safety and open reasons for measuring do better. (→ 53)
## Evidence and numbers
- A controlled study (METR): "a 19% decrease in productivity", yet "every engineer felt more productive" [00:00:58] (second-hand; he says the study has flaws).
- Averages: "2.6% increase in change confidence", "1% reduction in change failure rate" vs spread of about +/-20% per company [00:01:50-00:02:46] (vendor data; fact candidate with source).
- An agent benchmark: agents do "about a third" of tasks alone [00:06:02] (old; date it or skip).
- "Industry benchmark of 4% change failure" [00:02:46]; Morgan Stanley "about 300,000 hours annually" saved on legacy code specs [00:15:46] (second-hand); Zapier engineers effective in "2 weeks" versus a "month" benchmark [00:15:46] (second-hand).
- "$2,000 worth of tokens a day" per person in horror stories [00:10:43] (hearsay).
## Against the course
- None found. It supports lesson 47 and 48. A caution: he explains temperature as the control of "creativity" with advice "don't use 0 or 1" [00:12:24]; this is tool-specific and not a design rule for a factory.
## Usable material
- Prediction: "Average change failure rate falls 1%. What can still be true for one company?" (large rise).
- Non-code: a support team measured by tickets closed (speed) and reopen rate (quality) together.
