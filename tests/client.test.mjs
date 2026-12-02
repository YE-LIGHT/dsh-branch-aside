import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const root = new URL('../', import.meta.url)
const clientSource = readFileSync(new URL('client.js', root), 'utf8')
const sourceSource = readFileSync(new URL('src/client.js', root), 'utf8')
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))

function createSandbox(hooks = false) {
  const styles = new Map()
  const styleWrites = []
  const container = { querySelector: () => null, querySelectorAll: () => [] }
  const sandbox = {
    console,
    __DSBA_TEST_HOOKS__: hooks,
    styles,
    styleWrites,
    effects: [],
    hookIndex: 0,
    window: {
      __ModuleLoader__: {
        load: (value) => { sandbox.registration = value },
      },
    },
    localStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    document: {
      querySelector: (selector) => selector === '[data-sidebar-list-area]' ? container : null,
      querySelectorAll: () => [],
      getElementById: (id) => styles.get(id) ?? null,
      addEventListener: () => {},
      removeEventListener: () => {},
      createElement: () => {
        const element = { append() {}, addEventListener() {}, style: {}, dataset: {} }
        let textContent = ''
        Object.defineProperty(element, 'textContent', {
          get: () => textContent,
          set: (value) => {
            textContent = value
            styleWrites.push({ id: element.id, value })
          },
        })
        return element
      },
      head: { appendChild: (style) => { styles.set(style.id, style) } },
      body: { appendChild: () => {} },
    },
    setTimeout,
    clearTimeout,
    performance,
    requestAnimationFrame: (callback) => callback(),
    MutationObserver: class {
      constructor(callback) {
        this.callback = callback
        sandbox.observer = this
      }
      observe() { this.disconnected = false }
      disconnect() { this.disconnected = true }
    },
    Element: class {},
    URL,
    URLSearchParams,
  }
  const context = vm.createContext(sandbox)
  vm.runInContext(clientSource, context)
  if (hooks) {
    sandbox.registration.factory(() => fakeReact(sandbox))
    sandbox.__DSBA_TEST__ = context.__DSBA_TEST__
  }
  return sandbox
}

function fakeReact(sandbox) {
  return {
    createElement: (...args) => ({ args }),
    Fragment: Symbol('Fragment'),
    useState: (value) => [value, () => {}],
    useEffect: (effect, deps) => {
      if (sandbox === undefined) { effect(); return }
      const index = sandbox.hookIndex++
      const previous = sandbox.effects[index]
      const changed = previous === undefined || deps === undefined || previous.deps === undefined
        || deps.length !== previous.deps.length || deps.some((value, key) => value !== previous.deps[key])
      if (!changed) return
      if (typeof previous?.cleanup === 'function') previous.cleanup()
      const cleanup = effect()
      sandbox.effects[index] = { deps, cleanup }
    },
    useRef: (value) => ({ current: value }),
    useCallback: (callback) => callback,
    useMemo: (factory) => factory(),
    startTransition: (callback) => callback(),
    Component: class { constructor(props) { this.props = props; this.state = {} } },
  }
}

function context() {
  const registered = []
  const ctx = {
    effect: (effect) => { effect(); return () => {} },
    locale: { register: () => () => {} },
    sessions: {
      list: { getSnapshot: () => ({ byId: {} }) },
      fork: async () => 'child',
      using: async () => ({ ok: true }),
      retain: () => ({ release() {} }),
    },
    sidebarRight: { openResource: () => {}, close: () => {}, isExpanded: () => true },
    uiWorkspace: { archiveSession: async () => {}, unarchiveSession: async () => {}, openSession: () => {} },
    sidebarRightTabs: { register: () => () => {} },
    resources: { register: () => () => {} },
    slots: {
      inject: (_name, callback) => { callback(); return () => {} },
      register: (definition) => { registered.push(definition); return () => {} },
    },
    inject: (_deps, callback) => callback(ctx),
    contextMenus: { register: () => () => {} },
  }
  return { ctx, registered }
}

test('loader registers the published plugin id', () => {
  const registration = createSandbox().registration
  assert.equal(registration.id, pkg.name)
  assert.equal(typeof registration.factory, 'function')
})

test('apply registers slots without throwing', () => {
  const sandbox = createSandbox()
  const plugin = sandbox.registration.factory(() => fakeReact())
  const { ctx, registered } = context()
  assert.equal(typeof plugin.apply, 'function')
  plugin.apply(ctx)
  assert.ok(registered.length > 0)
  assert.equal(sandbox.observer.disconnected, false)
})

test('source keeps the build id placeholder', () => {
  assert.ok(sourceSource.includes("'__DSH_PLUGIN_ID__'"))
})

test('package metadata stays publishable', () => {
  assert.equal(pkg.private, undefined)
  assert.equal(pkg.license, 'MIT')
  assert.ok(pkg.files.includes('client.js'))
})

test('address round-trips through parseAddress/addressOf', () => {
  const api = createSandbox(true).__DSBA_TEST__
  assert.ok(api)
  const address = api.addressOf({ childSessionId: 'session-a b', parentSessionId: 'session-p', atSeq: 12 })
  assert.deepEqual(JSON.parse(JSON.stringify(api.parseAddress(address))), {
    childSessionId: 'session-a b',
    parentSessionId: 'session-p',
    atSeq: 12,
  })
  const latest = api.addressOf({ childSessionId: 'child' })
  assert.deepEqual(JSON.parse(JSON.stringify(api.parseAddress(latest))), {
    childSessionId: 'child',
  })
})

