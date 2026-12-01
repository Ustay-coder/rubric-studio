# GitHub Copilot에서 사용하기

확인일 2026-11-30 · 공식 공개 문서 기반 안내 / Rubric Studio 직접 설치 시험 미실행

## Quick setup (English)

This guide follows [official product documentation](https://docs.github.com/en/copilot/concepts/customizations/agent-skills), checked on 2026-11-30. We have not run a Rubric Studio installation test in this app. Account policies, application versions, and execution tools can affect behavior.

1. Download the [Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.4.0/rubric-studio-v0.4.0.zip) and extract it.
2. Copy the whole `rubric-studio` folder into your project at `.github/skills/rubric-studio/`. Keep the complete folder, including references, workspace assets, renderer, and LICENSE, together. If that folder already exists, back up local changes outside the discovery directory before replacing it.
3. Open a new agent session. Invocation: CLI: include /rubric-studio in your prompt.
4. Use the [English quickstart](../quickstart.md). Keep unexecuted calculations labeled `not_run`.

## 준비와 수동 설치

해당 제품이 설치되어 로그인·작업 폴더 접근이 가능한 상태를 전제로 한다. AI 제품의 구독·관리자 정책은 별도다. [공통 설치 안내](README.md)에 따라 ZIP을 푼 뒤 `rubric-studio/` 폴더 전체를 다음 중 **한 곳**에 복사한다. 같은 이름이 이미 있으면 [업데이트 절차](README.md)를 따른다.

| 범위 | 최종 폴더 위치 |
|---|---|
| 이번 작업 폴더 | `.github/skills/rubric-studio/` |
| 이 컴퓨터의 개인 설치 | `~/.copilot/skills/rubric-studio/` |

폴더 바로 아래에 `SKILL.md`와 `references/`가 있어야 한다. macOS·Linux·Windows의 폴더 복사 설명은 공통 안내를 따른다. 기본은 프로젝트 범위다.


## 활성화와 첫 사용

Copilot CLI에서 `/skills reload` 후 `/skills get rubric-studio`로 경로와 내용을 확인한다. 요청에 `/rubric-studio`를 포함해 사용한다. IDE에서는 **Agent mode**에서 이용하며 지원 범위는 IDE 버전에 따라 다르다. 일반 Microsoft Copilot 웹 서비스에 적용되는 설치법이 아니다. [GitHub: Adding agent skills for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills).

```text
/rubric-studio 가상의 면접 평가표에서 unknown과 낮은 관찰 점수를 구별해 설계해줘.
```

GitHub 클라우드 에이전트에서 쓰려면 실행되는 저장소에 Skill을 포함시키는 방식과 개인 로컬 설치를 구별한다. 계정 플랜·조직 정책·선택한 표면의 제약은 공식 안내에서 확인한다. [GitHub: Agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills).


## GitHub CLI로 설치하는 대안

저장소의 `v0.4.0` 버전에 고정해 설치하는 명령이다. 명령 문법은 공식 공개 문서를 근거로 안내하며, Rubric Studio를 해당 제품에 직접 설치해 실행한 기록은 없다.

```text
gh skill install Ustay-coder/rubric-studio rubric-studio --agent github-copilot --scope project --pin v0.4.0
```

GitHub CLI가 이 호스트 이름·범위·고정 버전 옵션을 지원하는 근거: [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install). 도구 버전은 공통 안내에서 확인한다. 설치기의 실제 대상 경로가 위 수동 경로와 다를 수 있으므로 출력 경로를 기록한다.

## 설치 후 확인

[공통 설치 확인 요청](README.md)을 실행한 뒤 [첫 사용 예제](../quickstart.md)를 따른다. 발견, 참조 읽기, design 산출물, simulate 실행 가능 여부를 따로 확인한다. 계산 도구가 없으면 `not_run`이 정상적인 보고다. 이번 가이드 작성으로 해당 제품의 설치 성공 또는 모델 간 동일한 결과가 입증된 것은 아니다.


## Editable workspace in v0.4

Keep the complete installed folder. After a design or audit, ask for an editable HTML workspace and an approved output location. The bundled renderer needs Python 3.10+. Browser scripting, downloads, and storage depend on the host. Report generation, opening, and functional checks separately. [Workspace guide](../workspace.md).
