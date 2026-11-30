<div align="center">

<img src="icon.png" width="96" height="96" alt="dsh-branch-aside 图标">

# dsh-branch-aside

**旁支追问 —— 让每一次分叉都不打断主线**

给 DeepSeek Harness 的每条已完成回答加一个「旁支」动作：
从该轮分叉出一个独立会话，在 **右侧边栏** 打开。
主对话保持在中间继续输入，分支随时来去，互不干扰。

[![Release](https://img.shields.io/github/v/release/YE-LIGHT/dsh-branch-aside?style=flat-square&label=%E7%89%88%E6%9C%AC&labelColor=1b3a5c&color=7fc4ff)](https://github.com/YE-LIGHT/dsh-branch-aside/releases)
[![License](https://img.shields.io/github/license/YE-LIGHT/dsh-branch-aside?style=flat-square&label=%E8%AE%B8%E5%8F%AF&labelColor=1b3a5c&color=7fc4ff)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.x-7fc4ff?style=flat-square&labelColor=1b3a5c)](#-安装)
[![Build](https://img.shields.io/badge/%E6%9E%84%E5%BB%BA-%E6%97%A0%E9%9C%80-7fc4ff?style=flat-square&labelColor=1b3a5c)](#-安装)

</div>

---

## 📸 界面预览

<div align="center">

<img src="docs/branch-panel.png" alt="主对话在中间继续，旁支在右侧边栏打开">

**主对话继续推进，旁支在右侧边栏独立进行**

<br>

<img src="docs/branch-list.png" alt="旁支清单弹层" width="800">

**旁支清单：打开、多选归档、恢复、从最后一轮新建**

</div>

## ✨ 功能一览

| | |
|---|---|
| 🌿 **从任意回答分叉** | 悬停已完成的回答，点操作栏里的分栏图标即可 |
| 🗂️ **右侧面板** | 分支在右栏打开，不替换、不打断主对话 |
| 🏷️ **自动标题** | `旁支 · 父标题`，首条提问后再追加 `· 问题摘要` |
| 📋 **旁支清单** | 每个会话顶部都有入口：多选归档、恢复、打开、从最后一轮新建 |
| 🗃️ **一键归档** | 归档分支并关闭对应标签；运行中的分支会被宿主拒绝，先停止再归档 |
| 🛠️ **完整工具链** | 分支就是一个普通 DSH 会话，全部工具照常可用 |

## 📦 安装

需要 **DSH 0.2.x**（desktop 或 web profile 均可）。

1. 把本包放到一个固定目录。
2. 在 profile 的 `package.json` 里：
   - `dependencies` 加 `"dsh-branch-aside": "link:<本包路径>"`；
   - `dsh.profile.bundles` 加 `"dsh-branch-aside"`。
3. 确保 `node_modules/dsh-branch-aside` 指向本包（`link:` 依赖或 junction / symlink 均可）。
4. 重启 DSH（或刷新窗口）。

> 💡 没有构建步骤：`client.js` 是纯 JavaScript，开箱即用。

## 🚀 快速上手

1. 悬停任意一条 **已完成** 的回答，点复制按钮旁的 **分栏图标**。
2. 分支在右侧边栏打开，可以继续提问、使用工具。
3. 分支自动命名为 `旁支 · 父标题`；发出第一个问题后，标题追加问题摘要。
4. 顶部的「旁支」入口（有分支时显示数量）可以查看全部分支、批量归档 / 恢复，或从最后一轮新建。
5. 关闭侧栏标签只是收起视图，分支会话仍保留在会话列表里。

<div align="center">

<img src="docs/branch-action.png" alt="回答操作栏里的旁支追问按钮" width="640">

<sub>回答操作栏：复制按钮旁的分栏图标就是「旁支追问」</sub>

</div>

## ⚠️ 使用限制

- 分支是 **一次性快照**：主线之后的内容不会同步进来，分支的回答也不会自动回到主线。
- 想把分支内容带回主线：复制粘贴到主输入框，或在主输入框用 `@` 引用该分支会话。
- 运行中的分支不能归档，请先停止。
- 分支识别依赖标题前缀，手动改过名的分支可能不再出现在清单里。

## 🧹 清理工具

`cleanup-archived-branches.mjs` 用于在 **完全退出 DSH 后** 清理归档的测试分支：把会话目录移到 `~/.dsh/.trash-sessions/<时间戳>/`，并同步更新 `workspace.json`。

```bat
node cleanup-archived-branches.mjs              :: 只列清单（dry-run）
node cleanup-archived-branches.mjs --apply      :: 备份并移走
node cleanup-archived-branches.mjs --apply --parent-title "旧父标题"
```

`--parent-title` 只用于旧命名 `父会话名 (N)`；`旁支 · ...` 开头的分支默认就会匹配。

---

<div align="center">

**[📦 最新版本](https://github.com/YE-LIGHT/dsh-branch-aside/releases)** · **[📝 更新日志](CHANGELOG.md)** · **[🐛 问题反馈](https://github.com/YE-LIGHT/dsh-branch-aside/issues)**

MIT License © 2026 [YE-LIGHT](https://github.com/YE-LIGHT)

</div>
