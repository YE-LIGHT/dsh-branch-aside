import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const root = new URL('../', import.meta.url)
const clientSource = readFileSync(new URL('client.js', root), 'utf8')
const sourceSource = readFileSync(new URL('src/client.js', root), 'utf8')
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))

function loadClient() {
  let registration
  const sandbox = {
    console,
    window: {
      __ModuleLoader__: {
        load: (value) => { registration = value },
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
  }
  vm.runInNewContext(clientSource, sandbox)
  return registration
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
  const registration = loadClient()
  assert.equal(registration.id, pkg.name)
  assert.equal(typeof registration.factory, 'function')
})

test('apply registers slots without throwing', () => {
  const registration = loadClient()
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
