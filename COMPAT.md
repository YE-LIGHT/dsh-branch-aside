# 兼容性

插件依赖的是 DSH 客户端契约（slot key、service 方法、slot props）。DSH 更新很快，所以这里记录一次跨版本检查，并提供一个可复跑的脚本。

## 结论（2026-12-01）

| DSH 版本 | 静态契约检查 | 说明 |
|---|---|---|
| `0.2.1-rc.5` | PASS（renderer PARTIAL） | 该版本未发布 `lib/client.js.map`，`shell.overlay` 无法静态确认；其余全部命中 |
| `0.2.2-rc.1` | PASS（renderer PARTIAL） | 同上 |
| `0.2.2-rc.3` | **PASS** | 当前安装/实测版本，全部契约命中 |
| `0.2.2-rc.5` | **PASS** | 全部契约命中 |
| `0.2.3-alpha.3` | **PASS** | 全部契约命中 |

- **运行时交互测试**：只在 `0.2.2-rc.3`（desktop）做过完整测试，见 [TEST-REPORT.md](TEST-REPORT.md)。
- 没有做多版本运行时冒烟：本机只安装了 `0.2.2-rc.3`，其他版本只做静态契约比对。
- `0.3.x` 尚未发布/未测。

## 检查项

| 契约 | 依赖包 | 检查的符号 |
|---|---|---|
| 回答操作栏 slot | `@deepseek-ai/dsh-client-ui-chat` | `conversation.chat.assistant-actions`、`useChat`、`atSeq` |
| 会话/内容 slot | `@deepseek-ai/dsh-client-ui-conversation` | `conversation.content`、`conversation.session`、`conversation.session.header.actions` |
| 右栏 tab 与资源 | `@deepseek-ai/dsh-client-ui-sidebar-right` | `sidebar.right.pane.tab`、`openResource`、`close`、`tabsIn`、`useTabInfo` |
| 会话头/归档 | `@deepseek-ai/dsh-client-ui-workspace` | `archiveSession`、`unarchiveSession`、`useWorkspaces` |
| 全局浮层 slot | `@deepseek-ai/dsh-client-ui-renderer` | `shell.overlay` |
| 资源服务 | `@deepseek-ai/dsh-client-resources` | `useResource`、`register` |
| fork 切点 | `@deepseek-ai/dsh-api-session-controller` | `atSeq`、`fork` |

## 复跑

```bash
node tools/compat-check.mjs
# 或指定版本
node tools/compat-check.mjs 0.2.2-rc.5 0.2.3-alpha.3
```

脚本通过 jsDelivr 拉取各版本包的 sourcemap / client.js / README，检查上表符号；有 sourcemap 时以原始源码为准，没有时回退到 README 并标记 `PARTIAL`（表示无法静态确认，不等于不兼容）。

## 已知风险

- `PARTIAL` 只说明旧版本的 sourcemap 缺失，slot key 无法从发布物里直接确认；实际兼容性需要运行时验证。
- 插件还依赖 `ctx.sessions` 的 `fork/using/retain` 与 `ctx.slots` 的 `inject/register` 等核心客户端服务；这些没有独立包可对比，只能靠运行时冒烟。
- 如果 DSH 改动 slot key、slot props 或 service 方法名，插件会在加载/交互时报错；升级 DSH 后建议先跑一次 `compat-check`，再做一次真实分叉/归档冒烟。
