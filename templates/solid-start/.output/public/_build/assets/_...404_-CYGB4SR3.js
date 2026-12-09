import { g as e, i as t, l as n, o as r, r as i } from './web-CiSVXki0.js'
import { n as a } from './dist-BZSqUaR3.js'
import { t as o } from './HttpStatusCode-Ucc3x8Nw.js'
var s = n(
  `<main><!$><!/><!$><!/><h1>Page Not Found</h1><p>Visit <a href=https://start.solidjs.com target=_blank rel="noopener noreferrer">start.solidjs.com</a> to learn how to build SolidStart apps.`,
)
function c() {
  return (() => {
    var n = i(s),
      c = n.firstChild,
      [l, u] = t(c.nextSibling),
      d = l.nextSibling,
      [f, p] = t(d.nextSibling)
    return (f.nextSibling, r(n, e(a, { children: `Not Found` }), l, u), r(n, e(o, { code: 404 }), f, p), n)
  })()
}
export { c as default }
