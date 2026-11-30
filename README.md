[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/YE-LIGHT/dsh-branch-aside)](https://github.com/YE-LIGHT/dsh-branch-aside/releases)

# dsh-branch-aside

给 [DeepSeek Harness](https://github.com/deepseek-ai) 的每条已完成回答加一个「旁支追问」：从该轮分叉出一个独立会话，在**右侧边栏**打开。主对话保持在中间可继续输入，不被分支打断。

A DSH client plugin that opens a follow-up conversation in the right sidebar as a snapshot branch.

## 功能

- **从任意回答分叉**：悬停已完成的回答，点操作栏里的分栏图标。
- **右侧面板**：分支在右栏打开，不替换主对话。
- **自动标题**：`旁支 · 父标题`；在分支里发出第一个问题后，追加 ` · 问题摘要`。
- **旁支清单**：每个会话顶部都有入口；支持多选归档、取消归档、打开、从最后一轮新建。
- **归档**：归档分支并关闭对应标签；运行中的分支会被宿主拒绝，先停止再归档。
- **完整工具**：分支是普通 DSH 会话，可用全部工具。

## 安装

需要 DSH 0.2.x（desktop 或 web profile）。

1. 把本包放到一个固定目录。
2. 在 profile 的 `package.json` 里：
   - `dependencies` 加 `"dsh-branch-aside": "link:<本包路径>"`；
   - `dsh.profile.bundles` 加 `"dsh-branch-aside"`。
3. 确保 `node_modules/dsh-branch-aside` 指向本包（`link:` 依赖或 junction/symlink 均可）。
4. 重启 DSH（或刷新窗口）。

没有构建步骤：`client.js` 是纯 JavaScript。

## 使用

1. 悬停任意一条已完成回答，点复制按钮旁的分栏图标。
2. 分支在右侧边栏打开，可以继续提问、使用工具。
3. 分支自动命名为 `旁支 · 父标题`；首条新问题会追加为标题摘要。
4. 顶部「旁支」入口可以查看全部分支、批量归档/恢复，或从最后一轮新建。

## 限制

- 分支是**一次性快照**：主线之后的内容不会同步进来，分支的回答也不会自动回到主线。
- 要带回内容：复制到主输入框，或在主输入框用 `@` 引用该分支会话。
- 运行中的分支不能归档，先停止。
- 分支识别依赖标题前缀，手动改过名的分支可能不再出现在清单里。

## 工具

`cleanup-archived-branches.mjs` 用于在完全退出 DSH 后清理归档的测试分支：把会话目录移到 `~/.dsh/.trash-sessions/<时间戳>/`，并同步更新 `workspace.json`。

```bat
node cleanup-archived-branches.mjs              :: 只列清单（dry-run）
node cleanup-archived-branches.mjs --apply      :: 备份并移走
node cleanup-archived-branches.mjs --apply --parent-title "旧父标题"
```

`--parent-title` 只用于旧命名 `父会话名 (N)`；`旁支 · ...` 开头的分支默认就会匹配。

## 许可

MIT
