# 세션 탐색과 개인정보 보호

[English](discovery-and-privacy.md) | **한국어** | [日本語](discovery-and-privacy.ja.md) | [简体中文](discovery-and-privacy.zh-CN.md)

앱을 켜면 세션 파일의 앞부분만 제한된 크기로 읽어 실행 기록 목록을 만듭니다. 이때 트레이스 본문을 전부 읽지는 않습니다. 실행 기록을 선택하면 그제야 메인 에이전트와 서브에이전트를 불러오고, 다른 기록으로 넘어가면 이전에 읽어 둔 내용은 메모리에서 비웁니다.

기본 탐색 위치는 다음과 같습니다.

| 도구 | 위치 |
| --- | --- |
| Codex | `$CODEX_HOME/sessions` 또는 `~/.codex/sessions` |
| Claude Code | `$CLAUDE_CONFIG_DIR/projects` 또는 `~/.claude/projects` |
| Pi | `$PI_CODING_AGENT_DIR/sessions` 또는 `~/.pi/agent/sessions` |
| Hermes | `$HERMES_HOME`(기본값 `~/.hermes`) 아래의 `state.db`, `session-exports/traces`, `sessions` |

Hermes 데이터베이스는 읽기 전용으로 엽니다. 목록을 만들 때는 세션 메타데이터만 읽고, 메시지 본문은 선택한 실행 기록에 대해서만 조회합니다. 내보낸 파일과 데이터베이스에 같은 세션 ID가 있으면 데이터베이스 쪽을 우선합니다.

그래프에서 에이전트를 잇는 선은 Claude의 중첩된 서브에이전트 파일과, 서브에이전트로 명시된 Hermes 세션에만 생깁니다. Pi의 메시지 트리 연결이나 Hermes가 대화를 압축하고 이어 간 세션은 새로 띄운 에이전트로 보지 않습니다.

파일을 직접 고를 필요는 없습니다. 트레이스는 어디에도 업로드하지 않으며, 그 안의 내용을 실행하지도 않습니다. 화면을 그리는 렌더러는 Node에 접근할 수 없고, 격리된 최소한의 IPC 브리지를 통해 탐색된 에이전트의 스냅샷과 정규화된 트레이스 항목만 받습니다.

테스트용 폴더나 다른 위치의 JSONL 트레이스를 쓰려면 아래처럼 실행하세요. 이렇게 하면 Hermes 데이터베이스를 포함한 기본 위치는 모두 무시합니다.

```sh
AGENT_MONITOR_TRACE_ROOT=/absolute/path/to/sessions npm run dev
```

에이전트를 비활성으로 판단하는 시간은 `AGENT_MONITOR_IDLE_MS`에 밀리초 단위의 양수를 넣어 바꿀 수 있습니다. 한동안 활동이 없으면 유휴 상태로 표시할 뿐, 끝난 것으로 처리하지 않습니다. 완료나 오류는 해당 도구가 그런 이벤트를 명확히 남겼을 때만 표시합니다. 작업이 재개되면 다시 활성 상태로 돌아올 수 있습니다.

트레이스 파일, 내보낸 세션, 로컬 데이터베이스, 인증 정보, 로컬 에이전트 설정, 빌드 결과물, 테스트 산출물은 `.gitignore`로 제외합니다. 테스트는 임시 폴더에 가상의 세션을 만들어 사용하므로, 저장소에 실제 트레이스는 들어 있지 않습니다.
