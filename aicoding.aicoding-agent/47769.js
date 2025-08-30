Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./50092.js");
class i extends r.default {
  match(e) {
    const t = e.split("/");
    const n = t.length;
    const r = this._storage.filter(e => !e.complete || e.segments.length > n);
    for (const e of r) {
      const r = e.sections[0];
      if (!e.complete && n > r.length) {
        return true;
      }
      if (t.every((t, n) => {
        const r = e.segments[n];
        return !!r.dynamic && !!r.patternRe.test(t) || !r.dynamic && r.pattern === t;
      })) {
        return true;
      }
    }
    return false;
  }
}
exports.default = i;