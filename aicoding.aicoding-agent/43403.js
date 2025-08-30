Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./12781.js");
const i = require("./19086.js");
const s = require("./90466.js");
class o extends s.default {
  constructor() {
    super(...arguments);
    this._reader = new i.default(this._settings);
  }
  read(e) {
    const t = this._getRootDirectory(e);
    const n = this._getReaderOptions(e);
    const i = this.api(t, e, n);
    const s = new r.Readable({
      objectMode: true,
      read: () => {}
    });
    i.once("error", e => s.emit("error", e)).on("data", e => s.emit("data", n.transform(e))).once("end", () => s.emit("end"));
    s.once("close", () => i.destroy());
    return s;
  }
  api(e, t, n) {
    if (t.dynamic) {
      return this._reader.dynamic(e, n);
    } else {
      return this._reader.static(t.patterns, n);
    }
  }
}
exports.default = o;