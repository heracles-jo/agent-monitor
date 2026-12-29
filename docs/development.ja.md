# 開発ガイド

[English](development.md) | [한국어](development.ko.md) | **日本語** | [简体中文](development.zh-CN.md)

```sh
npm test
npm run typecheck
npm run build
```

- `src/main/`: Electron のライフサイクル、IPC ブリッジ、ファイルシステムの監視
- `src/traces/`: ツールごとのアダプターと正規化
- `src/graph/`: エージェントの関係と実行単位の導出
- `src/shared/`: 特定のツールに依存しない共通の型
- `src/renderer/`: React Flow のダッシュボード、詳細パネル、トレースビューアー、Zustand の状態
- `src/renderer/i18n/`: 言語ごとの画面の文言。`en.ts` が基準になるため、翻訳が抜けていると `npm run typecheck` でエラーになります。

`npm run dev` の実行中は、レンダラーの変更がすぐに反映されます。メインプロセスや preload のコードを変更したときは、コマンドを再実行してください。開発サーバーはまずポート 5173 を使い、使用中なら次の空きポートに移ります。Electron は常に Vite が実際に確保したポートを開きます（`scripts/dev.mjs`）。`npm run dev -- --inspect` のように追加した引数は Electron に渡されます。ビルドの出力先は `dist/` と `dist-electron/` です。

トレースの判別と正規化は、関連プロジェクト `jsonl-viewer` の考え方に沿っています。Electron のブリッジは[コンテキスト分離のガイド](https://www.electronjs.org/docs/latest/tutorial/context-isolation)に従っています。

## メモリ使用量の制限

トレース本文は、選択した実行履歴の分だけをメモリに置きます。リアルタイムの詳細表示に残るのは、エージェントごとに正規化済みの最新 200 件までで、1 件あたりの表示は 64 KiB までです。古い項目が表示から外れても、JSONL の統計は選択したファイル全体から集計します。

Hermes データベースの統計には、セッションに保存されているカウンターを使います。メッセージは、選択したエージェントごとに最新 200 行だけを取得します。元のトレースファイルは変更しません。書きかけのデータでバッファが際限なく膨らまないよう、長すぎて形式の崩れた行は読み飛ばします。

## アイコン、スクリーンショット、スモークテスト

アプリのアイコンは `build/` にあります。`icon.png`（1024px）はウィンドウと開発中の macOS Dock に、`icon.icns` は macOS に、`icon.ico` は Windows に使います。

`npm run screenshots` はアプリをビルドし直し、架空のセッションから `docs/images/` の README 用画像を作り直します。

`npm run test:smoke` はアプリをビルドし、一時的に作った架空のセッションで Electron の受け入れテストを実行します。実行履歴の選択、リアルタイムに現れるノードと線、詳細表示、完了の処理、実行履歴の切り替えを検証します。実行にはデスクトップ環境が必要です。

## 本番ビルド

```sh
npm run build
npm start
```

`npm run dev:web` はブラウザだけで動くデモです。手元のトレースを検出するには Electron で起動する必要があります。

## パッケージングとリリース

`npm run dist` は `electron-builder.yml` に従い、実行中の OS 向けのインストーラーを `release/` に作成します（macOS は `.dmg`/`.zip`、Windows は NSIS の `.exe`、Linux は `.AppImage`）。ビルドには正式な署名がありません。ただし macOS 版は、Apple Silicon で開けるようアドホック署名をしています。

`v*` タグをプッシュすると `.github/workflows/release.yml` が動きます。macOS、Windows、Linux の各ランナーでパッケージを作成し、`.github/release-notes.md` の内容で GitHub リリースを公開します。タグを付ける前に、`package.json` の `version` を上げてください。
