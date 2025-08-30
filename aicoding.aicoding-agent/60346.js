Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./94426.js");
const i = require("./47769.js");
exports.default = class {
  constructor(e, t) {
    this._settings = e;
    this._micromatchOptions = t;
  }
  getFilter(e, t, n) {
    const r = this._getMatcher(t);
    const i = this._getNegativePatternsRe(n);
    return t => this._filter(e, t, r, i);
  }
  _getMatcher(e) {
    return new i.default(e, this._settings, this._micromatchOptions);
  }
  _getNegativePatternsRe(e) {
    const t = e.filter(r.pattern.isAffectDepthOfReadingPattern);
    return r.pattern.convertPatternsToRe(t, this._micromatchOptions);
  }
  _filter(e, t, n, i) {
    if (this._isSkippedByDeep(e, t.path)) {
      return false;
    }
    if (this._isSkippedSymbolicLink(t)) {
      return false;
    }
    const s = r.path.removeLeadingDotSegment(t.path);
    return !this._isSkippedByPositivePatterns(s, n) && this._isSkippedByNegativePatterns(s, i);
  }
  _isSkippedByDeep(e, t) {
    return this._settings.deep !== Infinity && this._getEntryLevel(e, t) >= this._settings.deep;
  }
  _getEntryLevel(e, t) {
    const n = t.split("/").length;
    if (e === "") {
      return n;
    } else {
      return n - e.split("/").length;
    }
  }
  _isSkippedSymbolicLink(e) {
    return !this._settings.followSymbolicLinks && e.dirent.isSymbolicLink();
  }
  _isSkippedByPositivePatterns(e, t) {
    return !this._settings.baseNameMatch && !t.match(e);
  }
  _isSkippedByNegativePatterns(e, t) {
    return !r.pattern.matchAny(e, t);
  }
};