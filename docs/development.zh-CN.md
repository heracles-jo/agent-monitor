# 开发指南

[English](development.md) | [한국어](development.ko.md) | [日本語](development.ja.md) | **简体中文**

```sh
npm test
npm run typecheck
npm run build
```

- `src/main/`：Electron 生命周期、IPC 桥接、文件系统监视
- `src/traces/`：各工具的适配器与规范化
- `src/graph/`：推导智能体关系和运行记录
- `src/shared/`：不依赖具体工具的公共类型
- `src/renderer/`：React Flow 看板、详情面板、trace 查看器、Zustand 状态
- `src/renderer/i18n/`：各语言的界面文案。以 `en.ts` 为准，缺少翻译时 `npm run typecheck` 会报错。

运行 `npm run dev` 时，渲染进程的改动会自动刷新；修改主进程或 preload 代码后，需要重新执行该命令。开发服务器优先使用 5173 端口，被占用时会换到下一个空闲端口，Electron 始终打开 Vite 实际绑定的端口（`scripts/dev.mjs`）。额外的参数会传给 Electron，例如 `npm run dev -- --inspect`。构建产物位于 `dist/` 和 `dist-electron/`。

Trace 的识别与规范化沿用了相邻项目 `jsonl-viewer` 的思路。Electron 桥接遵循[上下文隔离指南](https://www.electronjs.org/docs/latest/tutorial/context-isolation)。

## 内存限制

内存中只保留所选运行记录的 trace 正文。实时详情中，每个智能体最多保留最近 200 条规范化条目，单条最多显示 64 KiB。即使较早的条目不再显示，JSONL 的统计数据仍按所选文件的全部内容计算。

Hermes 数据库的统计直接取自会话中保存的计数器，消息则只查询所选各智能体最近的 200 行。原始 trace 文件不会被修改。过长且格式错误的行会被跳过，以免未写完的数据让缓冲区无限增长。

## 图标、截图与冒烟测试

应用图标位于 `build/`：`icon.png`（1024 px）用于窗口以及开发时的 macOS 程序坞，`icon.icns` 用于 macOS，`icon.ico` 用于 Windows。

`npm run screenshots` 会重新构建应用，并用虚构会话重新生成 `docs/images/` 中的 README 图片。

`npm run test:smoke` 会构建应用，并用临时生成的虚构会话运行 Electron 验收测试，检查运行记录的选择、实时出现的节点与连线、详情、完成状态以及运行记录切换。该测试需要桌面环境。

## 生产构建

```sh
npm run build
npm start
```

`npm run dev:web` 提供仅在浏览器中运行的演示；要发现本机的 trace，必须使用 Electron。

## 打包与发布

`npm run dist` 按照 `electron-builder.yml` 为当前平台生成安装包，输出到 `release/`（macOS 为 `.dmg`/`.zip`，Windows 为 NSIS `.exe`，Linux 为 `.AppImage`）。安装包没有正式签名，其中 macOS 版本做了 ad-hoc 签名，以便在 Apple Silicon 上打开。

推送 `v*` 标签会触发 `.github/workflows/release.yml`，在 macOS、Windows 和 Linux 上分别打包，并使用 `.github/release-notes.md` 的内容发布 GitHub Release。打标签前，请先更新 `package.json` 中的 `version`。
