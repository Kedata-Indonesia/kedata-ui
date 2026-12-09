import { C as e, I as t, M as n, O as r, _ as i, b as a, c as o, g as s } from './web-CiSVXki0.js'
var c = i(),
  l = [`title`, `meta`],
  u = [],
  d = [`name`, `http-equiv`, `content`, `charset`, `media`, `property`],
  f = (e, t) => {
    let n = Object.fromEntries(
      t
        .filter((t) => t in e.props)
        .map((t) => [t, e.props[t]])
        .sort(),
    )
    return (
      (Object.hasOwn(n, `name`) || Object.hasOwn(n, `property`)) &&
        ((n.name = n.name || n.property), delete n.property),
      e.tag + JSON.stringify(n)
    )
  }
function p() {
  if (!n.context) {
    let e = document.head.querySelectorAll(`[data-sm]`)
    Array.prototype.forEach.call(e, (e) => e.parentNode.removeChild(e))
  }
  let e = new Map()
  function t(e) {
    if (e.ref) return e.ref
    let t = document.querySelector(`[data-sm="${e.id}"]`)
    return (
      t
        ? (t.tagName.toLowerCase() !== e.tag &&
            (t.parentNode && t.parentNode.removeChild(t), (t = document.createElement(e.tag))),
          t.removeAttribute(`data-sm`))
        : (t = document.createElement(e.tag)),
      t
    )
  }
  return {
    addTag(n) {
      if (l.indexOf(n.tag) !== -1) {
        let i = f(n, n.tag === `title` ? u : d)
        e.has(i) || e.set(i, [])
        let a = e.get(i),
          s = a.length
        ;((a = [...a, n]), e.set(i, a))
        let c = t(n)
        ;((n.ref = c), o(c, n.props))
        let l = null
        for (var r = s - 1; r >= 0; r--)
          if (a[r] != null) {
            l = a[r]
            break
          }
        return (
          c.parentNode != document.head && document.head.appendChild(c),
          l && l.ref && l.ref.parentNode && document.head.removeChild(l.ref),
          s
        )
      }
      let i = t(n)
      return ((n.ref = i), o(i, n.props), i.parentNode != document.head && document.head.appendChild(i), -1)
    },
    removeTag(t, n) {
      let r = f(t, t.tag === `title` ? u : d)
      if (t.ref) {
        let i = e.get(r)
        if (i) {
          if (t.ref.parentNode) {
            t.ref.parentNode.removeChild(t.ref)
            for (let e = n - 1; e >= 0; e--)
              if (i[e] != null) {
                document.head.appendChild(i[e].ref)
                break
              }
          }
          ;((i[n] = null), e.set(r, i))
        } else t.ref.parentNode && t.ref.parentNode.removeChild(t.ref)
      }
    },
  }
}
var m = (e) => {
    let t = p()
    return s(c.Provider, {
      value: t,
      get children() {
        return e.children
      },
    })
  },
  h = (t, n, r) => (
    g({
      tag: t,
      props: n,
      setting: r,
      id: e(),
      get name() {
        return n.name || n.property
      },
    }),
    null
  )
function g(e) {
  let n = t(c)
  if (!n) throw Error(`<MetaProvider /> should be in the tree`)
  a(() => {
    let t = n.addTag(e)
    r(() => n.removeTag(e, t))
  })
}
var _ = (e) => h(`title`, e, { escape: !0, close: !0 })
export { _ as n, m as t }
