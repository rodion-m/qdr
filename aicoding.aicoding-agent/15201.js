Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.calculateDiffLines = function (e, t) {
  const n = (0, r.diffLines)(e, t, {
    ignoreNewlineAtEof: true
  });
  const i = {
    diffInsertLines: 0,
    diffModifyInsertLines: 0,
    diffModifyDeleteLines: 0,
    diffDeleteLines: 0
  };
  const s = [];
  for (let e = 0; e < n.length; e++) {
    const t = n[e];
    const r = t.count || 0;
    if (t.added || t.removed) {
      if (t.removed) {
        s.push(r);
      } else if (t.added) {
        if (s.length > 0) {
          o(r);
        } else {
          i.diffInsertLines += r;
        }
      }
    } else {
      a();
    }
  }
  function o(e) {
    const t = s.pop();
    const n = Math.min(t, e);
    i.diffModifyDeleteLines += n;
    i.diffModifyInsertLines += n;
    if (t > n) {
      i.diffDeleteLines += t - n;
    }
    if (e > n) {
      i.diffInsertLines += e - n;
    }
  }
  function a() {
    while (s.length > 0) {
      i.diffDeleteLines += s.pop();
    }
  }
  a();
  return i;
};
const r = require("./89479.js");