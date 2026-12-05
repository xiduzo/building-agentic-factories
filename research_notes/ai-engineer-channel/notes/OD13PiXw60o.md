# Building Multi agent Systems with Finite State Machines - Adam Charlson
- id: OD13PiXw60o · url: https://www.youtube.com/watch?v=OD13PiXw60o · date: unknown (2025) · minutes: 17
- speaker / org: Adam Charlson, senior principal security architect
- substance: 4
- lessons: 8, 39
## Gist
A state machine gives what models lack: predictable, traceable, recoverable, testable behaviour. Combine them: actors send messages, the machine fixes the allowed moves, the model adds judgment. He shows a ladder of patterns: tool use, human approval, feedback between two agents, collaboration, orchestration, and "chartering" where the model writes the machine itself. Transcript has few sentence breaks; times are estimates.
## Ideas the course can use
- State machine parts: states, transitions on events, guards (only valid moves), actions on transition, stored context. (→ lesson 8)
- Actor: has only three powers (send and receive messages, change its state, create actors). (→ lesson 39)
- Advantages: replay the event log to rebuild state; replay part to branch history; testable by walking every valid transition; compensating steps undo earlier steps in a failed multi-step action (the saga pattern). (→ lesson 39)
- Costs: little flexibility, states can explode, an unmodelled event lands and the machine only logs it, versioning breaks replay, one event at a time per actor. (→ lesson 39)
- Pattern ladder with rising autonomy: tool use; human approval step before an action; feedback (writer plus critic: "use less sugar"); collaboration (specialists compose a flow); orchestration (a planning node picks the next state, guarded so moves stay valid); chartering (model writes the whole flow, separating planning from running). (→ lesson 8)
- The model suggests the move but the guard enforces it. Same idea as Bahidika (m24UKZomm7k). (→ lesson 8)
## Evidence and numbers
- "70 years of state charts" as training data [~00:15:00] (casual claim, not a fact)
- Test: gave a zero-shot article on removing oneself from a data broker list to a reasoning model and it built a workable process [~00:14:30] (anecdote; not measured)
## Against the course
- none found; stronger on fixed control than lessons that let the planner run free. "Whatever the problem, the solution is another agent" is said as a joke; the course should not take it as advice.
## Usable material
- Failure mode (design, not a story): an event arrives that nobody modelled; the machine logs and does nothing. Diagnosis: flow stalls silently.
- Non-code: removing oneself from junk mail as an agent-built process. Prediction: add approval step; what does it cost? Explanation: why a replayed log can rebuild state.
