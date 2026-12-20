---
name: vorstandsskill
description: Write board-level, customer-facing and technical management documents (Executive Summaries, CEO/CTO briefs, product-variant overviews, partner guides, worksheets, one-pagers) from a repository's verified facts, in plain language a non-expert can follow. Use this skill whenever someone asks for an "Executive Summary", "Vorstandsbericht", "Zusammenfassung für die Geschäftsführung", "erklär das Produkt für einen Kunden", "was kann jede Produktvariante", "Partner-Leitfaden", a board brief, a CEO one-pager, a CTO summary, or a document a 12-year-old could read about a technical product. Also use it when every statement in a document must be traceable to a source in the repo, when product names must stay untouched while everything around them is plain language, or when a product family needs one spine (the "heart", e.g. company secrets / intellectual property) that carries the whole document. Also use it when a document needs one explanatory graphic per idea — "erklär das mit einer Grafik", "Diagramm für die Vertriebsunterlage", "add a simple diagram", "SVG in the document's own style".
---

# Vorstandsskill

Turn a repository into a management document that a smart 12-year-old could read, with every
claim traceable to a source.

The hard part is not writing. It is deciding **what** to say, in **what order**, so that a
busy reader gets the point in the first five lines and can check every claim afterwards.

## What the skill delivers

| # | Capability | Output |
|---|---|---|
| C1 | Executive Summary in plain language | One document a non-expert understands end to end |
| C2 | Product-variant overview | Per variant: what it does, the advantage it creates, who uses it |
| C3 | The "heart" of the product (e.g. company secrets / intellectual property) | The one idea the whole document hangs on |
| C4 | Users and why they buy | Who can use it, why, what they gain |
| C5 | Confidentiality / offline operation | Why the data never leaves, and what that means for works councils and audits |
| C6 | Evidence discipline | Every number, date and status points at a source file |
| C7 | Plain-language graphics | An SVG diagram that explains a flow or the product family in the document's own style |

## Non-negotiables

1. **Only what the sources say.** No invented numbers, dates, customers, savings or status.
   If a fact is missing, say it is missing or narrow the claim (see below).
2. **Plain language everywhere except product names.** Product names, legal product names and
   version numbers stay exactly as they are. Everything else is explained on first use.
3. **No disclaimer sentences.** Do not append legal, marketing or limitation boilerplate.
   Instead, narrow any claim that a limitation would contradict — a document that says
   "when you paste text into an AI chat" stays true without a paragraph about typing.
4. **One spine.** The document has one central idea (the "heart"). Everything else supports it.

## Workflow

### Phase 1 — Build the fact sheet

Read the repository before writing anything. Typical sources, in this order of trust:

1. code, configuration, schemas, manifests (what actually exists)
2. architecture decision records and claim matrices (what was decided, what is provable)
3. release and status documents, READMEs, product documentation (what may be said)
4. roadmaps and plans (what is *planned* — never present it as shipped)

Write a fact sheet before prose. One row per claim:

| Claim | Source (path) | Status |
|---|---|---|
| Extension detects personal data locally | `README.md` | shipped |
| Gateway variant | `docs/strategy/produktvarianten.md` | in development |

Status vocabulary, and how to render it in plain language:

| Status | Plain wording to use | Never write |
|---|---|---|
| shipped, in use | "works today", "is already in use" | — |
| in development | "is being built", "is not finished yet" | "is ready", "is available" |
| planned | "is planned for later" | "will protect", "guarantees" |
| removed / dropped | "was dropped" | "is being discontinued" |

If a claim cannot be traced to a source, do not write it. If it matters, ask one question
and mark the spot as open in the delivery note.

### Phase 2 — Choose audience and document type

Pick the type from `references/dokumenttypen.md`. It lists audience, length budget, required
sections and the source set for each type. One document = one audience = one depth.

### Phase 3 — Choose the spine and the order

For a product document the standard spine is:

