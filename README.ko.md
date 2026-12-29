# Agent Monitor

[English](README.md) | **한국어** | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

코딩 에이전트가 무슨 일을 하고 있는지 한눈에 볼 수 있는 데스크톱 대시보드입니다. **Codex, Claude Code, Pi, Hermes**를 지원하며, 어떤 에이전트가 어떤 에이전트를 띄웠는지, 각각 무슨 작업을 했는지, 비용은 대략 얼마인지 보여줍니다. 내 컴퓨터에 이미 저장된 세션 파일을 읽기만 할 뿐, 외부로 전송하지 않습니다.

![에이전트 그래프](docs/images/agent-graph.png)

## 다운로드

macOS, Windows, Linux용 최신 버전은 [Releases](https://github.com/donvito/agent-monitor/releases)에서 받을 수 있습니다. 아직 코드 서명이 되어 있지 않아 처음 실행할 때 보안 경고가 뜰 수 있습니다. 여는 방법은 릴리스 노트에 적어 두었습니다.

## 소스에서 실행하기

**Node.js 22.12 이상**과 npm이 필요합니다.

```sh
git clone https://github.com/donvito/agent-monitor.git
cd agent-monitor
npm install
npm run dev
```

사이드바에서 실행 기록을 고르면 해당 에이전트들이 나타납니다. 에이전트를 클릭하면 트레이스를 볼 수 있고, 노드에 있는 아이콘을 누르면 탭으로 열립니다. 토큰 사용량을 자세히 보려면 합계 옆의 **Details**를 누르세요.

세션은 기본적으로 다음 위치에서 찾습니다.

| 도구 | 위치 |
| --- | --- |
| Codex | `$CODEX_HOME/sessions` 또는 `~/.codex/sessions` |
| Claude Code | `$CLAUDE_CONFIG_DIR/projects` 또는 `~/.claude/projects` |
| Pi | `$PI_CODING_AGENT_DIR/sessions` 또는 `~/.pi/agent/sessions` |
| Hermes | `$HERMES_HOME`(기본값 `~/.hermes`) 아래의 `state.db`, `session-exports/traces`, `sessions` |

## 트레이스 보기

에이전트를 탭으로 열면 대화 내용과 도구 호출, 실행 결과를 이어서 읽을 수 있습니다. 상위 에이전트나 서브에이전트로도 바로 넘어갈 수 있습니다.

![트레이스 화면](docs/images/trace-view.png)

## 토큰 사용량

에이전트마다 토큰을 얼마나 썼는지, API 요금으로 치면 얼마인지, 시간에 따라 사용량이 어떻게 변했는지 확인할 수 있습니다.

![토큰 사용량과 비용](docs/images/token-usage.png)

**By model**을 누르면 모델별로 묶어서 보여줍니다.

![모델별 토큰 사용량과 비용](docs/images/token-usage-by-model.png)

*스크린샷에 나온 세션은 데모용으로 만든 가상 데이터입니다.*

## 더 알아보기

아래 문서는 영어로 되어 있습니다.

- [대시보드 사용법](docs/usage.md)
- [세션 탐색, 설정, 개인정보 보호](docs/discovery-and-privacy.md)
- [개발 및 프로덕션 빌드](docs/development.md)
- [비용 추정 방식](docs/token-pricing.md)
- [제품 명세](SPEC.md)
