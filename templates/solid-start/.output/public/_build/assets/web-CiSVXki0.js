var e = {
  context: void 0,
  registry: void 0,
  effects: void 0,
  done: !1,
  getContextId() {
    return t(this.context.count)
  },
  getNextContextId() {
    return t(this.context.count++)
  },
}
function t(t) {
  let n = String(t),
    r = n.length - 1
  return e.context.id + (r ? String.fromCharCode(96 + r) : ``) + n
}
function n(t) {
  e.context = t
}
function r() {
  return { ...e.context, id: e.getNextContextId(), count: 0 }
}
var i = (e, t) => e === t,
  a = Symbol(`solid-proxy`),
  o = typeof Proxy == `function`,
  s = { equals: i },
  c = null,
  l = he,
  u = 1,
  d = 2,
  f = { owned: null, cleanups: null, context: null, owner: null },
  p = {},
  m = null,
  h = null,
  g = null,
  _ = null,
  v = null,
  y = 0
function b(e, t) {
  let n = g,
    r = m,
    i = e.length === 0,
    a = t === void 0 ? r : t,
    o = i ? f : { owned: null, cleanups: null, context: a ? a.context : null, owner: a },
    s = i ? e : () => e(x(o))
  ;((m = o), (g = null))
  try {
    return z(s, !0)
  } finally {
    ;((g = n), (m = r))
  }
}
function x(e) {
  return () => D(() => H(e))
}
function S(e, t) {
  t = t ? Object.assign({}, s, t) : s
  let n = { value: e, observers: null, observerSlots: null, comparator: t.equals || void 0 }
  return [
    de.bind(n),
    (e) => (typeof e == `function` && (e = h && h.running && h.sources.has(n) ? e(n.tValue) : e(n.value)), fe(n, e)),
  ]
}
function ee(e, t, n) {
  I(L(e, t, !0, u))
}
function C(e, t, n) {
  I(L(e, t, !1, u))
}
function w(e, t, n) {
  l = ge
  let r = L(e, t, !1, u),
    i = F && P(F)
  ;(i && (r.suspense = i), (n && n.render) || (r.user = !0), v ? v.push(r) : I(r))
}
function T(e, t, n) {
  n = n ? Object.assign({}, s, n) : s
  let r = L(e, t, !0, 0)
  return ((r.observers = null), (r.observerSlots = null), (r.comparator = n.equals || void 0), I(r), de.bind(r))
}
function te(e) {
  return e && typeof e == `object` && `then` in e
}
function ne(t, n, r) {
  let i, a, o
  typeof n == `function` ? ((i = t), (a = n), (o = r || {})) : ((i = !0), (a = t), (o = n || {}))
  let s = null,
    c = p,
    l = null,
    u = !1,
    d = !1,
    f = `initialValue` in o,
    _ = typeof i == `function` && T(i),
    v = new Set(),
    [y, b] = (o.storage || S)(o.initialValue),
    [x, C] = S(void 0),
    [w, ne] = S(void 0, { equals: !1 }),
    [E, re] = S(f ? `ready` : `unresolved`)
  ;(m &&
    k(() => {
      for (let e of v.keys()) e.decrement()
      ;(v.clear(), h && s && h.promises.delete(s), (s = null))
    }),
    e.context &&
      ((l = e.getNextContextId()),
      o.ssrLoadFrom === `initial` ? (c = o.initialValue) : e.load && e.has(l) && (c = e.load(l))))
  function O(e, t, n, r) {
    return (
      s === e &&
        ((s = null),
        r !== void 0 && (f = !0),
        (e === c || t === c) && o.onHydrated && queueMicrotask(() => o.onHydrated(r, { value: t })),
        (c = p),
        h && e && u
          ? (h.promises.delete(e),
            (u = !1),
            z(() => {
              ;((h.running = !0), A(t, n))
            }, !1))
          : A(t, n)),
      t
    )
  }
  function A(e, t) {
    z(() => {
      ;(t === void 0 && b(() => e), re(t === void 0 ? (f ? `ready` : `unresolved`) : `errored`), C(t))
      for (let e of v.keys()) e.decrement()
      v.clear()
    }, !1)
  }
  function j() {
    let e = F && P(F),
      t = y(),
      n = x()
    if (n !== void 0 && !s) throw n
    return (
      g &&
        !g.user &&
        e &&
        ee(() => {
          ;(w(), s && (e.resolved && h && u ? h.promises.add(s) : v.has(e) || (e.increment(), v.add(e))))
        }),
      t
    )
  }
  function M(e = !0) {
    if (e !== !1 && d) return
    d = !1
    let t = _ ? _() : i
    if (((u = h && h.running), t == null || t === !1)) {
      O(s, D(y))
      return
    }
    h && s && h.promises.delete(s)
    let n,
      r =
        c === p
          ? D(() => {
              try {
                return a(t, { value: y(), refetching: e })
              } catch (e) {
                n = e
              }
            })
          : c
    if (n !== void 0) O(s, void 0, U(n), t)
    else
      return te(r)
        ? ((s = r),
          `v` in r
            ? (r.s === 1 ? O(s, r.v, void 0, t) : O(s, void 0, U(r.v), t), r)
            : ((d = !0),
              queueMicrotask(() => (d = !1)),
              z(() => {
                ;(re(f ? `refreshing` : `pending`), ne())
              }, !1),
              r.then(
                (e) => O(r, e, void 0, t),
                (e) => O(r, void 0, U(e), t),
              )))
        : (O(s, r, void 0, t), r)
  }
  Object.defineProperties(j, {
    state: { get: () => E() },
    error: { get: () => x() },
    loading: {
      get() {
        let e = E()
        return e === `pending` || e === `refreshing`
      },
    },
    latest: {
      get() {
        if (!f) return j()
        let e = x()
        if (e && !s) throw e
        return y()
      },
    },
  })
  let ae = m
  return (_ ? ee(() => ((ae = m), M(!1))) : M(!1), [j, { refetch: (e) => ie(ae, () => M(e)), mutate: b }])
}
function E(e) {
  return z(e, !1)
}
function D(e) {
  if (g === null) return e()
  let t = g
  g = null
  try {
    return e()
  } finally {
    g = t
  }
}
function re(e, t, n) {
  let r = Array.isArray(e),
    i,
    a = n && n.defer
  return (n) => {
    let o
    if (r) {
      o = Array(e.length)
      for (let t = 0; t < e.length; t++) o[t] = e[t]()
    } else o = e()
    if (a) return ((a = !1), n)
    let s = D(() => t(o, i, n))
    return ((i = o), s)
  }
}
function O(e) {
  w(() => D(e))
}
function k(e) {
  return (m === null || (m.cleanups === null ? (m.cleanups = [e]) : m.cleanups.push(e)), e)
}
function A(e, t) {
  ;((c ||= Symbol(`error`)),
    (m = L(void 0, void 0, !0)),
    (m.context = { ...m.context, [c]: [t] }),
    h && h.running && h.sources.add(m))
  try {
    return e()
  } catch (e) {
    W(e)
  } finally {
    m = m.owner
  }
}
function j() {
  return m
}
function ie(e, t) {
  let n = m,
    r = g
  ;((m = e), (g = null))
  try {
    return z(t, !0)
  } catch (e) {
    W(e)
  } finally {
    ;((m = n), (g = r))
  }
}
function M(e) {
  if (h && h.running) return (e(), h.done)
  let t = g,
    n = m
  return Promise.resolve().then(() => {
    ;((g = t), (m = n))
    let r
    return (
      F &&
        ((r = h ||=
          { sources: new Set(), effects: [], promises: new Set(), disposed: new Set(), queue: new Set(), running: !0 }),
        r.done || (r.done = new Promise((e) => (r.resolve = e))),
        (r.running = !0)),
      z(e, !1),
      (g = m = null),
      r ? r.done : void 0
    )
  })
}
var [ae, oe] = S(!1)
function se(e) {
  ;(v.push.apply(v, e), (e.length = 0))
}
function N(e, t) {
  let n = Symbol(`context`)
  return { id: n, Provider: be(n), defaultValue: e }
}
function P(e) {
  let t
  return m && m.context && (t = m.context[e.id]) !== void 0 ? t : e.defaultValue
}
function ce(e) {
  let t = T(e),
    n = T(() => G(t()))
  return (
    (n.toArray = () => {
      let e = n()
      return Array.isArray(e) ? e : e == null ? [] : [e]
    }),
    n
  )
}
var F
function le() {
  return (F ||= N())
}
function ue(e) {
  e.observerSlots = e.observers.map((t, n) => {
    let r = t.sources
    if (!r) return -1
    for (let i = r.length - 1; i >= 0; i--) if (r[i] === e && t.sourceSlots && t.sourceSlots[i] === n) return i
    return r.lastIndexOf(e)
  })
}
function de() {
  let e = h && h.running
  if (this.sources && (e ? this.tState : this.state)) {
    if ((e ? this.tState : this.state) === u) I(this)
    else {
      let e = _
      ;((_ = null), z(() => B(this), !1), (_ = e))
    }
  }
  if (g) {
    let e = this.observers
    if (!e || e[e.length - 1] !== g) {
      let t = e ? e.length : 0
      if (g.sources) (g.sources.push(this), g.sourceSlots.push(t))
      else {
        let e = [this],
          n = [t]
        ;((g.sources = e), (g.sourceSlots = n))
      }
      if (e)
        ((this.observerSlots && this.observerSlots.length === e.length) || ue(this),
          e.push(g),
          this.observerSlots.push(g.sources.length - 1))
      else {
        let e = [g],
          t = [g.sources.length - 1]
        ;((this.observers = e), (this.observerSlots = t))
      }
    }
  }
  return e && h.sources.has(this) ? this.tValue : this.value
}
function fe(e, t, n) {
  let r = h && h.running && h.sources.has(e) ? e.tValue : e.value
  if (!e.comparator || !e.comparator(r, t)) {
    if (h) {
      let r = h.running
      ;((r || (!n && h.sources.has(e))) && (h.sources.add(e), (e.tValue = t)), r || (e.value = t))
    } else e.value = t
    e.observers &&
      e.observers.length &&
      z(() => {
        for (let t = 0; t < e.observers.length; t += 1) {
          let n = e.observers[t],
            r = h && h.running
          ;(r && h.disposed.has(n)) ||
            ((r ? !n.tState : !n.state) && (n.pure ? _.push(n) : v.push(n), n.observers && _e(n)),
            r ? (n.tState = u) : (n.state = u))
        }
        if (_.length > 1e6) throw ((_ = []), Error())
      }, !1)
  }
  return t
}
function I(e) {
  if (!e.fn) return
  H(e, !0)
  let t = y
  ;(pe(e, h && h.running && h.sources.has(e) ? e.tValue : e.value, t),
    h &&
      !h.running &&
      h.sources.has(e) &&
      queueMicrotask(() => {
        z(() => {
          ;(h && (h.running = !0), (g = m = e), pe(e, e.tValue, t), (g = m = null))
        }, !1)
      }))
}
function pe(e, t, n) {
  let r,
    i = m,
    a = g
  g = m = e
  try {
    r = e.fn(t)
  } catch (t) {
    return (
      e.pure &&
        (h && h.running
          ? ((e.tState = u), e.tOwned && e.tOwned.forEach((e) => H(e)), (e.tOwned = void 0))
          : ((e.state = u), e.owned && e.owned.forEach((e) => H(e)), (e.owned = null))),
      (e.updatedAt = n + 1),
      W(t)
    )
  } finally {
    ;((g = a), (m = i))
  }
  ;(!e.updatedAt || e.updatedAt <= n) &&
    (e.updatedAt != null && `observers` in e
      ? fe(e, r, !0)
      : h && h.running && e.pure
        ? (h.sources.has(e) || (e.value = r), h.sources.add(e), (e.tValue = r))
        : (e.value = r),
    (e.updatedAt = n))
}
function L(e, t, n, r = u, i) {
  let a = {
    fn: e,
    state: r,
    updatedAt: null,
    owned: null,
    sources: null,
    sourceSlots: null,
    cleanups: null,
    value: t,
    owner: m,
    context: m ? m.context : null,
    pure: n,
  }
  return (
    h && h.running && ((a.state = 0), (a.tState = r)),
    m === null ||
      (m !== f &&
        (h && h.running && m.pure
          ? m.tOwned
            ? m.tOwned.push(a)
            : (m.tOwned = [a])
          : m.owned
            ? m.owned.push(a)
            : (m.owned = [a]))),
    a
  )
}
function R(e) {
  let t = h && h.running
  if ((t ? e.tState : e.state) === 0) return
  if ((t ? e.tState : e.state) === d) return B(e)
  if (e.suspense && D(e.suspense.inFallback)) return e.suspense.effects.push(e)
  let n = [e]
  for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < y);) {
    if (t && h.disposed.has(e)) return
    ;(t ? e.tState : e.state) && n.push(e)
  }
  for (let r = n.length - 1; r >= 0; r--) {
    if (((e = n[r]), t)) {
      let t = e,
        i = n[r + 1]
      for (; (t = t.owner) && t !== i;) if (h.disposed.has(t)) return
    }
    if ((t ? e.tState : e.state) === u) I(e)
    else if ((t ? e.tState : e.state) === d) {
      let t = _
      ;((_ = null), z(() => B(e, n[0]), !1), (_ = t))
    }
  }
}
function z(e, t) {
  if (_) return e()
  let n = !1
  ;(t || (_ = []), v ? (n = !0) : (v = []), y++)
  try {
    let t = e()
    return (me(n), t)
  } catch (e) {
    ;(n || (v = null), (_ = null), W(e))
  }
}
function me(e) {
  if (((_ &&= (he(_), null)), e)) return
  let t
  if (h) {
    if (!h.promises.size && !h.queue.size) {
      let e = h.sources,
        n = h.disposed
      ;(v.push.apply(v, h.effects), (t = h.resolve))
      for (let e of v) (`tState` in e && (e.state = e.tState), delete e.tState)
      ;((h = null),
        z(() => {
          for (let e of n) H(e)
          for (let t of e) {
            if (((t.value = t.tValue), t.owned)) for (let e = 0, n = t.owned.length; e < n; e++) H(t.owned[e])
            ;(t.tOwned && (t.owned = t.tOwned), delete t.tValue, delete t.tOwned, (t.tState = 0))
          }
          oe(!1)
        }, !1))
    } else if (h.running) {
      ;((h.running = !1), h.effects.push.apply(h.effects, v), (v = null), oe(!0))
      return
    }
  }
  let n = v
  ;((v = null), n.length && z(() => l(n), !1), t && t())
}
function he(e) {
  for (let t = 0; t < e.length; t++) R(e[t])
}
function ge(t) {
  let r,
    i = 0
  for (r = 0; r < t.length; r++) {
    let e = t[r]
    e.user ? (t[i++] = e) : R(e)
  }
  if (e.context) {
    if (e.count) {
      ;((e.effects ||= []), e.effects.push(...t.slice(0, i)))
      return
    }
    n()
  }
  for (
    e.effects && (e.done || !e.count) && ((t = [...e.effects, ...t]), (i += e.effects.length), delete e.effects), r = 0;
    r < i;
    r++
  )
    R(t[r])
}
function B(e, t) {
  let n = h && h.running
  n ? (e.tState = 0) : (e.state = 0)
  for (let r = 0; r < e.sources.length; r += 1) {
    let i = e.sources[r]
    if (i.sources) {
      let e = n ? i.tState : i.state
      e === u ? i !== t && (!i.updatedAt || i.updatedAt < y) && R(i) : e === d && B(i, t)
    }
  }
}
function _e(e) {
  let t = h && h.running
  for (let n = 0; n < e.observers.length; n += 1) {
    let r = e.observers[n]
    ;(t ? !r.tState : !r.state) &&
      (t ? (r.tState = d) : (r.state = d), r.pure ? _.push(r) : v.push(r), r.observers && _e(r))
  }
}
function V(e) {
  h && h.sources.has(e) && (h.sources.delete(e), delete e.tValue)
}
function H(e, t) {
  let n
  if (e.sources)
    for (; e.sources.length;) {
      let n = e.sources.pop(),
        r = e.sourceSlots.pop(),
        i = n.observers
      if (i && i.length) {
        ;(n.observerSlots && n.observerSlots.length === i.length) || ue(n)
        let e = i.pop(),
          t = n.observerSlots.pop()
        r < i.length && ((e.sourceSlots[t] = r), (i[r] = e), (n.observerSlots[r] = t))
      }
      t || (i && i.length) || !h || V(n)
    }
  if (e.tOwned) {
    for (n = e.tOwned.length - 1; n >= 0; n--) H(e.tOwned[n])
    delete e.tOwned
  }
  if (h && h.running && e.pure) ve(e, !0)
  else if (e.owned) {
    for (n = e.owned.length - 1; n >= 0; n--) H(e.owned[n])
    e.owned = null
  }
  if ((t || V(e), e.cleanups)) {
    for (n = e.cleanups.length - 1; n >= 0; n--) e.cleanups[n]()
    e.cleanups = null
  }
  h && h.running ? (e.tState = 0) : (e.state = 0)
}
function ve(e, t) {
  if ((t || ((e.tState = 0), h.disposed.add(e), V(e)), e.owned)) for (let t = 0; t < e.owned.length; t++) ve(e.owned[t])
}
function U(e) {
  return e instanceof Error ? e : Error(typeof e == `string` ? e : `Unknown error`, { cause: e })
}
function ye(e, t, n) {
  try {
    for (let n of t) n(e)
  } catch (e) {
    W(e, (n && n.owner) || null)
  }
}
function W(e, t = m) {
  let n = c && t && t.context && t.context[c],
    r = U(e)
  if (!n) throw r
  v
    ? v.push({
        fn() {
          ye(r, n, t)
        },
        state: u,
      })
    : ye(r, n, t)
}
function G(e) {
  if (typeof e == `function` && !e.length) return G(e())
  if (Array.isArray(e)) {
    let t = []
    for (let n = 0; n < e.length; n++) {
      let r = G(e[n])
      if (Array.isArray(r)) {
        if (r.length < 32768) t.push.apply(t, r)
        else for (let e = 0; e < r.length; e++) t.push(r[e])
      } else t.push(r)
    }
    return t
  }
  return e
}
function be(e, t) {
  return (t) => {
    let n
    return (C(() => (n = D(() => ((m.context = { ...m.context, [e]: t.value }), ce(() => t.children)))), void 0), n)
  }
}
var xe = !1
function Se() {
  xe = !0
}
function Ce(t, i) {
  if (xe && e.context) {
    let a = e.context
    n(r())
    let o = D(() => t(i || {}))
    return (n(a), o)
  }
  return D(() => t(i || {}))
}
function K() {
  return !0
}
var q = {
  get(e, t, n) {
    return t === a ? n : e.get(t)
  },
  has(e, t) {
    return t === a || e.has(t)
  },
  set: K,
  deleteProperty: K,
  getOwnPropertyDescriptor(e, t) {
    return {
      configurable: !0,
      enumerable: !0,
      get() {
        return e.get(t)
      },
      set: K,
      deleteProperty: K,
    }
  },
  ownKeys(e) {
    return e.keys()
  },
}
function J(e) {
  return (e = typeof e == `function` ? e() : e) ? e : {}
}
function we() {
  for (let e = 0, t = this.length; e < t; ++e) {
    let t = this[e]()
    if (t !== void 0) return t
  }
}
function Te(...e) {
  let t = !1
  for (let n = 0; n < e.length; n++) {
    let r = e[n]
    ;((t ||= !!r && a in r), (e[n] = typeof r == `function` ? ((t = !0), T(r)) : r))
  }
  if (o && t)
    return new Proxy(
      {
        get(t) {
          for (let n = e.length - 1; n >= 0; n--) {
            let r = J(e[n])[t]
            if (r !== void 0) return r
          }
        },
        has(t) {
          for (let n = e.length - 1; n >= 0; n--) if (t in J(e[n])) return !0
          return !1
        },
        keys() {
          let t = []
          for (let n = 0; n < e.length; n++) t.push(...Object.keys(J(e[n])))
          return [...new Set(t)]
        },
      },
      q,
    )
  let n = {},
    r = Object.create(null)
  for (let t = e.length - 1; t >= 0; t--) {
    let i = e[t]
    if (!i) continue
    let a = Object.getOwnPropertyNames(i)
    for (let e = a.length - 1; e >= 0; e--) {
      let t = a[e]
      if (t === `__proto__` || t === `constructor`) continue
      let o = Object.getOwnPropertyDescriptor(i, t)
      if (!r[t])
        r[t] = o.get
          ? { enumerable: !0, configurable: !0, get: we.bind((n[t] = [o.get.bind(i)])) }
          : o.value === void 0
            ? void 0
            : o
      else {
        let e = n[t]
        e && (o.get ? e.push(o.get.bind(i)) : o.value !== void 0 && e.push(() => o.value))
      }
    }
  }
  let i = {},
    s = Object.keys(r)
  for (let e = s.length - 1; e >= 0; e--) {
    let t = s[e],
      n = r[t]
    n && n.get ? Object.defineProperty(i, t, n) : (i[t] = n ? n.value : void 0)
  }
  return i
}
function Ee(e, ...t) {
  let n = t.length
  if (o && a in e) {
    let r = n > 1 ? t.flat() : t[0],
      i = new Set(),
      a = t.map((t) => {
        let n = t.filter((e) => !i.has(e) && (i.add(e), !0))
        return new Proxy(
          {
            get(t) {
              return n.includes(t) ? e[t] : void 0
            },
            has(t) {
              return n.includes(t) && t in e
            },
            keys() {
              return n.filter((t) => t in e)
            },
          },
          q,
        )
      })
    return (
      a.push(
        new Proxy(
          {
            get(t) {
              return r.includes(t) ? void 0 : e[t]
            },
            has(t) {
              return !r.includes(t) && t in e
            },
            keys() {
              return Object.keys(e).filter((e) => !r.includes(e))
            },
          },
          q,
        ),
      ),
      a
    )
  }
  let r = []
  for (let e = 0; e <= n; e++) r[e] = {}
  for (let i of Object.getOwnPropertyNames(e)) {
    let a = n
    for (let e = 0; e < t.length; e++)
      if (t[e].includes(i)) {
        a = e
        break
      }
    let o = Object.getOwnPropertyDescriptor(e, i)
    !o.get && !o.set && o.enumerable && o.writable && o.configurable
      ? (r[a][i] = o.value)
      : Object.defineProperty(r[a], i, o)
  }
  return r
}
function De(t) {
  let r,
    i,
    a = () => {
      if (!i) {
        let e = (i = t())
        e.then(
          (e) => {
            r = () => e.default
          },
          () => {
            i === e && (i = void 0)
          },
        )
      }
      return i
    },
    o = (t) => {
      let i = e.context
      if (i) {
        let [t, o] = S()
        ;((e.count ||= 0),
          e.count++,
          a().then(
            (t) => {
              ;(!e.done && n(i), e.count--, o(() => t.default), n())
            },
            (t) => {
              ;(!e.done && n(i),
                e.count--,
                o(() => () => {
                  throw t
                }),
                n())
            },
          ),
          (r = t))
      } else if (!r) {
        let [e] = ne(() => a().then((e) => e.default))
        ;((r = e),
          k(() => {
            r === e && (r = void 0)
          }))
      }
      let o
      return T(() =>
        (o = r?.())
          ? D(() => {
              if (!i || e.done) return o(t)
              let r = e.context
              n(i)
              let a = o(t)
              return (n(r), a)
            })
          : ``,
      )
    }
  return ((o.preload = () => a()), o)
}
var Oe = 0
function ke() {
  return e.context ? e.getNextContextId() : `cl-${Oe++}`
}
var Ae = (e) => `Stale read from <${e}>.`
function je(e) {
  let t = e.keyed,
    n = T(() => e.when, void 0, void 0),
    r = t ? n : T(n, void 0, { equals: (e, t) => !e == !t })
  return T(
    () => {
      let i = r()
      if (i) {
        let a = e.children
        return typeof a == `function` && a.length > 0
          ? D(() =>
              a(
                t
                  ? i
                  : () => {
                      if (!D(r)) throw Ae(`Show`)
                      return n()
                    },
              ),
            )
          : a
      }
      return e.fallback
    },
    void 0,
    void 0,
  )
}
var Y
function Me() {
  Y && [...Y].forEach((e) => e())
}
function Ne(t) {
  let n
  e.context && e.load && (n = e.load(e.getContextId()))
  let [r, i] = S(n, void 0)
  return (
    (Y ||= new Set()),
    Y.add(i),
    k(() => Y.delete(i)),
    T(
      () => {
        let e
        if ((e = r())) {
          let n = t.fallback
          return typeof n == `function` && n.length ? D(() => n(e, () => i())) : n
        }
        return A(() => t.children, i)
      },
      void 0,
      void 0,
    )
  )
}
var Pe = N()
function Fe(t) {
  let r = 0,
    i,
    a,
    o,
    s,
    c,
    [l, u] = S(!1),
    d = le(),
    f = {
      increment: () => {
        ++r === 1 && u(!0)
      },
      decrement: () => {
        --r === 0 && u(!1)
      },
      inFallback: l,
      effects: [],
      resolved: !1,
    },
    p = j()
  if (e.context && e.load) {
    let t = e.getContextId(),
      r = e.load(t)
    if ((r && (typeof r != `object` || r.s !== 1 ? (o = r) : e.gather(t)), o && o !== `$$f`)) {
      let [r, i] = S(void 0, { equals: !1 })
      ;((s = r),
        o.then(
          () => {
            if (e.done) return i()
            ;(e.gather(t), n(a), i(), n())
          },
          (e) => {
            ;((c = e), i())
          },
        ))
    }
  }
  let m = P(Pe)
  m && (i = m.register(f.inFallback))
  let h
  return (
    k(() => h && h()),
    Ce(d.Provider, {
      value: f,
      get children() {
        return T(() => {
          if (c) throw c
          if (((a = e.context), s)) {
            ;(s(), (s = void 0))
            return
          }
          a && o === `$$f` && n()
          let r = T(() => t.children)
          return T((e) => {
            let s = f.inFallback(),
              { showContent: c = !0, showFallback: l = !0 } = i ? i() : {}
            if ((!s || (o && o !== `$$f`)) && c)
              return ((f.resolved = !0), h && h(), (h = a = o = void 0), se(f.effects), r())
            if (l) return h ? e : b((e) => ((h = e), (a &&= (n({ id: a.id + `F`, count: 0 }), void 0)), t.fallback), p)
          })
        })
      },
    })
  )
}
var Ie = new Set([
    `className`,
    `value`,
    `readOnly`,
    `noValidate`,
    `formNoValidate`,
    `isMap`,
    `noModule`,
    `playsInline`,
    `adAuctionHeaders`,
    `allowFullscreen`,
    `browsingTopics`,
    `defaultChecked`,
    `defaultMuted`,
    `defaultSelected`,
    `disablePictureInPicture`,
    `disableRemotePlayback`,
    `preservesPitch`,
    `shadowRootClonable`,
    `shadowRootCustomElementRegistry`,
    `shadowRootDelegatesFocus`,
    `shadowRootSerializable`,
    `sharedStorageWritable`,
    ...`allowfullscreen.async.alpha.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.hidden.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.adauctionheaders.browsingtopics.credentialless.defaultchecked.defaultmuted.defaultselected.defer.disablepictureinpicture.disableremoteplayback.preservespitch.shadowrootclonable.shadowrootcustomelementregistry.shadowrootdelegatesfocus.shadowrootserializable.sharedstoragewritable`.split(
      `.`,
    ),
  ]),
  Le = new Set([`innerHTML`, `textContent`, `innerText`, `children`]),
  Re = Object.assign(Object.create(null), { className: `class`, htmlFor: `for` }),
  ze = Object.assign(Object.create(null), {
    class: `className`,
    novalidate: { $: `noValidate`, FORM: 1 },
    formnovalidate: { $: `formNoValidate`, BUTTON: 1, INPUT: 1 },
    ismap: { $: `isMap`, IMG: 1 },
    nomodule: { $: `noModule`, SCRIPT: 1 },
    playsinline: { $: `playsInline`, VIDEO: 1 },
    readonly: { $: `readOnly`, INPUT: 1, TEXTAREA: 1 },
    adauctionheaders: { $: `adAuctionHeaders`, IFRAME: 1 },
    allowfullscreen: { $: `allowFullscreen`, IFRAME: 1 },
    browsingtopics: { $: `browsingTopics`, IMG: 1 },
    defaultchecked: { $: `defaultChecked`, INPUT: 1 },
    defaultmuted: { $: `defaultMuted`, AUDIO: 1, VIDEO: 1 },
    defaultselected: { $: `defaultSelected`, OPTION: 1 },
    disablepictureinpicture: { $: `disablePictureInPicture`, VIDEO: 1 },
    disableremoteplayback: { $: `disableRemotePlayback`, AUDIO: 1, VIDEO: 1 },
    preservespitch: { $: `preservesPitch`, AUDIO: 1, VIDEO: 1 },
    shadowrootclonable: { $: `shadowRootClonable`, TEMPLATE: 1 },
    shadowrootdelegatesfocus: { $: `shadowRootDelegatesFocus`, TEMPLATE: 1 },
    shadowrootserializable: { $: `shadowRootSerializable`, TEMPLATE: 1 },
    sharedstoragewritable: { $: `sharedStorageWritable`, IFRAME: 1, IMG: 1 },
  })
