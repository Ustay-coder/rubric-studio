# Editable HTML workspace

Rubric Studio v0.4 can generate an optional, self-contained HTML workspace. It displays the actual draft, issues, changes, and synthetic inputs with a full form editor and the limited spec 0.3 calculator.

## Start from the Skill

After an audit or design, choose the editable HTML workspace when offered, or request it directly:

> Create an editable Rubric Studio HTML workspace from this draft. Include synthetic cases, preserve unknowns and pending approvals, and report generation, browser opening, and functional checks separately.

The agent uses the bundled template and renderer. It must disclose missing assets or tools rather than claim that the standard workspace was generated.

## Try the examples

Download an HTML file and open it in a browser that allows JavaScript:

- [Travel criteria](../examples/workspaces/household-travel/rubric-studio.html)
- [Interview criteria](../examples/workspaces/interview/rubric-studio.html)
- [New-business criteria](../examples/workspaces/new-business/rubric-studio.html)

GitHub may display source; use Download raw file. These are synthetic design examples. Travel weights, gates, and thresholds are proposals, not universal standards. The initial interface labels are Korean; rubric content keeps its original language.

## Edit and calculate

Use the criteria form to add or remove criteria and edit weights, level descriptions, utility mappings, evidence requirements, observation procedures, context, gates, and thresholds. Advanced fields expand below the main fields.

The calculator supports weighted sums, boolean gates, gte thresholds, and multidimensional outputs. It distinguishes unknown, conflicting, not applicable, and observed low levels. Invalid or incomplete data stays visible and blocks valid computation. It does not interpret actual evidence or automatically rescore free text.

Criterion edits create a new draft version and mark prior analysis for review. Changing only a synthetic input keeps the rubric version and revises the draft test suite. Historical results and approvals remain attached to their original data. Pending expectations do not become approved passes through editing or saving.

Selecting a fixed level does not invent evidence. The explicit action to add synthetic evidence creates labeled experiment assumptions, not actual observation or approval.

## Save and resume

- HTML: a new self-contained copy with current data and baseline.
- Workspace JSON: the complete work file for import or AI review.
- Rubric JSON: the current criteria in the existing specification.
- Tests JSON: fixtures, cases, proposed expectations, and history.
- AI review request: a text file to send with the workspace.

Autosave is best effort. The page checks storage and shows failures. File URLs, private browsing, embedded previews, and browser settings can affect it. Download a file to move work to another browser or device. A download request is not proof of disk storage.

When tabs conflict, choose which saved state to restore. The page does not silently overwrite work.

## AI review is a separate step

The HTML runs calculations locally with no model API calls. Export the workspace and review request and provide them in your current AI conversation. The page does not automatically send a message.

## Generate from local data

Python 3.10+ and its standard library are sufficient. Node is not required for end users.

    python3 skills/rubric-studio/scripts/render_workspace.py rubric.json --tests tests.json --analysis analysis.json --output local-outputs/rubric-studio.html

The tests and analysis options are optional. A full workspace JSON can be supplied directly. Existing output files are preserved; choose a new path when regenerating.

## Verification scope

Chromium tests use a loopback HTTP preview and include edits, blocked/quota-limited storage, conflicts, actual downloads/reopening, small screens, and disabled JavaScript. The automated tool blocks file-protocol navigation, so these tests do not establish every browser's direct-file persistence behavior. Seven-app discovery remains separate. See [compatibility](compatibility.md).

The calculator implements the narrow spec. It is not a general formula engine, evidence verifier, or validity/fairness certification. There is no bundled JSON Schema. See the [workspace contract](../skills/rubric-studio/references/html-workspace.md).
