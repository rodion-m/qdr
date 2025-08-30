Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./21973.js");
const i = require("./90466.js");
class s extends i.default {
  constructor() {
    super(...arguments);
    this._reader = new r.default(this._settings);
  }
  async read(e) {
    const t = this._getRootDirectory(e);
    const n = this._getReaderOptions(e);
    return (await this.api(t, e, n)).map(e => n.transform(e));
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