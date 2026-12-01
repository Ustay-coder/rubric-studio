# Cursor에서 사용하기

확인일 2026-11-30 · 공식 공개 문서 기반 안내 / Rubric Studio 직접 설치 시험 미실행

## Quick setup (English)

This guide follows [official product documentation](https://cursor.com/docs/skills), checked on 2026-11-30. We have not run a Rubric Studio installation test in this app. Account policies, application versions, and execution tools can affect behavior.

1. Download the [Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.4.0/rubric-studio-v0.4.0.zip) and extract it.
2. Copy the whole `rubric-studio` folder into your project at `.cursor/skills/rubric-studio/`. Keep the complete folder, including references, workspace assets, renderer, and LICENSE, together. If that folder already exists, back up local changes outside the discovery directory before replacing it.
3. Open a new agent session. Invocation: Select rubric-studio from the / menu in Agent chat.
4. Use the [English quickstart](../quickstart.md). Keep unexecuted calculations labeled `not_run`.

Folder installation differs from the GitHub plugin-import UI. This repository does not ship the marketplace files required by that UI.

## 준비와 수동 설치

해당 제품이 설치되어 로그인·작업 폴더 접근이 가능한 상태를 전제로 한다. AI 제품의 구독·관리자 정책은 별도다. [공통 설치 안내](README.md)에 따라 ZIP을 푼 뒤 `rubric-studio/` 폴더 전체를 다음 중 **한 곳**에 복사한다. 같은 이름이 이미 있으면 [업데이트 절차](README.md)를 따른다.

| 범위 | 최종 폴더 위치 |
|---|---|
| 이번 작업 폴더 | `.cursor/skills/rubric-studio/` |
| 이 컴퓨터의 개인 설치 | `~/.cursor/skills/rubric-studio/` |

폴더 바로 아래에 `SKILL.md`와 `references/`가 있어야 한다. macOS·Linux·Windows의 폴더 복사 설명은 공통 안내를 따른다. 기본은 프로젝트 범위다.


## 활성화와 첫 사용

작업 폴더를 열고 Customize → Skills에서 Skill이 보이는지 확인한다. Agent 채팅에 `/`를 입력해 `rubric-studio`를 찾아 선택한다. `.agents/skills/`도 지원하지만 처음에는 실제 설치 경로를 하나만 사용한다. 개인 파일이 클라우드 에이전트에 자동 전파된다고 가정하지 않는다. [Cursor: Agent Skills](https://cursor.com/docs/skills).

```text
/rubric-studio 가상의 신규사업 파일럿 평가기준을 만들고 핵심 항목 보상 문제를 진단해줘.
```

현재 공식 문서의 **From GitHub Repository**는 플러그인 marketplace 가져오기다. 네 파일만 있는 저장소를 그 버튼으로 바로 가져올 수 있다고 쓰지 않는다. 이 가이드의 수동 복사 또는 GitHub CLI는 로컬 파일 배치 경로다.


## GitHub CLI로 설치하는 대안

저장소의 `v0.4.0` 버전에 고정해 설치하는 명령이다. 명령 문법은 공식 공개 문서를 근거로 안내하며, Rubric Studio를 해당 제품에 직접 설치해 실행한 기록은 없다.

```text
gh skill install Ustay-coder/rubric-studio rubric-studio --agent cursor --scope project --pin v0.4.0
```

GitHub CLI가 이 호스트 이름·범위·고정 버전 옵션을 지원하는 근거: [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install). 도구 버전은 공통 안내에서 확인한다. 설치기의 실제 대상 경로가 위 수동 경로와 다를 수 있으므로 출력 경로를 기록한다.

## 설치 후 확인

[공통 설치 확인 요청](README.md)을 실행한 뒤 [첫 사용 예제](../quickstart.md)를 따른다. 발견, 참조 읽기, design 산출물, simulate 실행 가능 여부를 따로 확인한다. 계산 도구가 없으면 `not_run`이 정상적인 보고다. 이번 가이드 작성으로 해당 제품의 설치 성공 또는 모델 간 동일한 결과가 입증된 것은 아니다.


## Editable workspace in v0.4

Keep the complete installed folder. After a design or audit, ask for an editable HTML workspace and an approved output location. The bundled renderer needs Python 3.10+. Browser scripting, downloads, and storage depend on the host. Report generation, opening, and functional checks separately. [Workspace guide](../workspace.md).
