# Act, Confirm, or Stop? Smarter behavior for AI assistants, wearables & robots — Amit Desai, Roku
- id: Zd5b40Jbp_k · url: https://www.youtube.com/watch?v=Zd5b40Jbp_k · date: not in metadata · minutes: 20
- speaker / org: Amit Desai, voice AI practitioner (Roku, earlier Alexa)
- substance: 5
- lessons: 36, 19 (also 18, 21, 47, 31)
## Gist
There are two ways to make a voice assistant satisfy users: raise accuracy, or change what the system does when it is unsure. With accuracy fixed, the speaker adds two behaviours (stop and say sorry; ask to confirm) and chooses the confidence thresholds by minimising a user cost, "the ouch": how many extra seconds a user needs to get back to what they wanted. Each added behaviour lowers the cost without changing accuracy. The same logic grows more important as assistants take physical or digital actions.
## Ideas the course can use
- A second knob besides model quality: the decision to act, confirm or stop under uncertainty. (→ lesson 19, 36, 21)
- Wrong outcomes are not equally bad: a wrong action costs the user most; a stop costs less; a confirm costs least. Rank them by user effort (time to recover). (→ lesson 19, 18)
- Gut-feel thresholds fail; a threshold is chosen by minimising expected cost over labelled examples. Change the unit cost of a wrong action (say, from 10 to 20) and the best threshold moves. (→ lesson 19, 47)
- Confirm is cheap when yes is easy, and costly when the user must correct and restate; a screen that shows choices makes confirm cheaper. Where an action cannot be undone (it kicks you out of your state), the cost of a wrong act rises and the threshold moves. (→ lesson 19, 21)
- Costs rise as assistants move from answers to actions: a robot that throws your watch away is worse than a wrong song. (→ lesson 18, 19)
- The best setting is a trade between two kinds of error, not "zero errors". (→ lesson 31, 47)
## Evidence and numbers
- Worked example, 1,000 requests, accuracy fixed: "79%" correct [00:03:26]; cost per turn "2.1" with no stop; "1.9" with a stop threshold chosen by gut at 65%; "1.27" at the best threshold, 43%; with a confirm step and two thresholds (41 and 49) about "1.26" [00:10:46-00:16:32]. Unit costs assumed: wrong act 10 s, stop 4 s, confirm-yes 2 s, confirm-no 6 s. All values are the speaker's illustration, not field data.
- The speaker calls the cost scale a heuristic and says real systems use a learned live decision model [00:16:32].
## Against the course
- none found. If lesson 19 treats "ask a person" as a flat safety step, this adds that a question has a cost and a threshold.
## Usable material
- Lever (strong): one dial, the confidence threshold below which the agent stops or asks; a goal "lowest total cost". Moving it too low gives wrong actions; too high gives too many questions. A second dial: the cost of a wrong act.
- Prediction: accuracy unchanged, add a "stop" option; does user cost go up, down, or stay?
- Non-code: a finance agent that books an invoice; below a confidence it holds the invoice, in the middle band it asks the clerk, above it posts.
- Explanation prompt: why can a system get better for users without becoming more accurate?
- Diagnosis: assistant plays the wrong item 21 times in 100; the fix was not the model but the missing "stop" option.
