Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isAbsolute = exports.partitionAbsoluteAndRelative = exports.removeDuplicateSlashes = exports.matchAny = exports.convertPatternsToRe = exports.makeRe = exports.getPatternParts = exports.expandBraceExpansion = exports.expandPatternsWithBraceExpansion = exports.isAffectDepthOfReadingPattern = exports.endsWithSlashGlobStar = exports.hasGlobStar = exports.getBaseDirectory = exports.isPatternRelatedToParentDirectory = exports.getPatternsOutsideCurrentDirectory = exports.getPatternsInsideCurrentDirectory = exports.getPositivePatterns = exports.getNegativePatterns = exports.isPositivePattern = exports.isNegativePattern = exports.convertToNegativePattern = exports.convertToPositivePattern = exports.isDynamicPattern = exports.isStaticPattern = undefined;
const r = require("./71017.js");
const i = require("./66004.js");
const s = require("./70850.js");
const o = /[*?]|^!/;
const a = /\[[^[]*]/;
const l = /(?:^|[^!*+?@])\([^(]*\|[^|]*\)/;
const c = /[!*+?@]\([^(]*\)/;
const u = /,|\.\./;
const d = /(?!^)\/{2,}/g;
function _(e, t = {}) {
  return !h(e, t);
}
function h(e, t = {}) {
  return e !== "" && (t.caseSensitiveMatch === false || !!e.includes("\\") || !!o.test(e) || !!a.test(e) || !!l.test(e) || t.extglob !== false && !!c.test(e) || t.braceExpansion !== false && !!function (e) {
    const t = e.indexOf("{");
    if (t === -1) {
      return false;
    }
    const n = e.indexOf("}", t + 1);
    if (n === -1) {
      return false;
    }
    const r = e.slice(t, n);
    return u.test(r);
  }(e));
}
function f(e) {
  return e.startsWith("!") && e[1] !== "(";
}
function p(e) {
  return !f(e);
}
function m(e) {
  return e.startsWith("..") || e.startsWith("./..");
}
function g(e) {
  return e.endsWith("/**");
}
function y(e) {
  const t = s.braces(e, {
    expand: true,
    nodupes: true,
    keepEscaping: true
  });
  t.sort((e, t) => e.length - t.length);
  return t.filter(e => e !== "");
}
function b(e, t) {
  return s.makeRe(e, t);
}
function w(e) {
  return r.isAbsolute(e);
}
exports.isStaticPattern = _;
exports.isDynamicPattern = h;
exports.convertToPositivePattern = function (e) {
  if (f(e)) {
    return e.slice(1);
  } else {
    return e;
  }
};
exports.convertToNegativePattern = function (e) {
  return "!" + e;
};
exports.isNegativePattern = f;
exports.isPositivePattern = p;
exports.getNegativePatterns = function (e) {
  return e.filter(f);
};
exports.getPositivePatterns = function (e) {
  return e.filter(p);
};
exports.getPatternsInsideCurrentDirectory = function (e) {
  return e.filter(e => !m(e));
};
exports.getPatternsOutsideCurrentDirectory = function (e) {
  return e.filter(m);
};
exports.isPatternRelatedToParentDirectory = m;
exports.getBaseDirectory = function (e) {
  return i(e, {
    flipBackslashes: false
  });
};
exports.hasGlobStar = function (e) {
  return e.includes("**");
};
exports.endsWithSlashGlobStar = g;
exports.isAffectDepthOfReadingPattern = function (e) {
  const t = r.basename(e);
  return g(e) || _(t);
};
exports.expandPatternsWithBraceExpansion = function (e) {
  return e.reduce((e, t) => e.concat(y(t)), []);
};
exports.expandBraceExpansion = y;
exports.getPatternParts = function (e, t) {
  let {
    parts: n
  } = s.scan(e, Object.assign(Object.assign({}, t), {
    parts: true
  }));
  if (n.length === 0) {
    n = [e];
  }
  if (n[0].startsWith("/")) {
    n[0] = n[0].slice(1);
    n.unshift("");
  }
  return n;
};
exports.makeRe = b;
exports.convertPatternsToRe = function (e, t) {
  return e.map(e => b(e, t));
};
exports.matchAny = function (e, t) {
  return t.some(t => t.test(e));
};
exports.removeDuplicateSlashes = function (e) {
  return e.replace(d, "/");
};
exports.partitionAbsoluteAndRelative = function (e) {
  const t = [];
  const n = [];
  for (const r of e) {
    if (w(r)) {
      t.push(r);
    } else {
      n.push(r);
    }
  }
  return [t, n];
};
exports.isAbsolute = w;