const r = require("./73837.js");
const {
  SPLAT: i
} = require("./15396.js");
const s = /%[scdjifoO%]/g;
const o = /%%/g;
class a {
  constructor(e) {
    this.options = e;
  }
  _splat(e, t) {
    const n = e.message;
    const s = e[i] || e.splat || [];
    const a = n.match(o);
    const l = a && a.length || 0;
    const c = t.length - l - s.length;
    const u = c < 0 ? s.splice(c, c * -1) : [];
    const d = u.length;
    if (d) {
      for (let t = 0; t < d; t++) {
        Object.assign(e, u[t]);
      }
    }
    e.message = r.format(n, ...s);
    return e;
  }
  transform(e) {
    const t = e.message;
    const n = e[i] || e.splat;
    if (!n || !n.length) {
      return e;
    }
    const r = t && t.match && t.match(s);
    if (!r && (n || n.length)) {
      const t = n.length > 1 ? n.splice(0) : n;
      const r = t.length;
      if (r) {
        for (let n = 0; n < r; n++) {
          Object.assign(e, t[n]);
        }
      }
      return e;
    }
    if (r) {
      return this._splat(e, r);
    } else {
      return e;
    }
  }
}
module.exports = e => new a(e);