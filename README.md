# Agent Monitor

**English** | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

See what your coding agents are doing. Agent Monitor is a desktop dashboard for **Codex, Claude Code, Pi, and Hermes** that shows which agents spawned which, what each one did, and roughly what it cost. It reads the session files already on your machine and never uploads them.

![Agent graph](docs/images/agent-graph.png)

## Download

Grab the latest build for macOS, Windows, or Linux from [Releases](https://github.com/donvito/agent-monitor/releases). The builds aren't code-signed yet, so your OS may warn you the first time you open the app. The release notes explain how to get past that.

## Run from source

You'll need **Node.js 22.12+** and npm.

```sh
git clone https://github.com/donvito/agent-monitor.git
cd agent-monitor
npm install
npm run dev
```

Pick a run in the sidebar to load its agents. Click an agent to see its trace, or click the icon on its node to open the trace in a tab. For the full token breakdown, click **Details** next to the totals.

By default, Agent Monitor looks for sessions in these places:

| Provider | Location |
| --- | --- |
| Codex | `$CODEX_HOME/sessions` or `~/.codex/sessions` |
| Claude Code | `$CLAUDE_CONFIG_DIR/projects` or `~/.claude/projects` |
| Pi | `$PI_CODING_AGENT_DIR/sessions` or `~/.pi/agent/sessions` |
| Hermes | `state.db`, `session-exports/traces`, and `sessions` in `$HERMES_HOME` (default: `~/.hermes`) |

## Trace view

Open an agent in a tab to read its conversation alongside its tool calls and their results. You can jump to its parent or subagents from there.

![Trace view](docs/images/trace-view.png)

## Token breakdown

See how many tokens each agent used, what that would cost at API prices, and how usage changed over time.

![Token usage and cost breakdown](docs/images/token-usage.png)

Switch to **By model** to group the same numbers by model.

![Token usage and cost by model](docs/images/token-usage-by-model.png)

*The sessions in these screenshots are made-up demo data.*

## More

- [Using the dashboard](docs/usage.md)
- [Session discovery, configuration, and privacy](docs/discovery-and-privacy.md)
- [Development and production builds](docs/development.md)
- [How costs are estimated](docs/token-pricing.md)
- [Product spec](SPEC.md)
