# Agent Monitor

[English](README.md) | [한국어](README.ko.md) | **日本語** | [简体中文](README.zh-CN.md)

コーディングエージェントの動きをひと目で把握できるデスクトップダッシュボードです。**Codex、Claude Code、Pi、Hermes** に対応し、どのエージェントがどのエージェントを起動したか、それぞれ何をしたか、コストはおよそいくらかを確認できます。手元のマシンにあるセッションファイルを読み取るだけで、外部に送信することはありません。

![エージェントグラフ](docs/images/agent-graph.png)

## ダウンロード

macOS、Windows、Linux 向けの最新版は [Releases](https://github.com/donvito/agent-monitor/releases) からダウンロードできます。まだコード署名をしていないため、初回起動時に OS の警告が出ることがあります。開き方はリリースノートをご覧ください。

## ソースから実行する

**Node.js 22.12 以降**と npm が必要です。

```sh
git clone https://github.com/donvito/agent-monitor.git
cd agent-monitor
npm install
npm run dev
```

サイドバーで実行履歴を選ぶと、そのエージェントが表示されます。エージェントをクリックするとトレースを確認でき、ノード上のアイコンをクリックするとタブで開きます。トークンの内訳を詳しく見たいときは、合計の横にある **Details** をクリックしてください。

セッションは、デフォルトで次の場所から読み込みます。

| ツール | 場所 |
| --- | --- |
| Codex | `$CODEX_HOME/sessions` または `~/.codex/sessions` |
| Claude Code | `$CLAUDE_CONFIG_DIR/projects` または `~/.claude/projects` |
| Pi | `$PI_CODING_AGENT_DIR/sessions` または `~/.pi/agent/sessions` |
| Hermes | `$HERMES_HOME`（デフォルトは `~/.hermes`）内の `state.db`、`session-exports/traces`、`sessions` |

## トレースを読む

エージェントをタブで開くと、会話の流れに沿ってツール呼び出しとその結果を読めます。親エージェントやサブエージェントにもそのまま移動できます。

![トレース画面](docs/images/trace-view.png)

## トークン使用量

エージェントごとのトークン数、API 料金に換算した場合の目安、使用量の推移を確認できます。

![トークン使用量とコスト](docs/images/token-usage.png)

**By model** に切り替えると、モデル別に集計されます。

![モデル別のトークン使用量とコスト](docs/images/token-usage-by-model.png)

*スクリーンショットのセッションは、デモ用に作成した架空のデータです。*

## 関連ドキュメント

以下のドキュメントは英語です。

- [ダッシュボードの使い方](docs/usage.md)
- [セッションの検出、設定、プライバシー](docs/discovery-and-privacy.md)
- [開発と本番ビルド](docs/development.md)
- [コストの算出方法](docs/token-pricing.md)
- [製品仕様](SPEC.md)
