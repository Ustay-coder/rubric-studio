# ChatGPT에서 사용하기

확인일 2026-11-30 · 공식 문서 조사 완료 / 실제 앱 설치·플러그인 시험 미실행

## Quick use (English)

Download the [complete Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.4.0/rubric-studio-v0.4.0.zip). In a file-enabled conversation that can unpack files and run Python, ask the agent to read SKILL.md, use its references, and run the bundled renderer when you choose HTML. Disclose unavailable extraction or execution. Four core documents alone support methodology but omit the standard HTML resources. This is file context, not native installation or a published plugin.

OpenAI documents standalone desktop skills separately from plugins distributed to web and mobile. This repository has not published a ChatGPT plugin. See [OpenAI's skill guide](https://learn.chatgpt.com/docs/build-skills) and the routes below. Follow the [English quickstart](../quickstart.md) after confirming all four files can be read.

## 먼저 사용 환경을 고르기

OpenAI 공식 문서는 데스크톱의 standalone Skill과 웹·데스크톱·모바일에 배포하는 플러그인을 구별한다. 따라서 GitHub URL이나 ZIP을 채팅에 붙인 것만으로 모든 ChatGPT 환경에 Skill이 설치되었다고 안내하지 않는다. [OpenAI: Build skills](https://learn.chatgpt.com/docs/build-skills).

## A. 지금 바로 시도하는 문서 첨부 경로

1. 설치용 ZIP을 풀고 `SKILL.md`와 `references/`의 세 Markdown 파일을 준비한다. ZIP 해제를 지원한다고 가정하지 말고 네 파일을 직접 첨부한다.
2. 파일 첨부를 지원하는 새 대화에 네 파일을 올린다. 프로젝트의 파일·지침 기능을 사용하는 경우에도 해당 계정에서 접근 가능한지 확인한다.
3. 다음처럼 요청한다.

```text
첨부한 SKILL.md를 이번 작업의 Rubric Studio v0.4 지침으로 사용해줘.
references의 세 문서를 이름으로 대응시키고, 읽을 수 없는 파일은 먼저 알려줘.
가상의 신규사업 8주 파일럿 평가기준을 설계하고 8차원으로 진단해줘.
실제 기업 심사는 하지 말고, 사용 가능한 도구로 수행한 계산과 미실행을 구별해줘.
```

이것은 대화에 지침·자료를 제공하는 대체 사용 방식이다. 계정에 등록되는 네이티브 Skill 설치, 자동 발견, 필요할 때만 참조를 읽는 동작을 보증하지 않는다. 파일 읽기나 출력 생성이 불가능하면 필요한 문서를 요청하고 인라인 초안·미실행 상태로 보고한다. 모델·계정·제품 버전이 달라지면 동작이 달라질 수 있다.

## B. 데스크톱에서 로컬 Skill로 사용

데스크톱 공식 안내에는 Skills 화면과 로컬 Skill 지원이 있다. 데스크톱의 Codex 로컬 작업 환경에는 [Codex 가이드](codex.md)의 `.agents/skills/rubric-studio/` 배치를 적용하고 발견 여부를 확인한다. ChatGPT에서는 `@` 선택, Codex에서는 `$` 선택을 구분한다. 확인한 문서는 모든 데스크톱 빌드에서 동일한 ZIP 가져오기 메뉴를 보장하지 않으므로 ‘설정 → ZIP 업로드’라는 공통 절차를 만들어 안내하지 않는다. [OpenAI: Build skills](https://learn.chatgpt.com/docs/build-skills).

## C. 반복 사용을 위한 플러그인 설치

플러그인 패키지와 실제 설치 링크를 배포자가 제공한 **후**의 사용자 절차:

1. ChatGPT의 Plugins 화면에서 Rubric Studio의 배포자·버전을 확인한다.
2. 설치를 선택하고 새 대화를 연다.
3. `@` 메뉴에서 설치된 Rubric Studio 플러그인 또는 번들 Skill을 골라 첫 요청을 보낸다.

현재 이 저장소의 배포물은 standalone Skill이며, 플러그인은 디렉토리에 등록된 상태가 아니다. 공식 문서의 설치 절차를 조사한 것이며 이미 검색할 수 있다는 뜻은 아니다. [OpenAI: Install and use plugins](https://learn.chatgpt.com/docs/plugins).

개인·팀의 제공 경로가 없을 때 Plugin Creator가 허용된 워크스페이스는 네 문서를 제공해 Skill 전용 플러그인을 구성·시험할 수 있다. 이는 기존 릴리스의 정확한 설치 대신 새 플러그인을 만드는 과정이므로 결과의 네 문서 의미와 버전을 다시 확인한다. [OpenAI: Build plugins in ChatGPT](https://learn.chatgpt.com/docs/build-plugins).

관리자가 GitHub marketplace를 가져오는 경로는 **워크스페이스 관리자 권한**이 필요하다. GitHub 저장소만 공개한 상태를 일반 사용자 모두의 설치 완료와 같게 취급하지 않는다. [OpenAI: Import and sync plugins from GitHub](https://learn.chatgpt.com/docs/enterprise/plugin-management).

## 배포자가 준비할 것

같은 네 파일을 `skills/rubric-studio/`에 넣은 Skill 전용 플러그인, 공식 규격의 매니페스트, 실제 설치·업데이트·제거 시험을 준비한다. 일반 공개 디렉토리 등재는 제출·검토 후 제공한다. 패키지 구조와 등록은 별도 과정이다. [OpenAI: Package your plugin](https://developers.openai.com/plugins/build/plugins).

[첫 사용 흐름](../quickstart.md)과 [호환성 기록](../compatibility.md)을 함께 따른다. 파일 첨부 경로와 플러그인 경로의 결과를 같은 ‘설치 성공’으로 합산하지 않는다.


## v0.4 편집 화면

전체 ZIP에 references/html-workspace.md, assets/workspace, scripts/render_workspace.py가 포함된다. 압축 해제·파일 생성·Python 실행이 가능하면 표준 HTML을 만들어 다운로드로 전달한다. 실제 도구를 먼저 확인하며 모든 ChatGPT 계정·화면에서 미리보기·스크립트 실행을 보장하지 않는다. 생성·열람·동작 확인을 나눠 보고한다. 수정한 workspace.json을 다시 첨부해 AI 재검토를 이어간다. [Workspace guide](../workspace.md).
