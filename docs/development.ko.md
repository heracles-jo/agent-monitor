# 개발 가이드

[English](development.md) | **한국어** | [日本語](development.ja.md) | [简体中文](development.zh-CN.md)

```sh
npm test
npm run typecheck
npm run build
```

- `src/main/`: Electron 생명주기, IPC 브리지, 파일 시스템 모니터
- `src/traces/`: 도구별 어댑터와 정규화
- `src/graph/`: 에이전트 관계와 실행 단위 도출
- `src/shared/`: 특정 도구에 종속되지 않는 공용 타입
- `src/renderer/`: React Flow 대시보드, 상세 패널, 트레이스 뷰어, Zustand 상태
- `src/renderer/i18n/`: 언어별 화면 문구. `en.ts`가 기준이라 번역이 빠지면 `npm run typecheck`에서 걸립니다.

`npm run dev`를 실행하는 동안 렌더러 코드를 고치면 바로 반영됩니다. 메인 프로세스나 preload 코드를 고쳤다면 명령을 다시 실행해야 합니다. 개발 서버는 5173번 포트를 먼저 쓰고, 이미 사용 중이면 비어 있는 다음 포트로 넘어갑니다. Electron은 항상 Vite가 실제로 잡은 포트를 엽니다(`scripts/dev.mjs`). `npm run dev -- --inspect`처럼 뒤에 붙인 인자는 Electron으로 전달됩니다. 빌드 결과물은 `dist/`와 `dist-electron/`에 생깁니다.

트레이스 감지와 정규화는 이웃 프로젝트인 `jsonl-viewer`의 개념을 따릅니다. Electron 브리지는 [컨텍스트 격리 가이드](https://www.electronjs.org/docs/latest/tutorial/context-isolation)를 따릅니다.

## 메모리 사용 제한

트레이스 본문은 선택한 실행 기록의 것만 메모리에 올립니다. 실시간 상세 화면에는 에이전트마다 정규화된 최근 항목 200개까지만 남고, 항목 하나는 최대 64 KiB까지 표시합니다. 오래된 항목이 화면에서 빠지더라도 JSONL 통계는 선택한 파일 전체를 기준으로 집계합니다.

Hermes 데이터베이스의 통계는 세션에 저장된 카운터를 그대로 쓰며, 메시지는 선택한 에이전트마다 최근 200행만 조회합니다. 원본 트레이스 파일은 건드리지 않습니다. 쓰다 만 데이터 때문에 버퍼가 끝없이 커지지 않도록, 지나치게 길고 형식이 깨진 줄은 건너뜁니다.

## 아이콘, 스크린샷, 스모크 테스트

앱 아이콘은 `build/`에 있습니다. `icon.png`(1024px)는 창과 개발 중 macOS Dock에, `icon.icns`는 macOS에, `icon.ico`는 Windows에 쓰입니다.

`npm run screenshots`는 앱을 다시 빌드한 뒤, 가상의 세션으로 `docs/images/`의 README 이미지를 새로 만듭니다.

`npm run test:smoke`는 앱을 빌드하고 임시로 만든 가상 세션으로 Electron 인수 테스트를 돌립니다. 실행 기록 선택, 실시간으로 나타나는 노드와 연결선, 상세 정보, 완료 처리, 실행 기록 전환을 확인하며, 데스크톱 환경이 있어야 실행됩니다.

## 프로덕션 빌드

```sh
npm run build
npm start
```

`npm run dev:web`은 브라우저에서만 돌아가는 데모입니다. 내 컴퓨터의 트레이스를 찾으려면 Electron으로 실행해야 합니다.

## 패키징과 릴리스

`npm run dist`는 `electron-builder.yml` 설정에 따라 현재 운영체제용 설치 파일을 `release/`에 만듭니다(macOS `.dmg`/`.zip`, Windows NSIS `.exe`, Linux `.AppImage`). 빌드에는 정식 서명이 없습니다. 다만 macOS 빌드는 Apple Silicon에서 열 수 있도록 ad-hoc 서명을 합니다.

`v*` 태그를 푸시하면 `.github/workflows/release.yml`이 실행됩니다. macOS, Windows, Linux 러너에서 각각 패키징한 뒤 `.github/release-notes.md` 내용으로 GitHub 릴리스를 게시합니다. 태그를 만들기 전에 `package.json`의 `version`을 먼저 올리세요.
