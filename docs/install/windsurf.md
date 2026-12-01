# Windsurf / 현재 Devin Desktop에서 사용하기

확인일 2026-11-30 · 공식 공개 문서 기반 안내 / Rubric Studio 직접 설치 시험 미실행

## Quick setup (English)

This guide follows [official product documentation](https://docs.devin.ai/desktop/devin-local/customizations), checked on 2026-11-30. We have not run a Rubric Studio installation test in this app. Account policies, application versions, and execution tools can affect behavior.

1. Download the [Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.4.0/rubric-studio-v0.4.0.zip) and extract it.
2. Copy the whole `rubric-studio` folder into your project at `.devin/skills/rubric-studio/`. Keep the complete folder, including references, workspace assets, renderer, and LICENSE, together. If that folder already exists, back up local changes outside the discovery directory before replacing it.
3. Open a new agent session. Invocation: /rubric-studio
4. Use the [English quickstart](../quickstart.md). Keep unexecuted calculations labeled `not_run`.

The old Windsurf documentation currently redirects to Devin Local. The current documentation also lists `.windsurf/skills/` as a legacy workspace location. Check your installed product/version; this is not proof of behavior in every older Cascade release.

## 준비와 수동 설치

해당 제품이 설치되어 로그인·작업 폴더 접근이 가능한 상태를 전제로 한다. AI 제품의 구독·관리자 정책은 별도다. [공통 설치 안내](README.md)에 따라 ZIP을 푼 뒤 `rubric-studio/` 폴더 전체를 다음 중 **한 곳**에 복사한다. 같은 이름이 이미 있으면 [업데이트 절차](README.md)를 따른다.

| 범위 | 최종 폴더 위치 |
|---|---|
| 이번 작업 폴더 | `.devin/skills/rubric-studio/` |
| 이 컴퓨터의 개인 설치 | `~/.config/devin/skills/rubric-studio/` |

폴더 바로 아래에 `SKILL.md`와 `references/`가 있어야 한다. macOS·Linux·Windows의 폴더 복사 설명은 공통 안내를 따른다. 기본은 프로젝트 범위다.


## 현재 제품과 기존 설치 구분

조사 때 기존 `docs.windsurf.com/windsurf/cascade/skills`가 Devin Desktop의 Devin Local Customizations로 연결되었다. 현재 안내는 `.devin/skills/`, 개인 `~/.config/devin/skills/`를 사용하며 `.agents/skills/`와 기존 `.windsurf/skills/`도 읽는다고 명시한다. 예전 글로벌 `~/.codeium/windsurf/skills/` 경로를 현재 기본값으로 단정하지 않는다. [Cognition: Devin Local Customizations](https://docs.devin.ai/desktop/devin-local/customizations).

Windsurf를 사용 중이면 앱 이름·버전을 먼저 확인한다. 현재 Devin Local이면 위 경로에 배치하고 Customize → Skills에서 확인한 뒤 `/rubric-studio`로 사용한다. 예전 Cascade 환경은 그 버전의 설정 화면과 안내를 확인하고, 현재 경로가 먹지 않는 경우 `rubric-studio/`를 프로젝트 `.windsurf/skills/`에 하나만 배치해 확인한다. 이번 조사에서 예전 Cascade 앱의 실제 설치는 시험하지 않았다.

```text
/rubric-studio 평가기준을 설계하고 증거의 기간·단위·버전 충돌을 점검해줘.
```

아래 `--agent devin` 예시는 현재 Devin 환경용이다. 예전 Windsurf에서의 동작까지 보증하지 않는다.


## GitHub CLI로 설치하는 대안

저장소의 `v0.4.0` 버전에 고정해 설치하는 명령이다. 명령 문법은 공식 공개 문서를 근거로 안내하며, Rubric Studio를 해당 제품에 직접 설치해 실행한 기록은 없다.

```text
gh skill install Ustay-coder/rubric-studio rubric-studio --agent devin --scope project --pin v0.4.0
```

GitHub CLI가 이 호스트 이름·범위·고정 버전 옵션을 지원하는 근거: [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install). 도구 버전은 공통 안내에서 확인한다. 설치기의 실제 대상 경로가 위 수동 경로와 다를 수 있으므로 출력 경로를 기록한다.

## 설치 후 확인

[공통 설치 확인 요청](README.md)을 실행한 뒤 [첫 사용 예제](../quickstart.md)를 따른다. 발견, 참조 읽기, design 산출물, simulate 실행 가능 여부를 따로 확인한다. 계산 도구가 없으면 `not_run`이 정상적인 보고다. 이번 가이드 작성으로 해당 제품의 설치 성공 또는 모델 간 동일한 결과가 입증된 것은 아니다.


## Editable workspace in v0.4

Keep the complete installed folder. After a design or audit, ask for an editable HTML workspace and an approved output location. The bundled renderer needs Python 3.10+. Browser scripting, downloads, and storage depend on the host. Report generation, opening, and functional checks separately. [Workspace guide](../workspace.md).
