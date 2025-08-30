Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./40112.js");
const i = require("./90466.js");
class s extends i.default {
  constructor() {
    super(...arguments);
    this._reader = new r.default(this._settings);
  }
  read(e) {
    const t = this._getRootDirectory(e);
    const n = this._getReaderOptions(e);
    return this.api(t, e, n).map(n.transform);
  }
  api(e, t, n) {
    if (t.dynamic) {
      return this._reader.dynamic(e, n);
    } else {
      return this._reader.static(t.patterns, n);
    }
  }
}
exports.default = s;