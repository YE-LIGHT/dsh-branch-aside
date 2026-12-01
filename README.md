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

## 🧭 这是什么

DSH 原生的「分支」会**切换整个主界面**到新会话，原来的对话就看不到了。
这个插件换一种做法：

- 从某条回答**分叉**出一个子会话（旁支）；
- 旁支在**右侧边栏**以标签页打开，主对话留在中间继续用；
- 旁支是一个**普通 DSH 会话**，可以继续提问、调用工具；
- 两边互不打扰，旁支内容也不会自动写回主线。

核心概念只有两个：

| 概念 | 说明 |
|---|---|
| **分叉点** | 你点的那条回答所属轮次的结束位置（`turn/end` 的 seq）。旁支继承的是**到这里为止**的对话 |
| **快照** | 分叉之后，主线继续推进的内容不会同步进旁支；旁支的新回答也不会自动回到主线 |

## 🔄 工作流程

```mermaid
flowchart LR
    A[主对话完成一轮] -->|悬停回答，点分栏图标| B[按该轮 turn/end 序号 fork]
    B --> C[子会话：旁支 · 父标题]
    C --> D[右侧边栏打开标签页]
    C --> E[发出第一个问题后<br/>标题追加 · 问题摘要]
    D -->|面板「归档」| F[归档子会话并关闭标签]
    D -->|直接关标签| G[只是收起视图<br/>会话仍保留]
    F --> H[左侧列表可取消归档恢复]
```

### 分叉时发生了什么

1. 插件读出你点的这条回答对应轮次的结束序号；
2. 调用宿主 fork，把父会话到该序号为止的事件复制成子会话；
3. 子会话自动命名为 `旁支 · 父标题`；
4. 在右栏打开一个「旁支」标签页，加载子会话的对话；
5. 主会话完全不受影响，继续在中间输入即可。

### 标题如何变化

- 刚创建：`旁支 · 父标题`
- 在旁支里发出**第一条新问题**后：`旁支 · 父标题 · 问题前 16 字`

### 归档 vs 关标签

| 动作 | 效果 |
|---|---|
| **关闭旁支标签** | 只是收起右栏视图，子会话仍在会话列表里，随时可以再打开 |
| **归档**（面板按钮 / 清单多选） | 把子会话标记为已归档，并关闭对应标签；左侧是否显示取决于侧栏筛选 |
| **取消归档** | 在旁支清单里点「取消归档」，恢复到可用状态 |

> 归档只是「收起」，不是删除。会话数据仍保留在本地；已归档的会话打开后是只读的。

## 📸 界面预览

<div align="center">

<img src="docs/branch-panel.png" alt="主对话在中间继续，旁支在右侧边栏打开">

**主对话继续推进，旁支在右侧边栏独立进行**

<br>

<img src="docs/branch-list.png" alt="旁支清单弹层" width="800">

**旁支清单：打开、多选归档、恢复、从最后一轮新建**

<br>

<img src="docs/branch-action.png" alt="回答操作栏里的旁支追问按钮" width="640">

**回答操作栏：复制按钮旁的分栏图标就是「旁支追问」**

</div>

## 📦 安装

### 前置条件

- **DSH 0.2.x**（desktop 或 web profile 均可；开发和验证用的是 0.2.2-rc.3）
- 无需 Node 构建、无需 npm install：`client.js` 是纯 JavaScript，直接由 DSH 加载

### 步骤

1. 把本仓库放到一个固定目录（例如 `dsh-plugins/dsh-branch-aside`）。
2. 编辑你的 profile `package.json`（通常在 `~/.dsh/profiles/<profile>/package.json`）：

   ```json
   {
     "dependencies": {
       "dsh-branch-aside": "link:/绝对路径/dsh-branch-aside"
     },
     "dsh": {
       "profile": {
         "bundles": [
           "@deepseek-ai/dsh-base",
           "@deepseek-ai/dsh-web-app",
           "dsh-branch-aside"
         ]
       }
     }
   }
   ```

