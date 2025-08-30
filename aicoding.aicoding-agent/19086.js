Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./12781.js");
const i = require("./66203.js");
const s = require("./45439.js");
const o = require("./22117.js");
class a extends o.default {
  constructor() {
    super(...arguments);
    this._walkStream = s.walkStream;
    this._stat = i.stat;
  }
  dynamic(e, t) {
    return this._walkStream(e, t);
  }
  static(e, t) {
    const n = e.map(this._getFullEntryPath, this);
    const i = new r.PassThrough({
      objectMode: true
    });
    i._write = (r, s, o) => this._getEntry(n[r], e[r], t).then(e => {
      if (e !== null && t.entryFilter(e)) {
        i.push(e);
      }
      if (r === n.length - 1) {
        i.end();
      }
      o();
    }).catch(o);
    for (let e = 0; e < n.length; e++) {
      i.write(e);
    }
    return i;
  }
  _getEntry(e, t, n) {
    return this._getStat(e).then(e => this._makeEntry(e, t)).catch(e => {
      if (n.errorFilter(e)) {
        return null;
      }
      throw e;
    });
  }
  _getStat(e) {
    return new Promise((t, n) => {
      this._stat(e, this._fsStatSettings, (e, r) => e === null ? t(r) : n(e));
    });
  }
}
exports.default = a;