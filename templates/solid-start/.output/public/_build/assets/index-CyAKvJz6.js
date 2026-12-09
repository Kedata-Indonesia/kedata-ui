import {
  C as e,
  E as t,
  F as n,
  I as r,
  N as i,
  O as a,
  S as o,
  _ as s,
  f as c,
  g as l,
  i as u,
  k as ee,
  l as d,
  o as f,
  r as p,
  t as m,
  v as h,
  y as g,
} from './web-CiSVXki0.js'
function _(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e]
}
var v = (e) => e?.constructor.name === `Array`,
  y = (e, t) => {
    if (e.length !== t.length) return !1
    for (let n = 0; n < e.length; n++) if (!b(e[n], t[n])) return !1
    return !0
  },
  b = (e, t) => {
    if (Object.is(e, t)) return !0
    if ((e == null && t != null) || (e != null && t == null)) return !1
    if (typeof e?.isEqual == `function` && typeof t?.isEqual == `function`) return e.isEqual(t)
    if (typeof e == `function` && typeof t == `function`) return e.toString() === t.toString()
    if (v(e) && v(t)) return y(Array.from(e), Array.from(t))
    if (typeof e != `object` || typeof t != `object`) return !1
    let n = Object.keys(t ?? Object.create(null)),
      r = n.length
    if (Object.keys(e).length !== r) return !1
    for (let t = 0; t < r; t++) if (!Reflect.has(e, n[t])) return !1
    for (let i = 0; i < r; i++) {
      let r = n[i]
      if (!b(e[r], t[r])) return !1
    }
    return !0
  },
  x = (e) => Array.isArray(e),
  S = (e) => typeof e == `object` && !!e,
  C = (e) => S(e) && !x(e),
  w = (e) => typeof e == `number` && !Number.isNaN(e),
  T = (e) => typeof e == `string`,
  E = (e) => typeof e == `function`,
  D = (e, t) => Object.hasOwn(e, t),
  O = (e) => Object.prototype.toString.call(e),
  k = Function.prototype.toString,
  A = k.call(Object),
  te = (e) => {
    if (!S(e) || O(e) != `[object Object]` || ie(e)) return !1
    let t = Object.getPrototypeOf(e)
    if (t === null) return !0
    let n = D(t, `constructor`) && t.constructor
    return typeof n == `function` && n instanceof n && k.call(n) == A
  },
  ne = (e) => typeof e == `object` && !!e && `$$typeof` in e && `props` in e,
  re = (e) => typeof e == `object` && !!e && `__v_isVNode` in e,
  ie = (e) => ne(e) || re(e),
  ae =
    (...e) =>
    (...t) => {
      e.forEach((e) => {
        e?.(...t)
      })
    }
function oe(e) {
  if (!te(e) || e === void 0) return e
  let t = Reflect.ownKeys(e).filter((e) => typeof e == `string`),
    n = {}
  for (let r of t) {
    let t = e[r]
    t !== void 0 && (n[r] = oe(t))
  }
  return n
}
function se(...e) {
  ;(e.length === 1 ? e[0] : e[1], e.length !== 2 || e[0])
}
function ce(...e) {
  ;(e.length === 1 ? e[0] : e[1], e.length !== 2 || e[0])
}
function j(e, t) {
  if (e == null) throw Error(t())
}
function le(e, t) {
  return `${e} returned \`undefined\`. Seems you forgot to wrap component within ${t}`
}
function M(e = {}) {
  let {
      strict: t = !0,
      hookName: n = `useContext`,
      providerName: i = `Provider`,
      errorMessage: a,
      defaultValue: o,
    } = e,
    c = s(o)
  function l() {
    let e = r(c)
    if (!e && t) {
      let e = Error(a ?? le(n, i))
      throw (
        (e.name = `ContextError`),
        D(Error, `captureStackTrace`) && E(Error.captureStackTrace) && Error.captureStackTrace(e, l),
        e
      )
    }
    return e
  }
  return [c.Provider, l, c]
}
var [ue, N] = M({ hookName: `useFieldContext`, providerName: `<FieldProvider />`, strict: !1 }),
  de = (...e) =>
    e
      .map((e) => e?.trim?.())
      .filter(Boolean)
      .join(` `),
  fe = (...e) =>
    Array.from(
      new Set(
        de(...e)
          .split(/\s+/)
          .filter(Boolean),
      ),
    ).join(` `),
  pe = /((?:--)?(?:\w+-?)+)\s*:\s*([\s\S]*)/,
  me = (e) => {
    let t = {},
      n = (e) => {
        let n = pe.exec(e)
        n && (t[n[1]] = n[2])
      },
      r = 0,
      i = 0,
      a = ``,
      o = !1
    for (let t = 0; t < e.length; t++) {
      let s = e[t]
      o
        ? s === `*` && e[t + 1] === `/` && ((o = !1), t++)
        : a
          ? (s === `\\` && t++, s === a && (a = ``))
          : s === `\\`
            ? t++
            : s === `/` && e[t + 1] === `*`
              ? ((o = !0), t++)
              : s === `"` || s === `'`
                ? (a = s)
                : s === `(`
                  ? i++
                  : s === `)` && i
                    ? i--
                    : s === `;` && !i && (n(e.slice(r, t)), (r = t + 1))
    }
    return (n(e.slice(r)), t)
  },
  he = (e, t) => {
    if (T(e)) {
      if (T(t)) return `${e};${t}`
      e = me(e)
    } else T(t) && (t = me(t))
    return Object.assign({}, e ?? {}, t ?? {})
  }
