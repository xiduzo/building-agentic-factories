# Build AI Systems for Discernment, Not Approval - Angel Ortmann Lee, Duolingo
- id: CDqzWpwkSls · url: https://www.youtube.com/watch?v=CDqzWpwkSls · date: unknown (meta.json has no date) · minutes: 26
- speaker / org: Angel Ortmann Lee, software engineer on security for an online English test at Duolingo
- substance: 5 (a measured experiment on rubber-stamping, with a cheap fix and clear design principles; non-code domain)
- lessons: 19
## Gist
A human in the loop is not a safety net if the interface lets the person just agree. The team slipped fake AI "cheating" flags into the normal queue of skilled reviewers. Half of the fakes were upheld, although the reviewers scored above 90% on accuracy and the model itself rarely errs. A change to the guideline text (the flag is only an alert, and you must find independent evidence before you uphold it) changed the outcome. He then draws principles: design for judgment, match friction to stakes, treat each interaction as a label.
## Ideas the course can use
- Automation bias: skilled people rubber-stamp a machine signal. The fix was in the interaction, not the model and not the people. (→ lesson 19)
- Make the person an investigator, not a validator: require independent evidence before an approval counts. (→ lesson 19)
- Match friction to stakes: slow gates where a wrong call harms someone, no friction for low-stakes chat. (→ lesson 19)
- Split one yes/no into two questions. "Headphones detected?" (is the model right) and "is that a violation?" (what do we do). One combined button gives a bad label and can accuse a person with a hearing aid. (→ lesson 19)
- Capture the diff, not just "accepted": a person who clicks yes and then edits by hand leaves a false positive signal behind. (→ lesson 19, 36)
- A coding agent should behave like a good junior: show assumptions and a plan early, split work into reviewable parts. Two failure patterns: one giant diff, or a prompt for every file. (→ lesson 19)
- Approvals double as labels for evals, so a rubber-stamped log teaches the model the wrong thing: a vicious circle (model confident, human defers, positive signal logged as truth). (→ lesson 36)
- Feedback tied to a place, like marked-up text, beats a 400-line reply. (→ lesson 19)
## Evidence and numbers
- Reviewers "above 90%" on accuracy checks still "accepted 50% of these fake signals" [00:06:19] (fact candidate: rubber-stamp rate in a real high-stakes review team; internal study, "When Machines Mislead")
- The detection model has "a 1% false positive rate" [00:06:19]
- After the guideline change, "a 21% increase in rejection rates"; "71" percent of fake flags then rejected [00:07:49] (fact candidate: copy change alone moved behavior)
- A university study of "cognitive surrender": with AI right, people gained "25 percentage points"; with AI wrong, lost "15"; "80% of participants" accepted wrong AI answers [00:01:32] (fact candidates; speaker cites the study)
## Against the course
- If lesson 19 treats "add a human approval" as a control, this talk says approval counts for little unless the interface forces judgment. Add this caveat.
## Usable material
- DIAGNOSIS: a review queue where reviewers uphold a planted false flag half of the time. First wrong place: the interface shows the machine signal as a conclusion.
- PREDICTION: reviewers get a new guideline text only. Does the upheld rate go up, stay, or drop?
- LEVER: friction versus stakes; a dial from "one click" to "evidence required".
- EXPLANATION: why a person who is 90% accurate can still rubber-stamp.
- Non-code: proctoring, essay feedback, reviews of any kind.
