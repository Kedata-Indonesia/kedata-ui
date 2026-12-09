const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      '_build/assets/_...404_-CYGB4SR3.js',
      '_build/assets/web-CiSVXki0.js',
      '_build/assets/dist-BZSqUaR3.js',
      '_build/assets/HttpStatusCode-Ucc3x8Nw.js',
      '_build/assets/about-BtPK5v38.js',
      '_build/assets/index-CyAKvJz6.js',
      '_build/assets/index-DaFnMo_7.css',
    ]),
) => i.map((i) => d[i])
import {
  A as e,
  D as t,
  F as n,
  I as r,
  M as i,
  O as a,
  P as o,
  S as s,
  T as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  f as p,
  g as m,
  h,
  j as g,
  l as _,
  m as ee,
  n as v,
  o as y,
  p as b,
  r as x,
  s as S,
  v as C,
  w,
  x as T,
  y as E,
} from './web-CiSVXki0.js'
import { n as D, t as O } from './dist-BZSqUaR3.js'
import { t as k } from './HttpStatusCode-Ucc3x8Nw.js'
var A = (e, t, n) => {
  let r = document.querySelector(`script[data-start-url]`)?.getAttribute(`data-start-url`),
    i = globalThis._$HY
  return (i && r && r !== location.pathname + location.search && ((i.done = !0), (i.events = null)), u(e, t, n))
}
function te() {
  let e = new Set()
  function t(t) {
    return (e.add(t), () => e.delete(t))
  }
  let n = !1
  function r(t, r) {
    if (n) return !(n = !1)
    let i = { to: t, options: r, defaultPrevented: !1, preventDefault: () => (i.defaultPrevented = !0) }
    for (let a of e)
      a.listener({
        to: t,
        options: r,
        get defaultPrevented() {
          return i.defaultPrevented
        },
        preventDefault: i.preventDefault,
        from: a.location,
        retry: (e) => {
          ;(e && (n = !0), a.navigate(t, { ...r, resolve: !1 }))
        },
      })
    return !i.defaultPrevented
  }
  return { subscribe: t, confirm: r }
}
var j
function M() {
  let e = window.history,
    t = e.state && e.state._depth
  ;(t ?? ((t = j == null ? e.length - 1 : j + 1), e.replaceState({ ...e.state, _depth: t }, ``)),
    (j = (e.state && e.state._depth) ?? t))
}
M()
function N(e) {
  return { ...e, _depth: window.history.state && window.history.state._depth }
}
function P(e) {
  let t = (window.history.state && window.history.state._depth) ?? j
  return { ...e, _depth: (t ?? window.history.length - 1) + 1 }
}
function F(e, t) {
  let n = !1
  return () => {
    let r = j
    M()
    let i = r == null ? null : j - r
    n ? (n = !1) : i && t(i) ? ((n = !0), window.history.go(-i)) : e()
  }
}
var I = /^(?:[a-z0-9]+:)?\/\//i,
  ne = /^\/+|(\/)\/+$/g,
  L = `http://sr`
