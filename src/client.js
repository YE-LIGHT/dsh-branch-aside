window.__ModuleLoader__.load({
  id: '__DSH_PLUGIN_ID__',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    const NS = 'branch-aside'
    const TAB_ID = '__DSH_PLUGIN_ID__'
    const KIND = 'branchaside'
    const PROTOCOL = 'branchaside'
    const ADDRESS_PREFIX = 'dsh-resource://branchaside/session/'
    const CONVERSATION_SLOT = 'branchaside.conversation'
    const SESSION_SOURCE = 'branchAside'
    const TITLE_TEXT = '子会话'
    const TITLE_PREFIX = '旁支 · '

    function sidebarRightService(ctx) {
      try { if (typeof ctx.get === 'function') return ctx.get('sidebarRight') } catch { /* fall through */ }
      try { return ctx.sidebarRight } catch { return undefined }
    }


    const zh = {
      'action.label': '右侧开启子会话',
      'action.latest': '从最后一轮分叉（未能精确定位该轮）',
      'action.failed': '创建子会话失败',
      'action.unavailable': '无法定位这条回答对应的轮次',
      'tab.title': '子会话',
      'banner.based': '基于第 {seq} 个事件分叉',
      'banner.note': '主线继续推进不受影响；分支是分叉点的快照，看不到之后的对话。',
      'banner.archive': '归档',
      'banner.archiving': '归档中…',
      'banner.archiveTitle': '归档这个子会话（从左侧列表隐藏，可恢复）',
      'banner.archiveFailed': '归档失败：分支可能仍在运行，先停止再归档。',
      'footer.label': '右侧开启子会话',
      'footer.title': '从当前对话最后一轮在右侧开启子会话',
      'list.label': '子会话 {count}',
      'list.labelEmpty': '子会话',
      'list.buttonTitle': '查看子会话清单（可多选归档）',
      'list.title': '子会话清单',
      'list.group': '来源：{title}',
      'list.empty': '这个会话还没有子会话；点「新建子会话」或在回答上点分栏图标。',
      'list.create': '新建子会话',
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
      'action.label': 'Open child in right sidebar',
      'action.latest': 'Fork from the latest turn (this turn could not be located)',
      'action.failed': 'Could not create the branch',
      'action.unavailable': 'The turn for this reply is not available',
      'tab.title': 'Child session',
      'banner.based': 'Forked at event {seq}',
      'banner.note': 'The main chat keeps going; this branch is a snapshot at the fork point.',
      'banner.archive': 'Archive',
      'banner.archiving': 'Archiving…',
      'banner.archiveTitle': 'Archive this aside (hidden from the list, restorable)',
      'banner.archiveFailed': 'Archive failed: the branch may still be running; stop it first.',
      'footer.label': 'Open child on the right',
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
          }, '子会话面板渲染失败：' + String(this.state.error && this.state.error.message ? this.state.error.message : this.state.error))
        }
        return this.props.children
      }
    }

    function conversationText(t, key, params) {
      if (typeof t !== 'function') return key
      return params === undefined ? t(key) : t(key, params)
    }

    /** `旁支 · <父会话标题>` without nesting an existing prefix. */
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
          try { localStorage.setItem('dsba.parent.' + childId, sessionId) } catch { /* ignore */ }
          try {
            const right = sidebarRightService(ctx)
            right.openResource(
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
        /** Header entry: open the branch list for this Session. */
        /** Modal overlay: group the Session's branches, multi-select, archive, or open one. */
        const DIALOG_CSS = `
      .dsba-dialog-mask{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,23,42,.32)}
      .dsba-dialog{width:min(440px,94vw);max-height:74vh;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#1f2329);border:1px solid var(--dsw-alias-border-secondary);border-radius:12px;box-shadow:0 18px 48px rgba(0,0,0,.28);overflow:hidden;font-size:13px}
      .dsba-dialog-head{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--dsw-alias-border-secondary)}
      .dsba-dialog-title{font-weight:600;flex:none;font-size:14px}
      .dsba-dialog-sub{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font-size:12px}
      .dsba-dialog-close{flex:none;width:24px;height:24px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary);font-size:18px;line-height:24px;cursor:pointer}
      .dsba-dialog-close:hover{background:var(--dsw-alias-bg-hover,#f3f6fa)}
      .dsba-dialog-tools{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--dsw-alias-border-secondary);font-size:12px;color:var(--dsw-alias-label-tertiary)}
      .dsba-dialog-tool{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer;padding:3px 8px;border-radius:5px}
      .dsba-dialog-tool:hover{background:var(--dsw-alias-bg-hover,#f3f6fa)}
      .dsba-dialog-count{margin-left:auto}
      .dsba-dialog-list{display:flex;flex-direction:column;overflow:auto;padding:6px 8px;min-height:60px}
      .dsba-dialog-row{display:flex;align-items:center;gap:8px;padding:6px;border-radius:6px;cursor:pointer;font-size:13px}
      .dsba-dialog-row:hover{background:var(--dsw-alias-bg-hover,#f3f6fa)}
      .dsba-dialog-row input{flex:none;width:14px;height:14px;margin:0}
      .dsba-dialog-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
      .dsba-dialog-tag{flex:none;font-size:10px;color:var(--dsw-alias-label-tertiary)}
      .dsba-dialog-empty{padding:18px;text-align:center;color:var(--dsw-alias-label-tertiary)}
      .dsba-dialog-foot{display:flex;align-items:center;gap:8px;padding:10px 14px;border-top:1px solid var(--dsw-alias-border-secondary);justify-content:flex-end}
      .dsba-dialog-primary{height:30px;padding:0 12px;border:1px solid var(--dsw-alias-border-secondary);border-radius:8px;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary);font-size:12px;cursor:pointer}
      .dsba-dialog-primary:disabled{opacity:.45;cursor:default}
      .dsba-dialog-secondary{height:30px;padding:0 12px;border:1px solid var(--dsw-alias-border-secondary);border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;cursor:pointer}
      .dsba-dialog-secondary:disabled{opacity:.45;cursor:default}
    `

    function ensureDialogStyles() {
      if (typeof document === 'undefined') return
      const existing = document.getElementById('dsba-dialog-style')
      if (existing !== null) {
        if (existing.textContent !== DIALOG_CSS) existing.textContent = DIALOG_CSS
        return
      }
      const style = document.createElement('style')
      style.id = 'dsba-dialog-style'
      style.textContent = DIALOG_CSS
      document.head.appendChild(style)
    }

    /** Imperative multi-select archive dialog, independent of React slot mounting. */
        const FOLD_CSS = `
      .dsba-fold-toggle{display:inline-flex;align-items:center;justify-content:center;align-self:center;vertical-align:middle;width:24px;height:24px;padding:0;margin:0 1px 0 0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#8a94a6);font-size:16px;line-height:1;cursor:pointer;flex:none;transition:background .15s ease}
      .dsba-fold-toggle:hover{background:var(--dsw-alias-bg-hover,#f3f6fa);color:var(--dsw-alias-label-secondary,#5b6573)}
      .dsba-fold-toggle .dsba-fold-chev{display:block;width:16px;height:16px;transform-origin:50% 50%;transition:transform .18s ease}
      .dsba-fold-toggle[data-open="1"] .dsba-fold-chev{transform:rotate(90deg)}
      .dsba-fold-wrap{display:grid;grid-template-rows:0fr;transition:grid-template-rows .18s ease}
      .dsba-fold-wrap[data-open="1"]{grid-template-rows:1fr}
      .dsba-fold-inner{overflow:hidden;min-height:0}
      .dsba-fold-list{display:flex;flex-direction:column;margin:0 6px 4px 30px;padding:2px 0}
      .dsba-fold-actions{display:flex;align-items:center;flex-wrap:wrap;gap:2px;margin:0 6px 2px 30px;padding:0}
      .dsba-fold-wrap[data-select="0"] .dsba-fold-actions{display:none}
      .dsba-fold-check{flex:none;width:14px;height:14px;margin:0;accent-color:#7fc4ff;cursor:pointer}
      .dsba-fold-tool{padding:1px 5px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-tertiary,#8a94a6);font:inherit;font-size:11px;line-height:16px;cursor:pointer;transition:background .15s ease,color .15s ease}
      .dsba-fold-tool:hover:not(:disabled){background:var(--dsw-alias-bg-hover,#f3f6fa);color:var(--dsw-alias-label-secondary,#5b6573)}
      .dsba-fold-tool:disabled{opacity:.4;cursor:default}
      .dsba-fold-count{margin-left:auto;padding-left:6px;font-size:10px;color:var(--dsw-alias-label-tertiary,#8a94a6);white-space:nowrap}
      .dsba-fold-status{color:#c0392b;font-size:10px;margin-left:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px}
      .dsba-fold-item{display:flex;align-items:center;gap:6px;width:100%;padding:3px 8px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary,#5b6573);font:inherit;font-size:12px;text-align:left;cursor:pointer}
      .dsba-fold-item:hover{background:var(--dsw-alias-bg-hover,#f3f6fa)}
      .dsba-fold-item[data-active="1"]{background:var(--dsw-alias-bg-active,#eaf1f8)}
      .dsba-fold-item[data-indent="1"]{padding-left:20px}
      .dsba-fold-item[data-indent="2"]{padding-left:32px}
      .dsba-fold-dot{width:6px;height:6px;border-radius:50%;background:#7fc4ff;flex:none}
      .dsba-fold-dot[data-archived="1"]{background:#c3ccd8}
      .dsba-fold-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .dsba-fold-tag{margin-left:auto;font-size:10px;color:var(--dsw-alias-label-tertiary,#8a94a6);flex:none}
      .dsba-fold-item[data-new="1"]{animation:dsba-item-in .18s ease both}
      @keyframes dsba-item-in{from{opacity:0}to{opacity:1}}
      .dsba-fold-archive{flex:none;margin-left:auto;border:0;background:transparent;color:var(--dsw-alias-label-tertiary,#8a94a6);padding:2px;border-radius:4px;cursor:pointer;opacity:0;display:inline-flex;align-items:center;justify-content:center;transition:opacity .15s ease,background .15s ease}
      .dsba-fold-item:hover .dsba-fold-archive{opacity:1}
      .dsba-fold-archive:hover{background:var(--dsw-alias-bg-hover,#f3f6fa);color:var(--dsw-alias-label-secondary,#5b6573)}
      .dsba-fold-item .dsba-fold-tag{margin-left:6px}
      .dsba-fold-archive svg{display:block;width:18px;height:18px}
      .dsba-fold-item[data-archived="1"] .dsba-fold-title{color:var(--dsw-alias-label-tertiary,#8a94a6)}
      .dsba-fold-item[data-archived="1"] .dsba-fold-dot{background:#c3ccd8}
      .dsba-fold-item:not([data-archived="1"]) .dsba-fold-unarchive{display:none}
      .dsba-fold-item[data-archived="1"] .dsba-fold-archive-act{display:none}
    `

    /** Fold fork children under the parent row: toggle lives on the row, list below it. */
    function createBranchFold(ctx) {
      const state = { ids: [], byId: {}, archived: new Set() }
      const selections = new Map()
      const selectionMode = new Set()
      const openState = new Map()
      const listeners = new Set()
      let scheduled = false
      let applying = false
      let lastSync = 0
      let observer = null

      function notify() {
        for (const listener of listeners) {
          try { listener() } catch { /* ignore */ }
        }
      }

      function subscribe(listener) {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }

      function schedule() {
        if (scheduled || typeof document === 'undefined') return
        scheduled = true
        const wait = Math.max(0, 120 - (performance.now() - lastSync))
        setTimeout(() => {
          scheduled = false
          if (!applying) sync()
        }, wait)
      }

      function isOpen(id) {
        if (!openState.has(id)) {
          let value = false
          try { value = localStorage.getItem('dsba-fold.v2:' + id) === '1' } catch { value = false }
          openState.set(id, value)
        }
        return openState.get(id) === true
      }

      function toggle(id) {
        const next = !isOpen(id)
        openState.set(id, next)
        if (!next) { selectionMode.delete(id); selectionOf(id).clear() }
        try { localStorage.setItem('dsba-fold.v2:' + id, next ? '1' : '0') } catch { /* ignore */ }
        applyOpen(id, next)
        notify()
        schedule()
      }

      function applyOpen(parentId, open) {
        if (typeof document === 'undefined') return
        const container = document.querySelector('[data-sidebar-list-area]')
        if (container === null) return
        const wrap = container.querySelector(`[data-dsba-fold-wrap="${parentId}"]`)
        if (wrap !== null) wrap.dataset.open = open ? '1' : '0'
        const row = container.querySelector(`[data-row-key="session:${parentId}"]`)
        const button = row === null ? null : row.querySelector('.dsba-fold-toggle')
        if (button !== null) button.dataset.open = open ? '1' : '0'
        sync()
      }

      function ensureStyles() {
        const existing = document.getElementById('dsba-fold-style')
        if (existing !== null) {
          if (existing.textContent !== FOLD_CSS) existing.textContent = FOLD_CSS
          return
        }
        const style = document.createElement('style')
        style.id = 'dsba-fold-style'
        style.textContent = FOLD_CSS
        document.head.appendChild(style)
      }

      function hideStyles(hiddenIds) {
        let style = document.getElementById('dsba-fold-hide')
        if (style === null) {
          style = document.createElement('style')
          style.id = 'dsba-fold-hide'
          document.head.appendChild(style)
        }
        style.textContent = hiddenIds.length === 0
          ? ''
          : hiddenIds.map((id) => `[data-row-key="session:${id}"]{display:none!important}`).join('\n')
      }

      function resolveParent(id) {
        const row = state.byId[id]
        if (row?.origin === 'subagent') return undefined
        if (row?.parentId !== undefined && state.byId[row.parentId] !== undefined) return row.parentId
        try {
          const saved = localStorage.getItem('dsba.parent.' + id)
          if (saved !== null && state.byId[saved] !== undefined) return saved
        } catch { /* ignore */ }
        const title = typeof row?.displayTitle === 'string' ? row.displayTitle : ''
        if (title === '') return undefined
        if (!title.startsWith(TITLE_PREFIX)) {
          const match = title.match(/^(.*) \(\d+\)$/)
          if (match === null) return undefined
          const base = match[1]
          for (const other of state.ids) {
            if (other === id) continue
            if (state.byId[other]?.displayTitle === base) {
              try { localStorage.setItem('dsba.parent.' + id, other) } catch { /* ignore */ }
              return other
            }
          }
          return undefined
        }
        const rest = title.slice(TITLE_PREFIX.length)
        let best
        for (const other of state.ids) {
          if (other === id) continue
          const otherTitle = state.byId[other]?.displayTitle
          if (typeof otherTitle !== 'string' || otherTitle === '' || otherTitle.startsWith(TITLE_PREFIX)) continue
          if (rest === otherTitle || rest.startsWith(otherTitle + ' · ')) {
            if (best === undefined || otherTitle.length > (state.byId[best]?.displayTitle?.length ?? 0)) best = other
          }
        }
        if (best !== undefined) {
          try { localStorage.setItem('dsba.parent.' + id, best) } catch { /* ignore */ }
        }
        return best
      }

      function childMap() {
        const map = new Map()
        for (const id of state.ids) {
          const parent = resolveParent(id)
          if (typeof parent !== 'string' || parent === id) continue
          if (!map.has(parent)) map.set(parent, [])
          map.get(parent).push(id)
        }
        return map
      }

      function descendants(rootId, map, depth = 0) {
        const out = []
        for (const child of map.get(rootId) ?? []) {
          out.push({ id: child, depth })
          out.push(...descendants(child, map, depth + 1))
        }
        return out
      }

      function countChildren(parentId) {
        const map = childMap()
        return (map.get(parentId) ?? []).length
      }

      function signatureOf(items, parentId) {
        const mode = selectionMode.has(parentId) ? 's' : 'n'
        return mode + '|' + items.map((item) => {
          const row = state.byId[item.id]
          const active = (row?.retainedBy?.mainView ?? 0) > 0 ? '1' : '0'
          return item.id + ':' + item.depth + ':' + (state.archived.has(item.id) ? '1' : '0') + ':' + active
        }).join('|')
      }

      function selectionOf(parentId) {
        if (!selections.has(parentId)) selections.set(parentId, new Set())
        return selections.get(parentId)
      }

      function listIds(wrap) {
        return Array.from(wrap.querySelectorAll('.dsba-fold-item')).map((el) => el.dataset.id)
      }

      function refreshActions(wrap, parentId) {
        const actions = wrap.querySelector('.dsba-fold-actions')
        if (actions === null) return
        const ids = listIds(wrap)
        const selected = selectionOf(parentId)
        const archive = actions.querySelector('[data-act="archive"]')
        const restore = actions.querySelector('[data-act="restore"]')
        const count = actions.querySelector('.dsba-fold-count')
        const toArchive = ids.filter((id) => selected.has(id) && !state.archived.has(id))
        const toRestore = ids.filter((id) => selected.has(id) && state.archived.has(id))
        if (archive !== null) {
          archive.disabled = toArchive.length === 0
          archive.textContent = toArchive.length === 0 ? '归档' : '归档（' + toArchive.length + '）'
        }
        if (restore !== null) {
          restore.disabled = toRestore.length === 0
          restore.textContent = toRestore.length === 0 ? '恢复' : '恢复（' + toRestore.length + '）'
        }
        if (count !== null) count.textContent = '已选 ' + selected.size + ' / ' + ids.length
      }

      function exitSelection(parentId) {
        selectionMode.delete(parentId)
        selectionOf(parentId).clear()
        schedule()
      }

      function buildActions(wrap, parentId) {
        const actions = document.createElement('div')
        actions.className = 'dsba-fold-actions'
        const all = document.createElement('button')
        all.type = 'button'
        all.className = 'dsba-fold-tool'
        all.dataset.act = 'all'
        all.textContent = '全选'
        const archive = document.createElement('button')
        archive.type = 'button'
        archive.className = 'dsba-fold-tool'
        archive.dataset.act = 'archive'
        archive.textContent = '归档'
        const restore = document.createElement('button')
        restore.type = 'button'
        restore.className = 'dsba-fold-tool'
        restore.dataset.act = 'restore'
        restore.textContent = '恢复'
        const done = document.createElement('button')
        done.type = 'button'
        done.className = 'dsba-fold-tool'
        done.dataset.act = 'done'
        done.textContent = '退出'
        const count = document.createElement('span')
        count.className = 'dsba-fold-count'
        const status = document.createElement('span')
        status.className = 'dsba-fold-status'
        all.addEventListener('click', (event) => {
          event.preventDefault()
          event.stopPropagation()
          const ids = listIds(wrap)
          const selected = selectionOf(parentId)
          const every = ids.length > 0 && ids.every((id) => selected.has(id))
          selected.clear()
          if (!every) for (const id of ids) selected.add(id)
          for (const checkbox of wrap.querySelectorAll('.dsba-fold-check')) {
            const row = checkbox.closest('.dsba-fold-item')
            if (row === null) continue
            checkbox.checked = selected.has(row.dataset.id)
          }
          refreshActions(wrap, parentId)
        })
        for (const button of [archive, restore, done]) {
          button.addEventListener('click', (event) => {
            event.preventDefault()
            event.stopPropagation()
            void handleToolClick(button)
          })
        }
        actions.append(all, archive, restore, done, count, status)
        return actions
      }

      async function handleToolClick(button) {
        const wrap = button.closest('.dsba-fold-wrap')
        if (wrap === null) return
        const parentId = wrap.dataset.dsbaFoldWrap
        if (parentId === undefined) return
        const act = button.dataset.act
        const selected = selectionOf(parentId)
        const status = wrap.querySelector('.dsba-fold-status')
        if (act === 'done') { exitSelection(parentId); return }
        if (act !== 'archive' && act !== 'restore') return
        if (status !== null) status.textContent = ''
        const ids = listIds(wrap).filter((id) => act === 'archive'
          ? selected.has(id) && !state.archived.has(id)
          : selected.has(id) && state.archived.has(id))
        const archive = wrap.querySelector('[data-act="archive"]')
        const restore = wrap.querySelector('[data-act="restore"]')
        if (archive !== null) archive.disabled = true
        if (restore !== null) restore.disabled = true
        let failed = ''
        for (const id of ids) {
          try {
            if (act === 'archive') await ctx.uiWorkspace.archiveSession(id, { stopActivity: true })
            else await ctx.uiWorkspace.unarchiveSession(id)
          } catch (error) {
            failed = error && error.message ? String(error.message) : String(error)
            console.warn('[dsh-branch-aside] ' + act + ' branch failed', error)
          }
        }
        if (failed !== '') {
          if (status !== null) status.textContent = (act === 'archive' ? '归档失败：' : '恢复失败：') + failed
          refreshActions(wrap, parentId)
          return
        }
        exitSelection(parentId)
      }

      function fillItems(list, items, parentId) {
        const previousIds = new Set((list.dataset.ids || '').split(',').filter(Boolean))
        list.textContent = ''
        const selected = selectionOf(parentId)
        for (const item of items) {
          const row = state.byId[item.id]
          const element = document.createElement('div')
          element.className = 'dsba-fold-item'
          element.dataset.id = item.id
          if (previousIds.size > 0 && !previousIds.has(item.id)) element.dataset.new = '1'
          if ((row?.retainedBy?.mainView ?? 0) > 0) element.dataset.active = '1'
          if (item.depth > 0) element.dataset.indent = String(Math.min(item.depth, 2))
          let checkbox = null
          if (selectionMode.has(parentId)) {
            checkbox = document.createElement('input')
            checkbox.type = 'checkbox'
            checkbox.className = 'dsba-fold-check'
            checkbox.checked = selected.has(item.id)
            checkbox.addEventListener('click', (event) => event.stopPropagation())
            checkbox.addEventListener('change', () => {
              if (checkbox.checked) selected.add(item.id)
              else selected.delete(item.id)
              const wrap = element.closest('.dsba-fold-wrap')
              if (wrap !== null) refreshActions(wrap, parentId)
            })
            element.append(checkbox)
          }
          const dot = document.createElement('span')
          dot.className = 'dsba-fold-dot'
          if (state.archived.has(item.id)) dot.dataset.archived = '1'
          const title = document.createElement('span')
          title.className = 'dsba-fold-title'
          const name = typeof row?.displayTitle === 'string' && row.displayTitle !== '' ? row.displayTitle : item.id
          title.textContent = name
          title.title = name
          element.append(dot, title)
          if (state.archived.has(item.id)) element.dataset.archived = '1'
          const archiveSvg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"none\" stroke-width=\"1.5\"><path d=\"M13.5 2.5H2.5C1.94772 2.5 1.5 2.94772 1.5 3.5V4.5C1.5 5.05228 1.94772 5.5 2.5 5.5H13.5C14.0523 5.5 14.5 5.05228 14.5 4.5V3.5C14.5 2.94772 14.0523 2.5 13.5 2.5Z\" stroke=\"currentColor\"></path><path d=\"M2.5 5.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V5.5\" stroke=\"currentColor\"></path><path d=\"M6.5 9.5H9.5\" stroke=\"currentColor\"></path></svg>"
          const unarchiveSvg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 20 20\" fill=\"none\" stroke-width=\"1.5\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.8659 2.05975C17.2603 2.05995 18.3913 3.19096 18.3914 4.58527V5.4874C18.3914 6.02747 18.2192 6.52672 17.9303 6.93735C17.9336 6.96524 17.9388 6.99318 17.9388 7.02195V12.8884C17.9388 13.6345 17.9395 14.2379 17.8996 14.7254C17.8642 15.1593 17.7936 15.5499 17.6373 15.9141L17.5654 16.0685C17.278 16.6328 16.8405 17.1046 16.3038 17.434L16.0679 17.5661C15.66 17.7739 15.2196 17.8598 14.7237 17.9003C14.2362 17.9401 13.6327 17.9405 12.8867 17.9405H7.11122C6.36511 17.9405 5.76171 17.9401 5.27418 17.9003C4.84051 17.8649 4.44949 17.7952 4.08545 17.6391L3.93104 17.5661C3.36673 17.2785 2.89392 16.8414 2.56465 16.3044L2.43245 16.0685C2.22473 15.6608 2.13878 15.2211 2.09825 14.7254C2.05841 14.2379 2.05912 13.6345 2.05912 12.8884V7.02195C2.05912 6.99284 2.06422 6.96449 2.06758 6.93629C1.77931 6.52592 1.60858 6.02687 1.60858 5.4874V4.58527C1.60876 3.19084 2.73962 2.05975 4.1341 2.05975H15.8659ZM16.4984 7.92936C16.296 7.98169 16.0847 8.01288 15.8659 8.01291H4.1341C3.91478 8.01291 3.70246 7.98194 3.49955 7.92936V12.8884C3.49955 13.6582 3.50053 14.1927 3.53445 14.608C3.56769 15.0146 3.62923 15.244 3.71635 15.415L3.7925 15.5514C3.98339 15.8627 4.25749 16.1165 4.58464 16.2833L4.72529 16.3435C4.88095 16.3993 5.08638 16.4402 5.39158 16.4651C5.80685 16.4991 6.34138 16.5001 7.11122 16.5001H12.8867C13.6564 16.5001 14.1911 16.499 14.6063 16.4651C15.0128 16.432 15.2423 16.3703 15.4133 16.2833L15.5508 16.2061C15.8618 16.0152 16.116 15.7419 16.2827 15.415L16.3429 15.2732C16.3985 15.1177 16.4396 14.9128 16.4645 14.608C16.4985 14.1927 16.4984 13.6583 16.4984 12.8884V7.92936ZM4.1341 3.50019C3.53511 3.50019 3.0492 3.98631 3.04902 4.58527V5.4874C3.04902 6.08649 3.535 6.57248 4.1341 6.57248H15.8659C16.4648 6.57228 16.951 6.08638 16.951 5.4874V4.58527C16.9509 3.98644 16.4647 3.50038 15.8659 3.50019H4.1341Z\" fill=\"currentColor\"></path><path d=\"M10 14.1V10.1M7.85 12.05L10 9.9L12.15 12.05\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>"
          const archiveButton = document.createElement('button')
          archiveButton.type = 'button'
          archiveButton.className = 'dsba-fold-archive dsba-fold-archive-act'
          archiveButton.title = '归档会话'
          archiveButton.setAttribute('aria-label', '归档会话')
          archiveButton.innerHTML = archiveSvg
          archiveButton.addEventListener('click', (event) => {
            event.preventDefault()
            event.stopPropagation()
            void (async () => {
              try { await ctx.uiWorkspace.archiveSession(item.id, { stopActivity: true }) } catch (error) {
                console.warn('[dsh-branch-aside] item archive failed', error)
              }
            })()
          })
          const unarchiveButton = document.createElement('button')
          unarchiveButton.type = 'button'
          unarchiveButton.className = 'dsba-fold-archive dsba-fold-unarchive'
          unarchiveButton.title = '取消归档'
          unarchiveButton.setAttribute('aria-label', '取消归档')
          unarchiveButton.innerHTML = unarchiveSvg
          unarchiveButton.addEventListener('click', (event) => {
            event.preventDefault()
            event.stopPropagation()
            void (async () => {
              try { await ctx.uiWorkspace.unarchiveSession(item.id) } catch (error) {
                console.warn('[dsh-branch-aside] item unarchive failed', error)
              }
            })()
          })
          element.append(archiveButton, unarchiveButton)
          element.addEventListener('click', (event) => {
            if (checkbox !== null && event.target === checkbox) return
            if (event.target instanceof Element && event.target.closest('.dsba-fold-archive') !== null) return
            event.preventDefault()
            event.stopPropagation()
            try { ctx.uiWorkspace.openSession(item.id) } catch (error) {
              console.warn('[dsh-branch-aside] open branch from fold failed', error)
            }
          })
          list.append(element)
        }
        list.dataset.ids = items.map((item) => item.id).join(',')
      }

      function ensureContent(wrap, parentId, items, sig) {
        let inner = wrap.querySelector('.dsba-fold-inner')
        if (inner === null) {
          inner = document.createElement('div')
          inner.className = 'dsba-fold-inner'
          wrap.append(inner)
        }
        let list = inner.querySelector('.dsba-fold-list')
        if (list === null) {
          list = document.createElement('div')
          list.className = 'dsba-fold-list'
          list.dataset.sig = sig
          fillItems(list, items, parentId)
          inner.replaceChildren(buildActions(wrap, parentId), list)
          refreshActions(wrap, parentId)
          return
        }
        if (list.dataset.sig !== sig) {
          fillItems(list, items, parentId)
          list.dataset.sig = sig
          refreshActions(wrap, parentId)
        }
      }

      function sync() {
        lastSync = performance.now()
        if (typeof document === 'undefined') return
        ensureStyles()
        const container = document.querySelector('[data-sidebar-list-area]')
        if (container === null) return
        const rows = new Map()
        for (const element of container.querySelectorAll('[data-row-key^="session:"]')) {
          const key = element.getAttribute('data-row-key') ?? ''
          if (key.startsWith('session:')) rows.set(key.slice('session:'.length), element)
        }
        const map = childMap()
        const roots = new Set()
        for (const parentId of map.keys()) if (rows.has(parentId)) roots.add(parentId)

        const wraps = new Map()
        for (const wrap of Array.from(container.querySelectorAll('.dsba-fold-wrap'))) {
          const id = wrap.dataset.dsbaFoldWrap
          if (id === undefined || !roots.has(id)) { wrap.remove(); continue }
          const kept = wraps.get(id)
          if (kept === undefined) { wraps.set(id, wrap); continue }
          const row = rows.get(id)
          if (kept.previousElementSibling !== row && wrap.previousElementSibling === row) {
            kept.remove()
            wraps.set(id, wrap)
          } else {
            wrap.remove()
          }
        }

        for (const old of container.querySelectorAll('.dsba-fold-toggle')) {
          const owner = old.closest('[data-row-key^="session:"]')
          const key = owner === null ? '' : (owner.getAttribute('data-row-key') ?? '')
          const id = key.startsWith('session:') ? key.slice('session:'.length) : ''
          if (!roots.has(id)) old.remove()
        }
        for (const parentId of roots) {
          const row = rows.get(parentId)
          if (row === undefined) continue
          const items = descendants(parentId, map)
          if (items.length === 0) continue
          const toggles = row.querySelectorAll('.dsba-fold-toggle')
          for (let index = 1; index < toggles.length; index += 1) toggles[index].remove()
          let button = toggles.length === 0 ? null : toggles[0]
          if (button === null) {
            button = document.createElement('button')
            button.type = 'button'
            button.className = 'dsba-fold-toggle'
          }
          button.dataset.parent = parentId
          const title = row.querySelector(':scope > span[class*="title"]')
          if (title !== null) {
            if (button.nextSibling !== title || button.parentElement !== row) row.insertBefore(button, title)
          } else if (button.parentElement !== row) {
            row.insertBefore(button, row.firstChild)
          }
          const open = isOpen(parentId)
          let chev = button.querySelector('.dsba-fold-chev')
          if (chev === null || chev.tagName.toLowerCase() !== 'svg') {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            svg.setAttribute('class', 'dsba-fold-chev')
            svg.setAttribute('viewBox', '0 0 16 16')
            svg.setAttribute('width', '16')
            svg.setAttribute('height', '16')
            svg.setAttribute('aria-hidden', 'true')
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            path.setAttribute('d', 'M6 3.5 10.5 8 6 12.5')
            path.setAttribute('fill', 'none')
            path.setAttribute('stroke', 'currentColor')
            path.setAttribute('stroke-width', '2')
            path.setAttribute('stroke-linecap', 'round')
            path.setAttribute('stroke-linejoin', 'round')
            svg.append(path)
            chev = svg
          } else {
            chev.setAttribute('width', '16')
            chev.setAttribute('height', '16')
            const path = chev.querySelector('path')
            if (path !== null) path.setAttribute('stroke-width', '2')
          }
          if (button.childNodes.length !== 1 || button.firstChild !== chev) button.replaceChildren(chev)
          button.dataset.open = open ? '1' : '0'
          button.title = (open ? '收起' : '展开') + '子会话（' + items.length + '）'
        }

        applying = true
        try {
          for (const mask of document.querySelectorAll('.dsba-dialog-mask')) mask.remove()
          for (const legacy of container.querySelectorAll('[data-dsba-fold-list]')) {
            if (legacy.closest('.dsba-fold-wrap') === null) legacy.remove()
          }
          for (const stale of container.querySelectorAll('[data-dsba-fold]')) stale.remove()
          for (const old of container.querySelectorAll('[data-dsba-fold-list]')) {
            if (old.closest('.dsba-fold-wrap') === null) old.remove()
          }
          for (const wrap of container.querySelectorAll('[data-dsba-fold-wrap]')) {
            const parentId = wrap.dataset.dsbaFoldWrap
            if (parentId === undefined || !roots.has(parentId)) wrap.remove()
          }
          const hiddenIds = []
          for (const parentId of roots) {
            const items = descendants(parentId, map)
            const row = rows.get(parentId)
            if (items.length === 0 || row === undefined) continue
            for (const item of items) hiddenIds.push(item.id)
            const sig = signatureOf(items, parentId)
            let wrap = wraps.get(parentId) ?? null
            if (wrap !== null && wrap.dataset.version !== '8') { wrap.remove(); wrap = null }
            if (wrap === null) {
              wrap = document.createElement('div')
              wrap.className = 'dsba-fold-wrap'
              wrap.dataset.dsbaFoldWrap = parentId
              wrap.dataset.version = '8'
              wrap.dataset.open = '0'
              const inner = document.createElement('div')
              inner.className = 'dsba-fold-inner'
              wrap.append(inner)
              row.insertAdjacentElement('afterend', wrap)
            } else if (wrap.previousElementSibling !== row) {
              row.insertAdjacentElement('afterend', wrap)
            }
            wraps.set(parentId, wrap)
            const open = isOpen(parentId)
            wrap.dataset.open = open ? '1' : '0'
            wrap.dataset.select = selectionMode.has(parentId) ? '1' : '0'
            if (open) {
              if (wrap.__dsbaCleanup !== undefined) { clearTimeout(wrap.__dsbaCleanup); wrap.__dsbaCleanup = undefined }
              ensureContent(wrap, parentId, items, sig)
            } else if (wrap.querySelector('.dsba-fold-list') !== null) {
              if (wrap.__dsbaCleanup === undefined) {
                wrap.__dsbaCleanup = setTimeout(() => {
                  wrap.__dsbaCleanup = undefined
                  if (!isOpen(parentId)) {
                    const inner = wrap.querySelector('.dsba-fold-inner')
                    if (inner !== null) inner.replaceChildren()
                  }
                }, 240)
              }
            }
          }
          for (const wrap of Array.from(document.querySelectorAll('.dsba-fold-wrap'))) {
            const id = wrap.dataset.dsbaFoldWrap
            if (id === undefined || !roots.has(id)) { wrap.remove(); continue }
            const kept = wraps.get(id)
            if (kept === undefined || wrap !== kept) { wrap.remove(); continue }
            if (!isOpen(id)) wrap.dataset.open = '0'
          }
          hideStyles(hiddenIds)
        } finally {
          applying = false
        }
      }

      function Controller(props) {
        const { useSessions, useWorkspaces } = props
        const ids = useSessions((snapshot) => snapshot.ids)
        const byId = useSessions((snapshot) => snapshot.byId)
        const archivedIds = typeof useWorkspaces === 'function'
          ? useWorkspaces((snapshot) => snapshot.archivedSessionIds)
          : []
        state.ids = ids
        state.byId = byId
        state.archived = new Set(Array.isArray(archivedIds) ? archivedIds : [])
        React.useEffect(() => {
          const stop = (event) => {
            const target = event.target
            if (!(target instanceof Element)) return
            const archiveButton = target.closest('.dsba-fold-archive')
            if (archiveButton !== null && event.type === 'click') {
              event.preventDefault()
              event.stopImmediatePropagation()
              const itemEl = archiveButton.closest('.dsba-fold-item')
              const id = itemEl === null ? undefined : itemEl.dataset.id
              if (id !== undefined) {
                if ((itemEl !== null && itemEl.dataset.archived === '1') || archiveButton.classList.contains('dsba-fold-unarchive')) {
                  void ctx.uiWorkspace.unarchiveSession(id).catch((error) => { console.warn('[dsh-branch-aside] item unarchive failed', error) })
                } else {
                  void ctx.uiWorkspace.archiveSession(id, { stopActivity: true }).catch((error) => { console.warn('[dsh-branch-aside] item archive failed', error) })
                }
              }
              return
            }
            const toolButton = target.closest('.dsba-fold-tool')
            if (toolButton !== null && event.type === 'click' && toolButton.dataset.act !== 'all') {
              event.preventDefault()
              event.stopImmediatePropagation()
              void handleToolClick(toolButton)
              return
            }
            const toggleButton = target.closest('.dsba-fold-toggle')
            if (toggleButton !== null) {
              event.stopImmediatePropagation()
              if (event.type !== 'click') return
              event.preventDefault()
              const parentId = toggleButton.dataset.parent
              if (typeof parentId === 'string' && parentId !== '') toggle(parentId)
              return
            }
          }
          for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
            document.addEventListener(type, stop, true)
          }
          return () => {
            for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
              document.removeEventListener(type, stop, true)
            }
          }
        }, [])
        React.useEffect(() => {
          notify()
          sync()
          if (observer === null && typeof MutationObserver !== 'undefined') {
            const isRelevant = (node) => {
              if (!(node instanceof Element)) return false
              if (node.matches('[data-row-key^="session:"], .dsba-fold-wrap, .dsba-fold-toggle, .dsba-fold-list')) return true
              return node.querySelector('[data-row-key^="session:"], .dsba-fold-wrap, .dsba-fold-toggle, .dsba-fold-list') !== null
            }
            observer = new MutationObserver((records) => {
              for (const record of records) {
                for (const node of record.addedNodes) if (isRelevant(node)) { schedule(); return }
                for (const node of record.removedNodes) if (isRelevant(node)) { schedule(); return }
              }
            })
            const container = document.querySelector('[data-sidebar-list-area]')
            if (container !== null) observer.observe(container, { childList: true, subtree: true })
          }
          return () => {
            if (observer !== null) { observer.disconnect(); observer = null }
          }
        }, [ids, byId, archivedIds])
        return null
      }

      function Toggle(props) {
        const { sessionId } = props
        const [, force] = React.useState(0)
        React.useEffect(() => subscribe(() => force((value) => value + 1)), [])
        const count = countChildren(sessionId)
        if (count === 0) return null
        const open = isOpen(sessionId)
        return h('button', {
          type: 'button',
          className: 'dsba-fold-toggle',
          'data-parent': sessionId,
          title: open ? '收起子会话（' + count + '）' : '展开子会话（' + count + '）',
          onClick: (event) => {
            event.preventDefault()
            event.stopPropagation()
            toggle(sessionId)
          },
        }, open ? '▾' : '▸', ' ', String(count))
      }

      function openFor(parentId) {
        selectionMode.add(parentId)
        openState.set(parentId, true)
        applyOpen(parentId, true)
        sync()
        requestAnimationFrame(() => {
          const container = document.querySelector('[data-sidebar-list-area]')
          if (container === null) return
          const wrap = container.querySelector('[data-dsba-fold-wrap="' + parentId + '"]')
          if (wrap !== null) wrap.dataset.open = '1'
        })
      }

      return { Controller, Toggle, open: openFor }
    }

    /** Branch children of a Session by title prefix; subagent sessions never count. */
    function branchChildrenOf(ids, byId, parentId) {
      const parent = byId[parentId]
      if (parent === undefined) return []
      const base = typeof parent.displayTitle === 'string' ? parent.displayTitle : ''
      if (base === '') return []
      const prefix = TITLE_PREFIX + base
      return ids.filter((id) => {
        const row = byId[id]
        if (row === undefined || row.origin === 'subagent') return false
        try {
          if (localStorage.getItem('dsba.parent.' + id) === parentId) return true
        } catch { /* ignore */ }
        const title = row.displayTitle
        if (title === prefix || title.startsWith(prefix + ' · ')) {
          try { localStorage.setItem('dsba.parent.' + id, parentId) } catch { /* ignore */ }
          return true
        }
        return false
      })
    }

    /** Multi-select archive dialog opened from the Session context menu. */
        /** Render the shared Conversation content for the branch Session. */
    function FixedChatConversationView(props) {
      return props.renderSlot('conversation.session', { view: 'chat' })
    }

    /** Append the branch's first new question to its title: `旁支 · 父标题 · 问题摘要`. */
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
                sidebarRightService(ctx)?.close(tab.id)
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

        const fold = createBranchFold(ctx)
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'branch-aside-fold',
        }, fold.Controller))
        ctx.inject(['contextMenus'], (menu) => {
          try {
            menu.effect(() => menu.contextMenus.register({
              id: 'branch-aside.archive-branches',
              target: 'session',
              order: 550,
              observe: () => [ctx.sessions.list],
              resolve: ({ sessionId }) => {
                const snapshot = ctx.sessions.list.getSnapshot()
                const branches = branchChildrenOf(snapshot.ids, snapshot.byId, sessionId)
                if (branches.length === 0) return []
                return [{
                  id: 'branch-aside.archive-branches',
                  label: '子会话归档',
                  icon: { key: 'workspace.archive' },
                  run: () => fold.open(sessionId),
                }]
              },
            }), 'dsh-branch-aside: session branch archive menu')
          } catch (error) {
            console.warn('[dsh-branch-aside] session menu registration failed', error)
          }
        })
        console.info('[dsh-branch-aside] actions registered')
      },
    }
  },
})

