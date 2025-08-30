Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DEFAULT_FILE_SYSTEM_ADAPTER = undefined;
const r = require("./57147.js");
const i = require("./22037.js");
const s = Math.max(i.cpus().length, 1);
exports.DEFAULT_FILE_SYSTEM_ADAPTER = {
  lstat: r.lstat,
  lstatSync: r.lstatSync,
  stat: r.stat,
  statSync: r.statSync,
  readdir: r.readdir,
  readdirSync: r.readdirSync
};
exports.default = class {
  constructor(e = {}) {
    this._options = e;
    this.absolute = this._getValue(this._options.absolute, false);
    this.baseNameMatch = this._getValue(this._options.baseNameMatch, false);
    this.braceExpansion = this._getValue(this._options.braceExpansion, true);
    this.caseSensitiveMatch = this._getValue(this._options.caseSensitiveMatch, true);
    this.concurrency = this._getValue(this._options.concurrency, s);
    this.cwd = this._getValue(this._options.cwd, process.cwd());
    this.deep = this._getValue(this._options.deep, Infinity);
    this.dot = this._getValue(this._options.dot, false);
    this.extglob = this._getValue(this._options.extglob, true);
    this.followSymbolicLinks = this._getValue(this._options.followSymbolicLinks, true);
    this.fs = this._getFileSystemMethods(this._options.fs);
    this.globstar = this._getValue(this._options.globstar, true);
    this.ignore = this._getValue(this._options.ignore, []);
    this.markDirectories = this._getValue(this._options.markDirectories, false);
    this.objectMode = this._getValue(this._options.objectMode, false);
    this.onlyDirectories = this._getValue(this._options.onlyDirectories, false);
    this.onlyFiles = this._getValue(this._options.onlyFiles, true);
    this.stats = this._getValue(this._options.stats, false);
    this.suppressErrors = this._getValue(this._options.suppressErrors, false);
    this.throwErrorOnBrokenSymbolicLink = this._getValue(this._options.throwErrorOnBrokenSymbolicLink, false);
    this.unique = this._getValue(this._options.unique, true);
    if (this.onlyDirectories) {
      this.onlyFiles = false;
    }
    if (this.stats) {
      this.objectMode = true;
    }
    this.ignore = [].concat(this.ignore);
  }
  _getValue(e, t) {
    if (e === undefined) {
      return t;
    } else {
      return e;
    }
  }
  _getFileSystemMethods(e = {}) {
    return Object.assign(Object.assign({}, exports.DEFAULT_FILE_SYSTEM_ADAPTER), e);
  }
};