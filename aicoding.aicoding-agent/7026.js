Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./94426.js");
exports.default = class {
  constructor(e, t) {
    this._settings = e;
    this._micromatchOptions = t;
    this.index = new Map();
  }
  getFilter(e, t) {
    const [n, i] = r.pattern.partitionAbsoluteAndRelative(t);
    const s = {
      positive: {
        all: r.pattern.convertPatternsToRe(e, this._micromatchOptions)
      },
      negative: {
        absolute: r.pattern.convertPatternsToRe(n, Object.assign(Object.assign({}, this._micromatchOptions), {
          dot: true
        })),
        relative: r.pattern.convertPatternsToRe(i, Object.assign(Object.assign({}, this._micromatchOptions), {
          dot: true
        }))
      }
    };
    return e => this._filter(e, s);
  }
  _filter(e, t) {
    const n = r.path.removeLeadingDotSegment(e.path);
    if (this._settings.unique && this._isDuplicateEntry(n)) {
      return false;
    }
    if (this._onlyFileFilter(e) || this._onlyDirectoryFilter(e)) {
      return false;
    }
    const i = this._isMatchToPatternsSet(n, t, e.dirent.isDirectory());
    if (this._settings.unique && i) {
      this._createIndexRecord(n);
    }
    return i;
  }
  _isDuplicateEntry(e) {
    return this.index.has(e);
  }
  _createIndexRecord(e) {
    this.index.set(e, undefined);
  }
  _onlyFileFilter(e) {
    return this._settings.onlyFiles && !e.dirent.isFile();
  }
  _onlyDirectoryFilter(e) {
    return this._settings.onlyDirectories && !e.dirent.isDirectory();
  }
  _isMatchToPatternsSet(e, t, n) {
    return !!this._isMatchToPatterns(e, t.positive.all, n) && !this._isMatchToPatterns(e, t.negative.relative, n) && !this._isMatchToAbsoluteNegative(e, t.negative.absolute, n);
  }
  _isMatchToAbsoluteNegative(e, t, n) {
    if (t.length === 0) {
      return false;
    }
    const i = r.path.makeAbsolute(this._settings.cwd, e);
    return this._isMatchToPatterns(i, t, n);
  }
  _isMatchToPatterns(e, t, n) {
    if (t.length === 0) {
      return false;
    }
    const i = r.pattern.matchAny(e, t);
    if (!i && n) {
      return r.pattern.matchAny(e + "/", t);
    } else {
      return i;
    }
  }
};