function ge(...e) {
  let t = {}
  for (let n of e) {
    if (!n) continue
    for (let e in t)
      t[e] =
        e.startsWith(`on`) && typeof t[e] == `function` && typeof n[e] == `function`
          ? ae(n[e], t[e])
          : e === `className` || e === `class`
            ? de(t[e], n[e])
            : e === `style`
              ? he(t[e], n[e])
              : e === `data-ownedby`
                ? fe(t[e], n[e])
                : n[e] === void 0
                  ? t[e]
                  : n[e]
    for (let e in n) t[e] === void 0 && (t[e] = n[e])
    let e = Object.getOwnPropertySymbols(n)
    for (let r of e) t[r] = n[r]
  }
  return t
}
function _e() {
  let e = new Map()
  return {
    claim(t) {
      let n = Symbol(t)
      return (e.set(t, n), n)
    },
    isReplaced(t, n) {
      return e.get(t) !== n
    },
  }
}
var P = `.`,
  ve = `#`,
  ye = new WeakMap(),
  be = new WeakMap()
function F(e) {
  return e.join(P)
}
function xe(e) {
  return e.includes(P)
}
function Se(e) {
  return e.startsWith(ve)
}
function Ce(e) {
  return e.startsWith(P)
}
function we(e) {
  return Se(e) ? e.slice(1) : e
}
function I(e, t) {
  return e ? `${e}${P}${t}` : t
}
function Te(e) {
  let t = new Map(),
    n = new Map(),
    r = (e, i) => {
      t.set(e, i)
      let a = i.id
      a && (n.has(a) && ce(`[zag-js] Duplicate state id: "${a}"`), n.set(a, e))
      let o = i.states
      if (o) {
        ;(j(i.initial, () => `[zag-js] Compound state "${e}" has child states but no "initial" property`),
          i.initial in o ||
            ce(`[zag-js] Compound state "${e}" has initial "${String(i.initial)}" which is not a child state`))
        for (let [t, n] of Object.entries(o)) {
          if (!n) continue
          let i = I(e, t)
          r(i, n)
        }
      }
    }
  for (let [t, n] of Object.entries(e.states)) n && r(t, n)
  return { index: t, idIndex: n }
}
function L(e) {
  let t = ye.get(e)
  if (t) return t
  let { index: n, idIndex: r } = Te(e)
  return (ye.set(e, n), be.set(e, r), n)
}
function Ee(e, t) {
  return (L(e), be.get(e)?.get(t))
}
function De(e) {
  return e ? String(e).split(P).filter(Boolean) : []
}
function R(e, t) {
  if (!t) return []
  let n = L(e),
    r = De(t),
    i = [],
    a = []
  for (let e of r) {
    a.push(e)
    let t = F(a),
      r = n.get(t)
    if (!r) break
    i.push({ path: t, state: r })
  }
  return i
}
function z(e, t) {
  let n = L(e),
    r = De(t)
  if (!r.length) return t
  let i = []
  for (let e of r) {
    i.push(e)
    let r = F(i)
    if (!n.has(r)) return t
  }
  let a = F(i),
    o = n.get(a)
  for (; o?.initial;) {
    let e = `${a}${P}${o.initial}`,
      t = n.get(e)
    if (!t) break
    ;((a = e), (o = t))
  }
  return a
}
function Oe(e, t) {
  return L(e).has(t)
}
function ke(e, t, n) {
  let r = String(t)
  if (Se(r)) {
    let t = we(r),
      n = Ee(e, t)
    return (j(n, () => `[zag-js] Unknown state id: "${t}"`), z(e, n))
  }
  if (Ce(r) && n) return z(e, I(n, r.slice(1)))
  if (!xe(r) && n) {
    let t = De(n)
    for (let n = t.length - 1; n >= 1; n--) {
      let i = I(t.slice(0, n).join(P), r)
      if (Oe(e, i)) return z(e, i)
    }
    if (Oe(e, r)) return z(e, r)
  }
  return z(e, r)
}
function Ae(e, t, n) {
  let r = R(e, t)
  for (let e = r.length - 1; e >= 0; e--) {
    let t = r[e]?.state.on?.[n]
    if (t) return { transitions: t, source: r[e]?.path }
  }
  return { transitions: e.on?.[n], source: void 0 }
}
function je(e, t, n, r) {
  let i = t ? R(e, t) : [],
    a = R(e, n),
    o = 0
  for (; o < i.length && o < a.length && i[o]?.path === a[o]?.path;) o += 1
  let s = i.slice(o).reverse(),
    c = a.slice(o),
    l = i[i.length - 1]?.path === a[a.length - 1]?.path
  return (r && l && ((s = i.slice().reverse()), (c = a)), { exiting: s, entering: c })
}
function Me(e, t) {
  return e ? e === t || e.startsWith(`${t}${P}`) : !1
}
function Ne(e, t, n) {
  return R(e, t).some((e) => e.state.tags?.includes(n))
}
function Pe(e) {
  return (L(e), e)
}
var B = ((e) => ((e.NotStarted = `Not Started`), (e.Started = `Started`), (e.Stopped = `Stopped`), e))({}),
  V = `__init__`,
  Fe = (e) => typeof e == `object` && !!e,
  H = (e) => (e ? `` : void 0),
  Ie = (e) => (e ? `true` : void 0),
  Le = 9,
  Re = (e) => Fe(e) && e.nodeType === Le,
  ze = (e) => Fe(e) && e === e.window
