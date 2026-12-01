# Compatibility and evidence / 호환성과 근거

Documentation checked: 2026-11-30. These are **documentation-based installation guides**, not a claim of successful installation across seven apps. You do not need seven subscriptions to use or contribute to this repository.

| Environment | Public official mechanism reviewed | Rubric Studio direct trial | Guide |
|---|---|---|---|
| Claude Code | Yes | Not run | [Guide](install/claude-code.md) |
| Codex | Yes | Not run | [Guide](install/codex.md) |
| ChatGPT | Yes; local skills, plugins, and attachments distinguished | Not run | [Guide](install/chatgpt.md) |
| Gemini CLI | Yes | Not run | [Guide](install/gemini-cli.md) |
| GitHub Copilot | Yes | Not run | [Guide](install/github-copilot.md) |
| Cursor | Yes; folder and plugin import distinguished | Not run | [Guide](install/cursor.md) |
| Windsurf / Devin Desktop | Current documentation and legacy workspace path reviewed | Not run | [Guide](install/windsurf.md) |

## Repository setup verification

The repository now includes `setup`, `setup.ps1`, and `scripts/install.py`. Six native destination mappings and copy/update/protection behavior are tested in isolated temporary directories. This verifies file setup mechanics, not a signed-in agent's discovery or rubric workflow. Personal skill directories on the user's machine were not changed during these tests. The PowerShell wrapper has not been executed in this verification environment.

The existing direct-trial table remains unchanged. ChatGPT setup is instruction-only. See [setup details](install/setup.md).

## What the public records establish

Vendor documentation supports the documented package format, locations, and invocation mechanisms. Applying those mechanisms to this repository is a documented installation procedure; it does not establish successful Rubric Studio behavior in every product/version. No third-party Rubric Studio installation report is cited in this release.

Each guide links its official source and records the review date. The seven environments were selected for installation coverage, not as a global usage ranking or seven different model providers. A model name and a host application's skill support are different things.

공식 문서를 근거로 설치·사용법을 공개한다. 7개 앱의 직접 가입·설치 시험을 릴리스 선행조건으로 요구하지 않는다. 공식 기능 확인, Rubric Studio 직접 사용 관측, 타인의 사용 보고를 구별한다. 특정 앱에서 성공했다는 공개 기록이 없는 경우 그 빈칸을 추정으로 채우지 않는다.

## Optional community observations

Users may submit a synthetic installation report for an app they already use. Record app/version, OS, surface, Skill version, actual installed path, invocation, reference-file access, available tools, and observed outputs. Unknown model/version values stay null. Link evidence that can be published safely. No subscription purchase, confidential input, or real candidate/company data is requested.

An installation report can support discovery and workflow observations for that exact environment. It does not certify evaluation validity, fairness, or future compatibility. Do not merge a report into the documentation-only category without preserving its source and date.

## Existing case-study records

The [example records](../examples/README.md) contain 72 synthetic cases executed in the original local trial: 70 deterministic provisional observations and two single-agent exploratory reviews. They are not seven-app installation trials, independent human-approved test passes, or empirical validation. The original Python runtime used for those records is not bundled. v0.4 adds a separate shared JavaScript implementation and compares its results with those historical observations.

Machine-readable evidence status: [compatibility.json](../compatibility.json).


## v0.4 workspace evidence (2026-12-01)

Chromium 158.0.8127.38 passed 18 functional checks over a loopback HTTP preview: full edits, explicit multidimensional conversion, synthetic assumptions, autosave/restore, blocked/quota-limited storage, tab conflicts, downloads/reopening/import, small screens/keyboard, disabled JavaScript, escaped untrusted text, and three domains. [Browser record](verification/browser-results.json). The test tool blocks file-protocol navigation; direct-file persistence in every browser is not established.

The JavaScript calculator matched 81 recorded typed snapshots across the five original suites. This compares provisional observations; it does not rerun the two AI exploratory cases, approve oracles, or establish validity/fairness. [Comparison](verification/regression-results.json).

Software checks: 24 core tests, 7 renderer tests, and 21 installer tests. Installer tests cover clean v0.3 upgrade and preservation of modified copies. These numbers are separate from synthetic case verdicts and seven-app discovery.
