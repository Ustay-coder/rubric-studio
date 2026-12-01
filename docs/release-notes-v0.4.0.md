# Rubric Studio 0.4.0 Preview

An audit can now become an editable, self-contained HTML workspace. Edit the complete criteria, experiment with synthetic inputs, compare revisions, and export work to resume or request AI review.

- Full forms for criteria, anchors, evidence, context, weights, gates and thresholds.
- Shared exact spec 0.3 calculation with missing/conflicting/N/A states and preflight checks.
- Best-effort autosave, explicit restore/conflict handling, HTML/JSON export and import.
- Original snapshots, draft versions, stale analysis and pending expectations remain distinct.
- Eleven-file Skill payload and clean v0.3 upgrade support; MIT license retained.

Validation: 24 core tests, 28 Python tests (21 installation + 7 renderer), 18 Chromium functional checks. The calculator matched 81 historical typed snapshots; new travel expectations remain pending. No seven-app discovery, direct-file persistence guarantee, or empirical validity/fairness claim. Browser tests used loopback HTTP because the automation tool blocks file-protocol navigation.

[Workspace guide](workspace.md) · [Evidence](compatibility.md)