function Be(e) {
  return e ? He(e.getRootNode()) === e : !1
}
function Ve(e) {
  return Re(e) ? e : ze(e) ? e.document : (e?.ownerDocument ?? document)
}
function He(e) {
  let t = e.activeElement
  for (; t?.shadowRoot;) {
    let e = t.shadowRoot.activeElement
    if (!e || e === t) break
    t = e
  }
  return t
}
function U(e) {
  '@babel/helpers - typeof'
  return (
    (U =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? (e) => typeof e
        : (e) =>
            e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype
              ? `symbol`
              : typeof e),
    U(e)
  )
}
function Ue(e, t) {
  if (U(e) != `object` || !e) return e
  var n
  if (typeof Symbol < `u` && (n = e[Symbol.toPrimitive]) !== void 0) {
    var r = n.call(e, t || `default`)
    if (U(r) != `object`) return r
    throw TypeError(`@@toPrimitive must return a primitive value.`)
  }
  return (t === `string` ? String : Number)(e)
}
function We(e) {
  var t = Ue(e, `string`)
  return U(t) == `symbol` ? t : t + ``
}
function W(e, t, n) {
  return (
    (t = We(t)) in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var Ge = class e {
  constructor() {
    ;(W(this, `id`, null),
      W(this, `fn_cleanup`, void 0),
      W(this, `cleanup`, () => {
        this.cancel()
      }))
  }
  static create() {
    return new e()
  }
  request(e) {
    ;(this.cancel(),
      (this.id = globalThis.requestAnimationFrame(() => {
        ;((this.id = null), (this.fn_cleanup = e?.()))
      })))
  }
  cancel() {
    ;(this.id !== null && (globalThis.cancelAnimationFrame(this.id), (this.id = null)),
      this.fn_cleanup?.(),
      (this.fn_cleanup = void 0))
  }
  isActive() {
    return this.id !== null
  }
}
function Ke(e) {
  let t = Ge.create()
  return (t.request(e), t.cleanup)
}
function qe(e, t) {
  if (!e) return
  let { attributes: n, callback: r } = t,
    i = new (e.ownerDocument.defaultView || window).MutationObserver((e) => {
      for (let t of e) t.type === `attributes` && t.attributeName && n.includes(t.attributeName) && r(t)
    })
  return (i.observe(e, { attributes: !0, attributeFilter: n }), () => i.disconnect())
}
function Je(e, t) {
  let { defer: n } = t,
    r = n ? Ke : (e) => e(),
    i = []
  return (
    i.push(
      r(() => {
        let n = typeof e == `function` ? e() : e
        i.push(qe(n, t))
      }),
    ),
    () => {
      i.forEach((e) => e?.())
    }
  )
}
function Ye(e, t) {
  let { callback: n } = t
  if (!e) return
  let r = new (e.ownerDocument.defaultView || window).MutationObserver(n)
  return (r.observe(e, { childList: !0, subtree: !0 }), () => r.disconnect())
}
function Xe(e, t) {
  let { defer: n } = t,
    r = n ? Ke : (e) => e(),
    i = []
  return (
    i.push(
      r(() => {
        let n = typeof e == `function` ? e() : e
        i.push(Ye(n, t))
      }),
    ),
    () => {
      i.forEach((e) => e?.())
    }
  )
}
function Ze(e) {
  let t = () => e.getRootNode?.() ?? document,
    n = () => Ve(t()),
    r = () => n().defaultView ?? window,
    i = () => He(t()),
    a = (e) => t().getElementById(e)
  return { ...e, getRootNode: t, getDoc: n, getWin: r, getActiveElement: i, isActiveElement: Be, getById: a }
}
function G(e) {
  let t = e().value ?? e().defaultValue,
    r = e().isEqual ?? Object.is,
    [i, a] = o(t),
    s = g(() => e().value !== void 0),
    c = { current: i() }
  h(() => {
    let t = s() ? e().value : i()
    c.current = t
  })
  let l = (t) => {
    let o = n(() => (s() ? e().value : i())),
      c = E(t) ? t(o) : t
    ;(e().debug && console.log(`[bindable > ${e().debug}] setValue`, { next: c, prev: o }),
      s() || a(c),
      r(c, o) || e().onChange?.(c, o))
  }
  function u() {
    let t = s() ? e().value : i
    return E(t) ? t() : t
  }
  return {
    initial: t,
    ref: c,
    get: u,
    set: l,
    invoke(t, n) {
      e().onChange?.(t, n)
    },
    hash(t) {
      return e().hash?.(t) ?? String(t)
    },
  }
}
;((G.cleanup = (e) => {
  a(() => e())
}),
  (G.ref = (e) => {
    let t = e
    return {
      get: () => t,
      set: (e) => {
        t = e
      },
    }
  }))
function Qe(e) {
  let t = { current: e }
  return {
    get(e) {
      return t.current[e]
    },
    set(e, n) {
      t.current[e] = n
    },
  }
}
function $e(e) {
  return E(e) ? e() : e
}
var et = (e, t) => {
  let r = n(() => e.map((e) => $e(e)))
  h(() => {
    let n = e.map((e) => $e(e))
    n.some((e, t) => !b(r[t], e)) && ((r = n), t())
  })
}
function tt(e, r = {}) {
  let i = g(() => {
      let { id: e, ids: t, getRootNode: n } = K(r)
      return Ze({ id: e, ids: t, getRootNode: n })
    }),
    o = (...t) => {
      e.debug && console.log(...t)
    },
    s = rt(g(() => e.props?.({ props: oe(K(r)), scope: i() }) ?? K(r))),
    c = e.context?.({
      prop: s,
      bindable: G,
      get scope() {
        return i()
      },
      flush: nt,
      getContext() {
        return l
      },
      getComputed() {
        return w
      },
      getRefs() {
        return v
      },
      getEvent() {
        return m()
      },
    }),
    l = {
      get(e) {
        return c?.[e].get()
      },
      set(e, t) {
        c?.[e].set(t)
      },
      initial(e) {
        return c?.[e].initial
      },
      hash(e) {
        let t = c?.[e].get()
        return c?.[e].hash(t)
      },
    },
    u = { current: new Map() },
    d = { current: null },
    f = { current: null },
    p = { current: { type: `` } },
    m = () =>
      t(p.current, {
        current() {
          return p.current
        },
        previous() {
          return f.current
        },
      }),
    h = () =>
      t(D, {
        matches(...e) {
          let t = D.get()
          return e.some((e) => Me(t, e))
        },
        hasTag(t) {
          return Ne(e, D.get(), t)
        },
      }),
    v = Qe(e.refs?.({ prop: s, context: l }) ?? {}),
    y = () => ({
      state: h(),
      context: l,
      event: m(),
      prop: s,
      send: A,
      action: b,
      guard: x,
      track: et,
      refs: v,
      computed: w,
      flush: nt,
      get scope() {
        return i()
      },
      choose: C,
    }),
    b = (t) => {
      let n = E(t) ? t(y()) : t
      if (!n) return
      let r = n.map((t) => {
        let n = e.implementations?.actions?.[t]
        return (n || se(`[zag-js] No implementation found for action "${JSON.stringify(t)}"`), n)
      })
      for (let e of r) e?.(y())
    },
    x = (t) => {
      if (E(t)) return t(y())
      let n = e.implementations?.guards?.[t]
      return (n || se(`[zag-js] No implementation found for guard "${JSON.stringify(t)}"`), n?.(y()))
    },
    S = (t) => {
      let n = E(t) ? t(y()) : t
      if (!n) return
      let r = n.map((t) => {
          let n = e.implementations?.effects?.[t]
          return (n || se(`[zag-js] No implementation found for effect "${JSON.stringify(t)}"`), n)
        }),
        i = []
      for (let e of r) {
        let t = e?.(y())
        t && i.push(t)
      }
      return () => i.forEach((e) => e?.())
    },
    C = (e) =>
      _(e).find((e) => {
        let t = !e.guard
        return (T(e.guard) ? (t = !!x(e.guard)) : E(e.guard) && (t = e.guard(y())), t)
      }),
    w = (t) => (
      j(e.computed, () => `[zag-js] No computed object found on machine`),
      (0, e.computed[t])({ context: l, event: p.current, prop: s, refs: v, scope: i(), computed: w })
    ),
    D = G(() => ({
      defaultValue: ke(e, e.initialState({ prop: s })),
      onChange(t, n) {
        let { exiting: r, entering: i } = je(e, n, t, d.current?.reenter)
        if (
          (r.forEach((e) => {
            ;(u.current.get(e.path)?.(), u.current.delete(e.path))
          }),
          r.forEach((e) => {
            b(e.state?.exit)
          }),
          b(d.current?.actions),
          i.forEach((e) => {
            let t = S(e.state?.effects)
            if (t) {
              let n = u.current.get(e.path)
              u.current.set(e.path, n ? ae(n, t) : t)
            }
          }),
          n === `__init__`)
        ) {
          b(e.entry)
          let t = S(e.effects)
          if (t) {
            let e = u.current.get(V)
            u.current.set(V, e ? ae(e, t) : t)
          }
        }
        i.forEach((e) => {
          b(e.state?.entry)
        })
      },
    })),
    O = B.NotStarted
  a(() => {
    O === B.Started &&
      (o(`unmounting...`),
      (O = B.Stopped),
      u.current.forEach((e) => e?.()),
      (u.current = new Map()),
      (d.current = null),
      b(e.exit))
  })
  let k = _e(),
    A = (t) => {
      let r = t.replaces,
        i = r ? k.claim(r) : void 0
      queueMicrotask(() => {
        if ((r && i && k.isReplaced(r, i)) || O !== B.Started) return
        ;((f.current = p.current), (p.current = t))
        let a = n(() => D.get()),
          { transitions: s, source: c } = Ae(e, a, t.type),
          l = C(s)
        if (!l) return
        d.current = l
        let u = ke(e, l.target ?? a, c)
        ;(o(`transition`, t.type, l.target || a, `(${l.actions})`),
          u === a ? (l.reenter ? D.invoke(a, a) : b(l.actions)) : D.set(u))
      })
    }
  return (
    e.watch?.(y()),
    ee(() => {
      let e = O === B.Started
      ;((O = B.Started), o(e ? `rehydrating...` : `initializing...`), D.invoke(D.initial, V))
    }),
    {
      state: h(),
      send: A,
      context: l,
      prop: s,
      get scope() {
        return i()
      },
      refs: v,
      computed: w,
      event: m(),
      getStatus: () => O,
    }
  )
}
function nt(e) {
  e()
}
function K(e) {
  return E(e) ? e() : e
}
function rt(e) {
  return (t) => e()[t]
}
function q(...e) {
  let t = {}
  for (let n = 0; n < e.length; n++) {
    let r = e[n]
    if ((typeof r == `function` && (r = r()), r)) {
      let n = Object.getOwnPropertyDescriptors(r)
      for (let r in n)
        r in t ||
          Object.defineProperty(t, r, {
            enumerable: !0,
            get() {
              let t = {}
              if (r === `style` || r === `class` || r === `className` || r === `data-ownedby` || r.startsWith(`on`)) {
                for (let n = 0; n < e.length; n++) {
                  let i = e[n]
                  ;(typeof i == `function` && (i = i()), (t = ge(t, { [r]: (i || {})[r] })))
                }
                return t[r]
              }
              for (let t = e.length - 1; t >= 0; t--) {
                let n,
                  i = e[t]
                if ((typeof i == `function` && (i = i()), (n = (i || {})[r]), n !== void 0)) return n
              }
            },
          })
    }
  }
  return t
}
function it(e) {
  return new Proxy(
    {},
    {
      get(t, n) {
        return n === `style` ? (t) => e({ style: t }).style : e
      },
    },
  )
}
var at = {
    onFocus: `onFocusIn`,
    onBlur: `onFocusOut`,
    onDoubleClick: `onDblClick`,
    onChange: `onInput`,
    defaultChecked: `checked`,
    defaultValue: `value`,
    htmlFor: `for`,
    className: `class`,
  },
  ot = (e) => (e.startsWith(`--`) ? e : pt(e))
function st(e) {
  return e in at ? at[e] : e
}
var ct = it((e) => {
  let t = {}
  for (let n in e) {
    let r = e[n]
    ;(n !== `readOnly` || r !== !1) &&
      (n === `style` && C(r) ? (t.style = lt(r)) : n === `children` ? T(r) && (t.textContent = r) : (t[st(n)] = r))
  }
  return t
})
function lt(e) {
  let t = {}
  for (let n in e) {
    let r = e[n]
    ;(T(r) || w(r)) && (t[ot(n)] = r)
  }
  return t
}
var ut = /[A-Z]/g,
  dt = /^ms-/
function ft(e) {
  return `-` + e.toLowerCase()
}
var J = {}
function pt(e) {
  if (Object.hasOwn(J, e)) return J[e]
  let t = e.replace(ut, ft)
  return (J[e] = dt.test(t) ? `-` + t : t)
}
var Y = (e) => (n) => {
  let [r, a] = i(n, [`asChild`])
  return r.asChild
    ? r.asChild((e) => {
        let [, t] = i(a, [`ref`])
        return q(t, e)
      })
    : l(m, t({ component: e }, a))
}
function mt() {
  let e = new Map()
  return new Proxy(Y, {
    apply(e, t, n) {
      return Y(n[0])
    },
    get(t, n) {
      let r = n
      return (e.has(r) || e.set(r, Y(r)), e.get(r))
    },
  })
}
var X = mt(),
  ht = (e) => {
    let t = N(),
      n = q(() => t().getErrorTextProps(), e)
    return l(c, {
      get when() {
        return t?.().invalid
      },
      get children() {
        return l(X.span, n)
      },
    })
  },
  gt = (e) => {
    let t = N(),
      n = q(() => t().getHelperTextProps(), e)
    return l(X.span, n)
  },
  _t = (e) => {
    let t = N(),
      n = q(() => t?.().getInputProps(), e)
    return l(X.input, n)
  },
  Z = (e, t = []) => ({
    parts: (...n) => {
      if (vt(t)) return Z(e, n)
      throw Error(`createAnatomy().parts(...) should only be called once. Did you mean to use .extendWith(...) ?`)
    },
    extendWith: (...n) => Z(e, [...t, ...n]),
    omit: (...n) =>
      Z(
        e,
        t.filter((e) => !n.includes(e)),
      ),
    rename: (e) => Z(e, t),
    keys: () => t,
    build: () =>
      [...new Set(t)].reduce(
        (t, n) =>
          Object.assign(t, {
            [n]: {
              selector: [
                `&[data-scope="${Q(e)}"][data-part="${Q(n)}"]`,
                `& [data-scope="${Q(e)}"][data-part="${Q(n)}"]`,
              ].join(`, `),
              attrs: { 'data-scope': Q(e), 'data-part': Q(n) },
            },
          }),
        {},
      ),
  }),
  Q = (e) =>
    e
      .replace(/([A-Z])([A-Z])/g, `$1-$2`)
      .replace(/([a-z])([A-Z])/g, `$1-$2`)
      .replace(/[\s_]+/g, `-`)
      .toLowerCase(),
  vt = (e) => e.length === 0,
  $ = Z(`field`)
    .parts(`root`, `errorText`, `helperText`, `input`, `label`, `select`, `textarea`, `requiredIndicator`)
    .build(),
  yt = (e) => {
    let t = N(),
      n = q(() => t?.().getLabelProps(), e)
    return l(X.label, n)
  },
  bt = (e) => typeof e == `function`,
  xt = (e, t) => {
    for (let n of e) bt(n) && n(t)
  }
function St(...e) {
  let t = null
  return (
    h(() => {
      xt(e, t)
    }),
    (n) => {
      ;((t = n), xt(e, n))
    }
  )
}
var Ct = () => (e, t) => i(e, t),
  wt = (e) => typeof e == `function`,
  Tt = (e, ...t) => (wt(e) ? e(...t) : e),
  [Et, Dt] = M({
    hookName: `useEnvironmentContext`,
    providerName: `<EnvironmentProvider />`,
    strict: !1,
    defaultValue: () => ({ getRootNode: () => document, getDocument: () => document, getWindow: () => window }),
  }),
  [Ot, kt] = M({
    hookName: `useEnvironmentContext`,
    providerName: `<EnvironmentProvider />`,
    strict: !1,
    defaultValue: () => ({ dir: `ltr`, locale: `en-US` }),
  }),
  [At, jt] = M({ hookName: `useFieldsetContext`, providerName: `<FieldsetProvider />`, strict: !1 }),
  Mt = (n) => {
    let r = jt(),
      i = Dt(),
      s = t({ disabled: !!r?.().disabled, required: !1, invalid: !1, readOnly: !1 }, n),
      [c, l] = o(!1),
      [u, d] = o(!1),
      f = s.id ?? e(),
      [p, m] = o(void 0),
      h = s.ids?.root ?? `field::${f}`,
      _ = s.ids?.control ?? f,
      v = s.ids?.errorText ?? `field::${f}::error-text`,
      y = s.ids?.helperText ?? `field::${f}::helper-text`,
      b = s.ids?.label ?? `field::${f}::label`
    ee(() => {
      let e = p()
      if (!e) return
      let t = () => {
        let e = i().getRootNode()
        ;(l(!!e.getElementById(v)), d(!!e.getElementById(y)))
      }
      t()
      let n = new (i().getWindow().MutationObserver)(t)
      ;(n.observe(e, { childList: !0, subtree: !0 }), a(() => n.disconnect()))
    })
    let x = () => ({
        ...$.root.attrs,
        id: h,
        role: `group`,
        'data-disabled': H(s.disabled),
        'data-invalid': H(s.invalid),
        'data-readonly': H(s.readOnly),
      }),
      S = s.target ? `field::${_}::item::${s.target}` : void 0,
      C = () => ({
        ...$.label.attrs,
        id: b,
        'data-disabled': H(s.disabled),
        'data-invalid': H(s.invalid),
        'data-readonly': H(s.readOnly),
        'data-required': H(s.required),
        htmlFor: S ?? _,
      }),
      w = g(() => (c() && s.invalid ? v : void 0)),
      T = g(() => [w(), u() ? y : void 0].filter(Boolean).join(` `) || void 0),
      E = () => ({
        'aria-describedby': T(),
        'aria-invalid': Ie(s.invalid),
        'data-invalid': H(s.invalid),
        'data-required': H(s.required),
        'data-readonly': H(s.readOnly),
        id: _,
        required: s.required,
        disabled: s.disabled,
        readOnly: s.readOnly || void 0,
      }),
      D = () => ({ ...E(), ...$.input.attrs }),
      O = () => ({ ...E(), ...$.textarea.attrs }),
      k = () => ({ ...E(), ...$.select.attrs }),
      A = () => ({ id: y, ...$.helperText.attrs, 'data-disabled': H(s.disabled) }),
      te = () => ({ id: v, ...$.errorText.attrs, 'aria-live': `polite` }),
      ne = () => ({ 'aria-hidden': !0, ...$.requiredIndicator.attrs })
    return g(() => ({
      ariaDescribedby: T(),
      ids: { root: h, control: _, label: b, errorText: v, helperText: y },
      refs: { rootRef: m },
      disabled: s.disabled,
      invalid: s.invalid,
      readOnly: s.readOnly,
      required: s.required,
      getLabelProps: C,
      getRootProps: x,
      getInputProps: D,
      getTextareaProps: O,
      getSelectProps: k,
      getHelperTextProps: A,
      getErrorTextProps: te,
      getRequiredIndicatorProps: ne,
    }))
  },
  Nt = (e) => {
    let [n, r] = Ct()(e, [`id`, `ids`, `disabled`, `invalid`, `readOnly`, `required`, `target`]),
      i = Mt(n),
      a = q(() => i().getRootProps(), r)
    return l(ue, {
      value: i,
      get children() {
        return l(
          X.div,
          t(a, {
            ref(t) {
              var n = St(i().refs.rootRef, e.ref)
              typeof n == `function` && n(t)
            },
          }),
        )
      },
    })
  },
  [Pt, Ft] = M({ hookName: `useAvatarContext`, providerName: `<AvatarProvider />` }),
  It = (e) => {
    let t = Ft(),
      n = q(() => t().getFallbackProps(), e)
    return l(X.span, n)
  },
  Lt = (e) => {
    let t = Ft(),
      n = q(() => t().getImageProps(), e)
    return l(X.img, n)
  },
  Rt = Z(`avatar`).parts(`root`, `image`, `fallback`).build(),
  zt = (e) => e.ids?.root ?? `avatar:${e.id}`,
  Bt = (e) => e.ids?.image ?? `avatar:${e.id}:image`,
  Vt = (e) => e.ids?.fallback ?? `avatar:${e.id}:fallback`,
  Ht = (e) => e.getById(zt(e)),
  Ut = (e) => e.getById(Bt(e))
function Wt(e, t) {
  let { state: n, send: r, prop: i, scope: a } = e,
    o = n.matches(`loaded`)
  return {
    loaded: o,
    setSrc(e) {
      Ut(a)?.setAttribute(`src`, e)
    },
    setLoaded() {
      r({ type: `img.loaded`, src: `api` })
    },
    setError() {
      r({ type: `img.error`, src: `api` })
    },
    getRootProps() {
      return t.element({ ...Rt.root.attrs, dir: i(`dir`), id: zt(a) })
    },
    getImageProps() {
      return t.img({
        ...Rt.image.attrs,
        hidden: !o,
        dir: i(`dir`),
        id: Bt(a),
        'data-state': o ? `visible` : `hidden`,
        onLoad() {
          r({ type: `img.loaded`, src: `element` })
        },
        onError() {
          r({ type: `img.error`, src: `element` })
        },
      })
    },
    getFallbackProps() {
      return t.element({
        ...Rt.fallback.attrs,
        dir: i(`dir`),
        id: Vt(a),
        hidden: o,
        'data-state': o ? `hidden` : `visible`,
      })
    },
  }
}
var Gt = Pe({
  initialState() {
    return `loading`
  },
  effects: [`trackImageRemoval`, `trackSrcChange`],
  on: { 'src.change': { target: `loading` }, 'img.unmount': { target: `error` } },
  states: {
    loading: {
      entry: [`checkImageStatus`],
      on: {
        'img.loaded': { target: `loaded`, actions: [`invokeOnLoad`] },
        'img.error': { target: `error`, actions: [`invokeOnError`] },
      },
    },
    error: { on: { 'img.loaded': { target: `loaded`, actions: [`invokeOnLoad`] } } },
    loaded: { on: { 'img.error': { target: `error`, actions: [`invokeOnError`] } } },
  },
  implementations: {
    actions: {
      invokeOnLoad({ prop: e }) {
        e(`onStatusChange`)?.({ status: `loaded` })
      },
      invokeOnError({ prop: e }) {
        e(`onStatusChange`)?.({ status: `error` })
      },
      checkImageStatus({ send: e, scope: t }) {
        let n = Ut(t)
        n?.complete && e({ type: Kt(n) ? `img.loaded` : `img.error`, src: `ssr` })
      },
    },
    effects: {
      trackImageRemoval({ send: e, scope: t }) {
        return Xe(Ht(t), {
          callback(t) {
            Array.from(t[0].removedNodes).find(
              (e) => e.nodeType === Node.ELEMENT_NODE && e.matches(`[data-scope=avatar][data-part=image]`),
            ) && e({ type: `img.unmount` })
          },
        })
      },
      trackSrcChange({ send: e, scope: t }) {
        return Je(Ut(t), {
          attributes: [`src`, `srcset`],
          callback() {
            e({ type: `src.change` })
          },
        })
      },
    },
  },
})
function Kt(e) {
  return e.complete && e.naturalWidth !== 0 && e.naturalHeight !== 0
}
var qt = (t) => {
    let n = kt(),
      r = Dt(),
      i = e(),
      a = tt(
        Gt,
        g(() => ({ id: i, dir: n().dir, getRootNode: r().getRootNode, ...Tt(t) })),
      )
    return g(() => Wt(a, ct))
  },
  Jt = (e) => {
    let [t, n] = Ct()(e, [`id`, `ids`, `onStatusChange`]),
      r = qt(t),
      i = q(() => r().getRootProps(), n)
    return l(Pt, {
      value: r,
      get children() {
        return l(X.div, i)
      },
    })
  },
  Yt = d(
    `<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2><title>User Icon</title><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx=12 cy=7 r=4>`,
  ),
  Xt = (e) => {
    let [n, r] = i(e, [`name`, `src`])
    return l(
      Jt,
      t(r, {
        get children() {
          return [
            l(It, {
              get children() {
                return l(c, {
                  get when() {
                    return n.name
                  },
                  get fallback() {
                    return l(Zt, {})
                  },
                  get children() {
                    return Qt(n.name)
                  },
                })
              },
            }),
            l(Lt, {
              get src() {
                return n.src
              },
              get alt() {
                return n.name
              },
            }),
          ]
        },
      }),
    )
  },
  Zt = () => p(Yt),
  Qt = (e = ``) =>
    e
      .split(` `)
      .map((e) => e[0])
      .splice(0, 2)
      .join(``)
      .toUpperCase(),
  $t = d(`<main><h1>Welcome to Kedata UI</h1><!$><!/><!$><!/>`)
function en() {
  return (() => {
    var e = p($t),
      t = e.firstChild.nextSibling,
      [n, r] = u(t.nextSibling),
      i = n.nextSibling,
      [a, o] = u(i.nextSibling)
    return (
      f(
        e,
        l(Xt, {
          name: `Christian Schröter`,
          src: `https://avatars.githubusercontent.com/u/1846056?s=400&u=bc2821d6154517e6f62795b11ffe0e8e001764a5&v=4`,
        }),
        n,
        r,
      ),
      f(
        e,
        l(Nt, {
          get children() {
            return [
              l(yt, { children: `Label` }),
              l(_t, {}),
              l(gt, { children: `Some additional Info` }),
              l(ht, { children: `Error Info` }),
            ]
          },
        }),
        a,
        o,
      ),
      e
    )
  })()
}
export { en as default }
