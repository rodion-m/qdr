const {
  configs: r,
  LEVEL: i,
  MESSAGE: s
} = require("./15396.js");
class o {
  constructor(e = {
    levels: r.npm.levels
  }) {
    this.paddings = o.paddingForLevels(e.levels, e.filler);
    this.options = e;
  }
  static getLongestLevel(e) {
    const t = Object.keys(e).map(e => e.length);
    return Math.max(...t);
  }
  static paddingForLevel(e, t, n) {
    const r = n + 1 - e.length;
    const i = Math.floor(r / t.length);
    return `${t}${t.repeat(i)}`.slice(0, r);
  }
  static paddingForLevels(e, t = " ") {
    const n = o.getLongestLevel(e);
    return Object.keys(e).reduce((e, r) => {
      e[r] = o.paddingForLevel(r, t, n);
      return e;
    }, {});
  }
  transform(e, t) {
    e.message = `${this.paddings[e[i]]}${e.message}`;
    e[s] &&= `${this.paddings[e[i]]}${e[s]}`;
    return e;
  }
}
module.exports = e => new o(e);
module.exports.Padder = module.exports.Format = o;