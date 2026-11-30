# Rubric Studio

**Design, audit, and simulate evaluation criteria before evaluation.**

[한국어](README.ko.md) · [Install](docs/install/README.md) · [Quickstart](docs/quickstart.md) · [Examples](examples/README.md) · [Evidence and compatibility](docs/compatibility.md)

Rubric Studio is an open-source Agent Skill for rubric designers working on interviews, new-business/project reviews, public programs, and other evaluation settings. It helps structure objectives, criteria, evidence, anchors, weights, constraints, and decision rules. Its workflow does not assess real candidates or companies or make final selection decisions.

**v0.3.0 Preview · MIT licensed · Installation guidance based on public official documentation.** Direct Rubric Studio installation trials across the seven apps have not been run. Such trials are optional community evidence, not a prerequisite for this documentation-based release.

## Choose your AI environment

| Environment | Guide | Starting route |
|---|---|---|
| Claude Code | [Install](docs/install/claude-code.md) | Native skill folder |
| Codex | [Install](docs/install/codex.md) | Native skill folder |
| ChatGPT | [Use](docs/install/chatgpt.md) | Four-file attachment fallback; desktop/native and plugin routes explained separately |
| Gemini CLI | [Install](docs/install/gemini-cli.md) | Native skill folder or Gemini skill manager |
| GitHub Copilot | [Install](docs/install/github-copilot.md) | Supported agent surfaces |
| Cursor | [Install](docs/install/cursor.md) | Native skill folder |
| Windsurf / Devin Desktop | [Install](docs/install/windsurf.md) | Current and legacy workspace paths distinguished |

These are seven installation-oriented environments, not a worldwide usage ranking or seven separate AI vendors. The canonical methodology documents are currently Korean, with stable English identifiers. The entry guide and quickstart are available in English and Korean; this release does not claim a complete English translation of the specification.

## Start without a terminal

1. [Download the v0.3.0 Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.3.0/rubric-studio-v0.3.0.zip) and extract it. This is the install package, separate from GitHub's whole-repository source archive.
2. Follow your environment's guide and keep the whole `rubric-studio/` folder together. It contains four methodology documents plus `LICENSE`.
3. Explicitly select the skill, then use the prompt below. For ChatGPT's attachment fallback, attach the four Markdown documents instead.

```text
Use Rubric Studio to design a rubric for a fictional eight-week paid pilot.
Distinguish demand evidence from delivery readiness. Propose criteria, anchors,
weights, hard gates, and thresholds. Produce a readable rubric, rubric.json,
and an eight-dimension quality report. Label assumptions and pending approvals.
Do not assess a real company or predict business success.
```

Optional GitHub CLI example, after checking your CLI supports `gh skill`:

```text
gh skill install Ustay-coder/rubric-studio rubric-studio --agent claude-code --scope project --pin v0.3.0
```

Change `--agent` using the relevant guide. The ZIP route remains available without GitHub CLI. [Official command documentation](https://cli.github.com/manual/gh_skill_install).

## What you receive

- `rubric.json` and the same rules in a human-readable rubric.
- `quality-report.md`, covering validity, completeness, clarity, verifiability, reliability, discrimination, fairness, and robustness without an unjustified aggregate quality score.
- When requested, `tests.json` and `simulation-report.md`, separating proposed tests, actual tool runs, exploratory AI findings, and empirical evidence.

The modes are `design`, `audit`, `simulate`, `improve`, and `export`. Supported calculation semantics are deliberately narrow: weighted sums, hard gates, thresholds, and multidimensional outputs. Unknown, conflicting, not-applicable, and negative observations have different meanings.

## Package and limits

The canonical package is [skills/rubric-studio/](skills/rubric-studio/SKILL.md). The four methodology documents are unchanged from the v0.3 draft; publication adds licensing, onboarding, installation evidence, and examples around them.

There is no bundled runtime, JSON Schema, SaaS, database, MCP server, telemetry service, or published ChatGPT/Cursor marketplace plugin. Calculation execution depends on tools available in your host. Without them, the agent must report `not_run` and distinguish manual walkthroughs. AI exploration does not establish real-world validity, fairness, or human inter-rater reliability. Final authority and genuine approvals remain human.

Skill content is readable before installation. Installation does not bypass your host's permissions. Your AI provider's data-handling settings still apply even when the Skill files are stored locally.

## Contribute and reuse

[MIT License](LICENSE) applies to the repository's original instructions, documentation, and synthetic examples. Keep license notices with redistributed copies. [Contributions](CONTRIBUTING.md) can include documentation corrections or observations from an app you already use; purchasing other subscriptions is not required. Use [issues](https://github.com/Ustay-coder/rubric-studio/issues) for synthetic reproductions and installation problems.

[Changelog](CHANGELOG.md) · [Sources](docs/sources.md) · [Troubleshooting](docs/troubleshooting.md)
