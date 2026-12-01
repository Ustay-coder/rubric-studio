# Quickstart

Begin with an existing rubric, its purpose, and the stage where it will be used. Rubric Studio's default introduction is an audit of criteria before evaluation. You can also use a synthetic example or design from scratch.

## Install and select the Skill

Follow [your installation guide](install/README.md), then explicitly select Rubric Studio using that product's invocation mechanism. The five mode names are not separate installed commands. For HTML in ChatGPT, provide the complete bundle and verify extraction and Python/file tools. Four core documents alone support methodology without standard HTML assets.

## Audit your rubric

Provide the criteria and any weights, anchors, evidence requirements, and decision rules you have. Add the purpose and stage in one or two lines. Remove personal or confidential case data; this workflow reviews criteria, not real candidates or companies.

```text
Use Rubric Studio to audit this rubric before evaluation.
Purpose: [what decision the criteria are intended to inform]
Stage: [for example, structured interview or eight-week pilot]
Rubric: [paste or attach criteria, weights, anchors, and decision rules]

Explain issues, evidence locations, their impact, and proposed revisions.
Include all eight quality dimensions, marking unreviewed or unsupported claims.
Keep the original and human approval states intact. Ask when needed and mark
missing information or assumptions. Do not invent evidence, dates, or approvals.
Provide a quality report and a before/after view of proposed changes.
Label unexecuted calculations not_run.
```

Purpose and stage let the audit start; they do not make an incomplete rubric executable. Evidence cutoff, units, observation protocols, applicability authority, and other gaps may still require clarification. If normalization is useful, preserve the original and produce a versioned draft without concealing missing fields. Exported JSON is not a validated executable specification merely because it parses.

Review the report before adopting a revision. Weights, gates, thresholds, applicability choices, and test expectations are design decisions requiring the relevant human review.

## Choose an editable result

After the first result, choose the offered HTML workspace or continue in chat. To request it directly: "Create an editable Rubric Studio HTML workspace with this draft and synthetic inputs. Preserve the original and mark pending approvals and stale analysis. Open it and report the checks actually performed."

Edit criteria, evidence, anchors, weights, gates, and thresholds in the common form. Download HTML or workspace JSON to resume; send the work file and review request to your AI for semantic re-review. Autosave is best effort. [Workspace guide](workspace.md).

## Try the synthetic interview example first

This abbreviated example is for criteria design only. Fixed utilities illustrate a rule problem; they were not inferred from a person's answers.

```text
Purpose: prepare criteria for a fictional business-development interview.
Stage: structured interview.
Draft rule: a weighted total of at least 75 permits a recommendation.
Customer understanding: 25% weight; fixed synthetic utility 0/100.
Other criteria, combined: 75% weight; fixed synthetic utility 100/100.
Missing-evidence policy: unspecified.

Audit the rule. Explain whether the total can hide a weak core criterion and
propose a way to distinguish no observation from an observed low level.
Keep revisions as proposals and label any calculation execution accurately.
```

Use this with the audit request above. The illustrative weighted total is 75. A core minimum can change whether the synthetic scenario meets the criteria without changing its total; its exact value needs a stated rationale and human review. Missing evidence must not be scored as zero. This excerpt is not a complete v0.3 specification, a tool-run record, or an approved rubric.

For complete existing records, see the [interview case](../examples/interview/scenario-brief.md) and [all example outputs](../examples/README.md).

## Apply the same workflow to business criteria

Provide a fictional eight-week pilot rubric, its purpose, and stage. Ask the audit to examine demand/economic evidence support, delivery readiness, missing evidence, cutoff/version/period/unit context, and prior N/A authority. Keep a pilot recommendation distinct from full-launch approval or a prediction of success. [Complete new-business case](../examples/new-business/scenario-brief.md).

## Revise and simulate

After reviewing the findings, ask for `improve` to create a new draft version with a before/after explanation. Keep approved rules and expectations unchanged until the appropriate approval occurs.

```text
Propose a revised draft addressing the agreed findings and explain each change.
Create fixed synthetic inputs and proposed expected behavior before executing.
Include boundaries, unknown/conflicting evidence, unconfirmed N/A, hard gates,
superseded evidence, and a mismatched stage when applicable.
Use available tools only. Record inputs, tools, and observed results.
If calculation tools are unavailable, use not_run and label manual walkthroughs separately.
Add tests.json and simulation-report.md. Do not count pending expectations as approved passes.
```

## Start without an existing rubric

Use `design` to propose a rubric. Start with purpose, subject unit, stage, known evidence cutoff, and allowed uses. Leave unknown details explicit.

```text
Use Rubric Studio to design a rubric for a fictional eight-week paid pilot.
Measure evidence support for demand/economics and readiness for delivery.
Propose criteria, evidence requirements, anchors, weights, constraints, and rules.
Declare known cutoff, version, scope, period, unit, and prior N/A authority.
Keep unknown facts unresolved, invented figures synthetic, and approvals pending.
Produce rubric.json, a readable rubric, and an eight-dimension quality report.
```

Save outputs only in a user-authorized location. If file creation is unavailable, provide named inline outputs and disclose that files were not saved. Read the applicable references before claiming adherence to v0.3. See the [output contract](../skills/rubric-studio/SKILL.md).
