const {
  MESSAGE: r
} = require("./15396.js");
class i {
  constructor(e) {
    this.template = e;
  }
  transform(e) {
    e[r] = this.template(e);
    return e;
  }
}
module.exports = e => new i(e);
module.exports.Printf = module.exports.Format = i;