Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./98980.js");
exports.default = class {
  constructor(e = {}) {
    this._options = e;
    this.followSymbolicLink = this._getValue(this._options.followSymbolicLink, true);
    this.fs = r.createFileSystemAdapter(this._options.fs);
    this.markSymbolicLink = this._getValue(this._options.markSymbolicLink, false);
    this.throwErrorOnBrokenSymbolicLink = this._getValue(this._options.throwErrorOnBrokenSymbolicLink, true);
  }
  _getValue(e, t) {
    return e ?? t;
  }
};