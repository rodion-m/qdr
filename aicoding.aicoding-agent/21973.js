Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./45439.js");
const i = require("./22117.js");
const s = require("./19086.js");
class o extends i.default {
  constructor() {
    super(...arguments);
    this._walkAsync = r.walk;
    this._readerStream = new s.default(this._settings);
  }
  dynamic(e, t) {
    return new Promise((n, r) => {
      this._walkAsync(e, t, (e, t) => {
        if (e === null) {
          n(t);
        } else {
          r(e);
        }
      });
    });
  }
  async static(e, t) {
    const n = [];
    const r = this._readerStream.static(e, t);
    return new Promise((e, t) => {
      r.once("error", t);
      r.on("data", e => n.push(e));
      r.once("end", () => e(n));
    });
  }
}
exports.default = o;