function Be(e, t) {
  let n = ze[e]
  return typeof n == `object` ? (n[t] ? n.$ : void 0) : n
}
var Ve = new Set([
    `beforeinput`,
    `click`,
    `dblclick`,
    `contextmenu`,
    `focusin`,
    `focusout`,
    `input`,
    `keydown`,
    `keyup`,
    `mousedown`,
    `mousemove`,
    `mouseout`,
    `mouseover`,
    `mouseup`,
    `pointerdown`,
    `pointermove`,
    `pointerout`,
    `pointerover`,
    `pointerup`,
    `touchend`,
    `touchmove`,
    `touchstart`,
  ]),
  He = new Set(
    `altGlyph.altGlyphDef.altGlyphItem.animate.animateColor.animateMotion.animateTransform.circle.clipPath.color-profile.cursor.defs.desc.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.font.font-face.font-face-format.font-face-name.font-face-src.font-face-uri.foreignObject.g.glyph.glyphRef.hkern.image.line.linearGradient.marker.mask.metadata.missing-glyph.mpath.path.pattern.polygon.polyline.radialGradient.rect.set.stop.svg.switch.symbol.text.textPath.tref.tspan.use.view.vkern`.split(
      `.`,
    ),
  ),
  Ue = { xlink: `http://www.w3.org/1999/xlink`, xml: `http://www.w3.org/XML/1998/namespace` },
  We = (e) => T(() => e())
