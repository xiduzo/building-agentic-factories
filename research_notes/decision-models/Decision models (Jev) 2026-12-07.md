# Decision models (Jev) — research note

All sources read on 2026-12-07. "Vendor" means the claim comes only from the company that sells the model. "Independent" means a third party measured or reproduced it.

**Read this first: `jevtypesafeai.com` is not the vendor.** The site states it is "independently operated by CODEFASHION TECH LTD and is not affiliated with or endorsed by TypeSafe AI". It resells Jev through its own endpoint (`/api/v1/decide`, `jv_live_` keys) at about 6 to 10 times the vendor's price. The vendor is `typesafe.ai`; its endpoint is `POST https://api.typesafe.ai/v1/systemone`. The numbers on the reseller page ($0.25–$0.42/M, 1,200 requests/minute) are the reseller's, not TypeSafe's.

## 1. Summary

1. A decision model takes a context ("state") and a list of questions that each have a fixed answer space. It returns one value per question (an option, a level, a yes-probability) with a probability, and no text.
2. The answer always has a valid shape. It is not always right. Shape is guaranteed; correctness is measured.
3. It writes nothing and calls no tool. The designer fixes the questions and options in advance; code combines the answers and owns the control flow. This fits lesson 08 exactly: the vendor's own guidance is "Jev makes judgments, code makes decisions".
4. Compared with a generative model on a decision-only step it is faster and cheaper (independent: 0.36 s mean, $0.042 per million input tokens) and gives a probability the code can compare with a threshold.
5. The probability is a likelihood over many calls, not a promise for one call. Independent tests find it good on plain classification, but wording-sensitive and under-confident on policy questions. Set thresholds on your own labelled examples.
6. It is not deterministic. The vendor's own test shows a borderline decision changes about 1 time in 25 on repeat; generative models changed more often in that test.
7. The idea is not one product. Since September 2026 OpenAI, Google, Microsoft and Cloudflare ship the same interface; the lesson can teach "decision model" (or "a model that only picks") without a product name.

## 2. Jev / TypeSafe AI: facts

### What it is

| Fact | Source | Status |
| --- | --- | --- |
| Jev is TypeSafe AI's first "System One" model, launched 2026-09-15. Hosted, closed weights. | https://typesafe.ai/blog/introducing-system-one-models-and-jev | Vendor; launch date consistent with third-party coverage |
| Interface: `model`, `state` (string, JSON object or array), `questions` (map of name → typed question). Response: `answers` map, resolved `model`, `usage`. | https://docs.typesafe.ai/concepts/system-one.md, https://docs.typesafe.ai/models.md | Vendor docs; confirmed in use by arXiv 2609.37647 (346,009 requests) |
| Question types: **Choice** (one of up to 255 options → choice, per-option probabilities, confidence), **Score** (2–10 ordered levels → fractional score, per-level probabilities, confidence), **Noul** (yes/no → one probability 0–1, no separate confidence), **Box** (bounding box in an image; needs Jev 1.14). | https://docs.typesafe.ai/introduction.md, https://docs.typesafe.ai/models.md; option and level counts from https://www.jevtypesafeai.com/how-to-use | Vendor docs. The 255-option limit is used as a test bound in arXiv 2610.11392 |
| All questions in a request are evaluated "in parallel and in isolation" against the same state; the state is read (and billed) once. | https://docs.typesafe.ai/introduction.md, https://typesafe.ai/pricing | Vendor. Independent: co-asked questions did not change the answers (arXiv 2610.11392, suite E); a 28-question request used 765 tokens vs 559 for one question (arXiv 2609.37647) |
| It does not write replies, code or explanations of its reasoning. It is not a replacement for the model behind a coding agent. | https://docs.typesafe.ai/concepts/system-one.md, https://docs.typesafe.ai/introduction/coding-agents.md | Vendor; consistent with all independent use |
| The vendor does not like the name "decision model": "Jev makes judgments, code makes decisions." It advises many small questions combined by code, not one big Choice that holds the business rules. | https://typesafe.ai/blog/dont-call-it-a-decision-model (2026-11-03) | Vendor position |

### Architecture and training

