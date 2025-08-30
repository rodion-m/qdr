Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.convertPatternGroupToTask = exports.convertPatternGroupsToTasks = exports.groupPatternsByBaseDirectory = exports.getNegativePatternsAsPositive = exports.getPositivePatterns = exports.convertPatternsToTasks = exports.generate = undefined;
const r = require("./94426.js");
function i(e, t) {
  let n = e;
  if (t.braceExpansion) {
    n = r.pattern.expandPatternsWithBraceExpansion(n);
  }
  if (t.baseNameMatch) {
    n = n.map(e => e.includes("/") ? e : `**/${e}`);
  }
  return n.map(e => r.pattern.removeDuplicateSlashes(e));
}
function s(e, t, n) {
  const i = [];
  const s = r.pattern.getPatternsOutsideCurrentDirectory(e);
  const o = r.pattern.getPatternsInsideCurrentDirectory(e);
  const a = l(s);
  const d = l(o);
  i.push(...c(a, t, n));
  if ("." in d) {
    i.push(u(".", o, t, n));
  } else {
    i.push(...c(d, t, n));
  }
  return i;
}
function o(e) {
  return r.pattern.getPositivePatterns(e);
}
function a(e, t) {
  return r.pattern.getNegativePatterns(e).concat(t).map(r.pattern.convertToPositivePattern);
}
function l(e) {
  return e.reduce((e, t) => {
    const n = r.pattern.getBaseDirectory(t);
    if (n in e) {
      e[n].push(t);
    } else {
      e[n] = [t];
    }
    return e;
  }, {});
}
function c(e, t, n) {
  return Object.keys(e).map(r => u(r, e[r], t, n));
}
function u(e, t, n, i) {
  return {
    dynamic: i,
    positive: t,
    negative: n,
    base: e,
    patterns: [].concat(t, n.map(r.pattern.convertToNegativePattern))
  };
}
exports.generate = function (e, t) {
  const n = i(e, t);
  const l = i(t.ignore, t);
  const c = o(n);
  const u = a(n, l);
  const d = c.filter(e => r.pattern.isStaticPattern(e, t));
  const _ = c.filter(e => r.pattern.isDynamicPattern(e, t));
  const h = s(d, u, false);
  const f = s(_, u, true);
  return h.concat(f);
};
exports.convertPatternsToTasks = s;
exports.getPositivePatterns = o;
exports.getNegativePatternsAsPositive = a;
exports.groupPatternsByBaseDirectory = l;
exports.convertPatternGroupsToTasks = c;
exports.convertPatternGroupToTask = u;