# dsh-branch-aside

**多子会话：从任意一条回答分叉，在右侧边栏继续追问，主对话不受影响。**

[![CI](https://github.com/YE-LIGHT/dsh-branch-aside/actions/workflows/ci.yml/badge.svg)](https://github.com/YE-LIGHT/dsh-branch-aside/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/YE-LIGHT/dsh-branch-aside)](https://github.com/YE-LIGHT/dsh-branch-aside/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![DSH](https://img.shields.io/badge/DeepSeek%20Harness-0.2.2%2B-4b6bfb)

这是我给 DeepSeek Harness 写的一个小插件：在回答操作栏加一个动作，从该轮回答分叉出一个子会话，在右侧边栏打开。主对话留在中间继续推进；子会话是分叉点的快照，不会自动写回主线。

适合这些场景：

- 主对话正在推进，想就某条回答深入追问，又不想打断主线；
- 同一个问题想试几种不同问法，把结果并排放在右栏比较；
- 需要把某轮回答单独拎出来做长任务，主对话继续保持干净。

## 功能

- **右侧开启子会话**：回答操作栏一键分叉，右栏打开，主对话不切走；
- **侧栏折叠**：父会话行前的箭头展开/收起子会话列表，默认收起，新建条目淡入；
- **归档与恢复**：子会话行 hover 出现原生归档图标；右键父会话 →「子会话归档」可多选、全选、批量归档/恢复；
- **原生命名**：子会话标题走 DSH 原生规则，不自动加前缀；
- **中英文界面**，fork 失败有可见提示。

## 安装

要求 DSH **0.2.2 及以上**，桌面端。npm / 插件市场发布尚未开放，目前以 GitHub Release 与本地目录安装为主。

### 从 Release 安装

1. 打开 [Releases](https://github.com/YE-LIGHT/dsh-branch-aside/releases)，下载 `dsh-branch-aside-vX.Y.Z.tar.gz`（Windows 也可选 `.zip`）；
2. 解压到任意目录；
3. 在 DSH 插件管理器里选择该目录安装（或按你的 profile 方式 link）。

### 从源码安装

```bash
git clone https://github.com/YE-LIGHT/dsh-branch-aside.git
cd dsh-branch-aside
node scripts/build-client.mjs
```

把仓库目录加入 profile 或通过插件管理器安装。`client.js` 是 DSH 直接加载的产物，改完源码必须重新构建。

## 使用

1. 在主对话里完成一轮回答；
2. 悬停回答，点操作栏里的「右侧开启子会话」；
3. 右栏出现子会话标签，在里面继续提问；
4. 主对话照常输入，两边互不影响。

归档只是从列表隐藏，可随时恢复，不删除会话数据；运行中的子会话需先停止才能归档。

## 数据与状态

- 子会话是普通 DSH 会话，数据仍在 `$DSH_HOME/sessions`，归档状态由宿主的 `workspace.json` 管理；
- 折叠状态保存在浏览器 localStorage（`dsba-fold.v2:*`）；
- 父子关系优先使用插件记录的映射，旧数据兼容 `旁支 · 父标题` / `父标题 (N)` 标题规则。

## 限制

- 子会话是**分叉点快照**：主线之后的内容不同步，子会话的新回答也不自动回主线；
- 侧栏折叠依赖 DSH 客户端 DOM 结构，DSH 大改侧栏布局时需要适配；
- 目前我只在 DSH 0.2.2 系桌面端实测过，其他版本未做运行时验证。

## 开发

```bash
pnpm install --frozen-lockfile --ignore-scripts
node scripts/build-client.mjs      # 产出 client.js
pnpm lint                          # ESLint（警告即失败）
pnpm test                          # Node 原生测试
pnpm sbom                          # 生成 sbom.cdx.json
```

欢迎 Issue / PR。改完 `src/client.js` 记得重新构建，提交前跑 `pnpm lint && pnpm test`。

## 发布与验证

CI 在 push/PR 时执行秘密扫描、lint、测试与 SBOM 校验；推送 `v*` tag 会自动构建、校验产物一致性并生成构建来源证明，发布说明取自 CHANGELOG。

Release 附件（tar.gz / zip / SHA256SUMS）可验证：

```bash
sha256sum -c SHA256SUMS
gh attestation verify dsh-branch-aside-v0.3.0.tar.gz -R YE-LIGHT/dsh-branch-aside
```

SBOM 位于仓库根目录 `sbom.cdx.json`（CycloneDX 1.5）。

## License

MIT © Kelight
