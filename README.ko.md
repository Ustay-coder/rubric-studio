# Rubric Studio

**평가를 시작하기 전에, 기준을 설계하고 가상으로 시험하세요.**

[English](README.md) · [설치 안내](docs/install/README.md) · [첫 사용](docs/quickstart.md) · [완성 예제](examples/README.md)

면접, 신규사업·프로젝트, 공공 프로그램 등 여러 분야의 평가기준을 설계·진단·시뮬레이션·개선하는 오픈소스 Agent Skill이다. 평가 시행 전의 기준 설계자를 위한 도구이며 실제 지원자·기업의 심사나 최종 선정을 수행하지 않는다.

**v0.3.0 Preview · MIT 라이선스 · 공개된 공식 문서 기반 설치 안내.** 7개 앱에 모두 가입하거나 직접 설치 시험을 마치는 것을 공개 조건으로 삼지 않는다. 각 가이드에 공식 출처·확인일과 직접 시험 미실행 상태를 표시한다. 설치 기록이 있는 것처럼 추정하지 않는다.

## 내 AI에서 시작하기

| 환경 | 가이드 |
|---|---|
| Claude Code | [설치](docs/install/claude-code.md) |
| Codex | [설치](docs/install/codex.md) |
| ChatGPT | [문서 첨부·데스크톱·플러그인 경로](docs/install/chatgpt.md) |
| Gemini CLI | [설치](docs/install/gemini-cli.md) |
| GitHub Copilot | [설치](docs/install/github-copilot.md) |
| Cursor | [설치](docs/install/cursor.md) |
| Windsurf / Devin Desktop | [현재·기존 경로](docs/install/windsurf.md) |

[설치용 ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.3.0/rubric-studio-v0.3.0.zip)을 풀고 가이드에 따라 `rubric-studio/` 폴더 전체를 배치한다. ChatGPT 웹의 문서 첨부는 대체 사용 경로이며 네이티브 설치나 등록된 플러그인이 아니다. 선정한 7개는 설치 중심 범위이며 세계 사용량 순위가 아니다.

## 첫 요청

```text
Rubric Studio로 가상의 신규사업 8주 유상 파일럿 평가기준을 설계해줘.
수요와 경제성은 근거의 뒷받침 수준, 실행은 준비도를 측정하도록 구분해줘.
기준일·버전·기간·단위와 적용 단계를 명시해줘.
평가표, rubric.json, 8차원 품질 보고서를 만들고 가상 시험을 제안해줘.
가정과 미승인 사항을 표시하고, 계산 도구가 없으면 not_run으로 남겨줘.
```

각 제품의 방법으로 Skill을 먼저 선택한다. JSON을 직접 작성하지 않아도 Agent가 초안을 만들 수 있다. 파일 생성이 불가능하면 같은 이름의 인라인 결과를 받고 저장되지 않았음을 확인한다.

## 제공 범위

정본은 [네 Markdown 문서](skills/rubric-studio/SKILL.md)다. 배포용 라이선스는 별도 포함한다. 내장 실행기·JSON Schema·서비스·DB·MCP 서버·사용 추적은 포함하지 않는다. ChatGPT·Cursor용 marketplace 플러그인도 현재 등록되어 있지 않다.

설계·진단·가상 시험·개선·내보내기를 지원하는 지침이며, 점수와 승인·최종 판단을 구별한다. unknown/conflicting/N/A와 부정적 관찰을 섞지 않는다. AI 탐색과 계산 관측으로 실제 타당성·공정성·성과 예측력을 입증했다고 표현하지 않는다.

[두 사례의 기존 72개 합성 시험](examples/README.md)은 원래 로컬 실험 기록이며 7개 앱 설치 시험이 아니다. 기대값은 인간 미승인 상태이고 실행 코드는 포함하지 않는다. [호환성 근거](docs/compatibility.md)를 별도로 확인한다.

## 오픈소스 사용과 기여

저장소의 원본 지침·문서·합성 예제는 [MIT 라이선스](LICENSE)로 제공한다. 재배포 시 라이선스 고지를 유지한다. 실제 자료를 공개 이슈에 올리지 말고 합성 재현 입력으로 [기여](CONTRIBUTING.md)한다. 본인이 이미 사용하는 앱의 사용 기록만 제보해도 된다.

로컬 Skill 설치와 AI 제공자의 데이터 처리 정책은 별개다. 도구 권한을 설치 과정에서 임의로 완화하지 않는다.

[변경 이력](CHANGELOG.md) · [공식 출처](docs/sources.md) · [문제 해결](docs/troubleshooting.md)
