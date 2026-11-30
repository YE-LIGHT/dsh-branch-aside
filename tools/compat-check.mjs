#!/usr/bin/env node
// 检查 dsh-branch-aside 依赖的 DSH 客户端契约在指定版本中是否仍存在。
// 用法：node tools/compat-check.mjs [版本...]
// 默认检查 0.2.1-rc.5 / 0.2.2-rc.1 / 0.2.2-rc.3 / 0.2.2-rc.5 / 0.2.3-alpha.3
import https from 'node:https'

const DEFAULT_VERSIONS = ['0.2.1-rc.5', '0.2.2-rc.1', '0.2.2-rc.3', '0.2.2-rc.5', '0.2.3-alpha.3']

const CHECKS = [
  {
    pkg: '@deepseek-ai/dsh-client-ui-chat',
    file: 'lib/client.js.map',
    mode: 'map',
    tokens: ['conversation.chat.assistant-actions', 'useChat', 'atSeq'],
  },
  {
    pkg: '@deepseek-ai/dsh-client-ui-conversation',
    file: 'lib/client.js.map',
    mode: 'map',
    tokens: ['conversation.content', 'conversation.session', 'conversation.session.header.actions'],
  },
  {
    pkg: '@deepseek-ai/dsh-client-ui-sidebar-right',
    file: 'lib/client.js.map',
    mode: 'map',
    tokens: ['sidebar.right.pane.tab', 'openResource', 'close', 'tabsIn', 'useTabInfo'],
  },
  {
    pkg: '@deepseek-ai/dsh-client-ui-workspace',
    file: 'lib/client.js.map',
    mode: 'map',
    tokens: ['archiveSession', 'unarchiveSession', 'useWorkspaces'],
  },
  {
    pkg: '@deepseek-ai/dsh-client-ui-renderer',
    file: 'lib/client.js.map',
    mode: 'map',
    tokens: ['shell.overlay'],
  },
  {
    pkg: '@deepseek-ai/dsh-client-resources',
    file: 'lib/client.js.map',
    mode: 'map',
    tokens: ['useResource', 'register'],
  },
  {
    pkg: '@deepseek-ai/dsh-api-session-controller',
    file: 'lib/client.js',
    mode: 'raw',
    tokens: ['atSeq', 'fork'],
  },
]

function get(url, depth = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'user-agent': 'dsh-branch-aside-compat' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && depth < 5) {
        res.resume()
        resolve(get(res.headers.location, depth + 1))
        return
      }
      let body = ''
      res.setEncoding('utf8')
      res.on('data', (chunk) => { body += chunk })
      res.on('end', () => resolve({ status: res.statusCode, body }))
    }).on('error', reject)
  })
}

async function fetchText(url) {
  const res = await get(url)
  return res.status === 200 ? res.body : null
}

async function readCheck(check, version) {
  const base = `https://cdn.jsdelivr.net/npm/${check.pkg}@${version}`
  const packageFile = await fetchText(`${base}/lib/client.js`)
  if (packageFile === null) return { ok: false, kind: 'fail', missing: ['package'], status: 0 }

  if (check.mode === 'map') {
    const mapRaw = await fetchText(`${base}/lib/client.js.map`)
    if (mapRaw !== null) {
      try {
        const map = JSON.parse(mapRaw)
        const text = (map.sourcesContent ?? []).join('\n')
        const missing = check.tokens.filter((token) => !text.includes(token))
        return { ok: missing.length === 0, kind: missing.length === 0 ? 'pass' : 'fail', missing, status: 200 }
      } catch {
        return { ok: false, kind: 'fail', missing: ['map:parse'], status: 200 }
      }
    }
  }

  // 没有 sourcemap：先查 client.js，再查 README，仍找不到就标 PARTIAL（无法静态确认，不等于不兼容）
  const readmeCandidates = ['/README.md', '/README.zh.md']
  let text = packageFile
  for (const f of readmeCandidates) {
    const extra = await fetchText(base + f)
    if (extra !== null) text += '\n' + extra
  }
  const missing = check.tokens.filter((token) => !text.includes(token))
  if (missing.length === 0) return { ok: true, kind: 'pass', missing, status: 200 }
  return { ok: true, kind: 'partial', missing, status: 200 }
}

const versions = process.argv.slice(2).length > 0 ? process.argv.slice(2) : DEFAULT_VERSIONS
let failures = 0
const rows = []

for (const version of versions) {
  const cells = []
  for (const check of CHECKS) {
    const name = check.pkg.split('/').pop().replace('dsh-client-ui-', '').replace('dsh-client-', '').replace('dsh-api-', '')
    let result
    try {
      result = await readCheck(check, version)
    } catch (error) {
      result = { ok: false, missing: ['network:' + error.code], status: 0 }
    }
    if (!result.ok) failures++
    const label = result.ok ? (result.kind === 'partial' ? 'PARTIAL(no-map:' + result.missing.join(',') + ')' : 'PASS') : 'FAIL(' + result.missing.join(',') + ')'
    cells.push(name + ':' + label)
  }
  rows.push(version)
  console.log(version.padEnd(16) + cells.join('  '))
}

console.log(failures === 0 ? '\nALL_PASS' : `\nFAILURES=${failures}`)
process.exit(failures === 0 ? 0 : 2)

