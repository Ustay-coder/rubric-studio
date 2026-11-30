# 설치 안내: 7개 AI 환경

확인일 2026-11-30. 공개된 공식 문서의 설치 방식을 Rubric Studio에 적용한 안내다. 7개 앱에 대한 직접 설치·동작 시험은 공개의 선행조건이 아니며 이번 배포에서는 미실행이다. ChatGPT용 플러그인은 별도 제공하지 않는다.

## 가장 간단한 방법

1. [설치용 ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.3.0/rubric-studio-v0.3.0.zip)을 내려받아 압축을 푼다. GitHub의 전체 소스 다운로드 ZIP과 구별한다.
2. `rubric-studio/` 안에 `SKILL.md`와 `references/`의 세 파일이 있는지 확인한다. 이 폴더 전체가 설치 단위다.
3. 아래 환경 하나를 골라 그 안내대로 폴더를 배치한다. 기본은 작업 폴더 안에 설치하는 방식이다. 새 빈 작업 폴더를 사용해도 된다.
4. 새 대화를 열고 Skill의 이름·버전·참조 접근을 확인한 다음 [첫 요청](../quickstart.md)을 사용한다.

ChatGPT 웹에서는 폴더 복사를 설치로 취급하지 않는다. 해당 가이드의 플러그인 또는 문서 첨부 경로를 사용한다.

| 가이드 | 로컬 프로젝트 수동 설치 | 호출 / 활성화 |
|---|---|---|
| [Claude Code](claude-code.md) | `.claude/skills/rubric-studio/` | /rubric-studio |
| [Codex](codex.md) | `.agents/skills/rubric-studio/` | $rubric-studio |
| [ChatGPT](chatgpt.md) | 플러그인 또는 문서 첨부 | @ 메뉴에서 설치된 플러그인/Skill 선택 |
| [Gemini CLI](gemini-cli.md) | `.gemini/skills/rubric-studio/` | rubric-studio Skill을 사용해 달라고 요청 |
| [GitHub Copilot](github-copilot.md) | `.github/skills/rubric-studio/` | CLI: /rubric-studio |
| [Cursor](cursor.md) | `.cursor/skills/rubric-studio/` | /rubric-studio |
| [Windsurf / 현재 Devin Desktop](windsurf.md) | `.devin/skills/rubric-studio/` | /rubric-studio |

## 명령을 선호하는 사용자의 공통 경로

GitHub CLI의 `gh skill install`은 여러 호스트와 버전 고정을 지원한다. `skills/rubric-studio/`를 정본으로 두면 공식 검색 규칙과도 맞는다. 설치 예시:

```text
gh skill preview Ustay-coder/rubric-studio rubric-studio
gh skill install Ustay-coder/rubric-studio rubric-studio --agent claude-code --scope project --pin v0.3.0
```

각 제품 가이드에 맞는 `--agent`를 사용한다. `--scope user`는 컴퓨터 전체 개인 설치다. 현재 preview 기능이므로 `gh skill --help` 지원을 먼저 확인한다. 설치기는 출처 추적 메타데이터를 추가하며, 프로젝트 설치 위치가 수동 안내와 달리 공용 `.agents/skills/`가 될 수 있다. 실제 도착 경로를 확인한다. [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install).

## macOS·Linux·Windows

폴더 복사 방식은 Finder/탐색기로 할 수 있다. 숨김 폴더를 표시하고 프로젝트 최상위 아래에 지정된 경로를 만든다. `~`는 현재 사용자 홈을 뜻한다. Windows에서는 Linux 경로를 그대로 붙이지 말고 자신의 홈 아래 경로로 바꾼다. WSL을 쓰면 Windows와 WSL의 홈·설치가 서로 다름을 확인한다.

정확한 형태는 `<설치 루트>/rubric-studio/SKILL.md`다. `<설치 루트>/rubric-studio/rubric-studio/SKILL.md`처럼 폴더를 이중으로 넣지 않는다. `SKILL.md`를 소문자로 바꾸거나 `references/`를 빼지 않는다.

## 업데이트·되돌리기·제거

- 수동 설치: 기존 폴더의 버전과 로컬 수정 유무를 확인하고 설치 루트 밖에 보관한 뒤 새 폴더로 교체한다. 예전 파일과 새 파일을 섞지 않는다.
- 버전 고정 설치: 새 태그로 다시 설치하기 전에 기존 설치 경로·변경 내용을 확인한다. `--force`를 기본 안내에 넣지 않는다. 관리 도구가 쓴 추적 정보와 수동 복사를 혼용하지 않는다.
- 되돌리기: 이전 태그/ZIP의 완전한 폴더로 교체한다. 기준 JSON과 테스트의 의미 변경은 Skill 교체만으로 자동 이관되지 않는다.
- 제거: 실제 설치된 `rubric-studio` 폴더만 제거하거나 설치 관리 도구를 이용한다. 사용자가 생성한 평가표·보고서와 다른 Skill은 유지한다.

## 정상 설치 확인 요청

```text
Rubric Studio를 사용할 준비가 되었는지 확인해줘.
확인한 SKILL.md의 name과 metadata.version, 참조 3개의 접근 가능 여부,
파일 생성·계산 도구 사용 가능 여부를 알려줘. 읽지 못한 파일이나 실행은 성공으로 표시하지 마.
```

자기보고만으로 호환성 인증을 하지 않는다. 파일 접근 기록과 실제 출력은 별도 [호환성 확인 계획](../compatibility.md)으로 남긴다.
