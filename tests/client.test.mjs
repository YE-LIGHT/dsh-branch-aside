import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const root = new URL('../', import.meta.url)
const clientSource = readFileSync(new URL('client.js', root), 'utf8')
const sourceSource = readFileSync(new URL('src/client.js', root), 'utf8')
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))

function createSandbox(hooks = false) {
  const sandbox = {
    console,
    __DSBA_TEST_HOOKS__: hooks,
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
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {},
      removeEventListener: () => {},
      createElement: () => ({ append() {}, addEventListener() {}, style: {}, dataset: {} }),
      body: { appendChild: () => {} },
    },
    setTimeout,
    clearTimeout,
    requestAnimationFrame: (callback) => callback(),
    MutationObserver: class { observe() {} disconnect() {} },
    Element: class {},
    URL,
    URLSearchParams,
  }
  const context = vm.createContext(sandbox)
  vm.runInContext(clientSource, context)
  if (hooks) {
    sandbox.registration.factory(() => fakeReact())
    sandbox.__DSBA_TEST__ = context.__DSBA_TEST__
  }
  return sandbox
}

function fakeReact() {
  return {
    createElement: (...args) => ({ args }),
    Fragment: Symbol('Fragment'),
    useState: (value) => [value, () => {}],
    useEffect: () => {},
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
  const registration = createSandbox().registration
  const plugin = registration.factory(() => fakeReact())
  const { ctx, registered } = context()
  assert.equal(typeof plugin.apply, 'function')
  plugin.apply(ctx)
  assert.ok(registered.length > 0)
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
