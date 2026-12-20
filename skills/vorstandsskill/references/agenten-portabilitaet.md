# Agent portability and adaptation

The skill is a folder with a `SKILL.md`. Nothing in it is specific to one agent, one
operating system or one product. This file describes where it goes, how it is installed and
how it is adapted to a specific repository.

## 1. Layout

```
vorstandsskill/
├── SKILL.md                  # required: frontmatter (name, description) + instructions
├── references/               # read on demand, one topic per file
├── assets/                   # templates and examples copied into the output
└── evals/                    # test prompts and assertions
```

Rules that keep it portable:

- `SKILL.md` stays under ~250 lines. Longer material goes into `references/`.
- No mandatory tools, no shell commands, no network access, no binaries: the core is instructions. Two optional Node scripts add mechanical checks; the skill degrades gracefully without Node.
- No agent-specific extensions: no plugin APIs, no proprietary frontmatter keys, no hooks.
- Paths inside the skill are relative to the skill directory.

## 2. Installation

| Target | Location | Note |
|---|---|---|
| Canonical | `~/.agents/skills/vorstandsskill/` | single source of truth for all agents |
| OpenCode (global) | `~/.config/opencode/skills/vorstandsskill/` | symlink to the canonical path |
| OpenCode (project) | `.opencode/skills/vorstandsskill/` | per repository; copy or symlink |
| Claude Code | — | explicitly untested and will stay untested — owner decision (vendor not trusted; Claude used via web account only); CLI removed from the owner's machine on 2026-12-20 |
| Codex, GitHub Copilot | managed by the `skills` CLI | see below |

One-off install for every supported agent:

```bash
npx -y skills@latest add <owner>/<repo> -g --skill 'vorstandsskill' \
  -a codex github-copilot opencode -y
```

Manual install without the CLI:

```bash
mkdir -p ~/.agents/skills && cp -R <path-to>/skills/vorstandsskill ~/.agents/skills/
ln -s ~/.agents/skills/vorstandsskill ~/.config/opencode/skills/vorstandsskill
```

After installing, restart the agent session so the skill is discovered, then test it with a
real request.

## 3. Frontmatter

```yaml
---
name: vorstandsskill
description: <what it does + when to use it + trigger phrases>
---
```

- `name` must match the folder name, lowercase ASCII, no spaces.
- `description` is the trigger mechanism. It carries both the German and English trigger
  phrases ("Executive Summary", "Vorstandsbericht", "board summary", "plain-language product
  explainer", "Partner-Leitfaden", "partner guide"). Agents decide whether to open the skill
  from this text alone, so it must say *when* to use it, not only *what* it is.

## 4. Using it

Good requests trigger it reliably:

- "Write an Executive Summary for the management, simple language, like a 12-year-old could read."
- "Erklär unser Produkt für einen Kunden: Varianten, Company Secrets, Vorteil je Variante."
- "Fass den Stand für die Geschäftsführung zusammen, jede Zahl mit Quelle."

Requests that should not trigger it: writing code, editing an unrelated document, general
research without a document deliverable.

## 5. Adapting to a repository

The skill is generic on purpose. To make it sharper for one product, do not edit the core;
add a thin layer:

1. **Fact-source list** — in the repository's own instructions, state where the facts live
   (README, decision records, claim matrix) and which document is the source of truth.
2. **House style** — one short paragraph in the repository's instructions: language, tone,
   document names, where management documents live.
3. **Example** — keep one finished plain-language Executive Summary in the repository as the
   house example. Point to it from the instructions. Do not copy it into the skill.

Everything else stays generic, so the skill remains reusable and comparable across projects.

## 6. Naming and file conventions

Follow the repository's convention, not the skill's. Typical: `docs/management/executive-summary-plain.md`,
`docs/strategy/product-variants.md`. If the repository declares a document purpose in the
first line (for example a face marker), copy that convention exactly.

## 7. Contributing

- Keep the skill free of product-specific names, internal numbers and internal roadmap states
  in the core files. Examples may use a fictional product.
- When a reference file grows, split it by topic rather than lengthening `SKILL.md`.
- Add a test prompt to `evals/evals.json` for every new rule; a rule without a test is a rule
  nobody checks.
- A new or sharpened expectation applies from the next iteration onward. Never backport it
  into completed iterations — otherwise old and new runs stop being comparable.
- Version changes in the changelog section of the repository README.

## 8. Boundaries

The skill writes documents. It does not:

- certify anything or promise outcomes
- invent facts, numbers or customer names
- replace legal, tax or security review
- produce binary formats (PDF, DOCX) itself — the surrounding environment converts the
  Markdown with whatever tool it already has
- When the environment provides a PDF tool (for example a PDF MCP server), the skill may use it to render the final document.
