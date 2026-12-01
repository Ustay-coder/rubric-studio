# Contributing / 기여 안내

You can contribute without buying or joining seven AI products. Corrections based on official public documentation and observations from an app you already use are welcome.

## Documentation and installation issues

Link the official source and date. State whether you read a procedure or actually ran it. For an observation, include app/version, OS, surface, Skill version, actual installed path, invocation, reference access, available tools, and a minimal synthetic result. Use null/unknown for details you cannot observe. Do not convert a community report into vendor certification.

## Methodology changes

Describe the problem, changed rule, expected effect, and affected examples. Keep the four normative documents consistent. Preserve human approval states; proposed expected behavior is not approved by the authoring agent. Keep deterministic observations, AI exploration, and empirical evidence separate. A semantic change requires a new version and affected regression expectations to be reviewed again.

## Data and ownership

Use synthetic inputs only. Do not submit real applications, personal data, credentials, or confidential business materials. Submit original contributions that you have the right to share. Contributions to this project are provided under the project's [MIT License](LICENSE), subject to any existing third-party notices.

## Workflow

Open an [issue](https://github.com/Ustay-coder/rubric-studio/issues) or a focused pull request. Keep scope small, link the source or synthetic reproduction, and explain what was actually checked. Installation helpers and their filesystem tests live in the repository; the Skill bundles a narrow spec 0.3 calculator and HTML renderer, but no JSON Schema or general AI/empirical test engine. For setup changes, run `python3 -m unittest discover -s tests -p test_install.py -v` in temporary project directories, without changing personal skill installations.

한국어 기여도 환영한다. 규범 정본은 현재 한국어이며 안정된 English identifier를 유지한다. 번역 변경과 규칙 의미 변경을 구별한다. 의미가 바뀌는 수정은 기준·예제·기대값의 영향을 함께 기록한다.


## Workspace checks

Run `node --test tests/workspace/core.test.cjs`, `node tests/workspace/regression.cjs`, and `python3 -m unittest discover -s tests -v`. Node is a development dependency, not an end-user requirement. tests/workspace/browser-tests.js is an async Playwright harness function; provide a loopback document root and output directory through window.__RUBRIC_STUDIO_TEST_CONFIG before invoking it. Its checks cover actual download/reopen and failed storage. Preserve historical records and separate pending oracles from software assertions.
