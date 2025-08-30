Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./71017.js");
const i = require("./66203.js");
const s = require("./18185.js");
exports.default = class {
  constructor(e = {}) {
    this._options = e;
    this.followSymbolicLinks = this._getValue(this._options.followSymbolicLinks, false);
    this.fs = s.createFileSystemAdapter(this._options.fs);
    this.pathSegmentSeparator = this._getValue(this._options.pathSegmentSeparator, r.sep);
    this.stats = this._getValue(this._options.stats, false);
    this.throwErrorOnBrokenSymbolicLink = this._getValue(this._options.throwErrorOnBrokenSymbolicLink, true);
    this.fsStatSettings = new i.Settings({
      followSymbolicLink: this.followSymbolicLinks,
      fs: this.fs,
      throwErrorOnBrokenSymbolicLink: this.throwErrorOnBrokenSymbolicLink
    });
  }
  _getValue(e, t) {
    return e ?? t;
  }
};