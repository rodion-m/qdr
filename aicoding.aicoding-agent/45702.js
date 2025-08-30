const r = require("./19924.js");
const i = (e, t, n) => {
  if (r(e) === false) {
    throw new TypeError("toRegexRange: expected the first argument to be a number");
  }
  if (t === undefined || e === t) {
    return String(e);
  }
  if (r(t) === false) {
    throw new TypeError("toRegexRange: expected the second argument to be a number.");
  }
  let s = {
    relaxZeros: true,
    ...n
  };
  if (typeof s.strictZeros == "boolean") {
    s.relaxZeros = s.strictZeros === false;
  }
  let l = e + ":" + t + "=" + String(s.relaxZeros) + String(s.shorthand) + String(s.capture) + String(s.wrap);
  if (i.cache.hasOwnProperty(l)) {
    return i.cache[l].result;
  }
  let c = Math.min(e, t);
  let u = Math.max(e, t);
  if (Math.abs(c - u) === 1) {
    let n = e + "|" + t;
    if (s.capture) {
      return `(${n})`;
    } else if (s.wrap === false) {
      return n;
    } else {
      return `(?:${n})`;
    }
  }
  let d = f(e) || f(t);
  let _ = {
    min: e,
    max: t,
    a: c,
    b: u
  };
  let h = [];
  let p = [];
  if (d) {
    _.isPadded = d;
    _.maxLen = String(_.max).length;
  }
  if (c < 0) {
    p = o(u < 0 ? Math.abs(u) : 1, Math.abs(c), _, s);
    c = _.a = 0;
  }
  if (u >= 0) {
    h = o(c, u, _, s);
  }
  _.negatives = p;
  _.positives = h;
  _.result = function (e, t) {
    let n = a(e, t, "-", false) || [];
    let r = a(t, e, "", false) || [];
    let i = a(e, t, "-?", true) || [];
    return n.concat(i).concat(r).join("|");
  }(p, h);
  if (s.capture === true) {
    _.result = `(${_.result})`;
  } else if (s.wrap !== false && h.length + p.length > 1) {
    _.result = `(?:${_.result})`;
  }
  i.cache[l] = _;
  return _.result;
};
function s(e, t, n) {
  if (e === t) {
    return {
      pattern: e,
      count: [],
      digits: 0
    };
  }
  let r = function (e, t) {
    let n = [];
    for (let r = 0; r < e.length; r++) {
      n.push([e[r], t[r]]);
    }
    return n;
  }(e, t);
  let i = r.length;
  let s = "";
  let o = 0;
  for (let e = 0; e < i; e++) {
    let [t, n] = r[e];
    if (t === n) {
      s += t;
    } else if (t !== "0" || n !== "9") {
      s += h(t, n);
    } else {
      o++;
    }
  }
  if (o) {
    s += n.shorthand === true ? "\\d" : "[0-9]";
  }
  return {
    pattern: s,
    count: [o],
    digits: i
  };
}
function o(e, t, n, r) {
  let i;
  let o = function (e, t) {
    let n = 1;
    let r = 1;
    let i = u(e, n);
    let s = new Set([t]);
    while (e <= i && i <= t) {
      s.add(i);
      n += 1;
      i = u(e, n);
    }
    for (i = d(t + 1, r) - 1; e < i && i <= t;) {
      s.add(i);
      r += 1;
      i = d(t + 1, r) - 1;
    }
    s = [...s];
    s.sort(l);
    return s;
  }(e, t);
  let a = [];
  let c = e;
  for (let e = 0; e < o.length; e++) {
    let t = o[e];
    let l = s(String(c), String(t), r);
    let u = "";
    if (n.isPadded || !i || i.pattern !== l.pattern) {
      if (n.isPadded) {
        u = p(t, n, r);
      }
      l.string = u + l.pattern + _(l.count);
      a.push(l);
      c = t + 1;
      i = l;
    } else {
      if (i.count.length > 1) {
        i.count.pop();
      }
      i.count.push(l.count[0]);
      i.string = i.pattern + _(i.count);
      c = t + 1;
    }
  }
  return a;
}
function a(e, t, n, r, i) {
  let s = [];
  for (let i of e) {
    let {
      string: e
    } = i;
    if (!r && !c(t, "string", e)) {
      s.push(n + e);
    }
    if (r && c(t, "string", e)) {
      s.push(n + e);
    }
  }
  return s;
}
function l(e, t) {
  if (e > t) {
    return 1;
  } else if (t > e) {
    return -1;
  } else {
    return 0;
  }
}
function c(e, t, n) {
  return e.some(e => e[t] === n);
}
function u(e, t) {
  return Number(String(e).slice(0, -t) + "9".repeat(t));
}
function d(e, t) {
  return e - e % Math.pow(10, t);
}
function _(e) {
  let [t = 0, n = ""] = e;
  if (n || t > 1) {
    return `{${t + (n ? "," + n : "")}}`;
  } else {
    return "";
  }
}
function h(e, t, n) {
  return `[${e}${t - e === 1 ? "" : "-"}${t}]`;
}
function f(e) {
  return /^-?(0+)\d/.test(e);
}
function p(e, t, n) {
  if (!t.isPadded) {
    return e;
  }
  let r = Math.abs(t.maxLen - String(e).length);
  let i = n.relaxZeros !== false;
  switch (r) {
    case 0:
      return "";
    case 1:
      if (i) {
        return "0?";
      } else {
        return "0";
      }
    case 2:
      if (i) {
        return "0{0,2}";
      } else {
        return "00";
      }
    default:
      if (i) {
        return `0{0,${r}}`;
      } else {
        return `0{${r}}`;
      }
  }
}
i.cache = {};
i.clearCache = () => i.cache = {};
module.exports = i;