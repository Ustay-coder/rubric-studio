# 공식 출처와 조사 한계

확인일: 2026-11-30. 플랫폼별 설치법은 공급자의 공식 문서와 GitHub CLI 공식 매뉴얼을 근거로 작성했다. 직접 인용 대신 제품별 경로·기능·제약을 요약했으며 최종 사용 절차는 Rubric Studio에 맞게 제안했다. 조사와 실제 설치 시험은 별개다.

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Code: Extend Claude with skills](https://code.claude.com/docs/en/skills.md)
- [OpenAI: Build skills](https://learn.chatgpt.com/docs/build-skills)
- [OpenAI: Package your plugin](https://developers.openai.com/plugins/build/plugins)
- [OpenAI: Install and use plugins](https://learn.chatgpt.com/docs/plugins)
- [OpenAI: Import and sync plugins from GitHub](https://learn.chatgpt.com/docs/enterprise/plugin-management)
- [OpenAI: Build plugins in ChatGPT](https://learn.chatgpt.com/docs/build-plugins)
- [Google: Gemini CLI Agent Skills](https://geminicli.com/docs/cli/skills/)
- [GitHub: Agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [GitHub: Adding agent skills for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)
- [GitHub CLI: gh skill install](https://cli.github.com/manual/gh_skill_install)
- [GitHub: Managing skills with GitHub CLI](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)
- [Cursor: Agent Skills](https://cursor.com/docs/skills)
- [Cognition: Devin Local Customizations](https://docs.devin.ai/desktop/devin-local/customizations)
- [GitHub: Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)
- [Stack Overflow Developer Survey 2026: AI](https://survey.stackoverflow.co/2026/ai)

## 조사에서 확인한 변경점

- OpenAI: standalone Skill, 설치용 플러그인, 공개 디렉토리·워크스페이스 가져오기는 서로 다른 경로다. 최신 공식 문서 기준으로 구별했다.
- Cursor: 네이티브 폴더 발견과 GitHub UI 플러그인 가져오기를 구별했다.
- GitHub CLI: gh skill은 공식 기능이지만 public preview 안내가 있으므로 보조 설치 경로로 둔다.
- Windsurf: 예전 공식 Skill URL은 현재 Devin Desktop / Devin Local Customizations로 리디렉션되었다. 이전 문서의 오래된 개인 경로를 현재 기본값으로 재사용하지 않았다. 최초 웹 수집이 실패해 브라우저로 리디렉션을 확인한 다음 최종 공식 페이지 본문을 읽었다.
- 7개 선정은 사용자가 고른 설치 중심 범위다. 이 조사는 비교 가능한 글로벌 1~7위 사용량을 입증하지 않는다.

이 배포는 공식 문서 근거의 안내이며 직접 7개 앱 시험을 요구하지 않는다.

앱이 업데이트되면 설치 메뉴·경로·계정 제한이 바뀔 수 있다. 공개 시점과 각 릴리스에서 문서 확인일 및 실제 실행 기록을 갱신한다. 모든 계정 플랜·기업 정책·OS 조합은 이번에 조사하거나 시험한 것이 아니다. 이미 사용하는 앱의 공개 가능한 합성 관측 기록은 선택적으로 기여할 수 있다.
