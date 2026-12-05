# Developer Experience in the Age of AI Coding Agents — Max Kanat-Alexander, Capital One
- id: rT2Del5pwg4 · url: https://www.youtube.com/watch?v=rT2Del5pwg4 · date: unknown (meta empty) · minutes: 18
- speaker / org: Max Kanat-Alexander, Capital One (developer experience, 20+ years in enterprise)
- substance: 4 (clear list of no-regret investments with reasons; opinion backed by experience, not data)
- lessons: 46 (also 48 review)
## Gist
Tools change every few weeks, so invest in what helps whatever the agents turn out to be. His one principle: "what's good for humans is good for AI" [00:17:42]. Standard tools, fast and clear validation, a code base you can reason about, written-down intent and a fast, high-standard review process. Skip these and agent productivity falls through the year; do them and it compounds.
## Ideas the course can use
- No-regret inputs: standard dev environment, a CLI or API for each action, deterministic validation with clear errors, structure, written intent, fast review. (→ lesson 46)
- Do not fight the training set: use the tools the world uses; a homemade package manager or obscure language works against the model, and instruction files only partly help [00:03:29]. (→ lesson 46)
- Validation must be objective and give an actionable message: the agent "cannot divine what you mean by 500 internal error with no other message" [00:05:12]. (→ lesson 46)
- Untestable code gives fake tests: "I pushed the button and the button pushed successfully. Test passed." [00:06:08]. A good check needs a way to see the effect. (→ NEW diagnosis: a test that cannot fail)
- Write down what code cannot say: the why, requirements, shape of data from outside; the agent "cannot read your mind" and missed your untranscribed meeting [00:08:24]. (→ lesson 46)
- Feedback speed: agents are patient but error-prone and loop run, test, run, test; a 20-minute CI step versus 30 seconds decides the experience [00:16:50]. (→ lesson 46, 47)
- Writing code has become reading code: every engineer is mainly a reviewer; review volume becomes the bottleneck [00:10:04]. (→ lesson 48)
- Review load needs routing: a Slack request to ten people means one person does all the reviews; assign named reviewers, a system to spread them, and SLOs with enforcement; tools do not show whose turn it is [00:12:08]. (→ lesson 48)
- Vicious cycle: bad environment, nonsense output, frustrated developer, rubber-stamp review, worse code base; productivity falls. Virtuous cycle is the opposite [00:15:38]. (→ lesson 48 or 57 rot)
- Best reviewers are in strategy meetings; reviewing is learned only through doing reviews with people (apprenticeship) [00:14:33]. (→ lesson 53 "who still understands")
## Evidence and numbers
- No data shown. Claims are experience: "the last 12 months" unlike any before; CI of "15, 20 minutes" versus "30 seconds" [00:16:50]; "my prediction" that productivity falls through the year in the vicious cycle [~00:15:50]. Treat as opinion, not fact candidates.
## Against the course
- Lesson 46 should be checked for a "keep the feedback loop fast" point; if absent, add. He says do not shorten the whole review timeline ("code review is a quality process"), only each response time: this nuances any "make review faster" message in lesson 48.
## Usable material
- Diagnosis: a refactor passes all tests, but the tests only clicked the button; clue: no assertion on the effect.
- Non-code analogue: a report with a review request sent to a whole team channel; one person approves everything.
- Prediction: agent loops five times on a 20-minute check versus a 30-second check; how long is the day?
- Explanation prompt: list what your last project knew only from meetings; where would an agent find it?
