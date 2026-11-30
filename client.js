window.__ModuleLoader__.load({
  id: 'dsh-branch-aside',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    const NS = 'branch-aside'
    const TAB_ID = '@local/dsh-branch-aside'
    const KIND = 'branchaside'
    const PROTOCOL = 'branchaside'
    const ADDRESS_PREFIX = 'dsh-resource://branchaside/session/'
    const CONVERSATION_SLOT = 'branchaside.conversation'
    const SESSION_SOURCE = 'branchAside'
    const TITLE_TEXT = '旁支'
    const TITLE_PREFIX = '旁支 · '

    const zh = {
      'action.label': '旁支追问',
      'action.latest': '从最后一轮分叉（未能精确定位该轮）',
      'action.failed': '创建旁支失败',
      'action.unavailable': '无法定位这条回答对应的轮次',
      'tab.title': '旁支',
      'banner.based': '基于第 {seq} 个事件分叉',
      'banner.note': '主线继续推进不受影响；分支是分叉点的快照，看不到之后的对话。',
      'banner.archive': '归档',
      'banner.archiving': '归档中…',
      'banner.archiveTitle': '归档这个旁支（从左侧列表隐藏，可恢复）',
      'banner.archiveFailed': '归档失败：分支可能仍在运行，先停止再归档。',
      'footer.label': '旁支',
      'footer.title': '从当前对话最后一轮开一个旁支',
      'list.label': '旁支 {count}',
      'list.labelEmpty': '旁支',
      'list.buttonTitle': '查看旁支清单（可多选归档）',
      'list.title': '旁支清单',
      'list.group': '来源：{title}',
      'list.empty': '这个会话还没有旁支；点「新建旁支」或在回答上点分栏图标。',
      'list.create': '新建旁支',
      'list.selectAll': '全选',
      'list.clear': '取消全选',
      'list.archiveSelected': '归档选中 ({count})',
      'list.archiving': '归档中…',
      'list.done': '已归档 {count} 个；侧栏切到「隐藏已归档」后会从列表消失',
      'list.partial': '{ok} 个成功，{fail} 个失败',
      'list.opened': '已打开',
      'list.archived': '已归档',
      'list.unarchive': '取消归档',
      'list.open': '打开',
      'list.close': '关闭',
    }
    const en = {
      'action.label': 'Ask in a branch',
      'action.latest': 'Fork from the latest turn (this turn could not be located)',
      'action.failed': 'Could not create the branch',
      'action.unavailable': 'The turn for this reply is not available',
      'tab.title': 'Aside',
      'banner.based': 'Forked at event {seq}',
      'banner.note': 'The main chat keeps going; this branch is a snapshot at the fork point.',
      'banner.archive': 'Archive',
      'banner.archiving': 'Archiving…',
      'banner.archiveTitle': 'Archive this aside (hidden from the list, restorable)',
      'banner.archiveFailed': 'Archive failed: the branch may still be running; stop it first.',
      'footer.label': 'Aside',
      'footer.title': 'Open an aside from the latest turn',
      'list.label': 'Asides {count}',
      'list.labelEmpty': 'Asides',
      'list.buttonTitle': 'Open the aside list (multi-select archive)',
      'list.title': 'Aside list',
      'list.group': 'From: {title}',
      'list.empty': 'No asides yet. Use "New aside" or the split icon on a reply.',
      'list.create': 'New aside',
      'list.selectAll': 'Select all',
      'list.clear': 'Clear',
      'list.archiveSelected': 'Archive ({count})',
      'list.archiving': 'Archiving…',
      'list.done': 'Archived {count}; switch the sidebar to "Hide archived" to remove them from the list',
      'list.partial': '{ok} archived, {fail} failed',
      'list.opened': 'Open',
      'list.archived': 'Archived',
      'list.unarchive': 'Unarchive',
      'list.open': 'Open',
      'list.close': 'Close',
    }

    const ACTION_CSS = `
.dsba-action{display:inline-flex;align-items:center;justify-content:center;width:calc(28px + var(--dsh-content-font-delta, 0px));height:calc(28px + var(--dsh-content-font-delta, 0px));padding:6px;border:none;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.dsba-action svg{width:calc(17px + var(--dsh-content-font-delta, 0px));height:calc(17px + var(--dsh-content-font-delta, 0px))}
@media (hover: hover){.dsba-action:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}}
.dsba-action[data-unavailable]{cursor:default;opacity:.4}
@media (hover: hover){.dsba-action[data-unavailable]:hover{background:transparent;color:var(--dsw-alias-label-tertiary)}}
.dsba-footer{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:none;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer}
.dsba-footer svg{width:14px;height:14px}
.dsba-footer[data-unavailable]{cursor:default;opacity:.4}
`

    const TAB_CSS = `
.dsba-root{display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0}
.dsba-banner{display:flex;align-items:center;gap:8px;flex:none;padding:6px 10px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);border-bottom:1px solid var(--dsw-alias-border-secondary)}
.dsba-badge{flex:none;padding:0 6px;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);font-size:11px}
.dsba-note{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsba-archive{display:inline-flex;align-items:center;gap:4px;flex:none;height:22px;padding:0 8px;border:1px solid var(--dsw-alias-border-secondary);border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:11px;cursor:pointer}
.dsba-archive:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsba-archive[data-busy]{cursor:default;opacity:.5}
.dsba-body{flex:1;min-height:0;display:flex;width:100%}
`

    const CLEANUP_CSS = `
.dsba-clean{display:inline-flex;align-items:center;height:24px;padding:0 10px;border:1px solid var(--dsw-alias-border-secondary);border-radius:999px;background:transparent;color:var(--dsw-alias-label-tertiary);font-size:11px;cursor:pointer;white-space:nowrap}
.dsba-clean:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}
.dsba-clean:disabled{cursor:default;opacity:.5}
`

    const MODAL_CSS = `
.dsba-mask{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-start;justify-content:center;padding:12vh 16px 0;background:rgba(15,23,42,.28)}
.dsba-panel{width:min(560px,94vw);max-height:70vh;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#1f2329);border:1px solid var(--dsw-alias-border-secondary);border-radius:12px;box-shadow:0 18px 48px rgba(0,0,0,.22);overflow:hidden;font-size:13px}
.dsba-panel-head{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--dsw-alias-border-secondary)}
.dsba-panel-title{font-weight:600}
.dsba-panel-count{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font-size:12px}
.dsba-x{border:none;background:transparent;color:var(--dsw-alias-label-tertiary);font-size:18px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px}
.dsba-x:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsba-panel-body{flex:1;min-height:0;overflow:auto;padding:6px 8px}
.dsba-row{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:8px;cursor:pointer}
.dsba-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsba-row-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsba-tag{flex:none;font-size:11px;padding:0 6px;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-tertiary)}
.dsba-row-open{flex:none;font-size:11px;padding:2px 8px;border:1px solid var(--dsw-alias-border-secondary);border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.dsba-empty{padding:20px 12px;color:var(--dsw-alias-label-tertiary);text-align:center}
.dsba-panel-foot{display:flex;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid var(--dsw-alias-border-secondary)}
.dsba-link{border:none;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;padding:4px 6px;border-radius:6px}
.dsba-link:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dsba-notice{flex:1;font-size:12px;color:var(--dsw-alias-label-tertiary);min-width:0}
.dsba-primary{border:none;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);padding:5px 12px;border-radius:999px;font-size:12px;cursor:pointer}
.dsba-primary:disabled{opacity:.5;cursor:default}
`

    /** Parse one canonical branch address into the fork's routing facts. */
    function parseAddress(value) {
      let url
      try {
        url = new URL(value)
      } catch (_invalid) {
        return undefined
      }
      if (url.protocol !== 'dsh-resource:' || url.hostname.toLowerCase() !== PROTOCOL) return undefined
      const parts = url.pathname.split('/').filter(Boolean)
      if (parts.length !== 2 || parts[0] !== 'session') return undefined
      let childSessionId
      try {
        childSessionId = decodeURIComponent(parts[1])
      } catch (_invalidEncoding) {
        return undefined
      }
      const parentSessionId = url.searchParams.get('parent') || undefined
      const rawSeq = url.searchParams.get('at')
      const atSeq = rawSeq === null ? undefined : Number(rawSeq)
      return {
        childSessionId,
        parentSessionId,
        atSeq: Number.isFinite(atSeq) ? atSeq : undefined,
      }
    }

    function addressOf(meta) {
      const query = new URLSearchParams()
      if (meta.parentSessionId !== undefined) query.set('parent', meta.parentSessionId)
      if (meta.atSeq !== undefined) query.set('at', String(meta.atSeq))
      const suffix = query.toString()
      return ADDRESS_PREFIX + encodeURIComponent(meta.childSessionId) + (suffix === '' ? '' : '?' + suffix)
    }

    function waitForAbort(signal) {
      if (signal.aborted) return Promise.resolve()
      return new Promise((resolve) => {
        signal.addEventListener('abort', () => { resolve() }, { once: true })
      })
    }

    function BranchIcon() {
      return h('svg', {
        viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6,
        strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      },
      h('rect', { x: 3, y: 4, width: 18, height: 16, rx: 3 }),
      h('path', { d: 'M15 4v16' }),
      h('path', { d: 'M6.5 8.5h5M6.5 12h5' }))
    }

    /** Keep a rendering failure inside this tab instead of blanking the slot entry. */
    class BranchBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
      }

      static getDerivedStateFromError(error) {
        return { error }
      }

      componentDidCatch(error) {
        console.error('[dsh-branch-aside] branch panel failed', error)
      }

      render() {
        if (this.state.error !== null) {
          return h('div', {
            style: { padding: '12px', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' },
          }, '旁支面板渲染失败：' + String(this.state.error && this.state.error.message ? this.state.error.message : this.state.error))
        }
        return this.props.children
      }
    }

    function conversationText(t, key, params) {
      if (typeof t !== 'function') return key
      return params === undefined ? t(key) : t(key, params)
    }

    /** `旁支 · <父会话标题>` without nesting an existing prefix. */
    function branchTitle(ctx, parentSessionId) {
      const row = ctx.sessions.list.getSnapshot().byId[parentSessionId]
      const parent = (row !== undefined && typeof row.displayTitle === 'string' ? row.displayTitle : '').trim()
      const base = parent.startsWith(TITLE_PREFIX) ? parent.slice(TITLE_PREFIX.length) : parent
      return TITLE_PREFIX + (base.length > 0 ? base.slice(0, 28) : TITLE_TEXT)
    }

    /** Create one branch at the given boundary and reveal it beside the main chat. */
    function openBranch(ctx, sessionId, atSeq) {
      const onForkError = (error) => {
        console.error('[dsh-branch-aside] fork failed', error)
      }
      try {
        Promise.resolve(ctx.sessions.fork({
          sessionId,
          ...(atSeq === undefined ? {} : { atSeq }),
        })).then(async (childId) => {
          try {
            const result = await ctx.sessions.using(
              childId,
              { source: SESSION_SOURCE },
              (reference) => reference.binding.session.rename(branchTitle(ctx, sessionId)),
            )
            if (result !== undefined && result.ok === false) {
              console.warn('[dsh-branch-aside] branch rename rejected', result.error)
            }
          } catch (error) {
            console.warn('[dsh-branch-aside] branch rename failed', error)
          }
          try {
            ctx.sidebarRight.openResource(
              addressOf({ childSessionId: childId, parentSessionId: sessionId, atSeq }),
              { kind: KIND },
            )
          } catch (error) {
            console.error('[dsh-branch-aside] openResource failed', error)
          }
        }).catch(onForkError)
      } catch (error) {
        onForkError(error)
      }
    }

    /** An action in one finalized assistant message's footer. */
    function createBranchAction(ctx) {
      function readSeq(useChat, messageId) {
        if (typeof useChat !== 'function') return undefined
        return useChat((snapshot) => {
          try {
            const timeline = snapshot === undefined ? undefined : snapshot.timeline
            const turns = timeline === undefined ? undefined : timeline.turns
            if (turns === undefined || turns === null) return undefined
            const readable = typeof turns.values === 'function'
              ? turns
              : (typeof turns[Symbol.iterator] === 'function' ? turns : null)
            if (readable === null) return undefined
            for (const turn of readable) {
              if (turn === undefined || turn === null) continue
              const tail = typeof turn.data?.get === 'function' ? turn.data.get('turn-tail') : undefined
              const closing = tail === undefined ? undefined : tail.closing
              const finalNode = closing === undefined ? undefined : closing.finalNode
              if (finalNode !== undefined && finalNode.messageId === messageId) {
                return turn.end === undefined ? undefined : turn.end.seq
              }
            }
            const nodes = snapshot.nodes !== undefined && typeof snapshot.nodes.values === 'function'
              ? snapshot.nodes.values()
              : []
            for (let index = nodes.length - 1; index >= 0; index--) {
              const node = nodes[index]
              const data = node === undefined ? undefined : node.data
              if (data === undefined || data === null) continue
              const mid = data.finalNode?.messageId ?? data.messageId ?? data.closing?.finalNode?.messageId
              if (mid !== messageId) continue
              const seq = data.seq ?? data.anchorSeq ?? node.anchorSeq
              if (typeof seq === 'number') return seq
            }
            return undefined
          } catch (error) {
            console.warn('[dsh-branch-aside] seq lookup failed', error)
            return undefined
          }
        })
      }

      function BranchActionInner(props) {
        const { messageId, sessionId, useChat, useAccess, t } = props
        const seq = readSeq(useChat, messageId)
        const allowed = typeof useAccess === 'function' ? useAccess('session/fork') : true
        const [busy, setBusy] = React.useState(false)
        const available = allowed && !busy
        const exact = seq !== undefined
        const label = exact ? conversationText(t, 'action.label') : conversationText(t, 'action.latest')
        const onClick = React.useCallback(() => {
          if (!available) return
          setBusy(true)
          openBranch(ctx, sessionId, seq)
          React.startTransition(() => { setBusy(false) })
        }, [available, sessionId, seq])
        return h(React.Fragment, null,
          h('style', { key: 'style' }, ACTION_CSS),
          h('button', {
            key: 'button',
            type: 'button',
            className: 'dsba-action',
            title: available ? label : conversationText(t, 'action.unavailable'),
            'aria-label': label,
            'aria-disabled': available ? undefined : true,
            'data-unavailable': available ? undefined : '',
            onClick,
          }, h(BranchIcon)))
      }

      function BranchActionFallback(props) {
        const { sessionId, t } = props
        return h(React.Fragment, null,
          h('style', { key: 'style' }, ACTION_CSS),
          h('button', {
            key: 'button',
            type: 'button',
            className: 'dsba-action',
            title: conversationText(t, 'action.label'),
            'aria-label': conversationText(t, 'action.label'),
            onClick: () => openBranch(ctx, sessionId, undefined),
          }, h(BranchIcon)))
      }

      class ActionBoundary extends React.Component {
        constructor(props) {
          super(props)
          this.state = { failed: false }
        }

        static getDerivedStateFromError() {
          return { failed: true }
        }

        componentDidCatch(error) {
          console.error('[dsh-branch-aside] action entry failed', error)
        }

        render() {
          return this.state.failed ? this.props.fallback : this.props.children
        }
      }

      return function BranchAction(props) {
        return h(ActionBoundary, { fallback: h(BranchActionFallback, props) },
          h(BranchActionInner, props))
      }
    }

    /** A root-level entry: open a branch from the current Session's latest completed turn. */
    function createBranchFooterAction(ctx) {
      return function BranchFooterAction(props) {
        const { t } = props
        const [busy, setBusy] = React.useState(false)
        const currentSessionId = () => {
          const snapshot = ctx.sessions.list.getSnapshot()
          const row = Object.values(snapshot.byId).find((item) => (item.retainedBy?.mainView ?? 0) > 0)
          return row === undefined ? undefined : row.id
        }
        const onClick = React.useCallback(() => {
          if (busy) return
          const sessionId = currentSessionId()
          if (sessionId === undefined) return
          setBusy(true)
          openBranch(ctx, sessionId, undefined)
          React.startTransition(() => { setBusy(false) })
        }, [busy])
        return h(React.Fragment, null,
          h('style', { key: 'style' }, ACTION_CSS),
          h('button', {
            key: 'button',
            type: 'button',
            className: 'dsba-footer',
            title: conversationText(t, 'footer.title'),
            'aria-label': conversationText(t, 'footer.title'),
            onClick,
          }, h(BranchIcon), conversationText(t, 'footer.label')))
      }
    }

    /** One Session is a branch candidate of `base` when it was produced by fork or our rename. */
    function isBranchCandidate(row, base, sessionId) {
      if (row === undefined || row.id === sessionId || base === '') return false
      const title = typeof row.displayTitle === 'string' ? row.displayTitle : ''
      const renamed = TITLE_PREFIX + base
      if (title === renamed || title.startsWith(renamed + ' · ')) return true
      if (!title.startsWith(base + ' (')) return false
      return /^\d+\)$/.test(title.slice(base.length + 2))
    }

    /** Branch Session ids currently open in this Session's right sidebar. */
    function openBranchIds(sessionId) {
      const ids = new Set()
      try {
        const raw = localStorage.getItem('dsh.sidebar-right.v1.' + sessionId)
        if (raw === null) return ids
        const tabs = JSON.parse(raw)?.bySession?.[sessionId]?.layout?.tabs
        if (tabs === undefined || tabs === null) return ids
        for (const tab of Object.values(tabs)) {
          const contentId = tab?.contentId
          if (typeof contentId !== 'string' || !contentId.startsWith(ADDRESS_PREFIX)) continue
          const meta = parseAddress(contentId)
          if (meta !== undefined) ids.add(meta.childSessionId)
        }
      } catch (_storageUnavailable) {
        // An unreadable layout simply leaves every branch eligible.
      }
      return ids
    }

    /** Shared open state for the branch list popover. */
    function createBranchListStore() {
      let state = { open: false, sessionId: undefined, anchor: null }
      const listeners = new Set()
      const emit = () => { for (const listener of listeners) listener() }
      return {
        get: () => state,
        open: (sessionId, anchor) => { state = { open: true, sessionId, anchor: anchor ?? null }; emit() },
        close: () => { state = { ...state, open: false }; emit() },
        subscribe: (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
      }
    }

    /** Header entry: open the branch list for this Session. */
    function createBranchListButton(store) {
      return function BranchListButton(props) {
        const { sessionId, useSessions, t } = props
        const ids = useSessions((state) => state.ids)
        const byId = useSessions((state) => state.byId)
        const base = byId[sessionId]?.displayTitle
        if (typeof base !== 'string' || base === '') return null
        const count = ids
          .map((id) => byId[id])
          .filter((row) => row !== undefined && isBranchCandidate(row, base, sessionId))
          .length
        return h(React.Fragment, null,
          h('style', { key: 'style' }, CLEANUP_CSS),
          h('button', {
            key: 'button',
            type: 'button',
            className: 'dsba-clean',
            title: conversationText(t, 'list.buttonTitle'),
            onClick: (event) => {
              store.open(sessionId, event.currentTarget.getBoundingClientRect())
            },
          }, count > 0
            ? conversationText(t, 'list.label', { count })
            : conversationText(t, 'list.labelEmpty')))
      }
    }

    /** Modal overlay: group the Session's branches, multi-select, archive, or open one. */
    function createBranchListOverlay(ctx, store) {
      return function BranchListOverlay(props) {
        const { useSessions, useWorkspaces, t } = props
        const [, force] = React.useState(0)
        React.useEffect(() => store.subscribe(() => force((value) => value + 1)), [store])
        const state = store.get()
        const ids = useSessions((snapshot) => snapshot.ids)
        const byId = useSessions((snapshot) => snapshot.byId)
        const archivedIds = typeof useWorkspaces === 'function'
          ? useWorkspaces((snapshot) => snapshot.archivedSessionIds)
          : []
        const [selected, setSelected] = React.useState(new Set())
        const [busy, setBusy] = React.useState(false)
        const [notice, setNotice] = React.useState('')
        const panelRef = React.useRef(null)
        React.useEffect(() => {
          if (!state.open) return undefined
          setSelected(new Set())
          setNotice('')
          const onKey = (event) => { if (event.key === 'Escape') store.close() }
          const onDown = (event) => {
            const panel = panelRef.current
            if (panel !== null && panel !== undefined && !panel.contains(event.target)) store.close()
          }
          document.addEventListener('pointerdown', onDown, true)
          window.addEventListener('keydown', onKey)
          return () => {
            document.removeEventListener('pointerdown', onDown, true)
            window.removeEventListener('keydown', onKey)
          }
        }, [state.open])
        if (!state.open) return null
        const sessionId = state.sessionId
        const base = byId[sessionId]?.displayTitle
        const archived = new Set(Array.isArray(archivedIds) ? archivedIds : [])
        const openIds = openBranchIds(sessionId)
        const rows = (typeof base === 'string' ? ids : [])
          .map((id) => byId[id])
          .filter((row) => row !== undefined && isBranchCandidate(row, base, sessionId))
        const selectable = rows.filter((row) => !archived.has(row.id))
        const toggle = (id) => {
          if (archived.has(id)) return
          const next = new Set(selected)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          setSelected(next)
        }
        const closeArchivedTab = (id) => {
          try {
            let tabs = null
            const raw = localStorage.getItem('dsh.sidebar-right.v1.' + sessionId)
            if (raw !== null) tabs = JSON.parse(raw)?.bySession?.[sessionId]?.layout?.tabs ?? null
            if (tabs === null) {
              const snapshot = ctx.sidebarRight.store?.getSnapshot?.()
              tabs = snapshot?.bySession?.[sessionId]?.layout?.tabs ?? null
            }
            for (const [tabId, tab] of Object.entries(tabs ?? {})) {
              const contentId = tab?.contentId
              if (typeof contentId !== 'string' || !contentId.startsWith(ADDRESS_PREFIX)) continue
              const meta = parseAddress(contentId)
              if (meta !== undefined && meta.childSessionId === id) ctx.sidebarRight.close(tabId)
            }
          } catch (error) {
            console.warn('[dsh-branch-aside] close archived tab failed', error)
          }
        }
        const archiveSelected = () => {
          if (busy) return
          const targets = rows.filter((row) => selected.has(row.id) && !archived.has(row.id)).map((row) => row.id)
          if (targets.length === 0) return
          setBusy(true)
          setNotice('')
          let ok = 0
          let fail = 0
          const step = (index) => {
            if (index >= targets.length) {
              setBusy(false)
              setNotice(conversationText(t, fail === 0 ? 'list.done' : 'list.partial', { count: ok, ok, fail }))
              setSelected(new Set())
              return
            }
            Promise.resolve(ctx.uiWorkspace.archiveSession(targets[index]))
              .then(() => { ok++; closeArchivedTab(targets[index]) })
              .catch(() => { fail++ })
              .then(() => { step(index + 1) })
          }
          step(0)
        }
        const unarchive = (id) => {
          Promise.resolve(ctx.uiWorkspace.unarchiveSession(id))
            .catch((error) => { console.warn('[dsh-branch-aside] unarchive failed', error) })
        }
        const openExisting = (id) => {
          try {
            ctx.sidebarRight.openResource(
              addressOf({ childSessionId: id, parentSessionId: sessionId }),
              { kind: KIND },
            )
            store.close()
          } catch (error) {
            console.warn('[dsh-branch-aside] open branch from list failed', error)
          }
        }
        const allSelected = selectable.length > 0 && selectable.every((row) => selected.has(row.id))
        const rect = state.anchor
        const margin = 8
        const width = Math.min(560, window.innerWidth - margin * 2)
        const left = rect === null || rect === undefined
          ? margin
          : Math.max(margin, Math.min(rect.left, window.innerWidth - width - margin))
        const top = rect === null || rect === undefined
          ? 72
          : Math.max(margin, Math.min(rect.bottom + 6, window.innerHeight - 240))
        const panelStyle = {
          position: 'fixed', left, top, width,
          maxHeight: Math.max(240, Math.min(560, window.innerHeight - top - 16)),
          zIndex: 1000,
        }
        const content = h(React.Fragment, null,
          h('style', { key: 'style' }, MODAL_CSS),
          h('div', { key: 'panel', ref: panelRef, className: 'dsba-panel', style: panelStyle, onClick: (event) => event.stopPropagation() },
              h('div', { key: 'head', className: 'dsba-panel-head' },
                h('span', { className: 'dsba-panel-title' }, conversationText(t, 'list.title')),
                h('span', { className: 'dsba-panel-count' }, conversationText(t, 'list.group', { title: base ?? '' })),
                h('button', {
                  key: 'close', type: 'button', className: 'dsba-x',
                  'aria-label': conversationText(t, 'list.close'),
                  onClick: () => store.close(),
                }, '×')),
              h('div', { key: 'body', className: 'dsba-panel-body' },
                rows.length === 0
                  ? h('div', { className: 'dsba-empty' }, conversationText(t, 'list.empty'))
                  : rows.map((row) => {
                      const isArchived = archived.has(row.id)
                      return h('label', { key: row.id, className: 'dsba-row' },
                        h('input', {
                          type: 'checkbox',
                          checked: !isArchived && selected.has(row.id),
                          disabled: isArchived,
                          onChange: () => toggle(row.id),
                        }),
                        h('span', { className: 'dsba-row-title' }, row.displayTitle ?? row.id),
                        isArchived
                          ? h('span', { className: 'dsba-tag' }, conversationText(t, 'list.archived'))
                          : openIds.has(row.id)
                            ? h('span', { className: 'dsba-tag' }, conversationText(t, 'list.opened'))
                            : null,
                        isArchived
                          ? h('button', {
                              type: 'button',
                              className: 'dsba-row-open',
                              onClick: (event) => { event.preventDefault(); event.stopPropagation(); unarchive(row.id) },
                            }, conversationText(t, 'list.unarchive'))
                          : h('button', {
                              type: 'button',
                              className: 'dsba-row-open',
                              onClick: (event) => { event.preventDefault(); event.stopPropagation(); openExisting(row.id) },
                            }, conversationText(t, 'list.open')))
                    })),
              h('div', { key: 'foot', className: 'dsba-panel-foot' },
                h('button', {
                  key: 'create', type: 'button', className: 'dsba-link',
                  onClick: () => { openBranch(ctx, sessionId, undefined); store.close() },
                }, conversationText(t, 'list.create')),
                h('button', {
                  key: 'all', type: 'button', className: 'dsba-link',
                  onClick: () => setSelected(allSelected ? new Set() : new Set(selectable.map((row) => row.id))),
                }, conversationText(t, allSelected ? 'list.clear' : 'list.selectAll')),
                h('span', { key: 'notice', className: 'dsba-notice' }, notice),
                h('button', {
                  key: 'archive', type: 'button', className: 'dsba-primary',
                  disabled: busy || selected.size === 0,
                  onClick: archiveSelected,
                }, busy ? conversationText(t, 'list.archiving') : conversationText(t, 'list.archiveSelected', { count: selected.size })))))
        return typeof document === 'undefined' ? content : ReactDOM.createPortal(content, document.body)
      }
    }

    /** Render the shared Conversation content for the branch Session. */
    function FixedChatConversationView(props) {
      return props.renderSlot('conversation.session', { view: 'chat' })
    }

    /** Append the branch's first new question to its title: `旁支 · 父标题 · 问题摘要`. */
    function renameBranchTitle(ctx, sessionId, question) {
      const summary = question.replace(/\s+/g, ' ').trim().slice(0, 16)
      if (summary === '') return
      const row = ctx.sessions.list.getSnapshot().byId[sessionId]
      const current = row !== undefined && typeof row.displayTitle === 'string'
        ? row.displayTitle
        : TITLE_PREFIX + TITLE_TEXT
      const body = current.startsWith(TITLE_PREFIX) ? current.slice(TITLE_PREFIX.length) : current
      const parentPart = (body.split(' · ')[0] ?? '').trim() || TITLE_TEXT
      Promise.resolve(ctx.sessions.using(
        sessionId,
        { source: SESSION_SOURCE },
        (reference) => reference.binding.session.rename(TITLE_PREFIX + parentPart + ' · ' + summary),
      )).then((result) => {
        if (result !== undefined && result.ok === false) {
          console.warn('[dsh-branch-aside] branch title rename rejected', result.error)
        }
      }).catch((error) => {
        console.warn('[dsh-branch-aside] branch title rename failed', error)
      })
    }

    /** Watch the branch's own chat and rename it when the first new prompt arrives. */
    function createBranchNamer(ctx) {
      return function BranchNamer(props) {
        const { sessionId, useChat, onNamed } = props
        const latest = useChat((snapshot) => {
          const nodes = snapshot.nodes.values()
          for (let index = nodes.length - 1; index >= 0; index--) {
            const node = nodes[index]
            if (node === undefined || (node.kind !== 'user' && node.kind !== 'steering')) continue
            const blocks = node.data?.content ?? []
            const text = blocks
              .filter((block) => block.type === 'text' && typeof block.text === 'string')
              .map((block) => block.text)
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim()
            if (text === '') continue
            return (node.data?.time ?? 0) + '\u0000' + text
          }
          return ''
        })
        const initial = React.useRef(null)
        const renamed = React.useRef(false)
        React.useEffect(() => {
          if (initial.current === null) {
            if (latest !== '') initial.current = latest
            return
          }
          if (renamed.current || latest === initial.current) return
          renamed.current = true
          const question = latest.split('\u0000').slice(1).join('\u0000')
          renameBranchTitle(ctx, sessionId, question)
          if (typeof onNamed === 'function') onNamed()
        }, [latest])
        return null
      }
    }

    function createBranchConversation(ctx) {
      return function BranchConversation(props) {
        const { sessionId, useSession, useConversation, useSessions, useChat, renderFactorySlot } = props
        const session = useSession((value) => value)
        const conversation = useConversation((value) => value)
        const active = conversation.activeTargets.size > 0
          || (!session.blank && !session.awaitingFirstTurn)
          || session.running
        const shellPhase = active ? 'active' : session.promptAttempted ? 'engaging' : 'blank'
        const summaryBlank = useSessions((state) => state.byId[sessionId]?.blank)
        const settling = shellPhase === 'blank' && session.openState === 'loading' && summaryBlank !== true
        const hero = shellPhase === 'blank' && (session.openState === 'open' || summaryBlank === true)
        const phase = settling ? 'settling' : hero ? 'hero' : 'active'
        const Namer = React.useMemo(() => createBranchNamer(ctx), [ctx])
        return h(React.Fragment, null,
          typeof useChat === 'function' ? h(Namer, { sessionId, useChat }) : null,
          renderFactorySlot('conversation.content', { variant: 'embedded', phase, hero }, {
            slots: { views: FixedChatConversationView },
          }))
      }
    }

    function createBranchTab(ctx) {
      return function BranchTab(props) {
        const { useResource, useTabInfo, SessionProvider, renderSlot, t } = props
        const { tab } = useTabInfo()
        const resource = useResource(tab.contentId)
        const value = resource === undefined ? undefined : resource.value
        const [busy, setBusy] = React.useState(false)
        const [failed, setFailed] = React.useState(false)
        if (value === undefined || SessionProvider === undefined || typeof renderSlot !== 'function') return null
        const note = value.atSeq === undefined
          ? conversationText(t, 'banner.note')
          : conversationText(t, 'banner.based', { seq: value.atSeq }) + ' · ' + conversationText(t, 'banner.note')
        const archive = () => {
          if (busy) return
          setBusy(true)
          setFailed(false)
          Promise.resolve(ctx.uiWorkspace.archiveSession(value.childSessionId))
            .then(() => {
              try {
                ctx.sidebarRight.close(tab.id)
              } catch (error) {
                console.warn('[dsh-branch-aside] close branch tab failed', error)
              }
            })
            .catch((error) => {
              console.warn('[dsh-branch-aside] archive branch failed', error)
              setFailed(true)
              setBusy(false)
            })
        }
        return h('div', { className: 'dsba-root' },
          h('style', { key: 'style' }, TAB_CSS),
          h('div', { key: 'banner', className: 'dsba-banner' },
            h('span', { className: 'dsba-badge' }, conversationText(t, 'tab.title')),
            h('span', { className: 'dsba-note' }, failed ? conversationText(t, 'banner.archiveFailed') : note),
            h('button', {
              key: 'archive',
              type: 'button',
              className: 'dsba-archive',
              title: conversationText(t, 'banner.archiveTitle'),
              'aria-label': conversationText(t, 'banner.archiveTitle'),
              'data-busy': busy ? '' : undefined,
              disabled: busy,
              onClick: archive,
            }, conversationText(t, busy ? 'banner.archiving' : 'banner.archive'))),
          h('div', { key: 'body', className: 'dsba-body' },
            h(BranchBoundary, null,
              h(SessionProvider, { session: value.reference },
                renderSlot(CONVERSATION_SLOT, {})))))
      }
    }

    /** Resource provider: hold a retained reference to the forked Session. */
    function branchResourceProvider(sessions) {
      return {
        protocol: PROTOCOL,
        async *open(address, { signal }) {
          const meta = parseAddress(address)
          if (meta === undefined) throw new Error('dsh-branch-aside: invalid branch address "' + address + '"')
          if (signal.aborted) return
          const reference = sessions.retain(meta.childSessionId, { source: SESSION_SOURCE, signal })
          try {
            yield { ok: true, value: { ...meta, reference } }
            await waitForAbort(signal)
          } finally {
            reference.release()
          }
        },
      }
    }

    return {
      // sidebarRight is used by the click handler on this context; the tab
      // registry services are injected separately below.
      inject: ['slots', 'sessions', 'locale', 'sidebarRight', 'uiWorkspace'],
      apply(ctx) {
        console.info('[dsh-branch-aside] client apply')

        ctx.effect(() => ctx.locale.register(NS, {
          zh, en, ja: en, es: en, fr: en, de: en, ru: en, pt: en,
        }), 'dsh-branch-aside: locales')

        // Resource, tab type, and the tab body share the same optional services.
        ctx.inject(['resources', 'sidebarRightTabs'], (scope) => {
          try {
            scope.effect(() => scope.resources.register(branchResourceProvider(scope.sessions)),
              'dsh-branch-aside: branch chat resources')
            scope.effect(() => scope.sidebarRightTabs.register({
              id: TAB_ID,
              kind: KIND,
              patterns: [ADDRESS_PREFIX + '**'],
              priority: 'extension',
              canOpen: (address) => parseAddress(address) !== undefined,
              title: (address) => {
                const meta = parseAddress(address)
                if (meta === undefined) return TITLE_TEXT
                const row = scope.sessions.list.getSnapshot().byId[meta.childSessionId]
                return row === undefined || !row.displayTitle ? TITLE_TEXT : row.displayTitle
              },
            }), 'dsh-branch-aside: branch tab type')

            const BranchTab = createBranchTab(ctx)
            scope.slots.inject('sidebar.right.pane.tab', () => scope.slots.register({
              name: 'sidebar.right.pane.tab',
              key: TAB_ID,
              locale: NS,
              children: { [CONVERSATION_SLOT]: { kind: 'single', scope: 'session' } },
            }, BranchTab))

            const BranchConversation = createBranchConversation(ctx)
            scope.slots.inject(CONVERSATION_SLOT, () => scope.slots.register({
              name: CONVERSATION_SLOT,
              locale: NS,
            }, BranchConversation))
            console.info('[dsh-branch-aside] sidebar chat registered')
          } catch (error) {
            console.error('[dsh-branch-aside] sidebar chat registration failed', error)
          }
        })

        const BranchAction = createBranchAction(ctx)
        ctx.slots.inject('conversation.chat.assistant-actions', () => ctx.slots.register({
          name: 'conversation.chat.assistant-actions',
          id: 'branch-aside',
          order: 1,
          locale: NS,
        }, BranchAction))

        const BranchFooterAction = createBranchFooterAction(ctx)
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'branch-aside-footer',
          order: 100,
          locale: NS,
        }, BranchFooterAction))

        const branchList = createBranchListStore()
        const BranchListButton = createBranchListButton(branchList)
        ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
          name: 'conversation.session.header.actions',
          id: 'branch-aside-list',
          order: 30,
          locale: NS,
        }, BranchListButton))

        const BranchListOverlay = createBranchListOverlay(ctx, branchList)
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'branch-aside-list-overlay',
          locale: NS,
        }, BranchListOverlay))
        console.info('[dsh-branch-aside] actions registered')
      },
    }
  },
})

