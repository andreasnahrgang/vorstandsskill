# vorstandsskill

Write board-level, customer-facing and technical management documents from a repository's
**verified facts**, in plain language a non-expert can follow — with every claim traceable to
a source.

The problem this solves: most "Executive Summaries" are written by the people who know the
product, for readers who do not. They end up either full of jargon, or full of adjectives
instead of facts. This skill turns a repository into a document that a smart 12-year-old can
read, and that a sceptical manager can check.

## What it produces

| Capability | Output |
|---|---|
| Executive Summary in plain language | One document a non-expert understands end to end |
| Product-variant overview | Per variant: what it does, the advantage it creates, who uses it |
| The "heart" of a product | The one idea the whole document hangs on (e.g. company secrets / intellectual property) |
| Users and why they buy | Who can use it, why, what they gain |
| Confidentiality / offline operation | Why the data never leaves, and what that means for works councils and audits |
| Evidence discipline | Every number, date and status points at a source file |
| Plain-language graphics | One explanatory SVG per idea, in the document's language and style |

See the worked example: [`skills/vorstandsskill/assets/beispiel-executive-summary.md`](skills/vorstandsskill/assets/beispiel-executive-summary.md)
(fictional product, German; the skill writes in any language the requester asks for).

## Install

This repository is **private**. Access is granted per partner on request, so ask the
person who shared the skill with you for read access. Pin the version your agreement
covers:

```bash
git clone --branch v1.0.0 https://github.com/andreasnahrgang/vorstandsskill.git ~/src/vorstandsskill
```

If you received the skill as a package instead of repository access, follow the
installation sheet that came with it (checksum, extract, copy, symlink).

One command for every supported agent (needs repository access):

```bash
npx -y skills@latest add andreasnahrgang/vorstandsskill -g --skill 'vorstandsskill' \
  -a codex github-copilot opencode -y
```

Or manually:

```bash
mkdir -p ~/.agents/skills
cp -R skills/vorstandsskill ~/.agents/skills/
ln -s ~/.agents/skills/vorstandsskill ~/.config/opencode/skills/vorstandsskill
```

Restart the agent session after installing, then ask for a document. Details per agent:
[`references/agenten-portabilitaet.md`](skills/vorstandsskill/references/agenten-portabilitaet.md).

## Usage

Requests that work well:

- "Write an Executive Summary for the management, simple language, like a 12-year-old could read."
- "Erklär unser Produkt für einen Kunden: Varianten, Company Secrets, Vorteil je Variante."
- "Fass den Stand für die Geschäftsführung zusammen, jede Zahl mit Quelle."
- "Make a one-pager for the CEO with the current status and the open decisions."

## How it works

1. **Fact sheet** — read the repository, list every claim with its source path and status.
2. **Audience** — pick the document type (audience, length, required sections).
3. **Spine** — one central idea; technology only where it explains an advantage.
4. **Plain language** — short sentences, terms explained on first use, one advantage sentence
   per product or variant.
5. **Three checks** — evidence, plain language, structure. Nothing ships without them.
6. **Delivery** — Markdown plus a short handover note (sources used, open points, omissions).

The skill never writes disclaimer paragraphs. It stays accurate by **narrowing** claims
instead: "protects text you paste into an AI chat" beats a paragraph about what it does not do.

## Layout

```
skills/vorstandsskill/
├── SKILL.md                             # instructions (< 250 lines)
├── references/
│   ├── sprachregeln.md                  # plain-language rules, jargon table, examples
│   ├── belegregeln.md                   # sources, status wording, claim narrowing
│   ├── dokumenttypen.md                 # document types: audience, length, sections
│   └── agenten-portabilitaet.md         # install paths, adaptation, contribution
├── scripts/                             # check-svg-labels.mjs, check-output.mjs (optional Node)
├── assets/
│   ├── beispiel-executive-summary.md    # finished example (fictional product)
│   └── beispiel-grafik.svg              # example plain-language flow graphic
└── evals/
    ├── evals.json                       # 9 test prompts with verifiable expectations
    └── trigger-evals.json               # 20 trigger test queries (10 should, 10 should-not)
```

The core is instructions plus references and needs no tools, no network, no binaries — it
runs in any agent that reads `SKILL.md`; tested in OpenCode. Claude Code is explicitly
untested and will stay untested — owner decision (the vendor is not trusted; Claude is used
via web account only). Two optional Node scripts add mechanical label and output checks;
without Node, the skill degrades gracefully.

## Evals

`skills/vorstandsskill/evals/evals.json` holds nine realistic requests, each with a fact
sheet and verifiable expectations (variants covered, advantages stated, statuses correct,
sources present, no invented numbers, no disclaimer sections).

To test a change: run every prompt twice — once with the skill, once without — write both
outputs to files, then grade each output against the expectations. Report the pass rate, not
impressions.

## Adapting it to your repository

The core stays generic. Add a thin, repository-local layer instead of editing the skill:
where the facts live, your house style, and one finished example document. Details in
[`references/agenten-portabilitaet.md`](skills/vorstandsskill/references/agenten-portabilitaet.md).

## License

Apache License 2.0 — see [LICENSE](LICENSE) and [NOTICE](NOTICE).

The method (plain-language management documents built from verified repository facts) was
shaped in the documentation practice of the Privacy Guardrail Enterprise project, which
builds on an original browser extension developed at DFKI (see NOTICE). The skill itself is
product-neutral: it contains no company names, no product names, no internal figures and no
roadmap states. The bundled example uses a fictional product.

## Changelog

- **0.1.0** — initial release: SKILL.md, four references, one worked example, five evals.
- **0.2.0** — plain-language SVG graphics (Phase 4b), `scripts/check-svg-labels.mjs`, sixth eval (graphics).
- **1.0.0** — 2026-12-20: consistency fixes (tool-free core, optional Node scripts), `scripts/check-output.mjs`, three adversarial evals (missing facts, conflicting sources, English request), trigger-eval set, English jargon table, decision-memo document type, CI workflow. First partner-ready release.
- **Unreleased** — Claude Code marked explicitly untested and Claude-specific install paths removed (owner decision: vendor not trusted, Claude used via web account only; CLI removed from the owner's machine on 2026-12-20).
