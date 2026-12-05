# Agents, codebases, and teams — Aditya Khandelwal, Amazon AGI Lab
- id: aeTb5BdmTTc · url: https://www.youtube.com/watch?v=aeTb5BdmTTc · date: unknown · minutes: 17
- speaker / org: Aditya Khandelwal, Amazon AGI Lab (led a team of ten)
- substance: 4 (first-hand lessons on team adoption: a review-burden trap, a fear-versus-use map, a few concrete tests)
- lessons: 53, 46, 48
## Gist
Leaving agent use to individuals splits the team: the person who ships two changes a day must review the ten that the early adopter ships, falls behind, sees worse code and blames the agents. He argues adoption is a leadership job: shared harness work per codebase, one high-value skill that takes work from "code done" to "ready for review", loops that close back into the repo, and win over the skeptics by letting them edit the shared setup.
## Ideas the course can use
- Review-burden trap: uneven adoption turns slow adopters into reviewers of the fast ones' output; they see slop and conclude the agents are the problem. (→ 48, 53)
- Enterprise journey, as he saw it: a few people got leverage, then mandates and token counting, then slop and severity-two incidents, then price rises and budgets. (→ 47, 53)
- Two axes for each person: fear and confidence. A mandate raises use but not confidence. (→ 53)
- Signs the setup is wrong: people babysit agents; "the model is dumb today" after a model change; long sessions need constant help; context burns silently (a session blows past 500k tokens without a hard task); a constant flow of slop. (→ 31, 46)
- Progressive disclosure: a thin index file the agent loads first, each skill file under a hard limit of about 100 lines, runbook pointers in code comments so the agent that opens a file finds its explanation. Test: give the first prompt and watch the context: about "20, 25K" tokens is normal; "40K, 50K" means it is not working. (→ 46)
- One high-value skill: "ship it" takes work from code done to a ready pull request: opens it, handles comments, descriptions, CI failures; it runs over an hour. Seeing it work wins trust. (→ 42, 48)
- Close the loop: issues and boards wired into the repo, CI, big reviews, a nightly "code gardener" that checks organisation. (→ 46)
- Problems met: 400-500 issues in a couple of weeks because many agents filed them without wiring; people go back to babysitting at the first failure; a prototype should opt out of the strict standards. Take feedback into the shared skill ("the shared setup", not "my setup"). (→ 46)
- Expect a share of each person's time to go to improving the shared setup. (→ 53)
## Evidence and numbers
- "4 or 500 issues ... within a couple of weeks" [~00:11:42] (his team; a failure of wiring).
- "hard limit for 100 lines in your skill.md" [~00:14:52] (a rule of thumb).
- Context test: "20, 25K tokens get taken anyway ... 40K, 50K, something's wrong" [~00:15:37] (a rule of thumb; model and tool dependent).
## Against the course
- Nuance for 48: his fix for the review trap is shared harness work and ownership by leaders, not more reviewer tools. Fits, adds the people side.
- He says it is good when agents take long ("the longer the agent thought, the better the output") [00:12:28]; lesson 47 on cost per accepted result may conflict if the long run costs more than it returns.
## Usable material
- Diagnosis (first-hand): a team shows uneven output. Clues: one engineer ships ten changes a day, another two; the second gets all the reviews, says the code is bad, stops using agents. First wrong step: leaving adoption to individuals so the review load fell on the slow side.
- Diagnosis (first-hand): 400+ issues in two weeks. Clue: many agents file issues, none wired to a shared owner or rule.
- Prediction: "After a model update, people say it got dumber. What do you check first?" (the setup, not the model).
- Non-code: a style guide index (short) that points to long pages, for a content team.
