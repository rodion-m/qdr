const r = require("./73837.js");
const i = require("./86744.js");
const s = require("./59444.js");
const o = require("./28702.js");
const a = e => e === "" || e === "./";
const l = e => {
  const t = e.indexOf("{");
  return t > -1 && e.indexOf("}", t) > -1;
};
const c = (e, t, n) => {
  t = [].concat(t);
  e = [].concat(e);
  let r = new Set();
  let i = new Set();
  let o = new Set();
  let a = 0;
  let l = e => {
    o.add(e.output);
    if (n && n.onResult) {
      n.onResult(e);
    }
  };
  for (let o = 0; o < t.length; o++) {
    let c = s(String(t[o]), {
      ...n,
      onResult: l
    }, true);
    let u = c.state.negated || c.state.negatedExtglob;
    if (u) {
      a++;
    }
    for (let t of e) {
      let e = c(t, true);
      if (u ? !e.isMatch : e.isMatch) {
        if (u) {
          r.add(e.output);
        } else {
          r.delete(e.output);
          i.add(e.output);
        }
      }
    }
  }
  let c = (a === t.length ? [...o] : [...i]).filter(e => !r.has(e));
  if (n && c.length === 0) {
    if (n.failglob === true) {
      throw new Error(`No matches found for "${t.join(", ")}"`);
    }
    if (n.nonull === true || n.nullglob === true) {
      if (n.unescape) {
        return t.map(e => e.replace(/\\/g, ""));
      } else {
        return t;
      }
    }
  }
  return c;
};
c.match = c;
c.matcher = (e, t) => s(e, t);
c.any = c.isMatch = (e, t, n) => s(t, n)(e);
c.not = (e, t, n = {}) => {
  t = [].concat(t).map(String);
  let r = new Set();
  let i = [];
  let s = new Set(c(e, t, {
    ...n,
    onResult: e => {
      if (n.onResult) {
        n.onResult(e);
      }
      i.push(e.output);
    }
  }));
  for (let e of i) {
    if (!s.has(e)) {
      r.add(e);
    }
  }
  return [...r];
};
c.contains = (e, t, n) => {
  if (typeof e != "string") {
    throw new TypeError(`Expected a string: "${r.inspect(e)}"`);
  }
  if (Array.isArray(t)) {
    return t.some(t => c.contains(e, t, n));
  }
  if (typeof t == "string") {
    if (a(e) || a(t)) {
      return false;
    }
    if (e.includes(t) || e.startsWith("./") && e.slice(2).includes(t)) {
      return true;
    }
  }
  return c.isMatch(e, t, {
    ...n,
    contains: true
  });
};
c.matchKeys = (e, t, n) => {
  if (!o.isObject(e)) {
    throw new TypeError("Expected the first argument to be an object");
  }
  let r = c(Object.keys(e), t, n);
  let i = {};
  for (let t of r) {
    i[t] = e[t];
  }
  return i;
};
c.some = (e, t, n) => {
  let r = [].concat(e);
  for (let e of [].concat(t)) {
    let t = s(String(e), n);
    if (r.some(e => t(e))) {
      return true;
    }
  }
  return false;
};
c.every = (e, t, n) => {
  let r = [].concat(e);
  for (let e of [].concat(t)) {
    let t = s(String(e), n);
    if (!r.every(e => t(e))) {
      return false;
    }
  }
  return true;
};
c.all = (e, t, n) => {
  if (typeof e != "string") {
    throw new TypeError(`Expected a string: "${r.inspect(e)}"`);
  }
  return [].concat(t).every(t => s(t, n)(e));
};
c.capture = (e, t, n) => {
  let r = o.isWindows(n);
  let i = s.makeRe(String(e), {
    ...n,
    capture: true
  }).exec(r ? o.toPosixSlashes(t) : t);
  if (i) {
    return i.slice(1).map(e => e === undefined ? "" : e);
  }
};
c.makeRe = (...e) => s.makeRe(...e);
c.scan = (...e) => s.scan(...e);
c.parse = (e, t) => {
  let n = [];
  for (let r of [].concat(e || [])) {
    for (let e of i(String(r), t)) {
      n.push(s.parse(e, t));
    }
  }
  return n;
};
c.braces = (e, t) => {
  if (typeof e != "string") {
    throw new TypeError("Expected a string");
  }
  if (t && t.nobrace === true || !l(e)) {
    return [e];
  } else {
    return i(e, t);
  }
};
c.braceExpand = (e, t) => {
  if (typeof e != "string") {
    throw new TypeError("Expected a string");
  }
  return c.braces(e, {
    ...t,
    expand: true
  });
};
c.hasBraces = l;
module.exports = c;