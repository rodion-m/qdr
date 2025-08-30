const r = require("./24970.js");
const {
  MESSAGE: i
} = require("./15396.js");
const s = require("./22037.js");
const o = require("./71037.js");
module.exports = class extends o {
  constructor(e = {}) {
    super(e);
    if (!e.stream || !r(e.stream)) {
      throw new Error("options.stream is required.");
    }
    this._stream = e.stream;
    this._stream.setMaxListeners(Infinity);
    this.isObjectMode = e.stream._writableState.objectMode;
    this.eol = typeof e.eol == "string" ? e.eol : s.EOL;
  }
  log(e, t) {
    setImmediate(() => this.emit("logged", e));
    if (this.isObjectMode) {
      this._stream.write(e);
      if (t) {
        t();
      }
      return;
    }
    this._stream.write(`${e[i]}${this.eol}`);
    if (t) {
      t();
    }
  }
};