3. 确认 profile 的 `node_modules/dsh-branch-aside` 指向本目录（`link:` 依赖、junction 或 symlink 都可以）。
4. **重启 DSH**（或刷新窗口），让宿主重新读取 profile。
5. 验证：任意打开一个会话，悬停一条已完成的回答，操作栏里应出现分栏图标；顶部应出现「旁支」入口。

### 卸载

从 profile 的 `dependencies` 和 `dsh.profile.bundles` 里删掉 `dsh-branch-aside`，再删掉 `node_modules/dsh-branch-aside`，重启即可。已经创建的旁支会话不会被删除。

## 🚀 快速上手（30 秒）

1. 打开任意会话，等一轮回答**结束**。
2. 把鼠标移到那条回答上，点操作栏里的 **分栏图标**（复制按钮右边）。
3. 右栏出现「旁支」标签页，在里面直接提问。
4. 主对话继续用；要收起就关标签，要归档就点面板右上角「归档」。

## 📋 详细操作

### 从某条回答创建旁支

- 只对**已完成的回答**生效：回答还在生成（转圈）时，操作栏不会出现。
- 如果该轮以插件记录或失败结束、没有正常的最终回答，也可能没有操作栏——此时用清单里的「新建旁支」。

### 旁支清单

每个会话顶部都有「旁支」入口（有分支时显示数量，例如「旁支 3」）：

- 列出该会话的所有旁支，按父会话分组；
- 已归档的行显示「已归档」标签，可「取消归档」；
- 正在右侧打开的旁支标记「已打开」；
- 勾选多条可批量「归档选中」；
- 「新建旁支」从当前会话**最后一轮**创建（找不到精确轮次时的兜底路径）。

### 侧栏折叠

fork 出的会话默认不再平铺在左侧列表里：

- 父会话行下方会出现一张「▶ 旁支 N」卡片，子会话行自动隐藏；
- 点卡片展开/收起，展开后可直接点条目打开该旁支；
- 折叠状态按父会话保存在本地，刷新后保持；
- 分组依据：插件新建的旁支会记录父子关系；旧旁支按 `旁支 · 父标题` 或 `父标题 (N)` 的标题规则归组；
- 手动改名后可能不再折叠（可在旁支清单里打开一次，重新建立关联）。

### 归档

- 面板右上角「归档」：归档当前旁支并关闭标签；
- 清单多选「归档选中」：批量归档，并自动关闭这些旁支已打开的标签；
- **运行中的旁支不能被归档**，宿主会拒绝；先停止生成再归档。

> 归档后左侧列表是否还显示，取决于侧栏的「已归档」筛选：
> - 「全部对话（显示已归档）」：归档行仍以灰色显示，打开是只读；
> - 「隐藏已归档」：归档行从列表消失。
> 这是 DSH 的视图设置，不是归档失败。

### 把旁支内容带回主线

- 复制旁支里的回答，粘贴到主输入框；
- 或在主输入框用 `@` 引用该旁支会话。

## ❓ 常见问题

| 问题 | 原因 / 解决 |
|---|---|
| 回答上找不到分栏图标 | 该轮还没结束；或该轮以插件记录/失败结束没有正常回答。用顶部「旁支 → 新建旁支」 |
| 分栏图标是灰的、点不了 | 没定位到该轮的序号（旧会话快照等），按钮会退化为「从最后一轮分叉」；确认不是宿主禁止 fork |
| 归档后左侧列表还在 | 侧栏筛选是「显示已归档」；切到「隐藏已归档」即可 |
| 归档提示「分支可能仍在运行」 | 先停止该旁支的生成，再归档 |
| 清单里少了某个旁支 | 旁支是按标题前缀识别的；手动改过名的分支可能不再出现 |
| 刷新后右栏标签没了 | 标签布局会持久化，但刷新/重启后是否恢复取决于 DSH 版本行为；会话本身不会丢，可从清单重新打开 |
| 装完没反应 | 检查 profile 的 `dependencies`、`bundles`、`node_modules` 三处是否一致，然后重启 DSH |