| Fact | Source | Status |
| --- | --- | --- |
| "A new model architecture, parallel sampler ... and training method we call Reinforcement Learning for Calibrated Decisions (RLCD)." Outputs "all probabilities in parallel instead of autoregressively generating by token". | https://typesafe.ai/blog/introducing-system-one-models-and-jev | Vendor only. No paper, no parameter count, no training data, no reward function published |
| RLCD is presented as a third way to post-train "pretrained language models", beside RLHF (chat models) and RLVR (reasoning models). So Jev starts from a pretrained language model; it is not a classic small classifier trained from nothing. | https://docs.typesafe.ai/introduction/machine-learning-primer.md | Vendor only |
| "The public documentation ... does not disclose a reproducible architecture, training distribution, or exact objective." | arXiv 2610.33775 (as summarized in search result) | Independent statement of the gap |
| The same weights serve every account. No fine-tuning or LoRA with customer data. Requests are not used for training. | https://docs.typesafe.ai/models.md | Vendor only |
| How a competitor built the same thing (a hint, not a fact about Jev): Cloudflare's Clef freezes a Qwen language model, runs one "prefill-only pass", then a trained head scores the valid options in parallel; trained with cross-entropy plus a Brier loss for calibration, plus its own "RLCD" step. Microsoft-Decision-1 is post-trained from Qwen3.5-9B. | https://blog.cloudflare.com/clef-decision-models/ ; Microsoft via search results | Vendor (Cloudflare, Microsoft) about their own models |

Answer to "encoder, small LLM with constrained decoding, or something else?": not disclosed for Jev. What is known: a language-model backbone, no token-by-token output, probabilities for all allowed answers read out in one pass. The open reproductions and Clef do this with a decoder language model plus a scoring head, or by reading the next-token probabilities (logits) of the option tokens.

### What "calibrated" means

| Fact | Source | Status |
| --- | --- | --- |
| Definition: over many predictions, outcomes given probability 0.8 should happen about 80% of the time. "These rates describe groups of predictions, not a guarantee about any single answer." | https://docs.typesafe.ai/introduction/machine-learning-primer.md, https://docs.typesafe.ai/concepts/system-one.md | Vendor definition (the standard one) |
| `confidence` is not the chance of being right. It is computed from the probabilities: for a Choice, (p_max − 1/n) / (1 − 1/n). Confidence 0.5 means top probability 0.75 with 2 options but 0.55 with 10. | https://docs.typesafe.ai/confidence.md | Vendor docs (a formula, checkable) |
| Vendor's own accuracy figure: about 68% on its "workflow" evaluation, where the reference answer is the average of two large generative models, not ground truth. The "193.6x faster, 444.6x cheaper" headline comes from this evaluation and "we expect that these are on the higher end of real world gains". | https://typesafe.ai/ , https://typesafe.ai/blog/introducing-system-one-models-and-jev | Vendor only; the vendor states the caveat itself |
| Zero-shot on 37 public datasets: 95–99% on easy sentiment and commonsense sets; choice probabilities "well calibrated and support selective prediction"; calibration "matches Qwen's" (an open language model scored through its exact option probabilities). Binary (Noul) probabilities need tuned thresholds: micro-F1 on one legal dataset rose from 0.50 to 0.75 after tuning. Weaker on low-resource languages, fine-grained or noisy labels, rubric judgments. | arXiv 2609.37647 (v2, 2026-10-29) | Independent, code and raw responses released |
| On policy-labelled tasks the hosted model "follows the stated policy but is wording-sensitive and systematically underconfident; under asymmetric costs, using its probabilities can be worse than taking its top answer." | arXiv 2610.11392 (TypedBench, 2026-10-09) | Independent |
| Shuffling the options: accuracy moves less than two points, but the set of questions it ever gets wrong grows 27–28%; no general advantage over generative models in keeping a right answer when the order changes; "even unanimous answers are frequently wrong". | arXiv 2610.35826 (2026-10-29) | Independent. The vendor admits option-order bias in https://docs.typesafe.ai/model-jaggedness.md |

### Limits, price, speed, where it runs

