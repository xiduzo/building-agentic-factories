# When a script beats another agent: rules and simple models against black boxes

Reading notes for the report writer:

- Research date: 2026-12-07. Added on request of the course owner, who gave the two starting links.
- Source labels as in the other notes: **[primary]** = I fetched and read the original; **[independent]** = academic or a party with no product in the comparison.
- **Limit of this note.** All three sources are about machine-learning classifiers (2018 to 2023), not about agents built on language models. None of them compares an agent with a script. They support the course's point by analogy only: a model you cannot inspect against a rule you can read. The direct evidence from agent factories is already in `orchestration_and_factory_architectures.md` (Stripe's blueprints with deterministic nodes) and `verification_security_governance.md` (checks the agent cannot change).
- Access: `preprints.org` and `mdpi.com` refused an automated read. I read the same paper (CC BY) from the repository of Auckland University of Technology, which holds the published version.

---

## Takeaway

For a job with structured input and a rule that a person can write down, a simple, readable program is frequently as accurate as a complex model, and it has two properties the model lacks: you can read why it gave its answer, and it gives that answer every time. A second model that explains or judges the first is not a substitute: its account can look right and still not be what happened. For the course: a station in a factory does not need an agent because the factory is agentic. Where code can decide, let code decide, and let an agent write that code once.

## Cited Findings

**Rudin: use a model you can read, do not explain one you cannot**

- Main claim, from the abstract: for high-stakes decisions, "trying to explain black box models, rather than creating models that are interpretable in the first place, is likely to perpetuate bad practices". [independent, primary] — [Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead", arXiv 1811.10154v3, 22 September 2019](https://arxiv.org/abs/1811.10154)
- "It is a myth that there is necessarily a trade-off between accuracy and interpretability." With structured data and meaningful features, "there is often no significant difference in performance between more complex classifiers (deep neural networks, boosted decision trees, random forests) and much simpler classifiers (logistic regression, decision lists) after preprocessing". [independent, primary] — same paper, key issue (i)
- A second model that explains the first is not faithful to it: "Explainable ML methods provide explanations that are not faithful to what the original model computes." If the explanation were fully faithful, it would equal the original model and the original would not be needed. [independent, primary] — same paper, key issue (ii)
- Worked example: the proprietary COMPAS recidivism tool, which takes more than 130 factors, "is equally accurate for recidivism prediction as the very simple three rule interpretable machine learning model involving only age and number of past crimes". The simple model came from an algorithm that searches for if-then rules in data (CORELS); a person did not write it by hand. [independent, primary] — same paper, the passage that compares COMPAS with a CORELS rule list
- A side cost of the complex tool: typing errors in the many input factors sometimes decide a person's score, and nobody can see it. A readable rule makes such an error visible. [independent, primary] — same paper, key issue (v)
- Rudin's scope: high-stakes decisions and the troubleshooting of models. She accepts black boxes as part of discovery, "for instance, to obtain baseline levels of performance". [independent, primary] — same paper, introduction and key issue (i)

**Vallayil and others: a review that repeats the point for fact checking**

- The paper is a review of explainability in automated fact verification. It does not test rules against models itself. [independent, primary] — [Vallayil, Nand, Yan, Allende-Cid, "Explainability of Automated Fact Verification Systems: A Comprehensive Review", Applied Sciences 13(23), 12608, 23 November 2023](https://doi.org/10.3390/app132312608); preprint of 9 October 2023 at [preprints.org 202310.0366](https://www.preprints.org/manuscript/202310.0366)
- It states the usual view that black-box models give higher accuracy at the cost of transparency, then adds, with Rudin as the source, that "in certain scenarios, such as those involving structured data with naturally meaningful features, simpler classifiers, such as logistic regression or decision lists, may produce competitive results after appropriate preprocessing". [independent, primary] — same paper, section 2
- Simple, transparent models fit "when the underlying data relationships are not highly complex". Models that are interpretable in themselves "provide their own faithful explanations, accurately representing the computations within the model". For complex or non-linear data the field goes to black boxes plus explanation after the fact. [independent, primary] — same paper, section 2.2.1
- On models that write their own explanation: they "may generate explanations that, while plausible in relation to the decision, do not accurately reflect the actual veracity prediction process", and text-generating ones "can generate misleading justifications due to the possibility of hallucinations". [independent, primary] — same paper, section 3.2.1
- A faithful explanation of one case (local) does not make a faithful account of the whole model (global). [independent, primary] — same paper, section 2.3

**Czerwinska: a practitioner's guide that names the alternative in one sentence**

- The article is a guide to the SHAP library for explaining a trained classifier. The useful sentence for this course is in its motivation: "Sometimes, it would be more advisable to abandon the machine learning approach, and use deterministic algorithms based on rules justified by industry knowledge or legislation", with Rudin as the source. [primary] — [Urszula Czerwinska, "Push the limits of machine learning explainability", 1 March 2020](https://urszulaczerwinska.github.io/works/interpretability-shap)
- It names where this matters: "In many domains such as medicine, banking or insurance, algorithms can be used if, and only if, it is possible to trace and explain" their decisions. [primary] — same article
- The rest of the article shows how much work the explanation of a model takes (choice of background set, interaction values, plots that are "not always intuitive, even for a data scientist"). That cost is itself an argument for the rule where a rule is enough. This reading is mine, not the author's.

## How this maps to the course

| Claim in the sources (classifiers)                                    | The course's version (agents)                                                             |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| A simple rule list is frequently as accurate on structured data       | A check in code is as good as a judge model where the finish can be counted or compared   |
| An interpretable model gives its own faithful explanation             | A script shows its rule; you read why it said fail                                        |
| A second model that explains the first is plausible, not faithful     | A judge model or a reviewer agent can be wrong, and can sound right                       |
| The rule list was found by an algorithm, not written by hand          | An agent can write the script once; after that the script runs with no model              |
| Black boxes stay useful where the data is complex, and for discovery  | An agent stays the right tool where the step needs judgment or cannot be written as rules |

Lessons this touches: `who-says-done` (third rung, the stop rule: first place a check replaces a model), `workflow-or-agent`, `pass-or-fail`, `work-with-no-pass-or-fail`, `stations`.

## Gaps

- No source here measures an agent against a script on the same task. A claim such as "a script is more reliable than an agent" is sound for repeatability (the same input gives the same output) and is not measured for accuracy.
- Rudin's "no significant difference" is her summary of experience and of an appendix, for structured data. It is not a general result, and she says so for vision and other raw data.
- I did not check whether later work (after 2019) disputes the COMPAS comparison.
