# Synthetic examples

These records were created while developing v0.3. All people, projects, inputs, dates, authorities, and documents are synthetic design fixtures. The intended user is the designer of evaluation criteria before evaluation.

| Case | Start here | Outputs |
|---|---|---|
| Business-development interview | [Scenario](interview/scenario-brief.md) | [Readable rubric](interview/rubric.md), [JSON](interview/rubric.json), [quality report](interview/quality-report.md), [tests](interview/tests.json), [simulation report](interview/simulation-report.md) |
| New-business paid pilot | [Scenario](new-business/scenario-brief.md) | [Readable rubric](new-business/rubric.md), [JSON](new-business/rubric.json), [quality report](new-business/quality-report.md), [tests](new-business/tests.json), [simulation report](new-business/simulation-report.md) |

The interview records include three separate edge-case suites under `variants/`. Across both domains there are 72 completed cases: 70 deterministic provisional observations and two single-agent exploratory reviews. There are zero human-approved verdicts. Proposed quantitative/property expectations matched in 68 cases; that is not a count of approved test passes.

See [execution-summary.json](execution-summary.json) for counts. The original Python runtime is identified in the test records but is not included. Skill v0.4 adds a separate JavaScript calculator and HTML renderer; comparisons against these historical observations are reported separately. These files are inspectable examples and execution records, not a self-contained replay tool.

The new-business rubric's own version is `0.2.0` while its specification is `0.3.0`; those version domains are intentionally distinct. Do not rewrite old evidence or approval states just to align display versions.

These are not installation records for seven apps, empirical evidence of validity or fairness, or recommendations about real candidates or businesses. The original Korean records are preserved; this index explains their limits in English.


## Editable workspaces in v0.4

Download and open the [travel](workspaces/household-travel/rubric-studio.html), [interview](workspaces/interview/rubric-studio.html), or [new-business](workspaces/new-business/rubric-studio.html) HTML. [Guide](../docs/workspace.md). The travel case is new and synthetic. The historical 72 cases above are not expanded by counting browser actions.