1. What is it, in one sentence a 12-year-old would accept
2. What it does, concretely, with a worked example
3. The heart: the thing that makes it matter (e.g. protecting the company's own intellectual property)
4. The variants: what each one does and what advantage it adds
5. Who uses it, and why they gain
6. Why the data stays where it belongs (local/offline), and what that means for works councils and audits
7. Sources

Open with the reader's problem, not with the architecture. Technology enters only where it
explains an advantage.

### Phase 4 — Write in plain language

Apply `references/sprachregeln.md`. The core rules:

- one idea per sentence; short sentences; active voice
- explain a term the first time it appears, then use the short version
- every variant gets an explicit **advantage sentence**: "The advantage: &lt;what the user gains&gt;."
- use a concrete example with realistic-looking sample values instead of an abstraction
- one analogy per section, then drop it
- numbers that fit a human scale: "more than 1,600 automated tests", not "1,648 tests"

### Phase 4b — Add graphics only where they replace prose

A graphic is worth it when it shows a **flow** (what happens to a text, step by step) or an
**overview** (the product family and its variants). It follows the same rules as the text:

- One diagram per idea: one flow graphic and, for a product document, one family overview.
- Labels in the document's language and plain style; no English labels in a German document.
- Use the document's own palette and typography, so the graphic looks like part of it.
- Every element carries a fact from the fact sheet; no invented numbers or steps.
- Keep the SVG self-contained and readable at page width (no text overflowing its shape).
- Before delivering, run `node scripts/check-svg-labels.mjs <file.svg>` from this skill's
  directory: it estimates text widths and fails on labels that overflow their shape.
- Embed it in Markdown as `![what the graphic shows](name.svg)`: the alt text doubles as the
  caption and is the accessibility text.
- For a PDF, inline the SVG into the rendered HTML inside a `<figure>` per image instead of
  linking it; otherwise the diagram is missing from the PDF.

### Phase 5 — Run the three checks

Do not deliver without these.

**Evidence check**
- Every number, date, name and status has a source in the fact sheet.
- No certification, compliance, percentage-guarantee or "unhackable" claims.
- No variant is described as shipped when the source says it is in development.
- Every claim that a known limitation would contradict has been narrowed, not padded with a disclaimer.

**Plain-language check**
- Read it as if you were 12: would you need a second reading?
- Every technical term is explained at first use; only product names stay untranslated.
- No sentence needs the reader to know the domain.
- No marketing adjectives ("revolutionary", "enterprise-grade", "seamless", "next-generation").

**Structure check**
- The first five lines already carry the point.
- The heart appears early and is referenced by the variants.
- Every variant has: what it does + advantage + who uses it.
- Every graphic has alt text, uses the document's language and style, and appears in the PDF
  (inline SVG), not only in the Markdown.
- Sources are listed at the end.
- The document fits the requested length. A named length ("one page", "half a page")
  is a budget, not a hint, and a fact that a table already shows is not repeated in
  prose.

### Phase 6 — Deliver

- Output Markdown. File name in the repository's convention, e.g. `docs/management/executive-summary-plain.md`.
- Write in the language the user asked for; if they did not say, use the language of the source material.
- Keep product names untouched in every language.
- End with a short delivery note: which sources were used, which facts are still open, which sections are deliberately omitted and why.
- If the environment provides a PDF tool (for example a PDF MCP server), use it to render the Markdown; otherwise deliver Markdown only.

## Anti-patterns

| Don't | Do |
|---|---|
| Open with the architecture | Open with the reader's problem |
| List features | Give each feature an advantage |
| Name a variant without saying what it adds | "This one covers the case where …" |
| Invent a number to look concrete | Mark it as an example, or omit it |
| Repeat the claim matrix wording | Translate the fact into the reader's language |
| Hide a limit with a disclaimer paragraph | Narrow the claim so the limit never applies |
| Write "ready", "certified", "compliant", "100 %" | Use the status vocabulary from Phase 1 |
| Add a decorative or stock graphic | One explanatory diagram per idea, in the document's own style |
| Label a graphic in English inside a German document | Label it in the document's language |

## Bundled resources

| File | Read it when |
|---|---|
| `references/sprachregeln.md` | Before writing prose (audience calibration, sentence and word rules, jargon table, before/after examples) |
| `references/belegregeln.md` | Before Phase 1 and Phase 5 (source hierarchy, status wording, claim narrowing, forbidden claims) |
| `references/dokumenttypen.md` | In Phase 2 (audience, length budget, required sections per document type) |
| `references/agenten-portabilitaet.md` | When installing the skill, adapting it, or contributing |
| `assets/beispiel-executive-summary.md` | For the shape of a finished plain-language Executive Summary (fictional example) |
| `evals/evals.json` | When testing or extending the skill |

The core of the skill needs no tools, no network and no binaries: it is instructions plus references. Two optional Node scripts (`scripts/check-svg-labels.mjs`, `scripts/check-output.mjs`) add mechanical checks; when Node is absent, skip them and check by eye. Read the files directly; every step works the same in OpenCode, Claude Code, Codex and any
agent that supports `SKILL.md`.
