# 会话发现与隐私

[English](discovery-and-privacy.md) | [한국어](discovery-and-privacy.ko.md) | [日本語](discovery-and-privacy.ja.md) | **简体中文**

启动时，应用只读取会话文件开头的有限内容来列出运行记录，不会解析全部 trace 正文。选中一条运行记录后，才会加载其中的主智能体和子智能体；切换到其他记录时，之前解析的内容会被释放。

默认读取位置：

| 工具 | 位置 |
| --- | --- |
| Codex | `$CODEX_HOME/sessions` 或 `~/.codex/sessions` |
| Claude Code | `$CLAUDE_CONFIG_DIR/projects` 或 `~/.claude/projects` |
| Pi | `$PI_CODING_AGENT_DIR/sessions` 或 `~/.pi/agent/sessions` |
| Hermes | `$HERMES_HOME`（默认为 `~/.hermes`）下的 `state.db`、`session-exports/traces` 和 `sessions` |

Hermes 数据库以只读方式打开。列出会话时只读取元数据，消息正文只在选中对应运行记录后才会查询。如果导出文件与数据库中存在相同的会话 ID，以数据库为准。

关系图中的派生连线来自 Claude 的嵌套子智能体文件，以及明确标记为子智能体的 Hermes 会话。Pi 的消息树关联和 Hermes 压缩上下文后延续的会话，不会被当作派生出的智能体。

无需手动选择文件。应用不会上传任何 trace，也不会执行其中的内容。渲染进程无法访问 Node，只能通过一个隔离的精简 IPC 桥接，获取已发现智能体的快照和规范化后的 trace 条目。

如需使用测试目录或其他位置的 JSONL trace，可以这样启动。设置后，包括 Hermes 数据库在内的所有默认位置都会停用。

```sh
AGENT_MONITOR_TRACE_ROOT=/absolute/path/to/sessions npm run dev
```

将 `AGENT_MONITOR_IDLE_MS` 设为正数（单位：毫秒），可以调整判定为不活跃的时长。一段时间没有活动只会标记为空闲，不会视为已结束。只有工具明确记录了相应事件，才会显示完成或出错。对话轮次恢复后，智能体可能重新变为活跃状态。

Trace 文件、导出的会话、本地数据库、凭据、本地智能体配置、构建产物和测试产物都已通过 `.gitignore` 排除。测试使用在临时目录中生成的虚构会话，仓库中不包含真实的 trace。
