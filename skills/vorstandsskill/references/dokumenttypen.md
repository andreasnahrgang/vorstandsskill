# Document types

Pick one type per document. Each type has one audience, one depth and one length budget.
Mixing types is the most common reason a management document feels wrong.

## 1. The catalogue

| Type | Audience | Length | Spine | Required sections |
|---|---|---|---|---|
| **Executive Summary (plain)** | outsiders, customers, works councils, interested readers | 2–4 pages | problem → what it does → heart → variants → users → confidentiality | see 2.1 |
| **Executive Summary (CEO)** | owner, management, investors | 3–5 pages | what changed → what it means → risk → next step | see 2.2 |
| **Executive Summary (CTO)** | technical leadership, reviewers | 5–8 pages | architecture → status → evidence → open risks | see 2.3 |
| **Product-variant overview** | sales, partners, support | 1–2 pages | family principle → one row per variant → who buys which | see 2.4 |
| **Partner guide** | partners doing the work | 3–6 pages | what you sell → what you do → checklist → support | see 2.5 |
| **Worksheet / workshop** | the team executing the change | 2–4 pages | question → why it matters → expected answer → who decides | see 2.6 |
| **One-pager / FAQ** | single decision, single page | 1 page | question → short answer → detail → source | see 2.7 |
| **Decision memo / Entscheidungsvorlage** | owner, management | 1–2 pages | question → options → recommendation → risk | see 2.8 |

## 2. Section plans

### 2.1 Executive Summary (plain)

1. **In one paragraph** — what it is and the problem it solves, no product jargon.
2. **What it does** — the mechanism, told as a sequence a reader can picture, with one example.
3. **The heart** — the central idea of the product (for example: protecting the company's own
   intellectual property). Give examples of what counts and why it matters commercially.
4. **The variants** — one block per variant: what it does, the advantage sentence, who uses it.
5. **Who uses it, and why** — organisations grouped by their risk, each with the gain.
6. **Why the data stays put** — local/offline operation, what that means for works councils,
   data-protection officers and audits.
7. **Where this comes from** — source appendix.
8. **Status line** (optional, one line): what works today vs. what is being built.

### 2.2 Executive Summary (CEO)

1. Situation in three sentences (what the reader must decide).
2. What changed since the last report — with numbers and sources.
3. What it means for revenue, risk and time.
4. Biggest open risks and what they cost.
5. Decisions needed, with recommended options.
6. Sources.

### 2.3 Executive Summary (CTO)

1. Scope and current state (shipped vs. in development, in a table).
2. Architecture in one page, with the shared core and the per-variant adapters.
3. Evidence: tests, measurements, where the numbers come from.
4. Open technical risks, mitigations, and the decision they need.
5. Sources (code paths, decision records, tests).

### 2.4 Product-variant overview

1. One sentence on the family: shared core, different adapters.
2. Table: variant | what it does | advantage | who uses it | status.
3. One short block per variant with an example.
4. "Which one do I need?" decision lines.
5. Sources.

When the request names a length ("one page", "half a page"), keep the table and the
decision lines and drop the per-variant blocks. The table already carries the
content; repeating it in prose is the usual reason these documents get too long.

### 2.5 Partner guide

1. What the product does and what the customer buys.
2. What the partner does, step by step (numbered, each step with its expected result).
3. Checklist per step (what "done" looks like).
4. What to tell the customer, in plain words (reusable paragraphs).
5. Common questions and honest answers.
6. Where to get help.

### 2.6 Worksheet / workshop

1. Purpose of the session in one line.
2. The questions in order, each with: why it matters, what a good answer looks like, who decides.
3. Materials and preparation.
4. Outputs of the session (what is produced and where it is stored).

### 2.7 One-pager / FAQ

1. The question in the reader's own words.
2. Short answer (three sentences maximum).
3. Detail with one example.
4. Source.

### 2.8 Decision memo / Entscheidungsvorlage

1. Die Frage in den Worten des Lesers, mit Entscheidungstermin.
2. Zwei bis drei Optionen: je was sie bedeuten, was sie kosten, Vorteil, Nachteil.
3. Empfehlung mit einstellig Begründung (ein Absatz).
4. Größtes Risiko der Empfehlung und wie es begrenzt wird.
5. Was genau der Eigentümer entscheiden muss (Ja/Nein-Formulierung).
6. Quellen.

## 3. Length discipline

- Plain Executive Summary: 800–1,400 words. If it is longer, split it.
- A named length is the budget, not a hint: one page is roughly 40 lines or 350
  words, half a page roughly 20 lines. Anything beyond that needs a reason the
  reader asked for.
- Say a fact once. If a table already shows it, the prose may not repeat it.
- Every section: at most one screen of text.
- If a section needs more than five bullets, the section needs a table or a rewrite.

## 4. Tone by type

| Type | Tone |
|---|---|
| Plain | Warm, concrete, no sales adjectives, no hedging |
| CEO | Direct, numbers first, decisions named |
| CTO | Precise, evidence-first, status explicit |
| Partner guide | Instructional, step-shaped, reproducible |
| Worksheet | Question-led, neutral, decision-oriented |
| Decision memo | Neutral, options first, recommendation explicit |

## 5. Multi-product families

When the product is a family, the plain Executive Summary needs one extra step before the
variant list: name the family principle in one sentence — "all variants use the same
detection core; each variant adds a different place to protect". Without it, the variant list
reads like an unrelated catalogue.

## 6. Language

Write in the language the requester asked for. If they did not say, use the language of the
source material. Product names stay in their original spelling in every language.
