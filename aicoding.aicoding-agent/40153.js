const {
  Colorizer: r
} = require("./98580.js");
const {
  Padder: i
} = require("./16566.js");
const {
  configs: s,
  MESSAGE: o
} = require("./15396.js");
class a {
  constructor(e = {}) {
    e.levels ||= s.cli.levels;
    this.colorizer = new r(e);
    this.padder = new i(e);
    this.options = e;
  }
  transform(e, t) {
    this.colorizer.transform(this.padder.transform(e, t), t);
    e[o] = `${e.level}:${e.message}`;
    return e;
  }
}
module.exports = e => new a(e);
module.exports.Format = a;