function R(e, t = !1) {
  let n = e.replace(ne, `$1`)
  return n ? (t || /^[?#]/.test(n) ? n : `/` + n) : ``
}
function z(e, t, n) {
  if (I.test(t)) return
  let r = R(e),
    i = n && R(n),
    a = ``
  return (
    (a = !i || t.startsWith(`/`) ? r : i.toLowerCase().indexOf(r.toLowerCase()) === 0 ? i : r + i),
    (a || `/`) + R(t, !a)
  )
}
function re(e, t) {
  return R(e).replace(/\/*(\*.*)?$/g, ``) + R(t)
}
function B(e) {
  let t = {}
  return (
    e.searchParams.forEach((e, n) => {
      n in t ? (Array.isArray(t[n]) ? t[n].push(e) : (t[n] = [t[n], e])) : (t[n] = e)
    }),
    t
  )
}
function ie(e, t, n) {
  let [r, i] = e.split(`/*`, 2),
    a = r.split(`/`).filter(Boolean),
    o = a.length
  return (e) => {
    let r = e.split(`/`)
    if ((r[0] === `` && r.shift(), r.length && r[r.length - 1] === `` && r.pop(), r.includes(``))) return null
    let s = r.length - o
    if (s < 0 || (s > 0 && i === void 0 && !t)) return null
    let c = { path: o ? `` : `/`, params: {} },
      l = (e) => (n === void 0 ? void 0 : n[e])
    for (let e = 0; e < o; e++) {
      let t = a[e],
        n = t[0] === `:`,
        i = n ? r[e] : r[e].toLowerCase(),
        o = n ? t.slice(1) : t.toLowerCase()
      if (n && V(i, l(o))) c.params[o] = i
      else if (n || !V(i, o)) return null
      c.path += `/${i}`
    }
    if (i) {
      let e = s ? r.slice(-s).join(`/`) : ``
      if (V(e, l(i))) c.params[i] = e
      else return null
    }
    return c
  }
}
function V(e, t) {
  let n = (t) => t === e
  return t === void 0
    ? !0
    : typeof t == `string`
      ? n(t)
      : typeof t == `function`
        ? t(e)
        : Array.isArray(t)
          ? t.some(n)
          : t instanceof RegExp && t.test(e)
}
function ae(e) {
  let [t, n] = e.pattern.split(`/*`, 2),
    r = t.split(`/`).filter(Boolean)
  return r.reduce((e, t) => e + (t.startsWith(`:`) ? 2 : 3), r.length - (n === void 0 ? 0 : 1))
}
function H(e) {
  let t = new Map(),
    n = w()
  return new Proxy(
    {},
    {
      get(r, i) {
        return (
          t.has(i) ||
            g(n, () =>
              t.set(
                i,
                E(() => e()[i]),
              ),
            ),
          t.get(i)()
        )
      },
      getOwnPropertyDescriptor() {
        return { enumerable: !0, configurable: !0 }
      },
      ownKeys() {
        return Reflect.ownKeys(e())
      },
      has(t, n) {
        return n in e()
      },
    },
  )
}
function U(e) {
  let t = /(\/?:[^/]+)\?/.exec(e)
  if (!t) return [e]
  let n = e.slice(0, t.index),
    r = e.slice(t.index + t[0].length),
    i = [n, (n += t[1])]
  for (; (t = /^(\/:[^/]+)\?/.exec(r));) (i.push((n += t[1])), (r = r.slice(t[0].length)))
  return U(r).reduce((e, t) => [...e, ...i.map((e) => e + t)], [])
}
var oe = 100,
  se = l(),
  W = l(),
  ce = (e) => encodeURIComponent(e).replace(/%(2B|40|3A|24|26|2C|3B|3D)/g, (e) => decodeURIComponent(e))
function le(e, t = ``) {
  let { component: n, preload: r, load: i, children: a, info: o } = e,
    s = !a || (Array.isArray(a) && !a.length),
    c = { key: e, component: n, preload: r || i, info: o }
  return G(e.path).reduce((n, r) => {
    for (let i of U(r)) {
      let a = re(t, i),
        o = s ? a : a.split(`/*`, 1)[0]
      ;((o = o
        .split(`/`)
        .map((e) => (e.startsWith(`:`) || e.startsWith(`*`) ? e : ce(e)))
        .join(`/`)),
        n.push({ ...c, originalPath: r, pattern: o, matcher: ie(o, !s, e.matchFilters) }))
    }
    return n
  }, [])
}
function ue(e, t = 0) {
  return {
    routes: e,
    score: ae(e[e.length - 1]) * 1e4 - t,
    matcher(t) {
      let n = []
      for (let r = e.length - 1; r >= 0; r--) {
        let i = e[r],
          a = i.matcher(t)
        if (!a) return null
        n.unshift({ ...a, route: i })
      }
      return n
    },
  }
}
function G(e) {
  return Array.isArray(e) ? e : [e]
}
function K(e, t = ``, n = [], r = []) {
  let i = G(e)
  for (let e = 0, a = i.length; e < a; e++) {
    let a = i[e]
    if (a && typeof a == `object`) {
      Object.hasOwn(a, `path`) || (a.path = ``)
      let e = le(a, t)
      for (let t of e) {
        n.push(t)
        let e = Array.isArray(a.children) && a.children.length === 0
        if (a.children && !e) K(a.children, t.pattern, n, r)
        else {
          let e = ue([...n], r.length)
          r.push(e)
        }
        n.pop()
      }
    }
  }
  return n.length ? r : r.sort((e, t) => t.score - e.score)
}
function q(e, t) {
  for (let n = 0, r = e.length; n < r; n++) {
    let r = e[n].matcher(t)
    if (r) return r
  }
  return []
}
function de(e, n, r) {
  let i = new URL(L),
    a = E(
      (t) => {
        let n = e()
        try {
          return new URL(n[0] === `/` ? L + n : n, i)
        } catch {
          return (console.error(`Invalid path ${n}`), t)
        }
      },
      i,
      { equals: (e, t) => e.href === t.href },
    ),
    o = E(() => a().pathname),
    s = E(() => a().search, !0),
    c = E(() => a().hash),
    l = () => ``,
    u = t(s, () => B(a()))
  return {
    get pathname() {
      return o()
    },
    get search() {
      return s()
    },
    get hash() {
      return c()
    },
    get state() {
      return n()
    },
    get key() {
      return l()
    },
    query: r ? r(u) : H(u),
  }
}
var J
function fe() {
  return J
}
function pe(i, a, c, l = {}) {
  let {
      signal: [u, f],
      utils: p = {},
    } = i,
    m = p.parsePath || ((e) => e),
    h = p.renderPath || ((e) => e),
    _ = p.beforeLeave || te(),
    v = z(``, l.base || ``)
  if (v === void 0) throw Error(`${v} is not a valid base path`)
  v && !u().value && f({ value: v, replace: !0, scroll: !1 })
  let [y, b] = s(!1),
    x,
    S = (t, n) => {
      let r = x || { value: C(), state: T() }
      ;(n.value !== r.value || n.state !== r.state) &&
        (x === void 0 && b(!0),
        (J = t),
        (x = n),
        o(() => {
          x === n && (w(x.value), D(x.state), e(), A[1]((e) => e.filter((e) => e.pending)))
        }).finally(() => {
          x === n &&
            ee(() => {
              ;((J = void 0), t === `navigate` && ne(x), b(!1), (x = void 0))
            })
        }))
    },
    [C, w] = s(u().value),
    [T, D] = s(u().state),
    O = de(C, T, p.queryWrapper),
    k = [],
    A = s([]),
    j = E(() => (typeof l.transformUrl == `function` ? q(a(), l.transformUrl(O.pathname)) : q(a(), O.pathname))),
    M = () => {
      let e = j(),
        t = {}
      for (let n = 0; n < e.length; n++) Object.assign(t, e[n].params)
      return t
    },
    N = p.paramsWrapper ? p.paramsWrapper(M, a) : H(M),
    P = {
      pattern: v,
      path: () => v,
      outlet: () => null,
      resolvePath(e) {
        return z(v, e)
      },
    }
  return (
    d(t(u, (e) => S(`native`, e), { defer: !0 })),
    {
      base: P,
      location: O,
      params: N,
      isRouting: y,
      get pendingTarget() {
        return x
      },
      renderPath: h,
      parsePath: m,
      navigatorFactory: I,
      matches: j,
      beforeLeave: _,
      preloadRoute: L,
      singleFlight: l.singleFlight === void 0 || l.singleFlight,
      submissions: A,
    }
  )
  function F(e, t, r) {
    n(() => {
      if (typeof t == `number`) {
        t && (p.go ? p.go(t) : console.warn(`Router integration does not support relative routing`))
        return
      }
      let n = !t || t[0] === `?`,
        { replace: i, resolve: a, scroll: o, state: s } = { replace: !1, resolve: !n, scroll: !0, ...r },
        c = a ? e.resolvePath(t) : z((n && O.pathname) || ``, t)
      if (c === void 0) throw Error(`Path '${t}' is not a routable path`)
      if (k.length >= oe) throw Error(`Too many redirects`)
      let l = C(),
        u = x || { value: l, state: T() }
      ;(c !== u.value || s !== u.state) &&
        _.confirm(c, r) &&
        (k.push({ value: l, replace: i, scroll: o, state: T() }), S(`navigate`, { value: c, state: s }))
    })
  }
  function I(e) {
    return ((e = e || r(W) || P), (t, n) => F(e, t, n))
  }
  function ne(e) {
    let t = k[0]
    ;(t && (e.value !== t.value || e.state !== t.state) && f({ ...e, replace: t.replace, scroll: t.scroll }),
      (k.length = 0))
  }
  function L(e, t) {
    let n = q(a(), e.pathname),
      r = J
    J = `preload`
    for (let r in n) {
      let { route: i, params: a } = n[r]
      i.component && i.component.preload && i.component.preload()
      let { preload: o } = i
      t &&
        o &&
        g(c(), () =>
          o({
            params: a,
            location: { pathname: e.pathname, search: e.search, hash: e.hash, query: B(e), state: null, key: `` },
            intent: `preload`,
          }),
        )
    }
    J = r
  }
}
function me(e, t, n, r) {
  let { base: i, location: a, params: o } = e,
    { pattern: s, component: c, preload: l } = r().route,
    u = E(() => r().path)
  c && c.preload && c.preload()
  let d = l ? l({ params: o, location: a, intent: J || `initial` }) : void 0
  return {
    parent: t,
    pattern: s,
    path: u,
    outlet: () =>
      c
        ? m(c, {
            params: o,
            location: a,
            data: d,
            get children() {
              return n()
            },
          })
        : n(),
    resolvePath(e) {
      return z(i.path(), e, u())
    },
  }
}
var he = (e) => (t) => {
  let { base: n } = t,
    r = h(() => t.children),
    i = E(() => K(r(), t.base || ``)),
    a,
    o = pe(e, i, () => a, { base: n, singleFlight: t.singleFlight, transformUrl: t.transformUrl })
  return (
    e.create && e.create(o),
    m(se.Provider, {
      value: o,
      get children() {
        return m(ge, {
          routerState: o,
          get root() {
            return t.root
          },
          get preload() {
            return t.rootPreload || t.rootLoad
          },
          get children() {
            return [
              S(() => (a = w()) && null),
              m(_e, {
                routerState: o,
                get branches() {
                  return i()
                },
              }),
            ]
          },
        })
      },
    })
  )
}
function ge(e) {
  let t = e.routerState.location,
    r = e.routerState.params,
    i = E(
      () =>
        e.preload &&
        n(() => {
          e.preload({ params: r, location: t, intent: fe() || `initial` })
        }),
    )
  return m(p, {
    get when() {
      return e.root
    },
    keyed: !0,
    get fallback() {
      return e.children
    },
    children: (n) =>
      m(n, {
        params: r,
        location: t,
        get data() {
          return i()
        },
        get children() {
          return e.children
        },
      }),
  })
}
function _e(e) {
  let n = [],
    r
  a(() => n.forEach((e) => e()))
  let i = E(
    t(e.routerState.matches, (t, a, o) => {
      let s = a && t.length === a.length,
        c = []
      for (let r = 0, l = t.length; r < l; r++) {
        let l = a && a[r],
          u = t[r]
        o && l && u.route.key === l.route.key
          ? (c[r] = o[r])
          : ((s = !1),
            n[r] && n[r](),
            T((t) => {
              ;((n[r] = t),
                (c[r] = me(
                  e.routerState,
                  c[r - 1] || e.routerState.base,
                  Y(() => i()[r + 1]),
                  () => {
                    let t = e.routerState.matches()
                    return t[r] ?? t[0]
                  },
                )))
            }))
      }
      return (n.splice(t.length).forEach((e) => e()), o && s ? o : ((r = c[0]), c))
    }),
  )
  return Y(() => i() && r)()
}
var Y = (e) => () =>
  m(p, {
    get when() {
      return e()
    },
    keyed: !0,
    children: (e) =>
      m(W.Provider, {
        value: e,
        get children() {
          return e.outlet()
        },
      }),
  })
function ve([e, t], n, r) {
  return [n ? () => n(e()) : e, r ? (e) => t(r(e)) : t]
}
function ye(e) {
  let t = !1,
    n = (e) => (typeof e == `string` ? { value: e } : e),
    r = ve(
      s(n(e.get()), { equals: (e, t) => e.value === t.value && e.state === t.state }),
      void 0,
      (n) => (!t && e.set(n), i.registry && !i.done && (i.done = !0), n),
    )
  return (
    e.init &&
      a(
        e.init((i = e.get()) => {
          ;((t = !0), r[1](n(i)), (t = !1))
        }),
      ),
    he({ signal: r, create: e.create, utils: e.utils })
  )
}
function X(e, t, n) {
  return (e.addEventListener(t, n), () => e.removeEventListener(t, n))
}
function be(e, t) {
  let n = e && document.getElementById(e)
  n ? n.scrollIntoView() : t && window.scrollTo(0, 0)
}
var xe = new Map()
function Se({ preload: e = !0, explicitLinks: t = !1, actionBase: n = `/_server`, transformUrl: r } = {}) {
  return (i) => {
    let o = i.base.path(),
      s = i.navigatorFactory(i.base),
      c,
      l
    function u(e) {
      return e.namespaceURI === `http://www.w3.org/2000/svg`
    }
    function d(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return
      let n = e.composedPath().find((e) => e instanceof Node && e.nodeName.toUpperCase() === `A`)
      if (!n || (t && !n.hasAttribute(`link`))) return
      let r = u(n),
        i = r ? n.href.baseVal : n.href
      if ((r ? n.target.baseVal : n.target) || (!i && !n.hasAttribute(`state`))) return
      let a = (n.getAttribute(`rel`) || ``).split(/\s+/)
      if (n.hasAttribute(`download`) || (a && a.includes(`external`))) return
      let s = r ? new URL(i, document.baseURI) : new URL(i)
      if (
        (s.protocol === `https:` || s.protocol === `http:`) &&
        !(
          s.origin !== window.location.origin ||
          (o && s.pathname && !s.pathname.toLowerCase().startsWith(o.toLowerCase()))
        )
      )
        return [n, s]
    }
    function f(e) {
      let t = d(e)
      if (!t) return
      let [n, r] = t,
        a = i.parsePath(r.pathname + r.search + r.hash),
        o = n.getAttribute(`state`)
      ;(e.preventDefault(),
        s(a, {
          resolve: !1,
          replace: n.hasAttribute(`replace`),
          scroll: !n.hasAttribute(`noscroll`),
          state: o ? JSON.parse(o) : void 0,
        }))
    }
    function p(e) {
      let t = d(e)
      if (!t) return
      let [n, a] = t
      ;(r && (a.pathname = r(a.pathname)), i.preloadRoute(a, n.getAttribute(`preload`) !== `false`))
    }
    function m(e) {
      clearTimeout(c)
      let t = d(e)
      if (!t) return (l = null)
      let [n, a] = t
      l !== n &&
        (r && (a.pathname = r(a.pathname)),
        (c = setTimeout(() => {
          ;(i.preloadRoute(a, n.getAttribute(`preload`) !== `false`), (l = n))
        }, 20)))
    }
    function h(e) {
      if (e.defaultPrevented) return
      let t =
        e.submitter && e.submitter.hasAttribute(`formaction`)
          ? e.submitter.getAttribute(`formaction`)
          : e.target.getAttribute(`action`)
      if (!t) return
      if (!t.startsWith(`https://action/`)) {
        let e = new URL(t, L)
        if (((t = i.parsePath(e.pathname + e.search)), !t.startsWith(n))) return
      }
      if (e.target.method.toUpperCase() !== `POST`) throw Error(`Only POST forms are supported for Actions`)
      let r = xe.get(t)
      if (r) {
        e.preventDefault()
        let t = new FormData(e.target, e.submitter)
        r.call({ r: i, f: e.target }, e.target.enctype === `multipart/form-data` ? t : new URLSearchParams(t))
      }
    }
    ;(v([`click`, `submit`]),
      document.addEventListener(`click`, f),
      e &&
        (document.addEventListener(`mousemove`, m, { passive: !0 }),
        document.addEventListener(`focusin`, p, { passive: !0 }),
        document.addEventListener(`touchstart`, p, { passive: !0 })),
      document.addEventListener(`submit`, h),
      a(() => {
        ;(document.removeEventListener(`click`, f),
          e &&
            (document.removeEventListener(`mousemove`, m),
            document.removeEventListener(`focusin`, p),
            document.removeEventListener(`touchstart`, p)),
          document.removeEventListener(`submit`, h))
      }))
  }
}
var Z = `solid-router:scroll`
function Ce() {
  ;((window.history.scrollRestoration = `manual`), M())
  let e = {}
  try {
    e = JSON.parse(sessionStorage.getItem(Z)) || {}
  } catch {}
  let n = () => window.history.state && window.history.state._depth,
    r = !1,
    i,
    o = [
      X(window, `scroll`, () => {
        let t = n()
        ;(t != null && (e[t] = window.scrollY), r || (i = void 0))
      }),
      X(window, `pagehide`, () => {
        try {
          sessionStorage.setItem(Z, JSON.stringify(e))
        } catch {}
      }),
    ],
    s = () => {
      if (i == null) return
      let t = e[i]
      ;((i = void 0), t != null && ((r = !0), window.scrollTo(0, t), (r = !1)))
    }
  return {
    onPop() {
      i = n()
    },
    onPush() {
      let t = n()
      if (t != null) for (let n in e) +n >= t && delete e[n]
    },
    create(e) {
      ;(C(t(e.isRouting, (e) => e || s(), { defer: !0 })), a(() => o.forEach((e) => e())))
      let [r] = performance.getEntriesByType && performance.getEntriesByType(`navigation`)
      r && r.type !== `navigate` && ((i = n()), s())
    },
  }
}
function we(e) {
  let t = e.scrollRestoration ? Ce() : void 0,
    n = () => {
      let e = window.location.pathname + window.location.search,
        t =
          window.history.state && window.history.state._depth && Object.keys(window.history.state).length === 1
            ? void 0
            : window.history.state
      return { value: e + window.location.hash, state: t }
    },
    r = te()
  return ye({
    get: n,
    set({ value: e, replace: n, scroll: r, state: i }) {
      ;(n ? window.history.replaceState(N(i), ``, e) : window.history.pushState(P(i), ``, e),
        be(decodeURIComponent(window.location.hash.slice(1)), r),
        M(),
        t && !n && t.onPush())
    },
    init: (e) => {
      let i = F(e, (e) => {
        if (e) return !r.confirm(e)
        {
          let e = n()
          return !r.confirm(e.value, { state: e.state })
        }
      })
      return X(
        window,
        `popstate`,
        t
          ? () => {
              ;(t.onPop(), i())
            }
          : i,
      )
    },
    create: (n) => {
      ;(Se({
        preload: e.preload,
        explicitLinks: e.explicitLinks,
        actionBase: e.actionBase,
        transformUrl: e.transformUrl,
      })(n),
        t && t.create(n))
    },
    utils: { go: (e) => window.history.go(e), beforeLeave: r },
  })(e)
}
var Te = `modulepreload`,
  Ee = (e) => `/` + e,
  De = {},
  Q = {},
  Oe = (e) => e.pathname.endsWith(`.css`),
  ke = (e, t, n) => {
    if (t in e) return e[t]
    let r = n()
    if (!r) {
      e[t] = void 0
      return
    }
    let i = r.then(
      () => {
        e[t] = void 0
      },
      (n) => {
        throw (delete e[t], n)
      },
    )
    return ((e[t] = i), i)
  },
  $ = (e, t, n) => {
    let r = Promise.resolve()
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`)
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        )
      }
      function s(e) {
        return import.meta.resolve ? new URL(import.meta.resolve(e)) : new URL(e, import.meta.url)
      }
      r = o(
        t
          .map((t) => {
            t = Ee(t, n)
            let r = s(t),
              i = Oe(r)
            return ke(De, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() }
                let t = document.getElementsByTagName(`link`)
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n]
                  ;(e.all.add(r.href), r.rel === `stylesheet` && e.styles.add(r.href))
                }
              }
              let t = i ? e.styles : e.all,
                n = i ? Q[r.href] : void 0
              if (!n && t.has(r.href)) return
              let o = document.createElement(`link`)
              if (
                ((o.rel = i ? `stylesheet` : Te),
                i || (o.as = `script`),
                (o.crossOrigin = ``),
                (o.href = r.href),
                a && o.setAttribute(`nonce`, a),
                n && delete Q[r.href],
                n?.isConnected ? n.replaceWith(o) : document.head.appendChild(o),
                i)
              )
                return new Promise((e, t) => {
                  let n = (i) => {
                    ;(o.removeEventListener(`load`, n),
                      o.removeEventListener(`error`, n),
                      i.type === `error` ? ((Q[r.href] = o), t(Error(`Unable to preload CSS for ${r}`))) : e(i))
                  }
                  ;(o.addEventListener(`load`, n), o.addEventListener(`error`, n))
                })
            })
          })
          .filter((e) => e !== void 0),
      )
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 })
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason)
      return e().catch(i)
    })
  },
  Ae = je(
    [
      {
        page: !0,
        $component: {
          src: `src/routes/[...404].tsx?pick=default&pick=$css&lang.tsx`,
          build: () => $(() => import(`./_...404_-CYGB4SR3.js`), __vite__mapDeps([0, 1, 2, 3])),
          import: () => $(() => import(`./_...404_-CYGB4SR3.js`), __vite__mapDeps([0, 1, 2, 3])),
        },
        path: `/*404`,
      },
      {
        page: !0,
        $component: {
          src: `src/routes/about.tsx?pick=default&pick=$css&lang.tsx`,
          build: () => $(() => import(`./about-BtPK5v38.js`), __vite__mapDeps([4, 1, 2])),
          import: () => $(() => import(`./about-BtPK5v38.js`), __vite__mapDeps([4, 1, 2])),
        },
        path: `/about`,
      },
      {
        page: !0,
        $component: {
          src: `src/routes/index.tsx?pick=default&pick=$css&lang.tsx`,
          build: () => $(() => import(`./index-CyAKvJz6.js`), __vite__mapDeps([5, 1, 6])),
          import: () => $(() => import(`./index-CyAKvJz6.js`), __vite__mapDeps([5, 1, 6])),
        },
        path: `/`,
      },
    ].filter((e) => e.page),
  )
function je(e) {
  function t(e, n, r, i) {
    let a = Object.values(e).find((e) => r.startsWith(e.id + `/`))
    return a
      ? (t((a.children ||= []), n, r.slice(a.id.length), i), e)
      : (e.push({ ...n, id: r, path: r.replace(/\([^)/]+\)/g, ``).replace(/\/+/g, `/`) }), e)
  }
  return e.sort((e, t) => e.path.length - t.path.length).reduce((e, n) => t(e, n, n.path, n.path), [])
}
var Me = `solid-start:route-chunk-reload`,
  Ne = 1e4,
  Pe = 1e3
function Fe(e) {
  return () =>
    e().catch((e) => {
      if (!Le()) throw e
      return (
        console.warn(`[solid-start] A route failed to load, reloading the page.`, e),
        Ie(location.href),
        { default: () => null }
      )
    })
}
function Ie(e) {
  let t = Date.now(),
    n = () => {
      location.href !== e || Date.now() - t >= Pe ? location.reload() : setTimeout(n, 20)
    }
  setTimeout(n, 0)
}
function Le() {
  try {
    let e = Date.now(),
      t = Number(sessionStorage.getItem(Me))
    return t && e - t < Ne ? !1 : (sessionStorage.setItem(Me, String(e)), !0)
  } catch {
    return !1
  }
}
var Re = {}
function ze() {
  function e(t) {
    let n = t.$component && (Re[t.$component.src] ??= c(Be(t)))
    return {
      ...t,
      ...(t.$$route ? t.$$route.require().route : void 0),
      info: { ...(t.$$route ? t.$$route.require().route.info : {}), filesystem: !0 },
      component: n,
      children: t.children ? t.children.map(e) : void 0,
    }
  }
  return Ae.map(e)
}
function Be(e) {
  return Fe(e.$component.import)
}
var Ve,
  He = () => (Ve ||= ze()),
  Ue = _(`<a href=/>Index`),
  We = _(`<a href=/about>About`)
function Ge() {
  return m(we, {
    root: (e) =>
      m(O, {
        get children() {
          return [
            m(D, { children: `SolidStart - Basic` }),
            x(Ue),
            x(We),
            m(b, {
              get children() {
                return e.children
              },
            }),
          ]
        },
      }),
    get children() {
      return m(He, {})
    },
  })
}
var Ke = _(`<span style=font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;>`),
  qe = (e) =>
    m(f, {
      fallback: (e) => (
        console.error(e),
        [
          (() => {
            var e = x(Ke)
            return (y(e, `Error | Uncaught Client Exception`), e)
          })(),
          m(k, { code: 500 }),
        ]
      ),
      get children() {
        return e.children
      },
    })
function Je(e) {
  return e.children
}
function Ye() {
  return m(Je, {
    get children() {
      return m(Je, {
        get children() {
          return m(qe, {
            get children() {
              return m(Ge, {})
            },
          })
        },
      })
    },
  })
}
A(() => m(Ye, {}), document.getElementById(`app`))