| Fact | Source | Status |
| --- | --- | --- |
| Price: $0.042 per million input tokens ($42 per billion); output free; images at the same token price. | https://typesafe.ai/pricing, https://docs.typesafe.ai/models.md | Vendor; **independently confirmed**: 217.9 M tokens cost US$9.15 (arXiv 2609.37647) |
| Reseller price: $0.25–$0.42 per million (prepaid packs from $5). | https://www.jevtypesafeai.com/pricing | Reseller, not TypeSafe |
| Context: 64k tokens for state plus all questions, 32k for state plus one question. A header raises both to 262k; "Jev gets slower and may become less accurate as a request gets longer." No separate limit on the number of questions. Body at most 32 MiB. | https://docs.typesafe.ai/models.md, https://docs.typesafe.ai/api/errors.md | Vendor docs. Independent: accuracy flat and latency sub-linear up to 30,000 padded tokens (arXiv 2610.11392, fig. 7) |
| Input: text and PNG/JPEG images. No audio or video. | https://docs.typesafe.ai/models.md | Vendor docs |
| Latency "70–500 ms" appears on the reseller site; the vendor home page shows one demo at 0.114 s. | https://www.jevtypesafeai.com/ , https://typesafe.ai/ | Vendor/reseller. **Independent: mean 0.36 s per request**, client-side, at 32 concurrent requests (arXiv 2609.37647) |
| Rate limits are per organization and shown in the console. The "250,000 tokens/second, 1,200 requests/minute" figures are the reseller's. | https://docs.typesafe.ai/models.md ; https://www.jevtypesafeai.com/pricing | Vendor docs give no public number |
| Versions: `jev-1.13.0`, `jev-1.14.0` (2026-10-14: Box, better multilingual). `jev-latest` moves; pin a version if thresholds were tuned. | https://docs.typesafe.ai/models.md, https://docs.typesafe.ai/changelog.md | Vendor docs |
| Runs on TypeSafe's servers only. Also listed on gateways (Vercel AI Gateway, OpenRouter, Cloudflare AI Gateway). No weights published. | https://docs.typesafe.ai/models.md ; gateways per https://www.jevtypesafeai.com/ecosystem | Hosted-only: vendor. Gateway listings: reseller page, not checked at each gateway |
| "0% structured-output error" is a guarantee of shape, "not an observed error rate from testing ... not whether every answer is correct". | https://typesafe.ai/ (chart note) | Vendor, with its own caveat |
| Not deterministic: on 40 borderline posts, a post's least stable decision changed 4.0% of the time on average (never more than 6.7%) when the same request was sent again. Every generative-model condition, including temperature 0, had a post that changed more than 10% of the time. | https://docs.typesafe.ai/cookbooks/consistency_choice_cookbook.md | Vendor test (notebook published). arXiv 2609.37647 "did not measure run-to-run variance". No independent repeat test found |

### Weaknesses the vendor lists itself

From https://docs.typesafe.ai/model-jaggedness.md (vendor): reads the question literally; does not count or do arithmetic; compares dates badly; loses accuracy with indirection (double negatives, multi-hop); loses accuracy when the state holds much irrelevant detail; adversarial text in the state "can move the answer"; contradictory instructions and criteria confuse it; leans toward the first option; cannot generate text.

### Open tooling

