# Harness Engineering: Building the Production Cage for Powerful Domain Agents — Mike Chambers, AWS
- id: gxVZ_1tuuq4 · url: https://www.youtube.com/watch?v=gxVZ_1tuuq4 · date: unknown (not in meta.json; mentions 2026) · minutes: 21
- speaker / org: Mike Chambers, AWS
- substance: 2 (a clean definition and a useful split; the rest is a product demo)
- lessons: 18
## Gist
A harness is an agent with the model removed. Chambers separates agents you use (a coding assistant set up by your team) from agents you build and deploy for others, and says the second kind needs far more harness: loop, scaling, memory, identity, payments, skills, runtime, context, and above all observability and evaluation. Then he demos one cloud product that supplies these parts.

## Ideas the course can use
- Definition: "you take an agent, remove the model part from it, and everything that you have left, that's the harness." Short and exact. (→ lesson 18)
- Two kinds of harness work: one for an agent you use (memory, skills, tool servers, team standards, "they've had coding standards for decades, but now they have harness standards") and one for an agent you build for many users. (→ NEW: harness for one person versus a harness for a service)
- For a deployed agent each part (memory, loop, identity) must scale on its own; one container with everything does not reach thousands of users. (→ lesson 24)
- Multi-tenant isolation as a harness job: one agent that works for one user must not mix users when scaled; the harness should do it, not the agent code. (→ lesson 52)
- "No more slop ops": do not let an agent click around a console to create resources; make it write infrastructure as code so people still own deployments. A non-model gate on how change happens. (→ lesson 18, → lesson 49)
- Observability and evaluation "should be the first thing that I say". (→ lesson 26, → lesson 53)
- Session state that is rehydrated at the next call is a short-term memory; a "remember" tool lets the agent store facts about the user. (→ lesson 16)

## Evidence and numbers
- "maybe 80% of agentic use cases ... is kind of solved already" with a system prompt and tool connections [00:17:27] (his guess; vendor claim; do not use as a fact).
- Opening claims of reach (course enrolments, downloads) [00:00:16]; irrelevant to the course.

## Against the course
- Lesson 24 says harness parts are guesses that builders remove as models improve. Chambers says the opposite for products at scale: more parts are needed, because scale, identity and isolation are not model problems. Worth a note that "remove parts" holds for loop scaffolding, not for platform parts.

## Usable material
- Non-code: a travel-booking agent for thousands of customers; list which parts of its harness are about the model and which are about being a service.
- Recall question: what is left when you remove the model from an agent?
