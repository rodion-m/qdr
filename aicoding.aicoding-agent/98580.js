const r = require("./33645.js");
const {
  LEVEL: i,
  MESSAGE: s
} = require("./15396.js");
r.enabled = true;
const o = /\s+/;
class a {
  constructor(e = {}) {
    if (e.colors) {
      this.addColors(e.colors);
    }
    this.options = e;
  }
  static addColors(e) {
    const t = Object.keys(e).reduce((t, n) => {
      t[n] = o.test(e[n]) ? e[n].split(o) : e[n];
      return t;
    }, {});
    a.allColors = Object.assign({}, a.allColors || {}, t);
    return a.allColors;
  }
  addColors(e) {
    return a.addColors(e);
  }
  colorize(e, t, n = t) {
    if (!Array.isArray(a.allColors[e])) {
      return r[a.allColors[e]](n);
    }
    for (let t = 0, i = a.allColors[e].length; t < i; t++) {
      n = r[a.allColors[e][t]](n);
    }
    return n;
  }
  transform(e, t) {
    if (t.all && typeof e[s] == "string") {
      e[s] = this.colorize(e[i], e.level, e[s]);
    }
    if (t.level || t.all || !t.message) {
      e.level = this.colorize(e[i], e.level);
    }
    if (t.all || t.message) {
      e.message = this.colorize(e[i], e.level, e.message);
    }
    return e;
  }
}
module.exports = e => new a(e);
module.exports.Colorizer = module.exports.Format = a;