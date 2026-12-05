# Building security around ML: Dr. Andrew Davis
- id: GVbPiq3Pet0 · url: https://www.youtube.com/watch?v=GVbPiq3Pet0 · date: 2025-12 (approx; refers to a vulnerability "two or three days ago" and a 2023 event as long ago) · minutes: 25
- speaker / org: Andrew Davis, chief data scientist, HiddenLayer (ML security vendor)
- substance: 3 (a broad tour of classic model attacks by someone who built malware detectors; mostly about training and model files, less about agents)
- lessons: 20, 52
## Gist
Six threats to machine-learning systems, in order: data poisoning, model theft, adversarial examples, prompt injection, a poisoned model supply chain, and plain software bugs in model-serving tools. His steady advice: check where data and models come from, log how the system is used, return as little as possible, and assume the worst-case user.
## Ideas the course can use
- Where inputs come from: a public image set shipped as a list of web addresses; expired domains were re-registered by a stranger, so anyone downloading got images from that stranger. Checksums were never distributed. Check provenance after download. (→ 20, 52)
- Retrieval corpora are poisonable: pulled-in pages (an editable encyclopedia) can carry false content; look at edit history over time, not one snapshot. (→ 15, 20)
- Model theft looks like normal use: someone sends many inputs, saves the outputs and trains a copy. A cheap example: about $600 of queries to copy another model's behaviour on 52,000 instructions. Defences: log, compare each user to the typical volume, return the least information (a label rather than a score). (→ 20, 53)
- Attack economics: if an attack costs a dollar and the defence blocks half, the attacker pays two or three and gets through. Defences need to reach 90% to 99.9% to matter; after about ten years image robustness is still around 50 to 60% against strong attacks. (→ 20)
- Defence and attack race: a spotlighting defence (mark untrusted data as encoded data, tell the model never to follow it) was answered by an attack that makes text which reads as an instruction after decoding. (→ 20)
- Text-injection detectors are doable (train a classifier on known attacks); image-based injection is far harder to detect. (→ 20)
- Model files can run code: some formats allow stored functions, file reads and writes, so loading a downloaded model can run an attacker's code. Check the publisher, download counts, scan the file, load it in an isolated box. (→ 22, 52)
- Patch model-serving tools: a flaw in a popular local-model server was published days earlier; many exposed servers stayed vulnerable. (→ 52)
## Evidence and numbers
- "$600 worth of queries" to approximate a larger model's outputs [00:07:00 approx] (2023 research, second hand).
- "50ish, 60-ish percent" robustness against advanced attacks [00:11:27] (his estimate).
## Against the course
- None found. The talk is wider than agents; useful for lesson 20 only for the economics, provenance and supply-chain parts.
## Usable material
- Diagnosis: a team downloads a model from a look-alike publisher with two downloads and loads it on a machine with API keys in its environment; first wrong step: loading unverified model files outside a sandbox.
- Prediction: attacker spends 1 unit per attempt; defence stops half; what does a successful attack cost?
- Non-code: a research agent that cites a page edited an hour ago.
