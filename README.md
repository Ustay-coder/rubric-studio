# Rubric Studio

**Find the gaps in your evaluation criteria before you use them.**

Rubric Studio is an open-source Agent Skill that reviews an existing rubric, explains problems in its criteria and rules, and proposes revisions. Use it for interview scorecards, business/project reviews, public programs, and other evaluations—while the criteria are still being designed.

[한국어](README.ko.md) · [Try an example](#see-a-rubric-change) · [Get started](#start-with-your-rubric) · [Install](#use-it-with-your-ai) · [Full examples](examples/README.md)

**Skill v0.3.0 Preview · MIT licensed.** Work on evaluation criteria before evaluation; final authority remains human.

## Who this is for

- People preparing or revising interview questions, scorecards, and behavior anchors.
- Project, business, and program teams reviewing weights, evidence requirements, and decision rules.
- Review leads who need to explain a proposed change and share a consistent rubric with colleagues.

## What you can examine

A high total can hide a weak core criterion. A missing-evidence policy can leave reviewers unsure whether a blank means poor performance or no observation. A pilot rubric can be reused beyond the stage it was designed for.

Rubric Studio helps make these choices explicit: what each criterion measures, what evidence is required, which weaknesses can be compensated, and when a result needs review. You can also [design a new rubric](docs/quickstart.md#start-without-an-existing-rubric).

## See a rubric change

**Illustrative synthetic example.** This is an abbreviated rubric and a manual illustration, not a new tool-run record or an assessment of a person.

**Purpose:** prepare interview criteria for a fictional business-development role. **Stage:** structured interview. The draft permits a recommendation whenever the weighted total reaches 75; it has no rule for missing evidence.

| Criteria | Weight | Fixed synthetic utility (0–100) |
|---|---:|---:|
| Customer understanding | 25% | 0 |
| Other criteria, combined | 75% | 100 |

```text
Audit this rubric before we use it. Look for weaknesses hidden by the total
and ambiguity in missing evidence. Explain the issues and propose revisions.
Keep assumptions and human approvals explicit.
```

The illustrative total is `0 × 25% + 100 × 75% = 75`. A total-only rule therefore permits a recommendation despite zero utility on customer understanding.

| Before | Issue to surface | Proposed revision |
|---|---|---|
| A total of 75 is sufficient | Other criteria fully compensate for a weak core criterion | Require both the total and a minimum level for customer understanding |
| Missing-evidence policy is unspecified | No observation can be confused with an observed low level | Record `unknown` separately and define the evidence needed to resolve it |

A core floor of 75 would keep this synthetic scenario below the requirement even though its total stays 75. That floor is an example design proposal for human review, not a universal interview standard. A missing observation must remain unresolved rather than being given a score of zero.

[Explore the complete interview case](examples/interview/scenario-brief.md), including its [rubric](examples/interview/rubric.md), [quality report](examples/interview/quality-report.md), and [recorded simulation](examples/interview/simulation-report.md). Those records are separate from this shortened illustration.

**The same workflow applies to business criteria.** For an eight-week pilot, examine whether demand evidence is confused with a business outcome, how missing evidence is treated, and whether a pilot recommendation can transfer to a full-launch decision. [See the new-business case](examples/new-business/scenario-brief.md).

## Start with your rubric

Install once using [your AI's guide below](#use-it-with-your-ai), then select Rubric Studio in that environment. Paste or attach **the criteria, their purpose, and the stage where they will be used**. Include weights, anchors, and decision rules if you have them; remove personal or confidential case data.

```text
Use Rubric Studio to audit the rubric below before evaluation.
Purpose: [what decision these criteria are intended to inform]
Stage: [for example, structured interview or eight-week pilot]
Rubric: [paste or attach the criteria, weights, anchors, and decision rules]

Explain issues, why they matter, and proposed revisions. Mark missing information
and assumptions; ask when necessary. Keep the original and approvals intact.
Give me a quality report and a before/after view of proposed changes.
Label any unexecuted calculations not_run.
```

Start by reviewing the findings. Proposed revisions and any normalization are drafts; the agent should identify gaps rather than invent evidence or approvals. [Detailed first-use guide](docs/quickstart.md).

No rubric ready? Use the synthetic table above with the same request, or [open the complete examples](examples/README.md).

## Use it with your AI

[Download the v0.3.0 Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.3.0/rubric-studio-v0.3.0.zip), extract it, and follow one guide. Keep the whole `rubric-studio/` folder together: four methodology documents plus `LICENSE`.

| Environment | Guide | Starting route |
|---|---|---|
| Claude Code | [Install](docs/install/claude-code.md) | Native skill folder |
| Codex | [Install](docs/install/codex.md) | Native skill folder |
| ChatGPT | [Use](docs/install/chatgpt.md) | Attach the four Markdown files; desktop skills and plugin routes explained separately |
| Gemini CLI | [Install](docs/install/gemini-cli.md) | Native skill folder or Gemini skill manager |
| GitHub Copilot | [Install](docs/install/github-copilot.md) | Supported agent surfaces |
| Cursor | [Install](docs/install/cursor.md) | Native skill folder |
| Windsurf / Devin Desktop | [Install](docs/install/windsurf.md) | Current and legacy workspace paths distinguished |

ChatGPT's attachment route is a document-context fallback, not a native installation. No ChatGPT or Cursor marketplace plugin is published by this repository. Installation guidance is based on official public documentation; direct Rubric Studio trials across these seven apps have not been run. See [evidence and compatibility](docs/compatibility.md).

## From findings to a revised rubric

**Audit → propose revisions → test synthetic cases → human review → export.** Return to a prior step when a finding changes the design.

One Skill provides five modes. Use the mode names in your request; they are not separate installed slash commands.

| Mode | When to use it | What you receive |
|---|---|---|
| `audit` | Review existing criteria | Eight-dimension quality report with evidence, issues, and revision proposals; a normalized draft where needed |
| `improve` | Address findings | Versioned draft rubric and a before/after explanation |
| `simulate` | Examine rule behavior on synthetic inputs | Test cases and a report distinguishing actual runs, provisional observations, and unexecuted work |
| `design` | Start without an existing rubric | Proposed criteria, evidence requirements, anchors, weights, and rules |
| `export` | Share a rubric | Matching `rubric.json` and a human-readable rubric, with approval state and limits |

[Output contracts and instructions](skills/rubric-studio/SKILL.md) define which files apply. File creation depends on the host; an environment without it should provide named inline outputs and disclose that they were not saved.

## Evidence and limits

- This workflow is for criteria design before evaluation. It excludes real candidate/company assessment and final selection decisions. Use synthetic cases for simulation; genuine approvals and final authority remain human.
- The [existing case records](examples/README.md) cover 72 synthetic cases from the original local trial, with zero human-approved verdicts. They do not establish real-world validity, fairness, or human inter-rater reliability.
- There is no bundled runtime or JSON Schema. Computation depends on available tools; without them, execution is `not_run` and a manual walkthrough must be labeled separately.
- The canonical methodology is currently Korean with stable English identifiers. English onboarding does not constitute a full translation of the specification. Your AI provider's permissions and data-handling settings still apply.

## Go deeper

| Need | Read |
|---|---|
| First use, another example, or starting from scratch | [Quickstart](docs/quickstart.md) |
| Complete synthetic inputs and outputs | [Interview and new-business examples](examples/README.md) |
| Data fields and calculation semantics | [Specification](skills/rubric-studio/references/specification.md) |
| Eight quality dimensions and claim limits | [Quality framework](skills/rubric-studio/references/quality-framework.md) |
| Test design and execution records | [Testing methodology](skills/rubric-studio/references/testing-methodology.md) |
| Installation evidence or a setup problem | [Compatibility](docs/compatibility.md) · [Troubleshooting](docs/troubleshooting.md) · [Sources](docs/sources.md) |

## Contribute and reuse

[MIT License](LICENSE) covers the repository's original instructions, documentation, and synthetic examples. Keep license notices with redistributed copies. [Contribute](CONTRIBUTING.md) documentation corrections or observations from an app you already use; purchasing other subscriptions is not required. Share minimal synthetic reproductions through [issues](https://github.com/Ustay-coder/rubric-studio/issues).

[Changelog](CHANGELOG.md) · [Releases](https://github.com/Ustay-coder/rubric-studio/releases)
