Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./66203.js");
const i = require("./45439.js");
const s = require("./22117.js");
class o extends s.default {
  constructor() {
    super(...arguments);
    this._walkSync = i.walkSync;
    this._statSync = r.statSync;
  }
  dynamic(e, t) {
    return this._walkSync(e, t);
  }
  static(e, t) {
    const n = [];
    for (const r of e) {
      const e = this._getFullEntryPath(r);
      const i = this._getEntry(e, r, t);
      if (i !== null && t.entryFilter(i)) {
        n.push(i);
      }
    }
    return n;
  }
  _getEntry(e, t, n) {
    try {
      const n = this._getStat(e);
      return this._makeEntry(n, t);
    } catch (e) {
      if (n.errorFilter(e)) {
        return null;
      }
      throw e;
    }
  }
  _getStat(e) {
    return this._statSync(e, this._fsStatSettings);
  }
}
exports.default = o;