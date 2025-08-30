const r = require("./73837.js");
const i = require("./45702.js");
const s = e => e !== null && typeof e == "object" && !Array.isArray(e);
const o = e => typeof e == "number" || typeof e == "string" && e !== "";
const a = e => Number.isInteger(+e);
const l = e => {
  let t = `${e}`;
  let n = -1;
  if (t[0] === "-") {
    t = t.slice(1);
  }
  if (t === "0") {
    return false;
  }
  while (t[++n] === "0");
  return n > 0;
};
const c = (e, t, n) => {
  if (t > 0) {
    let n = e[0] === "-" ? "-" : "";
    if (n) {
      e = e.slice(1);
    }
    e = n + e.padStart(n ? t - 1 : t, "0");
  }
  if (n === false) {
    return String(e);
  } else {
    return e;
  }
};
const u = (e, t) => {
  let n = e[0] === "-" ? "-" : "";
  for (n && (e = e.slice(1), t--); e.length < t;) {
    e = "0" + e;
  }
  if (n) {
    return "-" + e;
  } else {
    return e;
  }
};
const d = (e, t, n, r) => {
  if (n) {
    return i(e, t, {
      wrap: false,
      ...r
    });
  }
  let s = String.fromCharCode(e);
  if (e === t) {
    return s;
  } else {
    return `[${s}-${String.fromCharCode(t)}]`;
  }
};
const _ = (e, t, n) => {
  if (Array.isArray(e)) {
    let t = n.wrap === true;
    let r = n.capture ? "" : "?:";
    if (t) {
      return `(${r}${e.join("|")})`;
    } else {
      return e.join("|");
    }
  }
  return i(e, t, n);
};
const h = (...e) => new RangeError("Invalid range arguments: " + r.inspect(...e));
const f = (e, t, n) => {
  if (n.strictRanges === true) {
    throw h([e, t]);
  }
  return [];
};
const p = (e, t, n, r = {}) => {
  if (t == null && o(e)) {
    return [e];
  }
  if (!o(e) || !o(t)) {
    return f(e, t, r);
  }
  if (typeof n == "function") {
    return p(e, t, 1, {
      transform: n
    });
  }
  if (s(n)) {
    return p(e, t, 0, n);
  }
  let i = {
    ...r
  };
  if (i.capture === true) {
    i.wrap = true;
  }
  n = n || i.step || 1;
  if (a(n)) {
    if (a(e) && a(t)) {
      return ((e, t, n = 1, r = {}) => {
        let i = Number(e);
        let s = Number(t);
        if (!Number.isInteger(i) || !Number.isInteger(s)) {
          if (r.strictRanges === true) {
            throw h([e, t]);
          }
          return [];
        }
        if (i === 0) {
          i = 0;
        }
        if (s === 0) {
          s = 0;
        }
        let o = i > s;
        let a = String(e);
        let f = String(t);
        let p = String(n);
        n = Math.max(Math.abs(n), 1);
        let m = l(a) || l(f) || l(p);
        let g = m ? Math.max(a.length, f.length, p.length) : 0;
        let y = m === false && ((e, t, n) => typeof e == "string" || typeof t == "string" || n.stringify === true)(e, t, r) === false;
        let b = r.transform || (e => t => e === true ? Number(t) : String(t))(y);
        if (r.toRegex && n === 1) {
          return d(u(e, g), u(t, g), true, r);
        }
        let w = {
          negatives: [],
          positives: []
        };
        let T = e => w[e < 0 ? "negatives" : "positives"].push(Math.abs(e));
        let E = [];
        let M = 0;
        while (o ? i >= s : i <= s) {
          if (r.toRegex === true && n > 1) {
            T(i);
          } else {
            E.push(c(b(i, M), g, y));
          }
          i = o ? i - n : i + n;
          M++;
        }
        if (r.toRegex === true) {
          if (n > 1) {
            return ((e, t, n) => {
              e.negatives.sort((e, t) => e < t ? -1 : e > t ? 1 : 0);
              e.positives.sort((e, t) => e < t ? -1 : e > t ? 1 : 0);
              let r;
              let i = t.capture ? "" : "?:";
              let s = "";
              let o = "";
              if (e.positives.length) {
                s = e.positives.map(e => u(String(e), n)).join("|");
              }
              if (e.negatives.length) {
                o = `-(${i}${e.negatives.map(e => u(String(e), n)).join("|")})`;
              }
              r = s && o ? `${s}|${o}` : s || o;
              if (t.wrap) {
                return `(${i}${r})`;
              } else {
                return r;
              }
            })(w, r, g);
          } else {
            return _(E, null, {
              wrap: false,
              ...r
            });
          }
        } else {
          return E;
        }
      })(e, t, n, i);
    } else {
      return ((e, t, n = 1, r = {}) => {
        if (!a(e) && e.length > 1 || !a(t) && t.length > 1) {
          return f(e, t, r);
        }
        let i = r.transform || (e => String.fromCharCode(e));
        let s = `${e}`.charCodeAt(0);
        let o = `${t}`.charCodeAt(0);
        let l = s > o;
        let c = Math.min(s, o);
        let u = Math.max(s, o);
        if (r.toRegex && n === 1) {
          return d(c, u, false, r);
        }
        let h = [];
        let p = 0;
        while (l ? s >= o : s <= o) {
          h.push(i(s, p));
          s = l ? s - n : s + n;
          p++;
        }
        if (r.toRegex === true) {
          return _(h, null, {
            wrap: false,
            options: r
          });
        } else {
          return h;
        }
      })(e, t, Math.max(Math.abs(n), 1), i);
    }
  } else if (n == null || s(n)) {
    return p(e, t, 1, n);
  } else {
    return ((e, t) => {
      if (t.strictRanges === true) {
        throw new TypeError(`Expected step "${e}" to be a number`);
      }
      return [];
    })(n, i);
  }
};
module.exports = p;