## 📌 数据与状态

| 内容 | 位置 |
|---|---|
| 旁支会话本体 | 与普通会话相同，在 DSH 的 sessions 目录下 |
| 归档状态 | `$DSH_HOME/storages/workspace.json` 的 `global.archivedSessionIds` |
| 右栏标签布局 | 浏览器 localStorage 的 `dsh.sidebar-right.v1.<sessionId>` |

## ⚠️ 使用限制

- 旁支是**一次性快照**，主线之后的内容不同步，旁支的回答也不自动回主线；
- 旁支之间也互不可见（各自独立快照）；
- 不支持把旁支「合并」回主线，需要手动复制/引用；
- 标题摘要取首条新问题的前 16 字，不改写父标题已有内容；
- 侧栏折叠依赖会话标题/父子记录：插件新建的旁支会记录父子关系；旧旁支按 `旁支 · 父标题` 或 `父标题 (N)` 的标题规则归组，**手动改名后可能不再折叠**。

## 🧹 清理工具

`cleanup-archived-branches.mjs` 用于在**完全退出 DSH 后**清理归档的测试分支：把会话目录移到 `~/.dsh/.trash-sessions/<时间戳>/`，并同步更新 `workspace.json`。

```bat
node cleanup-archived-branches.mjs              :: 只列清单（dry-run）
node cleanup-archived-branches.mjs --apply      :: 备份并移走
node cleanup-archived-branches.mjs --apply --parent-title "旧父标题"
```

`--parent-title` 只用于旧命名 `父会话名 (N)`；`旁支 · ...` 开头的分支默认就会匹配。

> 运行前请完全退出 DSH，否则宿主会把工作区状态写回；脚本会先检查并拒绝在运行中执行（可加 `--force` 跳过检查，但不推荐）。

## 🛠️ 开发

- 纯客户端插件：入口 `client.js`，宿主侧 `index.js` 只做占位；
- 修改 `client.js` 后无需构建，刷新/重启 DSH 即可生效；
- 插件注册了：回答操作栏按钮、会话头部「旁支」入口、右栏标签类型与资源提供者、侧栏底部快捷入口；
- 调试：`/plugins/events` 可看插件是否加载与版本 rev。

## 🧪 兼容性

DSH 更新很快，插件依赖的客户端契约（slot key / service 方法）可能随版本变化。

- **运行时完整测试**：`0.2.2-rc.3`（desktop），见 [TEST-REPORT.md](TEST-REPORT.md)
- **静态契约检查**：`0.2.1-rc.5` → `0.2.3-alpha.3` 均通过；旧版本无 sourcemap 的项标 `PARTIAL`
- 详细矩阵与复跑方法见 [COMPAT.md](COMPAT.md)

升级 DSH 后建议先跑一次：

```bash
node tools/compat-check.mjs
```

## 🐛 问题反馈

遇到 bug、兼容性问题或有功能建议，欢迎直接开 Issue：

**https://github.com/YE-LIGHT/dsh-branch-aside/issues**

为了更快定位，开 Issue 时尽量附上：

- DSH 版本（`0.2.2-rc.3` 这类）和本插件版本（`package.json` 的 `version`）；
- 根因；
- 复现步骤；
- 预期行为 vs 实际行为（有截图更好）；
- 控制台错误：应用菜单 → 开发者工具 → Console，贴关键报错即可。


## 📄 License

MIT License © 2026 [YE-LIGHT](https://github.com/YE-LIGHT)

---

<div align="center">

**[📦 最新版本](https://github.com/YE-LIGHT/dsh-branch-aside/releases)** · **[📝 更新日志](CHANGELOG.md)** · **[🐛 问题反馈](https://github.com/YE-LIGHT/dsh-branch-aside/issues)**

</div>