function Ge(e, t, n) {
  let r = n.length,
    i = t.length,
    a = r,
    o = 0,
    s = 0,
    c = t[i - 1].nextSibling,
    l = null
  for (; o < i || s < a;)
    if (t[o] === n[s]) (o++, s++)
    else {
      for (; t[i - 1] === n[a - 1];) (i--, a--)
      if (i === o) {
        let t = a < r ? (s ? n[s - 1].nextSibling : n[a - s]) : c
        for (; s < a;) e.insertBefore(n[s++], t)
      } else if (a === s) for (; o < i;) ((l && l.has(t[o])) || t[o].remove(), o++)
      else if (t[o] === n[a - 1] && n[s] === t[i - 1]) {
        let r = t[--i].nextSibling
        ;(e.insertBefore(n[s++], t[o++].nextSibling), e.insertBefore(n[--a], r), (t[i] = n[a]))
      } else {
        if (!l) {
          l = new Map()
          let e = s
          for (; e < a;) l.set(n[e], e++)
        }
        let r = l.get(t[o])
        if (r != null) {
          if (s < r && r < a) {
            let c = o,
              u = 1,
              d
            for (; ++c < i && c < a && (d = l.get(t[c])) != null && d === r + u;) u++
            if (u > r - s) {
              let i = t[o]
              for (; s < r;) e.insertBefore(n[s++], i)
            } else e.replaceChild(n[s++], t[o++])
          } else o++
        } else t[o++].remove()
      }
    }
}
var Ke = `_$DX_DELEGATE`
function qe(e, t, n, r = {}) {
  let i
  return (
    b((r) => {
      ;((i = r), t === document ? e() : at(t, e(), !n && t.firstChild ? null : void 0, n))
    }, r.owner),
    () => {
      ;(i(), (t.textContent = ``))
    }
  )
}
function Je(e, t, n, r) {
  let i,
    a = () => {
      let t = r
        ? document.createElementNS(`http://www.w3.org/1998/Math/MathML`, `template`)
        : document.createElement(`template`)
      return ((t.innerHTML = e), n ? t.content.firstChild.firstChild : r ? t.firstChild : t.content.firstChild)
    },
    o = t ? () => D(() => document.importNode((i ||= a()), !0)) : () => (i ||= a()).cloneNode(!0)
  return ((o.cloneNode = o), o)
}
function Ye(e, t = window.document) {
  let n = t[Ke] || (t[Ke] = new Set())
  for (let r = 0, i = e.length; r < i; r++) {
    let i = e[r]
    n.has(i) || (n.add(i), t.addEventListener(i, pt))
  }
}
function Xe(e, t, n) {
  X(e) || (n == null ? e.removeAttribute(t) : e.setAttribute(t, n))
}
function Ze(e, t, n, r) {
  X(e) || (r == null ? e.removeAttributeNS(t, n) : e.setAttributeNS(t, n, r))
}
function Qe(e, t, n) {
  X(e) || (n ? e.setAttribute(t, ``) : e.removeAttribute(t))
}
function $e(e, t) {
  X(e) || (t == null ? e.removeAttribute(`class`) : (e.className = t))
}
function et(e, t, n, r) {
  if (r) Array.isArray(n) ? ((e[`$$${t}`] = n[0]), (e[`$$${t}Data`] = n[1])) : (e[`$$${t}`] = n)
  else if (Array.isArray(n)) {
    let r = n[0]
    e.addEventListener(t, (n[0] = (t) => r.call(e, n[1], t)))
  } else e.addEventListener(t, n, typeof n != `function` && n)
}
function tt(e, t, n = {}) {
  let r = Object.keys(t || {}),
    i = Object.keys(n),
    a,
    o
  for (a = 0, o = i.length; a < o; a++) {
    let r = i[a]
    r && r !== `undefined` && !t[r] && (dt(e, r, !1), delete n[r])
  }
  for (a = 0, o = r.length; a < o; a++) {
    let i = r[a],
      o = !!t[i]
    i && i !== `undefined` && n[i] !== o && o && (dt(e, i, !0), (n[i] = o))
  }
  return n
}
function nt(e, t, n) {
  if (!t) return n ? Xe(e, `style`) : t
  let r = e.style
  if (typeof t == `string`) return (r.cssText = t)
  ;(typeof n == `string` && (r.cssText = n = void 0), (n ||= {}), (t ||= {}))
  let i, a
  for (a in n) (t[a] ?? r.removeProperty(a), delete n[a])
  for (a in t) ((i = t[a]), i !== n[a] && (r.setProperty(a, i), (n[a] = i)))
  return n
}
function rt(e, t = {}, n, r) {
  let i = {}
  return (
    r || C(() => (i.children = Z(e, t.children, i.children))),
    C(() => typeof t.ref == `function` && it(t.ref, e)),
    C(() => ot(e, t, n, !0, i, !0)),
    i
  )
}
function it(e, t, n) {
  return D(() => e(t, n))
}
function at(e, t, n, r) {
  if ((n !== void 0 && !r && (r = []), typeof t != `function`)) return Z(e, t, r, n)
  C((r) => Z(e, t(), r, n), r)
}
function ot(e, t, n, r, i = {}, a = !1) {
  t ||= {}
  for (let r in i)
    if (!(r in t)) {
      if (r === `children`) continue
      i[r] = ft(e, r, null, i[r], n, a, t)
    }
  for (let o in t) o === `children` ? r || Z(e, t.children) : (i[o] = ft(e, o, t[o], i[o], n, a, t))
}
function st(t, n, r = {}) {
  if (globalThis._$HY.done) return qe(t, n, [...n.childNodes], r)
  ;((e.completed = globalThis._$HY.completed),
    (e.events = globalThis._$HY.events),
    (e.load = (e) => globalThis._$HY.r[e]),
    (e.has = (e) => e in globalThis._$HY.r),
    (e.gather = (e) => ht(n, e)),
    (e.registry = new Map()),
    (e.context = { id: r.renderId || ``, count: 0 }))
  try {
    return (ht(n, r.renderId), qe(t, n, [...n.childNodes], r))
  } finally {
    e.context = null
  }
}
function ct(t) {
  let n, r
  return !X() || !(n = e.registry.get((r = gt()))) ? t() : (e.completed && e.completed.add(n), e.registry.delete(r), n)
}
function lt(e) {
  let t = e,
    n = 0,
    r = []
  if (X(e))
    for (; t;) {
      if (t.nodeType === 8) {
        let e = t.nodeValue
        if (e === `$`) n++
        else if (e === `/`) {
          if (n === 0) return [t, r]
          n--
        }
      }
      ;(r.push(t), (t = t.nextSibling))
    }
  return [t, r]
}
function X(t) {
  return !!e.context && !e.done && (!t || t.isConnected)
}
function ut(e) {
  return e.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase())
}
function dt(e, t, n) {
  let r = t.trim().split(/\s+/)
  for (let t = 0, i = r.length; t < i; t++) e.classList.toggle(r[t], n)
}
function ft(e, t, n, r, i, a, o) {
  let s, c, l, u, d
  if (t === `style`) return nt(e, n, r)
  if (t === `classList`) return tt(e, n, r)
  if (n === r) return r
  if (t === `ref`) a || n(e)
  else if (t.slice(0, 3) === `on:`) {
    let i = t.slice(3)
    ;(r && e.removeEventListener(i, r, typeof r != `function` && r),
      n && e.addEventListener(i, n, typeof n != `function` && n))
  } else if (t.slice(0, 10) === `oncapture:`) {
    let i = t.slice(10)
    ;(r && e.removeEventListener(i, r, !0), n && e.addEventListener(i, n, !0))
  } else if (t.slice(0, 2) === `on`) {
    let i = t.slice(2).toLowerCase(),
      a = Ve.has(i)
    if (!a && r) {
      let t = Array.isArray(r) ? r[0] : r
      e.removeEventListener(i, t)
    }
    ;(a || n) && (et(e, i, n, a), a && Ye([i]))
  } else if (t.slice(0, 5) === `attr:`) Xe(e, t.slice(5), n)
  else if (t.slice(0, 5) === `bool:`) Qe(e, t.slice(5), n)
  else if (
    (d = t.slice(0, 5) === `prop:`) ||
    (l = Le.has(t)) ||
    (!i && ((u = Be(t, e.tagName)) || (c = Ie.has(t)))) ||
    (s = e.nodeName.includes(`-`) || `is` in o)
  ) {
    if (d) ((t = t.slice(5)), (c = !0))
    else if (X(e)) return n
    t === `class` || t === `className`
      ? $e(e, n)
      : s && !c && !l
        ? (e[ut(t)] = n)
        : (t === `value` || t === `defaultValue`) && (e.nodeName === `INPUT` || e.nodeName === `TEXTAREA`)
          ? (e[u || t] = n ?? ``)
          : (e[u || t] = n)
  } else {
    let r = i && t.indexOf(`:`) > -1 && Ue[t.split(`:`)[0]]
    r ? Ze(e, r, t, n) : Xe(e, Re[t] || t, n)
  }
  return n
}
function pt(t) {
  if (e.registry && e.events && e.events.find(([e, n]) => n === t)) return
  let n = t.target,
    r = `$$${t.type}`,
    i = t.target,
    a = t.currentTarget,
    o = (e) => Object.defineProperty(t, 'target', { configurable: !0, value: e }),
    s = () => {
      let e = n[r]
      if (e && !n.disabled) {
        let i = n[`${r}Data`]
        if ((i === void 0 ? e.call(n, t) : e.call(n, i, t), t.cancelBubble)) return
      }
      return (n.host && typeof n.host != `string` && !n.host._$host && n.contains(t.target) && o(n.host), !0)
    },
    c = () => {
      for (; s() && (n = n._$host || n.parentNode || n.host););
    }
  ;(Object.defineProperty(t, 'currentTarget', {
    configurable: !0,
    get() {
      return n || document
    },
  }),
    e.registry && !e.done && (e.done = _$HY.done = !0))
  try {
    if (t.composedPath) {
      let e = t.composedPath()
      o(e[0])
      for (let t = 0; t < e.length - 2 && ((n = e[t]), s()); t++) {
        if (n._$host) {
          ;((n = n._$host), c())
          break
        }
        if (n.parentNode === a) break
      }
    } else c()
    o(i)
  } finally {
    t = n = null
  }
}
function Z(e, t, n, r, i) {
  let a = X(e)
  if (a) {
    !n && (n = [...e.childNodes])
    let t = []
    for (let e = 0; e < n.length; e++) {
      let r = n[e]
      r.nodeType === 8 && r.data.slice(0, 2) === `!$` ? r.remove() : t.push(r)
    }
    n = t
  }
  for (; typeof n == `function`;) n = n()
  if (t === n) return n
  let o = typeof t,
    s = r !== void 0
  if (((e = (s && n[0] && n[0].parentNode) || e), o === `string` || o === `number`)) {
    if (a || (o === `number` && ((t = t.toString()), t === n))) return n
    if (s) {
      let i = n[0]
      ;(i && i.nodeType === 3 ? i.data !== t && (i.data = t) : (i = document.createTextNode(t)), (n = $(e, n, r, i)))
    } else n = n !== `` && typeof n == `string` ? (e.firstChild.data = t) : (e.textContent = t)
  } else if (t == null || o === `boolean`) {
    if (a) return n
    n = $(e, n, r)
  } else if (o === `function`)
    return (
      C(() => {
        let i = t()
        for (; typeof i == `function`;) i = i()
        n = Z(e, i, n, r)
      }),
      () => n
    )
  else if (Array.isArray(t)) {
    let o = [],
      c = n && Array.isArray(n)
    if (Q(o, t, n, i)) return (C(() => (n = Z(e, o, n, r, !0))), () => n)
    if (a) {
      if (!o.length) return n
      if (r === void 0) return (n = [...e.childNodes])
      let t = o[0]
      if (t.parentNode !== e) return n
      let i = [t]
      for (; (t = t.nextSibling) !== r;) i.push(t)
      return (n = i)
    }
    if (o.length === 0) {
      if (((n = $(e, n, r)), s)) return n
    } else c ? (n.length === 0 ? mt(e, o, r) : Ge(e, n, o)) : (n && $(e), mt(e, o))
    n = o
  } else if (t.nodeType) {
    if (a && t.parentNode) return (n = s ? [t] : t)
    if (Array.isArray(n)) {
      if (s) return (n = $(e, n, r, t))
      $(e, n, null, t)
    } else n == null || n === `` || !e.firstChild ? e.appendChild(t) : e.replaceChild(t, e.firstChild)
    n = t
  }
  return n
}
function Q(e, t, n, r) {
  let i = !1
  for (let a = 0, o = t.length; a < o; a++) {
    let o = t[a],
      s = n && n[e.length],
      c
    if (o != null && o !== !0 && o !== !1) {
      if ((c = typeof o) == `object` && o.nodeType) e.push(o)
      else if (Array.isArray(o)) i = Q(e, o, s) || i
      else if (c === `function`) {
        if (r) {
          for (; typeof o == `function`;) o = o()
          i = Q(e, Array.isArray(o) ? o : [o], Array.isArray(s) ? s : [s]) || i
        } else (e.push(o), (i = !0))
      } else {
        let t = String(o)
        s && s.nodeType === 3 && s.data === t ? e.push(s) : e.push(document.createTextNode(t))
      }
    }
  }
  return i
}
function mt(e, t, n = null) {
  for (let r = 0, i = t.length; r < i; r++) e.insertBefore(t[r], n)
}
function $(e, t, n, r) {
  if (n === void 0) return (e.textContent = ``)
  let i = r || document.createTextNode(``)
  if (t.length) {
    let r = !1
    for (let a = t.length - 1; a >= 0; a--) {
      let o = t[a]
      if (i !== o) {
        let t = o.parentNode === e
        !r && !a ? (t ? e.replaceChild(i, o) : e.insertBefore(i, n)) : t && o.remove()
      } else r = !0
    }
  } else e.insertBefore(i, n)
  return [i]
}
function ht(t, n) {
  let r = t.querySelectorAll(`*[data-hk]`)
  for (let t = 0; t < r.length; t++) {
    let i = r[t],
      a = i.getAttribute(`data-hk`)
    ;(n && !a.startsWith(n)) || e.registry.has(a) || e.registry.set(a, i)
  }
}
function gt() {
  return e.getNextContextId()
}
var _t = () => void 0,
  vt = `http://www.w3.org/2000/svg`
function yt(e, t = !1, n = void 0) {
  return t ? document.createElementNS(vt, e) : document.createElement(e, { is: n })
}
var bt = (...e) => (Se(), st(...e))
function xt(t, n) {
  let r = T(t)
  return T(() => {
    let t = r()
    switch (typeof t) {
      case `function`:
        return D(() => t(n))
      case `string`: {
        let r = He.has(t),
          i = e.context
            ? ct()
            : yt(
                t,
                r,
                D(() => n.is),
              )
        return (rt(i, n, r), i)
      }
    }
  })
}
function St(e) {
  let [, t] = Ee(e, [`component`])
  return xt(() => e.component, t)
}
export {
  Me as A,
  ke as C,
  re as D,
  Te as E,
  D as F,
  P as I,
  e as M,
  Ee as N,
  k as O,
  M as P,
  S,
  De as T,
  N as _,
  bt as a,
  C as b,
  rt as c,
  Ne as d,
  je as f,
  Ce as g,
  ce as h,
  lt as i,
  ie as j,
  O as k,
  Je as l,
  E as m,
  Ye as n,
  at as o,
  Fe as p,
  ct as r,
  We as s,
  St as t,
  _t as u,
  w as v,
  j as w,
  b as x,
  T as y,
}
