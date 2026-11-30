# dsh-branch-aside 测试记录

- 时间：2026-11-30 21:3x（Asia/Shanghai）
- 环境：DSH 0.2.2-rc.3，desktop profile，客户端 rev `b4ce3f1d8ffb`
- 插件：`dsh-branch-aside`（link 到工作区目录）

## 自动化通过

| 项 | 结果 | 证据 |
|---|---|---|
| profile 依赖 / bundles / node_modules 三处一致 | PASS | `link:<workspace>\dsh-branch-aside`；bundles 含该包；junction 存在 |
| Host loader 行 active | PASS | `include:branch-aside` fiberPhase=active |
| `/plugins/events` boot graph 含插件 | PASS | entry id `dsh-branch-aside`，rev `b4ce3f1d8ffb` |
| 客户端 bundle 可取且含新功能 | PASS | 200，36827 B；含 `createBranchListOverlay`/`dsba-panel`/`createBranchNamer`；不含 `dsba.debug`/`autoRan` |
| 控制台加载日志 | PASS | `client apply` / `sidebar chat registered` / `actions registered` |
| fork 切割边界 | PASS | 4 个分支：inherited-1 均为 `turn/end`，与父会话同 seq 的 type/time 一致；其后 `session/end-seed` 带 `inherited:true` |
| fork 后标题 | PASS | `旁支 · <父会话标题>`；首问后追加 ` · 你好` / ` · 你好呀` |
| 候选匹配（标题前缀） | PASS | 单元测试 7/7：`旁支 · 父标题`、`旁支 · 父标题 · 摘要`、`父标题 (N)` 命中；近似前缀/其他标题不命中 |
| 顶栏计数 | PASS | 页面实际显示「旁支 16」（含已归档；修复前对话过的分支会漏计） |
| 归档落盘 | PASS | `$DSH_HOME/storages/workspace.json` 的 `archivedSessionIds` 含测试分支 |
| 无调试残留 | PASS | bundle 无 `dsba.debug`/`autoRan`；代码无自测逻辑 |

## 待人工确认

1. 「旁支 N」弹窗：分组、勾选、归档选中、取消归档、行内打开、Esc/遮罩关闭。
2. 分支面板「归档」按钮：归档并关标签；可恢复。
3. 运行中的分支归档：应被宿主拒绝并显示失败提示。
4. 刷新页面后：右栏标签恢复、动作按钮重新注册。
5. 窄窗口 / 浅色深色主题下弹窗与面板不溢出。

## 交互测试（2026-11-30 晚，实测）

| 项 | 结果 | 证据 |
|---|---|---|
| 榜单弹窗打开/分组/行状态 | PASS | 显示「来源：父标题」，活跃行「打开」、归档行「已归档/取消归档」 |
| 多选 + 归档选中 | PASS | 勾选后「归档选中 (1)」，执行后行变已归档并提示「已归档 1 个」 |
| 取消归档 | PASS | 该行恢复为活跃态（打开） |
| Esc 关闭 | PASS | 弹窗关闭 |
| 清单内「打开」 | PASS | 右栏打开对应旁支标签并渲染对话 |
| 清单内「新建旁支」 | PASS（修 bug 后） | 创建新分支并打开面板；此前 overlay 内局部 `openBranch` 遮蔽外层函数，导致把 ctx 当 childSessionId、打开 `[object Object]` 空白标签，已改名 `openExisting` 修复 |
| 面板「归档」 | PASS | 标签关闭，子会话在 `workspace.json` 中 archived=true，主会话不受影响 |
| 运行中归档 | PASS | 横幅显示「归档失败：分支可能仍在运行，先停止再归档」，标签保留 |
| 多选归档 | PASS | 取消归档两条→同时勾选→「归档选中 (2)」，两行变已归档并提示「已归档 2 个」 |
| 窄窗口浮层 | PASS | 窗口缩到 980px 宽，浮层宽度收敛、位置夹在窗口内，底部「新建旁支/归档选中」可见 |
| 归档行「打开」 | N/A | 归档行只显示「取消归档」，没有「打开」入口；归档会话打开即只读已由侧栏灰色行验证 |

仍待人工/后续：刷新页面后的标签恢复、窄窗口与深色主题下的弹窗/面板观感。

## 已知限制

- 分支是快照：主线之后/分支之后互不可见。
- 归档需先停止运行中的分支。
- 标题摘要取首条新用户消息前 16 字，不改写已有父标题。
- 分支清单按标题前缀识别旁支；手动改过名的分支可能不再被识别。

