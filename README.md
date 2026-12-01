# dsh-branch-aside

**多子会话：从任意一条回答分叉，在右侧边栏继续追问，主对话不受影响。**

[![CI](https://github.com/YE-LIGHT/dsh-branch-aside/actions/workflows/ci.yml/badge.svg)](https://github.com/YE-LIGHT/dsh-branch-aside/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/YE-LIGHT/dsh-branch-aside)](https://github.com/YE-LIGHT/dsh-branch-aside/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![DSH](https://img.shields.io/badge/DeepSeek%20Harness-0.2.2%2B-4b6bfb)

给 DeepSeek Harness 的回答操作栏加一个动作：从该轮回答分叉出一个子会话，在右侧边栏打开。主对话留在中间继续推进；子会话是分叉点的快照，不会自动写回主线。

适合这些场景：

- 主对话正在推进，但你想就某条回答深入追问，又不想打断主线；
- 同一个问题想试几种不同问法，把结果并排放在右栏比较；
- 需要把某轮回答单独拎出来做长任务，主对话继续保持干净。

## 功能

- **右侧开启子会话**：回答操作栏一键分叉，右栏打开，主对话不切走；
- **侧栏折叠**：父会话行标题前的箭头展开/收起子会话列表，默认收起；
- **原生命名**：子会话标题走 DSH 原生规则，不自动加奇怪前缀；
- **右键归档**：右键父会话 → `子会话归档`，进入多选模式，支持全选、批量归档/恢复；
- **行内归档**：子会话行 hover 出现宿主原生 `归档会话` / `取消归档` 图标，归档后按官方样式变灰；
- **平滑插入**：新建子会话时列表项淡入，不整列闪动。

## 安装

### 从 Release 安装

1. 打开 [Releases](https://github.com/YE-LIGHT/dsh-branch-aside/releases)，下载 `dsh-branch-aside-vX.Y.Z.tar.gz`；
2. 解压到任意目录；
3. 在 DSH 插件管理器里选择该目录安装（或按你的 profile 方式 link）。

要求 DSH **0.2.2 及以上**，桌面端。

> npm / 插件市场发布尚未开放；目前以 GitHub Release 与本地目录安装为主。

### 从源码安装

```bash
git clone https://github.com/YE-LIGHT/dsh-branch-aside.git
cd dsh-branch-aside
node scripts/build-client.mjs
```

把仓库目录加入 profile 或通过插件管理器安装。`client.js` 是 DSH 直接加载的产物，改完源码必须重新构建。

## 使用

1. 在主对话里完成一轮回答；
2. 悬停回答，点操作栏里的 `右侧开启子会话`；
3. 右栏出现子会话标签，在里面继续提问；
4. 主对话照常输入，两边互不影响。

### 侧栏折叠

- 父会话行标题前的箭头：点一下展开，再点收起；
- 默认收起；展开后每行可直接打开对应子会话；
- 新建子会话时在父行下淡入出现；
- 父子关系在创建时记录，之后标题变化也不会掉组。

### 归档

- 子会话行 hover → 原生 `归档会话` 图标；归档后该行变灰，图标变为 `取消归档`；
- 右键父会话 → `子会话归档`：多选、全选、批量归档/恢复；
- 归档只是从列表隐藏，可随时恢复，不删除会话数据。

## 数据与状态

- 子会话是普通 DSH 会话，数据仍在 `$DSH_HOME/sessions`；
- 归档状态由宿主的 `workspace.json` 管理；
- 折叠状态保存在浏览器 localStorage（`dsba-fold.v2:*`）；
- 父子关系优先使用插件记录的映射，旧数据兼容 `旁支 · 父标题` / `父标题 (N)` 标题规则。

## 限制

- 子会话是**分叉点快照**：主线之后的内容不同步，子会话的新回答也不自动回主线；
- 运行中的子会话可能被宿主拒绝归档，需先停止；
- 侧栏折叠依赖 DSH 客户端 DOM 结构，DSH 大改侧栏布局时需要适配；
- 目前只在 DSH 0.2.2 系桌面端实测，其他版本未做运行时验证。

## 开发

```bash
pnpm install --frozen-lockfile --ignore-scripts
node scripts/build-client.mjs      # 产出 client.js
pnpm lint                          # ESLint
pnpm test                          # Node 原生测试
pnpm sbom                          # 生成 sbom.cdx.json
```

发布 tag 前请确认 `client.js` 与源码重建结果一致。

## 发布验证与 SBOM

CI 在 push/PR 时执行秘密扫描、lint、Node 测试与 SBOM 校验；推送 `v*` tag 会构建发布包并生成构建来源证明。

Release 附件可验证：

```bash
gh attestation verify dsh-branch-aside-v0.3.1.tar.gz -R YE-LIGHT/dsh-branch-aside
```

SBOM 位于仓库根目录 `sbom.cdx.json`（CycloneDX 1.5）。

## 贡献

欢迎 Issue / PR。改动请保持：

- 不在客户端注入里硬编码本机路径或账号信息；
- 改完 `src/client.js` 后重新构建 `client.js`；
- 提交前跑 `pnpm lint && pnpm test`。

## License

MIT