test('parseAddress rejects malformed addresses', () => {
  const api = createSandbox(true).__DSBA_TEST__
  assert.equal(api.parseAddress('http://example.com/session/a'), undefined)
  assert.equal(api.parseAddress('dsh-resource://other/session/a'), undefined)
  assert.equal(api.parseAddress('dsh-resource://branch/a/b'), undefined)
  assert.equal(api.parseAddress('dsh-resource://branch/session/%E0%A4%A'), undefined)
})

test('descendants terminates on a cyclic parent map', () => {
  const api = createSandbox(true).__DSBA_TEST__
  const map = new Map([
    ['a', ['b']],
    ['b', ['a', 'c']],
    ['c', []],
  ])
  const ids = Array.from(api.descendants('a', map), (item) => item.id)
  assert.deepEqual(ids, ['b', 'c'])
})


test('branchChildrenOf groups title-prefixed children and skips subagents', () => {
  const api = createSandbox(true).__DSBA_TEST__
  const byId = {
    p: { id: 'p', displayTitle: 'Parent' },
    a: { id: 'a', displayTitle: '旁支 · Parent · question' },
    b: { id: 'b', displayTitle: 'Parent (2)' },
    c: { id: 'c', displayTitle: 'Other' },
    d: { id: 'd', displayTitle: '旁支 · Parent · sub', origin: 'subagent' },
  }
  const ids = ['p', 'a', 'b', 'c', 'd']
  const children = Array.from(api.branchChildrenOf(ids, byId, 'p'))
  assert.deepEqual(children, ['a'])
})


function renderFold(sandbox) {
  sandbox.fold ??= sandbox.__DSBA_TEST__.createBranchFold({})
  sandbox.hookIndex = 0
  sandbox.fold.Controller({
    useSessions: (selector) => selector({ ids: [], byId: {} }),
    useWorkspaces: () => [],
  })
}

test('fork prehide conceals a new row before childId is available and keeps it afterwards', () => {
  const api = createSandbox(true).__DSBA_TEST__
  const pending = api.prehide.begin()
  api.prehide.observe('child-before-return')
  assert.equal(api.prehide.has('child-before-return'), true)
  assert.ok(api.prehide.css().includes('[data-row-key="session:child-before-return"]{display:none!important}'))
  api.prehide.finish(pending, 'child-before-return')
  assert.equal(api.prehide.has('child-before-return'), true)
  api.prehide.observe('ordinary-new-session')
  assert.equal(api.prehide.has('ordinary-new-session'), false)
})

test('fork prehide releases speculative rows when fork fails', () => {
  const api = createSandbox(true).__DSBA_TEST__
  const pending = api.prehide.begin()
  api.prehide.observe('not-a-child')
  assert.equal(api.prehide.has('not-a-child'), true)
  api.prehide.finish(pending)
  assert.equal(api.prehide.has('not-a-child'), false)
  assert.equal(api.prehide.css(), '')
})

test('fold sync takes over prehidden session ids', () => {
  const sandbox = createSandbox(true)
  const api = sandbox.__DSBA_TEST__
  const pending = api.prehide.begin()
  api.prehide.observe('child-handoff')
  api.prehide.finish(pending, 'child-handoff')
  renderFold(sandbox)
  assert.ok(sandbox.styles.get('dsba-fold-hide').textContent.includes('session:child-handoff'))
})

test('session additions sync immediately while internal fold changes remain throttled', async () => {
  const sandbox = createSandbox(true)
  renderFold(sandbox)
  const observer = sandbox.observer
  renderFold(sandbox)
  assert.equal(sandbox.observer, observer)
  assert.equal(observer.disconnected, false)
  const writes = () => sandbox.styleWrites.filter((write) => write.id === 'dsba-fold-hide').length
  const initialWrites = writes()
  const row = new sandbox.Element()
  row.matches = (selector) => selector === '[data-row-key^="session:"]'
  row.querySelector = () => null
  row.querySelectorAll = () => []
  row.getAttribute = () => 'session:new-row'
  sandbox.observer.callback([{ addedNodes: [row], removedNodes: [] }])
  assert.equal(writes(), initialWrites + 1)

  const internal = new sandbox.Element()
  internal.matches = (selector) => selector.includes('.dsba-fold-list')
  internal.querySelector = () => null
  internal.querySelectorAll = () => []
  sandbox.observer.callback([{ addedNodes: [internal], removedNodes: [] }])
  assert.equal(writes(), initialWrites + 1)
  await new Promise((resolve) => setTimeout(resolve, 160))
  assert.equal(writes(), initialWrites + 2)
})


test('a session row after an internal node in the same mutation batch is not skipped', () => {
  const sandbox = createSandbox(true)
  const api = sandbox.__DSBA_TEST__
  const pending = api.prehide.begin()
  renderFold(sandbox)
  const initialWrites = sandbox.styleWrites.filter((write) => write.id === 'dsba-fold-hide').length
  const internal = new sandbox.Element()
  internal.matches = (selector) => selector.includes('.dsba-fold-list')
  internal.querySelector = () => null
  internal.querySelectorAll = () => []
  const row = new sandbox.Element()
  row.matches = (selector) => selector === '[data-row-key^="session:"]'
  row.querySelector = () => null
  row.querySelectorAll = () => []
  row.getAttribute = () => 'session:after-internal'
  sandbox.observer.callback([{ addedNodes: [internal, row], removedNodes: [] }])
  assert.equal(api.prehide.has('after-internal'), true)
  assert.equal(sandbox.styleWrites.filter((write) => write.id === 'dsba-fold-hide').length, initialWrites + 1)
  api.prehide.finish(pending, 'after-internal')
})
