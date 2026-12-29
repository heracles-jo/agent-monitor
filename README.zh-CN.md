# Agent Monitor

[English](README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | **简体中文**

一款桌面端看板，让你随时了解编程智能体在做什么。支持 **Codex、Claude Code、Pi 和 Hermes**，可以查看智能体之间的派生关系、各自做了哪些事，以及大概花了多少钱。它只读取本机已有的会话文件，不会上传任何内容。

![智能体关系图](docs/images/agent-graph.png)

## 下载

前往 [Releases](https://github.com/donvito/agent-monitor/releases) 下载 macOS、Windows 或 Linux 的最新版本。安装包暂未做代码签名，首次打开时系统可能会弹出安全提示，处理方法见发布说明。

## 从源码运行

需要 **Node.js 22.12 或更高版本**以及 npm。

```sh
git clone https://github.com/donvito/agent-monitor.git
cd agent-monitor
npm install
npm run dev
```

在侧边栏选择一条运行记录，即可加载其中的智能体。点击智能体可以查看它的 trace，点击节点上的图标则会在标签页中打开。想看完整的 token 明细，点击总数旁边的 **Details**。

默认从以下位置读取会话：

| 工具 | 位置 |
| --- | --- |
| Codex | `$CODEX_HOME/sessions` 或 `~/.codex/sessions` |
| Claude Code | `$CLAUDE_CONFIG_DIR/projects` 或 `~/.claude/projects` |
| Pi | `$PI_CODING_AGENT_DIR/sessions` 或 `~/.pi/agent/sessions` |
| Hermes | `$HERMES_HOME`（默认为 `~/.hermes`）下的 `state.db`、`session-exports/traces` 和 `sessions` |

## 查看 trace

在标签页中打开智能体，就能顺着对话查看工具调用及其结果，也可以直接跳转到它的父智能体或子智能体。

![Trace 界面](docs/images/trace-view.png)

## Token 用量

查看每个智能体用了多少 token、按 API 价格折算大约多少钱，以及用量随时间的变化。

![Token 用量与费用](docs/images/token-usage.png)

切换到 **By model**，可以按模型汇总。

![各模型的 token 用量与费用](docs/images/token-usage-by-model.png)

*截图中的会话均为虚构的演示数据。*

## 更多文档

- [看板使用说明](docs/usage.zh-CN.md)
- [会话发现、配置与隐私](docs/discovery-and-privacy.zh-CN.md)
- [开发与生产构建](docs/development.zh-CN.md)
- [费用估算方式](docs/token-pricing.zh-CN.md)
- [产品规格](SPEC.md)（英文）
