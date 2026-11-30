// 清理归档的“测试旁支”会话（先 dry-run，确认后加 --apply）
// 用法：
//   node cleanup-archived-branches.mjs            # 只列清单
//   node cleanup-archived-branches.mjs --apply    # 备份并移走
// 前提：完全退出 DeepSeek Harness（脚本会检查；强制可加 --force）
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { execSync } from 'node:child_process'

const HOME = process.env.DSH_HOME || path.join(process.env.USERPROFILE, '.dsh')
const sessionsRoot = path.join(HOME, 'sessions')
const storage = path.join(HOME, 'storages', 'workspace.json')
const cacheDir = path.join(HOME, 'storages', 'session_projcache', 'sessions')
const MAGIC = Buffer.from([0x28, 0xb5, 0x2f, 0xfd])
const APPLY = process.argv.includes('--apply')
const FORCE = process.argv.includes('--force')
/** 旧命名 `父标题 (N)` 需要显式给出父标题：--parent-title "某会话"（可重复）。 */
const parentTitles = process.argv.reduce((acc, arg, index, all) => {
  if (arg === '--parent-title' && typeof all[index + 1] === 'string' && !all[index + 1].startsWith('--')) {
    acc.push(all[index + 1])
  }
  return acc
}, [])

if (!FORCE) {
  try {
    const out = execSync('tasklist /FI "IMAGENAME eq DeepSeek Harness.exe" /NH', { encoding: 'utf8' })
    if (out.includes('DeepSeek Harness.exe')) {
      console.error('检测到 DeepSeek Harness 正在运行：请先完全退出 App，或加 --force 强制继续。')
      process.exit(1)
    }
  } catch { /* tasklist 不可用则跳过检查 */ }
}

const ws = JSON.parse(fs.readFileSync(storage, 'utf8'))
const archived = new Set(ws.global?.archivedSessionIds ?? [])
const dirs = new Map()
for (const w of fs.readdirSync(sessionsRoot)) {
  const wp = path.join(sessionsRoot, w)
  if (!fs.statSync(wp).isDirectory() || w.startsWith('.trash-')) continue
  for (const s of fs.readdirSync(wp)) {
    if (!s.startsWith('session-')) continue
    const log = path.join(wp, s, 'session.v4.jsonl.zstd')
    if (fs.existsSync(log)) dirs.set(s, { dir: path.join(wp, s), log })
  }
}

function lastTitle(log) {
  const buf = fs.readFileSync(log)
  let i = 0
  const chunks = []
  while (i < buf.length) {
    const idx = buf.indexOf(MAGIC, i)
    if (idx < 0) break
    let next = buf.indexOf(MAGIC, idx + 4)
    if (next < 0) next = buf.length
    try { chunks.push(zlib.zstdDecompressSync(buf.subarray(idx, next)).toString('utf8')) } catch { /* 跳过坏帧 */ }
    i = next
  }
  let title = ''
  for (const line of chunks.join('').split('\n')) {
    if (!line) continue
    try {
      const event = JSON.parse(line)
      if (event.type === 'session/title' && typeof event.data?.title === 'string') title = event.data.title
    } catch { /* 跳过坏行 */ }
  }
  return title
}

const isBranchTitle = (title) => title.startsWith('旁支 · ')
  || parentTitles.some((base) => title.startsWith(base + ' (') && /^\d+\)$/.test(title.slice(base.length + 2)))

const targets = []
for (const id of archived) {
  const entry = dirs.get(id)
  if (entry === undefined) continue
  const title = lastTitle(entry.log)
  if (isBranchTitle(title)) targets.push({ id, title, ...entry })
}

console.log(`归档会话 ${archived.size} 条，匹配到测试旁支 ${targets.length} 条：`)
for (const t of targets) console.log(' -', t.id.slice(0, 8), t.title)
if (targets.length === 0) process.exit(0)
if (!APPLY) {
  console.log('\n以上为 dry-run。确认无误后加 --apply 执行（会先备份到回收目录，可恢复）。')
  process.exit(0)
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-')
const trash = path.join(HOME, '.trash-sessions', stamp)
fs.mkdirSync(trash, { recursive: true })
fs.copyFileSync(storage, storage + '.bak-' + stamp)
const removed = new Set()
for (const t of targets) {
  fs.renameSync(t.dir, path.join(trash, path.basename(t.dir)))
  const cache = path.join(cacheDir, `${t.id}.json`)
  if (fs.existsSync(cache)) fs.renameSync(cache, path.join(trash, path.basename(cache)))
  removed.add(t.id)
}
ws.global.archivedSessionIds = (ws.global.archivedSessionIds ?? []).filter((id) => !removed.has(id))
for (const workspace of Object.values(ws.tables?.workspaces ?? {})) {
  if (Array.isArray(workspace.sessionIds)) workspace.sessionIds = workspace.sessionIds.filter((id) => !removed.has(id))
}
const tmp = storage + '.tmp'
fs.writeFileSync(tmp, JSON.stringify(ws, null, 2))
fs.renameSync(tmp, storage)
console.log(`\n完成：移走 ${targets.length} 个会话；备份在 ${trash}；workspace.json 已更新。重启 App 后列表刷新。`)
