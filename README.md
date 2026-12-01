# Rubric Studio

**Find the gaps in your evaluation criteria before you use them.**

Rubric Studio turns an AI agent into a partner for reviewing evaluation criteria: it examines your existing rubric, explains issues, proposes revisions, and helps you test the rules on synthetic cases. Use it for interviews, business/project reviews, public programs, and everyday choice criteria before evaluation begins. On request, it creates an editable HTML workspace for criteria, synthetic experiments, and file export.

**Open source. MIT licensed. Skill v0.4.0 Preview.**

**Who this is for:**

- People preparing or revising interview questions, scorecards, and behavior anchors.
- Project, business, and program teams reviewing weights, evidence requirements, and decision rules.
- Review leads who need to explain a proposed change and share a consistent rubric with colleagues.

## What Rubric Studio is for

A high total can hide a weak core criterion. A missing-evidence policy can leave reviewers unsure whether a blank means poor performance or no observation. A pilot rubric can be reused beyond the stage it was designed for.

Rubric Studio helps make these choices explicit: what each criterion measures, what evidence is required, which weaknesses can be compensated, and when a result needs review. You can also [design a new rubric](docs/quickstart.md#start-without-an-existing-rubric).

## Quick start

1. **Install Rubric Studio.** Paste the installation request below into your agent. The agent clones this repository and runs `./setup`.
2. **Start an audit.** In Claude Code, invoke `/rubric-studio`; in Codex, use `$rubric-studio`. Provide your evaluation criteria, their purpose, and the stage where they will be used.
3. **Choose how to review.** When offered, choose an editable HTML workspace or continue in chat. Edit criteria, weights, anchors, evidence, and rules, then inspect synthetic results. Missing information and assumptions stay explicit.
4. **Try synthetic cases.** Once the required specification is complete, ask for `simulate` to examine boundaries, missing evidence, and core-criterion requirements. Actual tool runs and unexecuted work must be reported separately.

Start with the audit. When you need more, use `design` to create a rubric, `improve` to revise it, and `export` to share it. These are modes of one Skill, not separate installed commands. [Full first-use guide](docs/quickstart.md).

## Install

**Requirements:** [Git](https://git-scm.com/), [Python](https://www.python.org/downloads/) 3.10+, and an agent with local file access, such as Claude Code or Codex. Setup uses the Python standard library. On Windows, use Git Bash/WSL for `./setup`, or `powershell -File .\setup.ps1` from the checkout.

### Step 1: Install on your machine

Open Claude Code and paste this. Let the agent handle the installation.

> Install Rubric Studio for Claude Code: run **`git clone --single-branch --depth 1 https://github.com/Ustay-coder/rubric-studio.git "$HOME/rubric-studio" && cd "$HOME/rubric-studio" && ./setup`**. If the checkout already exists, inspect its remote and local changes before reusing it. Then run `./setup --host claude --status` and confirm that the complete Skill payload, including workspace assets and the Python renderer, was installed. Open a new session if necessary and check that `/rubric-studio` is discoverable. Report file setup and agent discovery separately. Offer the project setup below if I want to share it with teammates.

For Codex, use the same request with **`./setup --host codex`**, check with `./setup --host codex --status`, and invoke **`$rubric-studio`**.

Bare `./setup` installs for Claude Code only. It copies the canonical Skill folder to that host's personal discovery path and records the installed file hashes. Existing unmanaged or locally modified content is preserved; setup stops and identifies the path. No extra `CLAUDE.md` rules are needed.

**Which updates you get:** setup installs the Skill from your current checkout. Updates are explicit: review a `git pull --ff-only`, then rerun setup for the host you use. Project copies update the same way. Setup does not add startup hooks or a background updater. [Install, update, and removal details](docs/install/setup.md).

### Step 2: Add to a shared project (optional)

From your Rubric Studio checkout, run:

```bash
./setup --host claude --scope project --project "/path/to/your/project"
./setup --host claude --scope project --project "/path/to/your/project" --status
```

Replace the path with an existing project folder. This creates `.claude/skills/rubric-studio/` in that project. Review and commit that folder when you want teammates to receive the same copy. For a Codex project, use `--host codex`, which creates `.agents/skills/rubric-studio/`. Setup does not create a commit for you.

### Other AI Agents

Use the same checkout and choose a host explicitly:

```bash
cd "$HOME/rubric-studio"
./setup --host codex
./setup --status
```

`--status` reports the file state, Skill version, scope, and path for each native host. An explicit `--host` writes only its selected destination; other agents may also discover shared paths according to their own settings.

| Environment | Setup | Personal destination | First invocation |
|---|---|---|---|
| [Claude Code](docs/install/claude-code.md) | `./setup --host claude` (default) | `~/.claude/skills/rubric-studio/` | `/rubric-studio` |
| [Codex](docs/install/codex.md) | `./setup --host codex` | `~/.agents/skills/rubric-studio/` | `$rubric-studio` |
| [Gemini CLI](docs/install/gemini-cli.md) | `./setup --host gemini` | `~/.gemini/skills/rubric-studio/` | Ask to use `rubric-studio` |
| [GitHub Copilot](docs/install/github-copilot.md) | `./setup --host copilot` | `~/.copilot/skills/rubric-studio/` | CLI: `/rubric-studio` |
| [Cursor](docs/install/cursor.md) | `./setup --host cursor` | `~/.cursor/skills/rubric-studio/` | Select `rubric-studio` in the `/` menu |
| [Windsurf / Devin Desktop](docs/install/windsurf.md) | `./setup --host devin` | `~/.config/devin/skills/rubric-studio/` | `/rubric-studio` |
| [ChatGPT](docs/install/chatgpt.md) | `./setup --host chatgpt` prints instructions | No files installed | Provide the complete Skill ZIP in a file-enabled conversation; see the guide |

ChatGPT is **instruction-only** here: file context is a fallback, not a native installation or published plugin. Four core documents alone omit the HTML resources; editable workspaces need the complete bundle and file-generation tools. The current Devin path is distinct from older Windsurf/Cascade installations; consult its guide for legacy versions.

Host paths and invocation guidance follow public official documentation. Setup's file operations are tested in isolated directories; seven-app discovery and workflows have not been directly tested. This repository does not publish a ChatGPT or Cursor marketplace plugin. [Evidence and compatibility](docs/compatibility.md).

Prefer a download? Use the [v0.4.0 Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.4.0/rubric-studio-v0.4.0.zip) and the [manual install guide](docs/install/README.md). That archive contains the methodology, workspace contract, HTML/CSS/JavaScript assets, Python renderer, and LICENSE. Repository setup helpers live in this checkout.

## See it work

**Try an editable result.** Download the [interview HTML](examples/workspaces/interview/rubric-studio.html), then open it in a browser. GitHub shows source; use Download raw file. [Travel HTML](examples/workspaces/household-travel/rubric-studio.html) and [new-business HTML](examples/workspaces/new-business/rubric-studio.html) use the same editor. [Workspace guide](docs/workspace.md).

![Editable travel criteria and a synthetic result](docs/images/workspace.png)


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
| A total of 75 is sufficient | Other criteria fully compensate for a weak core criterion | If the criterion is non-compensable, require both the total and a core minimum |
| Missing-evidence policy is unspecified | No observation can be confused with an observed low level | Record `unknown` separately and define the evidence needed to resolve it |

A core floor of 75 would keep this synthetic scenario below the requirement even though its total stays 75. That floor is an example design proposal for human review, not a universal interview standard. A missing observation must remain unresolved rather than being given a score of zero.

[Explore the complete interview case](examples/interview/scenario-brief.md), including its [rubric](examples/interview/rubric.md), [quality report](examples/interview/quality-report.md), and [recorded simulation](examples/interview/simulation-report.md). Those records are separate from this shortened illustration.

**The same workflow applies to business criteria.** For an eight-week pilot, examine whether demand evidence is confused with a business outcome, how missing evidence is treated, and whether a pilot recommendation can transfer to a full-launch decision. [See the new-business case](examples/new-business/scenario-brief.md).

## The workflow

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

## Docs

| Need | Read |
|---|---|
| Editable results, storage, import, and AI review | [Workspace guide](docs/workspace.md) |
| First audit, another example, or starting from scratch | [Quickstart](docs/quickstart.md) |
| Setup flags, updates, and removal | [Setup guide](docs/install/setup.md) |
| Manual setup and all seven environments | [Installation guides](docs/install/README.md) |
| Complete synthetic inputs and outputs | [Interview and new-business examples](examples/README.md) |
| Data fields and calculation semantics | [Specification](skills/rubric-studio/references/specification.md) |
| Eight quality dimensions and claim limits | [Quality framework](skills/rubric-studio/references/quality-framework.md) |
| Test design and execution records | [Testing methodology](skills/rubric-studio/references/testing-methodology.md) |
| Installation evidence or a setup problem | [Compatibility](docs/compatibility.md) · [Troubleshooting](docs/troubleshooting.md) · [Sources](docs/sources.md) |

## Evidence and limits

- This workflow is for criteria design before evaluation. It excludes real candidate/company assessment and final selection decisions. Use synthetic cases for simulation; genuine approvals and final authority remain human.
- The [existing case records](examples/README.md) cover 72 synthetic cases from the original local trial, with zero human-approved verdicts. They do not establish real-world validity, fairness, or human inter-rater reliability.
- The bundle includes a narrow spec 0.3 JavaScript calculator and Python HTML renderer. There is no JSON Schema, general formula engine, or automatic semantic/empirical evaluator. Missing tools or assets must be disclosed.
- The canonical methodology is currently Korean with stable English identifiers. The initial workspace labels are also Korean. English onboarding does not constitute a full translation of the specification. Your AI provider's permissions and data-handling settings still apply.

Setup installs the complete Skill payload. The HTML works locally with no model API or cloud storage. Autosave is best effort and file export remains available. Host permissions control discovery, generation, and preview behavior.

## License

[MIT](LICENSE). Reuse, modify, and redistribute with the license notice. [Contribute](CONTRIBUTING.md) corrections or observations from an app you already use; additional subscriptions are not required. Share minimal synthetic reproductions through [issues](https://github.com/Ustay-coder/rubric-studio/issues).

[Changelog](CHANGELOG.md) · [Releases](https://github.com/Ustay-coder/rubric-studio/releases)
