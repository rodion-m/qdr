const r = require("./71017.js");
const i = require("./83921.js");
const s = require("./43376.js");
const o = require("./28702.js");
const a = require("./61006.js");
const l = (e, t, n = false) => {
  if (Array.isArray(e)) {
    const r = e.map(e => l(e, t, n));
    const i = e => {
      for (const t of r) {
        const n = t(e);
        if (n) {
          return n;
        }
      }
      return false;
    };
    return i;
  }
  const r = (i = e) && typeof i == "object" && !Array.isArray(i) && e.tokens && e.input;
  var i;
  if (e === "" || typeof e != "string" && !r) {
    throw new TypeError("Expected pattern to be a non-empty string");
  }
  const s = t || {};
  const a = o.isWindows(t);
  const c = r ? l.compileRe(e, t) : l.makeRe(e, t, false, true);
  const u = c.state;
  delete c.state;
  let d = () => false;
  if (s.ignore) {
    const e = {
      ...t,
      ignore: null,
      onMatch: null,
      onResult: null
    };
    d = l(s.ignore, e, n);
  }
  const _ = (n, r = false) => {
    const {
      isMatch: i,
      match: o,
      output: _
    } = l.test(n, c, t, {
      glob: e,
      posix: a
    });
    const h = {
      glob: e,
      state: u,
      regex: c,
      posix: a,
      input: n,
      output: _,
      match: o,
      isMatch: i
    };
    if (typeof s.onResult == "function") {
      s.onResult(h);
    }
    if (i === false) {
      h.isMatch = false;
      return !!r && h;
    } else if (d(n)) {
      if (typeof s.onIgnore == "function") {
        s.onIgnore(h);
      }
      h.isMatch = false;
      return !!r && h;
    } else {
      if (typeof s.onMatch == "function") {
        s.onMatch(h);
      }
      return !r || h;
    }
  };
  if (n) {
    _.state = u;
  }
  return _;
};
l.test = (e, t, n, {
  glob: r,
  posix: i
} = {}) => {
  if (typeof e != "string") {
    throw new TypeError("Expected input to be a string");
  }
  if (e === "") {
    return {
      isMatch: false,
      output: ""
    };
  }
  const s = n || {};
  const a = s.format || (i ? o.toPosixSlashes : null);
  let c = e === r;
  let u = c && a ? a(e) : e;
  if (c === false) {
    u = a ? a(e) : e;
    c = u === r;
  }
  if (c === false || s.capture === true) {
    c = s.matchBase === true || s.basename === true ? l.matchBase(e, t, n, i) : t.exec(u);
  }
  return {
    isMatch: Boolean(c),
    match: c,
    output: u
  };
};
l.matchBase = (e, t, n, i = o.isWindows(n)) => (t instanceof RegExp ? t : l.makeRe(t, n)).test(r.basename(e));
l.isMatch = (e, t, n) => l(t, n)(e);
l.parse = (e, t) => Array.isArray(e) ? e.map(e => l.parse(e, t)) : s(e, {
  ...t,
  fastpaths: false
});
l.scan = (e, t) => i(e, t);
l.compileRe = (e, t, n = false, r = false) => {
  if (n === true) {
    return e.output;
  }
  const i = t || {};
  const s = i.contains ? "" : "^";
  const o = i.contains ? "" : "$";
  let a = `${s}(?:${e.output})${o}`;
  if (e && e.negated === true) {
    a = `^(?!${a}).*$`;
  }
  const c = l.toRegex(a, t);
  if (r === true) {
    c.state = e;
  }
  return c;
};
l.makeRe = (e, t = {}, n = false, r = false) => {
  if (!e || typeof e != "string") {
    throw new TypeError("Expected a non-empty string");
  }
  let i = {
    negated: false,
    fastpaths: true
  };
  if (t.fastpaths !== false && (e[0] === "." || e[0] === "*")) {
    i.output = s.fastpaths(e, t);
  }
  if (!i.output) {
    i = s(e, t);
  }
  return l.compileRe(i, t, n, r);
};
l.toRegex = (e, t) => {
  try {
    const n = t || {};
    return new RegExp(e, n.flags || (n.nocase ? "i" : ""));
  } catch (e) {
    if (t && t.debug === true) {
      throw e;
    }
    return /$^/;
  }
};
l.constants = a;
module.exports = l;