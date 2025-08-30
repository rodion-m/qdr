Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./94426.js");
exports.default = class {
  constructor(e, t, n) {
    this._patterns = e;
    this._settings = t;
    this._micromatchOptions = n;
    this._storage = [];
    this._fillStorage();
  }
  _fillStorage() {
    for (const e of this._patterns) {
      const t = this._getPatternSegments(e);
      const n = this._splitSegmentsIntoSections(t);
      this._storage.push({
        complete: n.length <= 1,
        pattern: e,
        segments: t,
        sections: n
      });
    }
  }
  _getPatternSegments(e) {
    return r.pattern.getPatternParts(e, this._micromatchOptions).map(e => r.pattern.isDynamicPattern(e, this._settings) ? {
      dynamic: true,
      pattern: e,
      patternRe: r.pattern.makeRe(e, this._micromatchOptions)
    } : {
      dynamic: false,
      pattern: e
    });
  }
  _splitSegmentsIntoSections(e) {
    return r.array.splitWhen(e, e => e.dynamic && r.pattern.hasGlobStar(e.pattern));
  }
};