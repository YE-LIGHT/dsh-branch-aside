# dsh-branch-aside

**多子会话 —— 从任意一条回答分叉，在右侧边栏继续追问，主对话不受影响。**

给 DeepSeek Harness 的回答操作栏加一个动作：从该轮回答分叉出一个子会话，在右侧边栏打开。主对话留在中间继续推进；子会话是分叉点的快照，不会自动写回主线。

- 回答操作栏：`右侧开启子会话`
- 左侧会话列表：父会话行前的箭头可展开/收起子会话列表
- 右键父会话：`子会话归档`，进入多选模式批量归档/恢复
- 子会话行：hover 出现宿主原生 `归档会话` / `取消归档` 图标

## 安装

### 插件市场

在 DSH 插件市场搜索 `dsh-branch-aside` 安装，或：

```bash
dsh plugin --profile desktop add dsh-branch-aside
```

### 本地目录

把本目录放到任意位置，在 profile 中 link 或通过插件管理器安装。

要求 DSH 0.2.2 及以上。

## 使用

1. 在主对话里完成一轮回答；
2. 悬停回答，点操作栏里的 `右侧开启子会话`；
3. 右栏出现子会话标签，在里面继续提问；
4. 主对话照常输入，两边互不影响。

### 侧栏折叠

- 父会话行标题前有箭头：点一下展开子会话列表，再点收起；
- 默认收起；展开后每行可打开该子会话；
- 子会话标题走 DSH 原生命名规则，不再自动加前缀；
- 新建子会话时会在父行下平滑出现。

### 归档

- 子会话行 hover 出现原生 `归档会话` 图标，归档后变灰、图标变为 `取消归档`；
- 右键父会话 → `子会话归档`：进入多选模式，可全选、批量归档/恢复；
- 归档只是从列表隐藏（可恢复），不会删除会话数据。

## 数据与状态

- 子会话是普通 DSH 会话，数据仍在 `$DSH_HOME/sessions`；
- 归档状态由宿主的 `workspace.json` 管理；
- 折叠展开状态保存在浏览器 localStorage（`dsba-fold.v2:*`）；
- 父子关系优先使用插件记录的映射，旧数据兼容 `旁支 · 父标题` / `父标题 (N)` 标题规则。

## 限制

- 子会话是**分叉点快照**：主线之后的内容不同步，子会话的新回答也不自动回主线；
- 运行中的子会话可能被宿主拒绝归档，需先停止；
- 侧栏折叠依赖 DSH 客户端 DOM 结构，DSH 大改侧栏布局时需要适配；
- 父子关系在新建时记录；手动改名不会丢失，但旧的手动改名数据可能无法自动识别。

## 开发

源码在 `src/client.js`，构建产物是根目录 `client.js`（DSH 直接加载）。

```bash
pnpm add -D esbuild
node scripts/build-client.mjs          # 本地开发 id
node scripts/build-client.mjs --minify # 压缩产物
DSH_PLUGIN_ID=dsh-branch-aside node scripts/build-client.mjs --minify
```

## 发布验证与 SBOM

仓库的 GitHub Actions 会在推送和 PR 时执行秘密扫描、lint、Node 测试与 SBOM 校验；推送 `v*` tag 时会构建发布包并生成构建来源证明。

Release 附件可用以下命令验证：

```bash
gh attestation verify dsh-branch-aside-v0.3.0.tar.gz -R YE-LIGHT/dsh-branch-aside
```

SBOM 为仓库根目录的 `sbom.cdx.json`（CycloneDX 1.5），与 `pnpm-lock.yaml` 中的依赖对应。

## License

MIT

