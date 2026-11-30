# Troubleshooting / 문제 해결

| Symptom | Check |
|---|---|
| Skill is missing | Check the host's documented path, exact `SKILL.md` case, folder nesting, session refresh, and organization settings. |
| Reference cannot be read | Copy the entire folder, preserving `references/` and the three filenames. Do not install only SKILL.md. |
| Skill appears twice | Inspect actual paths; keep one intended installation. Different hosts may also read shared directories. |
| Installation already exists | Back up local changes outside discovery roots; replace the complete version, without merging old and new files. |
| No file downloads | Request the same named outputs inline. File creation depends on the host environment. |
| No calculator/code tools | Use `not_run` for execution and a separate `manual_walkthrough` if useful. A numeric explanation is not evidence of a tool run. |
| gh skill is unavailable | Use the ZIP/manual route; the optional command requires an appropriate GitHub CLI version. |
| GitHub UI import fails | Cursor and OpenAI plugin import need their own packaging. This repository currently supplies a standalone Skill. |
| Local installation absent in cloud | Local home folders do not automatically become files in a cloud agent session. Follow the specific surface's documentation. |
| Old Windsurf path differs | Check whether your application is legacy Cascade or current Devin Local. Use its documented path and record the version. |

## Reporting a problem

Open an issue with app/version, OS, Skill version, actual path, error, and a minimal synthetic reproduction. Report whether the procedure was executed or only read. Do not post real applications, personal data, confidential company materials, or credentials.

설치 문제는 [7개 환경 안내](install/README.md)와 [근거 상태](compatibility.md)를 먼저 확인한다. 이미 사용하는 앱의 관측 기록을 기여할 수 있으며, 다른 앱 가입이나 유료 플랜 구매는 필요하지 않다.
