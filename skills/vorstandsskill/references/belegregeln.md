# Evidence rules

Read this in Phase 1 (collecting facts) and Phase 5 (the evidence check). A management
document is only useful if the reader can check it.

## 1. Source hierarchy

Trust sources in this order. If two sources disagree, the higher one wins and the document
mentions the difference only if the reader would act differently.

| Rank | Source type | Example |
|---|---|---|
| 1 | The product itself | code, configuration, schemas, manifests, test suites |
| 2 | Decisions and claim records | architecture decision records, claim matrices, signed policies |
| 3 | Released documentation | READMEs, user guides, release notes |
| 4 | Plans and roadmaps | plans, roadmaps, backlogs — planned work only, never as current state |
| 5 | People | what the requester states; mark as unverified if it matters |

Rule of thumb: a claim may be made when a reader could follow the path to the evidence
themselves. If you cannot write that path, do not make the claim.

## 2. The fact sheet

Before prose, write a table. Keep it in the working notes; it may become the source appendix.

| Claim | Source path | Status | Used in |
|---|---|---|---|
| The extension checks text before it is pasted into an AI chat | `README.md` | shipped | Section "What it does" |
| Gateway variant is a spike, no release commitment | `docs/strategy/produktvarianten.md` | in development | Section "Variants" |

Rows marked "not used" are normal — they document what you deliberately left out.

## 3. Status wording

| Status | Plain wording | Forbidden wording |
|---|---|---|
| shipped | "works today", "is already in use", "is available now" | — |
| in development | "is being built", "is not finished yet", "is not released" | "is ready", "is available", "protects" |
| planned | "is planned", "should come later" | "will protect", "will prevent", "guarantees" |
| dropped | "was dropped", "is no longer being worked on" | "is discontinued", "is being replaced" |

The distinction between "shipped" and "in development" is the single most common way a
management document misleads. When the source says "in development", the document says
"is being built" — no matter how good the product sounds.

## 4. Claim narrowing instead of disclaimers

The document must not carry disclaimer paragraphs. It must also not overstate. The way out
is to narrow the claim until the limitation no longer applies to it.

| Too broad | Narrowed | Effect |
|---|---|---|
| "Protects all company data leaving the computer" | "Protects text you paste into an AI chat" | No disclaimer needed; the claim is true |
| "Blocks every AI page" | "Blocks the AI pages on the company's list" | True; the list is a documented source |
| "Finds all personal data" | "Finds names, addresses, numbers and the company's own patterns" | True; the limit is inside the claim |
| "Guarantees no secret ever leaves" | "Company secrets are replaced before the text is sent" | True; the mechanism is the guarantee |

Test: read the claim, then ask "is this still true for every case the reader will imagine?"
If yes, it stands. If not, narrow it.

## 5. Forbidden claims

Never write these in a management document, regardless of how true they sound:

- certification or compliance: "certified", "compliant", "ISO 27001 certified", "GDPR compliant"
- guarantees: "100 %", "fully secure", "cannot be bypassed", "impossible to leak"
- invented economics: "saves 30 %", "pays for itself in two weeks" without a source
- unverifiable superlatives: "the most secure", "market leader", "unique"

If a number describes work that was really done, say what was done rather than claiming a
percentage of an unknown denominator.

## 6. Unfinished work in a management document

Work in progress is mentioned, because hiding it is how a document loses its reader. Say it
as status, not as excuse: "is being built and is not released yet". Then continue with what
works today. Never let a roadmap item sit in a sentence that describes current behaviour.

## 7. Missing facts

- If a fact does not matter for the reader's decision: leave it out.
- If it matters and cannot be traced: ask one question, or mark the spot as open in the
  delivery note. Never guess a number, a customer name or a date.

## 8. Citing sources in the document

Two mechanisms, both cheap:

1. **Source appendix** at the end: one line per claim group, e.g.
   "What it does: `README.md`, section 'What it does'. Variants and their status:
   `docs/strategy/produktvarianten.md`."
2. **Inline markers** where a number appears, e.g. "(source: `docs/status/baseline.md`)".

The appendix is the default. Inline markers are for numbers that a reader is likely to
challenge.

## 9. Delivery note

End every delivery with three short lines:

- sources used
- open points (facts that could not be traced)
- sections deliberately omitted, with the reason

This is not a disclaimer. It is the handover note that lets the next person maintain the
document.
