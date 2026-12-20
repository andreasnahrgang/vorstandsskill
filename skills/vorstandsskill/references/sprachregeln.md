# Plain-language rules

Read this before writing prose. The goal is a document that a smart 12-year-old can follow —
not a simplified technical document, but a document whose language never gets in the way.

## 1. Calibrate to the reader, not to the topic

| Reader | What they already know | What they must not have to know | Sentence length |
|---|---|---|---|
| 12-year-old / interested outsider | everyday life, school | domain vocabulary, architecture | one idea, short |
| Business owner / consultant | business, no tech detail | product internals, protocol names | one idea per sentence, plain nouns |
| Management / board | business, risk, budgets | implementation detail | headline first, then evidence |
| Technical reviewer | the domain | nothing | may keep the term, still define it once |

The hardest case is the second one. Business readers do not need fewer facts — they need
fewer words per fact and a clear order.

## 2. Sentence rules

1. One idea per sentence. If a sentence contains "and" joining two different claims, split it.
2. Prefer the active voice and a concrete subject: "The extension replaces the name", not
   "Replacement of the name is performed".
3. Lead with the point: "The data never leaves the computer", not "In the architecture, the
   detection engine runs locally".
4. Prefer the everyday word when it is as precise: "rule" beats "policy directive", "prize
   money" beats "award", "report" beats "telemetry artefact".
5. Cut every sentence that only repeats the headline.

## 3. Words that must not appear unexplained

Explain at first use, then use the short form. Product names are exempt — never translate or
explain a product name. Abbreviations, protocol names and licence names (MCP, HTTPS, Apache-2.0,
MIT …) count as technical terms too: unfold or briefly gloss them at first mention ("MCP — a
plug standard that lets programs talk to AI tools", "Apache-2.0 — a licence that lets others
use and share the code"). Describing the thing around the term is not enough; the term itself
must be explained.

| Instead of | Write | Note |
|---|---|---|
| personenbezogene Daten | "personal details: names, addresses, phone numbers, customer numbers" | then "personal details" |
| Verschlüsselung | "a lock only the owner can open" | name the method only in a technical appendix |
| Prüfsumme / Hash-Kette | "a tamper-evident seal: each record carries the seal of the one before it" | |
| Richtlinie / Policy | "the rules the company sets for everyone" | |
| Managed Deployment | "the company pushes the settings to all computers" | |
| Platzhalter | "a stand-in like `[PERSON_1]`" | keep the example, drop the term |
| Gate / Fail-closed | "the paste is refused instead of silently sent" | |
| Schema | "the fixed shape the data must have" | |
| Telemetrie | "counting events without the content" | |
| Embedding / Vektor | omit entirely | not needed for the reader |

English jargon table (use when the document language is English):

| Instead of | Write | Note |
|---|---|---|
| PII | "personal details: names, addresses, phone numbers, customer numbers" | then "personal details" |
| encryption | "a lock only the owner can open" | |
| checksum / hash chain | "a tamper-evident seal: each record carries the seal of the one before it" | |
| policy | "the rules the company sets for everyone" | |
| managed deployment | "the company pushes the settings to every computer" | |
| placeholder | "a stand-in like `[PERSON_1]`" | keep the example, drop the term |
| fail-closed | "the paste is refused instead of silently sent" | |
| schema | "the fixed shape the data must have" | |
| telemetry | "counting events without the content" | |
| embedding / vector | omit entirely | not needed for the reader |

Never use these words in a management document: "revolutionary", "enterprise-grade",
"seamless", "next-generation", "revolutionary", "state-of-the-art", "synergy", "leverage"
(as a verb), "end-to-end solution". They carry no information and read as marketing.

## 4. The advantage sentence

Every product, variant and feature gets one sentence that names the gain for the user. Use
this shape:

> **The advantage:** &lt;what the user can now do, or what stops happening&gt;. &lt;what stays
> on their side / what they keep&gt;.

Example:

> **The advantage:** the assistant never sees the real customer name. You can still work with
> the answer, because the real name is put back on your screen when you want it.

Test: if the sentence could be pasted over any other product and still fit, it is not an
advantage sentence yet.

## 5. Numbers

- Round to a scale a human feels: "more than 1,600 automated tests", not "1,648 tests".
- Use counts, not percentages, unless a percentage has a source and a denominator.
- Put the number in a sentence that says what it counts: "the number of automated tests that
  run before a release".
- Never invent a number to make a document feel concrete. Use a clearly marked example
  ("for example: contract number 4711") instead of a claim about reality.

## 6. Examples over abstractions

One concrete example per section beats three abstract claims. Use realistic-looking sample
values so the reader can picture the flow:

> You write: "Please call Ms Alvarez about order 2024-1138."
> The assistant receives: "Please call `[PERSON_1]` about order `[ORDER_1]`."

The reader learns the mechanism in two seconds.

## 7. Analogies

One analogy per section, then drop it. Good analogies in this domain: the security guard at
the door, the envelope, the sealed ledger, the master key, the recipe book. Bad analogies:
anything that hides that the system is a software system, or that promises more than it is.

## 8. Structure of a paragraph

1. The point
2. The reason or mechanism, in one or two sentences
3. The consequence for the reader

Do not put the mechanism first — that is how technical documents lose their reader.

## 9. Before / after examples

| Awkward (technical, vague) | Plain (specific, useful) |
|---|---|
| "Detection is performed locally using pattern recognizers and, where available, a packaged NER model." | "The check happens on your own computer. Simple rules catch names, addresses and numbers; a small language model catches the harder cases." |
| "The product offers tenant-local detection with a self-hosted service." | "Companies that send all their AI traffic through one gateway can put the check in that gateway. It runs in their own network, not at the vendor." |
| "Anonymised reporting provides aggregated metrics with k-suppression." | "Managers get numbers like 'how many people used the protection this week'. Small groups are not reported at all, so nobody can be identified." |
| "The solution is scalable and enterprise-ready." | "A company with 200 or 5,000 people gets the same rules on every computer." |

## 10. What to cut

- Repeated claims from the headline.
- Feature names without an advantage.
- Internal phase names ("P0", "G1", "B2") — say "is being built" instead.
- Anything the reader cannot act on.