- Official, MIT: `typesafe-ai/typesafe-sdk-python`, `typesafe-ai/typesafe-sdk-js`, `typesafe-ai/skills`, `typesafe-ai/typesafe-public-examples`, `typesafe-ai/n8n-nodes-typesafe-ai`. Notable: `typesafe-ai/system-one-adapter-python`, "Drop-in TypeSafeClient replacement backed by LLM APIs" — the vendor itself ships a way to answer the same typed questions with a generative model. (GitHub API, read 2026-12-07.)
- `jev-mcp` is not one repository and not from the vendor: `jkudish/jev-mcp` (community, most stars), `codaaiteam/jev-mcp` (the reseller's), others. "awesome-jev" is several community lists (`yibie/awesome-jev` is the largest). LangChain: the vendor documents a LangChain quickstart (https://docs.typesafe.ai/cookbooks/langchain_quickstart.md); the package name `langchain-typesafe` comes from the reseller page and was not verified.

## 3. The category and its neighbours

### Other products with the same interface (it is a category, not one product)

| Product | What the primary source says | Status |
| --- | --- | --- |
| **OpenAI Decisions API** — exists. `POST /v1/decisions`, model `gpt-6-luna` only, generally available. Types: `predicate` (probability), `choice`, `score`. Up to 400 questions per request. Text, images, JSON, conversation history with tool calls. "About 10x faster than the Responses API". $0.10 per 1M input tokens, output free. Can return a `refusal` answer. Tells you to set thresholds from your own labelled examples. | https://developers.openai.com/api/docs/guides/decisions.md | OpenAI docs. Announced 2026-09-29 (press via search). The reseller pages about it are partly out of date ("limited preview") |
| **Google Gemini Decisions API** (model Gemini Decision 1, 2026-11-11). Yes/no, multiple choice, rubric score; up to 1,000 questions; text, images, audio, video, PDF; "scores your candidate options in a single forward pass"; 150–250 ms end to end; $0.10 per 1M input tokens. Claims the lowest calibration error on its own suite. | https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/ | Google's own claims |
| **Cloudflare Clef and Clef-flash** (2026-10-01). Open weights, Apache 2.0, "fully Jev-API compatible"; frozen Qwen backbone plus scoring head; offers fine-tuning. | https://blog.cloudflare.com/clef-decision-models/ | Cloudflare's own claims; weights are public, so checkable |
| **Microsoft-Decision-1** (2026-10-09). Post-trained from Qwen3.5-9B, hosted in Microsoft Foundry, probability per fixed option. | Search results; catalog page https://ai.azure.com/catalog/models/Microsoft-Decision-1 not read | Secondary only |
| Open reproductions (Laya, OpenJev, NanoJev, and about 70 more within weeks). | arXiv 2610.33775; https://www.jevtypesafeai.com/jev/local | Independent survey; details from reseller |

Anthropic has no decision-only endpoint as of 2026-11-21 according to the reseller page (https://www.jevtypesafeai.com/anthropic-decision-model); the Anthropic docs read here describe structured outputs with constrained decoding, which is the neighbour in column 1 below.

### Comparison table

| | Generative model with an enforced schema | Decision model | Trained classifier or encoder | Logprob classification with a generative model | Guard or router model |
| --- | --- | --- | --- | --- | --- |
| What goes in | Context and a prompt, plus a JSON schema | Context plus typed questions with their options, written at call time | Text only; the labels are fixed in training (a zero-shot NLI classifier takes labels at call time) | Context and a prompt that asks for one option token | Text (a prompt, a reply, a tool call); the policy is fixed in training or given as a short list |
| What comes out | Text that fits the schema, written token by token | One typed value per question plus a probability per option | A label plus a score per label | The option token plus the probability the model gave each option token | A label (safe/unsafe and a category, or a route); some expose a score |
| Can it write text | Yes | No | No | Yes (but this use throws the text away) | Depends: some are small generative models that write a label word |
| Needs training per task | No | No (the vendor does not allow it for Jev; Clef offers it) | Yes for a fine-tuned classifier (few examples with SetFit); no for zero-shot NLI | No | No to use it; the maker trained it for one policy |
| Gives a probability | No. It can write a number in a field, but that number is generated text, not a measured likelihood | Yes, trained for it. Independent tests: good on plain classification, under-confident and wording-sensitive on policy tasks | Yes, but often over-confident unless calibrated after training (TypedBench: encoders over-confident) | Yes, raw. arXiv 2609.37647 found an open model read this way "matches" Jev's calibration; not every API exposes logprobs, and at most a few top tokens | Sometimes: Llama Guard 3 reads the first-token probability as the "unsafe" score |
| Typical speed and cost | Slowest and dearest of the five: pays for output tokens and decodes them one by one | Sub-second (independent: 0.36 s mean); input tokens only, $0.042–$0.10 per million | Fastest and cheapest at run time (milliseconds on small hardware); cost is in labelling and training | One short generative call; price of the model used | Small model, fast; often self-hosted |
| Same answer each time | No (less so at temperature 0, still not the same) | No, but more stable than a generative model in the vendor's test; changes with wording and option order | Yes for the same weights and input | The probabilities are stable for the same input if the provider's serving is; a sampled answer is not | Mostly, when the label is read from the probability |

Sources for the neighbours: OpenAI Structured Outputs ("constrains ... output to your supplied JSON Schema ... still needs to handle refusals") https://developers.openai.com/api/docs/guides/structured-outputs ; Anthropic structured outputs ("guarantee schema-compliant responses through constrained decoding") https://platform.claude.com/docs/en/build-with-claude/structured-outputs ; logprobs https://developers.openai.com/cookbook/examples/using_logprobs ; Llama Guard 3 model card https://huggingface.co/meta-llama/Llama-Guard-3-8B ; zero-shot NLI https://huggingface.co/facebook/bart-large-mnli ; SetFit https://huggingface.co/docs/setfit/index . The speed and "same answer" cells for the classic techniques are general knowledge, not measured here, except where a paper is named.

How to say the difference in one line each:

- **Enforced schema** fixes the shape of what a writing model writes. The model still writes.
- **Decision model** does not write. It scores the options you gave and reports the scores.
- **Classifier** is the same idea with the options frozen at training time. A decision model is a classifier whose labels you type in at call time.
- **Logprob classification** is the do-it-yourself decision model: ask a writing model for one token and read the probabilities. Several open "decision models" are built this way.
- **Guard or router model** is a decision model for one fixed question.

## 4. Trade-offs and failure modes

When a decision model is the better part for a step:

- The step only has to pick, rate or say yes/no, and code can act on the value. No reply text is needed.
- The step runs often or sits on a hot path. Independent: 346,009 decisions for under US$10 at 0.36 s each.
- The code needs a likelihood to choose between "act", "ask a person" and "send to a larger model". A writing model gives no such number unless you read logprobs.
- Many questions about one context. They share the context cost and do not disturb each other (independent, TypedBench suite E).
- A wrong shape must never reach the code. Shape is guaranteed (but an enforced schema guarantees this too).

When it is not:

- **It cannot write and cannot call a tool.** A step that must explain, draft, summarize or plan needs a generative model. There is no rationale to read when it is wrong (TypedBench: "no textual rationale to inspect").
- **The question and the options must be fixed in advance** by the designer. It finds no option you did not list.
- **An input that fits no option still gets an option**, "possibly with a high probability" (vendor: https://docs.typesafe.ai/patterns/companion-noul.md). Guard: add an explicit "none of these" option, or ask a second yes/no question "does any option fit?" and use the choice only when that is a clear yes.
- **The probability is not a promise.** Good on plain public classification sets; under-confident on policy tasks; using the probabilities under unequal costs "can be worse than taking its top answer" (TypedBench). Yes/no thresholds need tuning on labelled examples (arXiv 2609.37647). The vendor and OpenAI both say: set thresholds on your own data.
- **Calibration on a new domain is unknown until measured.** Weaker on low-resource languages, fine-grained labels and rubric scores (arXiv 2609.37647).
- **Wording and option order change answers** (TypedBench; arXiv 2610.35826; vendor jaggedness page). Not "same answer each time": the vendor's own repeat test shows about 1 borderline decision in 25 changes.
- **No multi-step reasoning, counting, arithmetic or date comparison** (vendor). In step-by-step tasks it "often repeats actions that had no effect" and a 27B open language model finished more tasks (arXiv 2609.37647).
- **Text in the context can steer it** (vendor: adversarial content "can move the answer"). A decision model used as a guardrail is itself open to injection.
- **One big question hides the logic.** The vendor warns against putting the business rules into one Choice: when it goes wrong you have one number and no trace. Split into small judgments; let code combine them.
- **Hosted only and one vendor** for Jev: no weights, no per-customer training, the default alias moves and can shift tuned thresholds. Lock-in is lower than it looks, because OpenAI, Google, Microsoft and Cloudflare offer near-identical interfaces and Cloudflare's weights are open; thresholds do not carry over between models and must be tuned again.
- **Price gap is smaller than the headline.** "444x cheaper" is against the largest generative models on the vendor's own evaluation. Against a small generative model with a short answer the gap is much smaller; no independent head-to-head on cost per correct decision was found.

## 5. Where it fits in a workflow or an agent

In every place the pattern is the same: code asks a fixed question, the model gives a value and a likelihood, code decides what happens next. The model never owns the order of the steps.

| Place | Question it answers | What code does with it | Source for the pattern |
| --- | --- | --- | --- |
| Router in a workflow (the "Sort" step of lesson 08) | Which kind is this mail? (Choice) plus "does any kind fit?" (yes/no) | Follow the branch when the likelihood is high; send to a person or a larger model when it is not | https://docs.typesafe.ai/patterns/companion-noul.md, https://docs.typesafe.ai/patterns/probability-routing.md |
| Check or judge between steps | Does this answer follow from its source? Is this citation supported? (yes/no, score) | Pass, or send back / escalate | https://docs.typesafe.ai/cookbooks/verify_llm_outputs.md (listed in docs index) |
| Guardrail before a tool call | Run it, ask a person first, or refuse? | Allow, pause for approval, block; higher threshold for riskier tools | https://docs.typesafe.ai/cookbooks/langchain_safety_gate.md (listed in docs index); note the injection weakness above |
| Guardrail on input and output of a model | Is this an attack, off-topic, unsafe? | Pass, review, block | https://docs.typesafe.ai/cookbooks/llm_guardrails.md (listed in docs index) |
| What to keep in a context | Is this old tool result still needed? Is this retrieved passage relevant? | Keep, cut or drop each part without rewriting it | https://docs.typesafe.ai/cookbooks/classifying_rag_passages.md (listed); reseller use-case pages |
| Is the task done | Does the result meet each stated criterion? (one yes/no per criterion) | Stop, or continue the loop | Reseller use-case page only (https://www.jevtypesafeai.com/use-cases); no independent evidence it works well |
| Which model or which skill | How hard is this request? Which one skill fits, if any? | Send to a small or large model; load one skill | https://docs.typesafe.ai/cookbooks/skill_suggestion.md (listed) |
| Cascade | Did the cheap model's output pass each check? | Escalate to a reasoning model only when a check fails | https://docs.typesafe.ai/cookbooks/sde_cascade.md (listed) |

It does not fit as the model of an agent. An agent needs a model that chooses the next step, writes tool arguments and reads results over many turns. Independent evidence: used as the step-chooser in text games, Jev finished 21–42% of tasks and looped (arXiv 2609.37647).

For the course: the decision model is a new kind of part at the "Sort" step, between a script and a model. A script cannot read messy mail. A generative model can, but it writes, and code must then read what it wrote. A decision model reads the mail and returns only the kind and a likelihood. Code still owns the order.

## 6. Open questions and claims that could not be checked

- **Architecture, size, training data and the RLCD reward of Jev**: not published. "Not an LLM" and "non-autoregressive parallel sampler" are vendor words; the vendor's own primer places RLCD as post-training of a pretrained language model.
- **The collapsed FAQ answers on typesafe.ai** ("Is Jev just a smaller LLM?", "Is Jev deterministic?", "Are these prices subsidized?") did not render in the headless browser; only the questions were read. The determinism point is covered by the vendor cookbook instead.
- **"193.6x faster, 444.6x cheaper"**: vendor evaluation, reference answers from two large generative models, no ground truth. No independent copy.
- **"70–500 ms"**: found on the reseller site; independent mean is 0.36 s including network. The lower bound was not independently seen.
- **Self-consistency advantage over generative models**: vendor notebook only.
- **"0 type errors"**: true by construction; says nothing about right answers.
- **Calibration on a designer's own domain**: independent results differ by task type (good on public classification, under-confident on policy tasks). No study on mail sorting specifically.
- **Whether the price is subsidized** and will hold: not answered in any source read.
- **Microsoft-Decision-1** details and the gateway listings come from secondary pages; the primary pages were not read.
- **Hacker News**: no large thread found. The biggest story is a partner blog post (48 points, 7 comments). No substantive independent critique there; the independent evidence is the arXiv papers.
- **Reddit and X** were not searched.
- The full text of arXiv 2610.33775 and 2610.35826 was not read, only the abstracts.
- The reseller site holds many pages written for search engines (for example "anthropic-decision-model", "gemini-4-vs-jev"). Its statements about other vendors were used only where a primary source confirmed them.

## 7. Sources

All read 2026-12-07.

Vendor (TypeSafe AI):

- https://typesafe.ai/ — home page: claims, price chart, error-rate chart with caveats, FAQ questions.
- https://typesafe.ai/pricing — $0.042 per million input tokens, output free, state billed once.
- https://typesafe.ai/blog/introducing-system-one-models-and-jev — launch post (2026-09-15): architecture words, how the vendor evaluation works, origin of the 193x/444x numbers.
- https://typesafe.ai/blog/dont-call-it-a-decision-model — "Jev makes judgments, code makes decisions" (2026-11-03).
- https://docs.typesafe.ai/llms.txt — index of all docs pages and cookbooks.
- https://docs.typesafe.ai/introduction.md — the four question types, parallel and isolated evaluation, atomic questions.
- https://docs.typesafe.ai/concepts/system-one.md — what a System One model is and is not.
- https://docs.typesafe.ai/introduction/machine-learning-primer.md — RLHF, RLVR, RLCD; definition of calibration.
- https://docs.typesafe.ai/confidence.md — confidence formula, three paths, thresholds scale with risk.
- https://docs.typesafe.ai/models.md — versions, price, context limits, long context, no fine-tuning, data handling.
- https://docs.typesafe.ai/model-jaggedness.md — the vendor's list of failure modes.
- https://docs.typesafe.ai/changelog.md — Jev 1.14 changes.
- https://docs.typesafe.ai/api/errors.md — request rules and error codes.
- https://docs.typesafe.ai/patterns/companion-noul.md — a Choice always picks; pair it with a yes/no.
- https://docs.typesafe.ai/introduction/coding-agents.md — Jev is not a model for a coding agent.
- https://docs.typesafe.ai/primitives/noul.md — yes/no question, thresholds (partly read).
- https://docs.typesafe.ai/cookbooks/consistency_choice_cookbook.md — repeat test: decisions change 4.0% on average.
- GitHub API, organization `typesafe-ai` — list of official open repositories and licences.

Reseller (CODEFASHION TECH LTD, not TypeSafe):

- https://www.jevtypesafeai.com/ — home page; the page the task started from.
- https://www.jevtypesafeai.com/get-jev — states the site is independent; access routes.
- https://www.jevtypesafeai.com/docs — reseller endpoint, limits, worked confidence examples.
- https://www.jevtypesafeai.com/pricing — reseller prices and rate limits.
- https://www.jevtypesafeai.com/how-to-use — both endpoints side by side; option and level counts.
- https://www.jevtypesafeai.com/what-is-jev — overview, founders, funding (not verified).
- https://www.jevtypesafeai.com/use-cases — list of uses.
- https://www.jevtypesafeai.com/agent-skill — skill install; repeats the "not affiliated" notice.
- https://www.jevtypesafeai.com/integrations and /ecosystem — community tools, gateways.
- https://www.jevtypesafeai.com/sitemap.xml — page list.
- https://www.jevtypesafeai.com/openai-decisions-api and /models/openai-decisions — reseller view of OpenAI Decisions (partly out of date).
- https://www.jevtypesafeai.com/clef, /microsoft-decision-1, /gemini-decisions-api, /anthropic-decision-model — reseller pages on other vendors.
- https://www.jevtypesafeai.com/jev/architecture, /what-type-of-model-is-jev, /jev-model-size, /jev-paper, /jev/benchmark, /jev/local, /jev-alternatives — reseller explainers; useful mainly for stating what is not disclosed.

Independent papers:

- https://arxiv.org/abs/2609.37647 and https://arxiv.org/html/2609.37647v2 — "Evaluating and Benchmarking the System One Model Jev": 37 datasets, cost, latency, calibration, sequential tasks.
- https://arxiv.org/abs/2610.11392 and https://arxiv.org/html/2610.11392v2 — TypedBench: wording-sensitive, under-confident, co-asked questions, state length.
- https://arxiv.org/abs/2610.35826 — option-order (selection) bias in Jev and reproductions (abstract).
- https://arxiv.org/abs/2610.33775 — "Hitchhiker's Guide to System 1 Models": taxonomy of five families (abstract).
- https://arxiv.org/abs/2609.38850 — listed by the reseller as "OpenJev-RLCD"; the abstract is about a different method (PRDO) and does not mention Jev. Not used.

Other vendors (primary):

- https://developers.openai.com/api/docs/guides/decisions.md — OpenAI Decisions API guide: types, limits, price, thresholds.
- https://blog.cloudflare.com/clef-decision-models/ — Clef launch: definition of a decision model, architecture, training.
- https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/ — Gemini Decisions API launch.

Neighbouring techniques (primary):

- https://developers.openai.com/api/docs/guides/structured-outputs — schema-constrained output; refusals still possible.
- https://platform.claude.com/docs/en/build-with-claude/structured-outputs — constrained decoding, strict tool use.
- https://developers.openai.com/cookbook/examples/using_logprobs — logprobs for classification confidence.
- https://huggingface.co/meta-llama/Llama-Guard-3-8B — guard model: generates a label; first-token probability as score.
- https://huggingface.co/facebook/bart-large-mnli — zero-shot classification through NLI.
- https://huggingface.co/docs/setfit/index — few-shot trained classifier on embeddings.

Search and discussion:

- Web search results (four queries on the product, OpenAI Decisions, Clef, Gemini Decision, Microsoft-Decision-1) — used to find primary pages; secondary coverage (The New Stack, The Register, DataCamp) seen as snippets only.
- https://hn.algolia.com/api/v1/search?query=TypeSafe%20Jev&tags=story — Hacker News stories; no large discussion.
- GitHub search for `jev-mcp`, `awesome-jev`, `langchain-typesafe` — community repositories.
