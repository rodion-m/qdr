Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./71017.js");
const i = require("./60346.js");
const s = require("./7026.js");
const o = require("./23046.js");
const a = require("./30218.js");
exports.default = class {
  constructor(e) {
    this._settings = e;
    this.errorFilter = new o.default(this._settings);
    this.entryFilter = new s.default(this._settings, this._getMicromatchOptions());
    this.deepFilter = new i.default(this._settings, this._getMicromatchOptions());
    this.entryTransformer = new a.default(this._settings);
  }
  _getRootDirectory(e) {
    return r.resolve(this._settings.cwd, e.base);
  }
  _getReaderOptions(e) {
    const t = e.base === "." ? "" : e.base;
    return {
      basePath: t,
      pathSegmentSeparator: "/",
      concurrency: this._settings.concurrency,
      deepFilter: this.deepFilter.getFilter(t, e.positive, e.negative),
      entryFilter: this.entryFilter.getFilter(e.positive, e.negative),
      errorFilter: this.errorFilter.getFilter(),
      followSymbolicLinks: this._settings.followSymbolicLinks,
      fs: this._settings.fs,
      stats: this._settings.stats,
      throwErrorOnBrokenSymbolicLink: this._settings.throwErrorOnBrokenSymbolicLink,
      transform: this.entryTransformer.getTransformer()
    };
  }
  _getMicromatchOptions() {
    return {
      dot: this._settings.dot,
      matchBase: this._settings.baseNameMatch,
      nobrace: !this._settings.braceExpansion,
      nocase: !this._settings.caseSensitiveMatch,
      noext: !this._settings.extglob,
      noglobstar: !this._settings.globstar,
      posix: true,
      strictSlashes: false
    };
  }
};