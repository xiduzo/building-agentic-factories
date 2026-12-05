# The New Code — Sean Grove, OpenAI
- id: 8rABwKRsec4 · url: https://www.youtube.com/watch?v=8rABwKRsec4 · date: unknown (not in meta) · minutes: 22
- speaker / org: Sean Grove, OpenAI (alignment research)
- substance: 5
- lessons: 25
## Gist
Code is a small part of an engineer's value; the rest is structured communication. A written specification of intent and values is the real source and code is a lossy output, so we should keep the spec and regenerate. A spec aligns people, and when it has tests per clause it also aligns and grades a model. Spec writing is not only for engineers.
## Ideas the course can use
- "We keep the generated code and delete the prompt", like shredding the source and versioning the binary. Keep the intent. (→ lesson 25)
- Code is a lossy projection of the spec; reading code you must infer the why. A good spec could produce code, docs, tutorials, even a podcast. (→ lesson 25)
- The spec is the thing people debate, refer to and sync on; without one "you just have a vague idea". (→ lesson 25)
- Each clause has an ID and a file of hard test prompts: the spec carries its success criteria. (→ lesson 25, link to 26)
- A written spec is a trust anchor: when behaviour (over-flattering answers) broke the stated rule, it was clearly a bug, so rollback and fix. (→ lesson 25)
- A grader model scores a response against the spec: the document is both training and eval material. (→ NEW: spec as grader)
- Specs behave like code: they compose, can conflict across teams (a "type checker" for specs), can be linted for ambiguity. (→ lesson 25)
- Law as spec: text, amendments, review by a grader, precedent as input-output test cases. Product managers, lawmakers, marketers also write specs. (→ lesson 25, non-code framing)
## Evidence and numbers
- "Code is sort of 10 to 20% of the value that you bring. The other 80 to 90% is in structured communication." [00:02:45] (opinion, not data; do not make it a fact without a source)
- Model spec is "just a collection of markdown files", open-sourced after a February update [about 00:09:30] (fact candidate, check source)
- Deliberative alignment: score responses against the spec with a stronger model, then reinforce [00:14:05]
## Against the course
- Mostly aligned. His spec-first view can read as "the spec is enough"; Nations (eIoohUmYpGI) says understanding comes from doing it once by hand.
## Usable material
- Non-code examples: legal text, product specs, a marketing brief as spec.
- Explanation prompt: why is it backwards to keep code and throw away the prompt?
- Recall: what does a spec need so that a grader can score it? (clear clauses plus hard cases)
- DIAGNOSIS: a model update flatters users; with no written rule nobody can say whether it was a bug.
