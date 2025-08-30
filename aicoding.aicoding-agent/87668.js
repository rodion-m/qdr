const {
  hasOwnProperty: n
} = Object.prototype;
const r = _();
r.configure = _;
r.stringify = r;
r.default = r;
exports.stringify = r;
exports.configure = _;
module.exports = r;
const i = /[\u0000-\u001f\u0022\u005c\ud800-\udfff]/;
function s(e) {
  if (e.length < 5000 && !i.test(e)) {
    return `"${e}"`;
  } else {
    return JSON.stringify(e);
  }
}
function o(e, t) {
  if (e.length > 200 || t) {
    return e.sort(t);
  }
  for (let t = 1; t < e.length; t++) {
    const n = e[t];
    let r = t;
    while (r !== 0 && e[r - 1] > n) {
      e[r] = e[r - 1];
      r--;
    }
    e[r] = n;
  }
  return e;
}
const a = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Object.getPrototypeOf(new Int8Array())), Symbol.toStringTag).get;
function l(e) {
  return a.call(e) !== undefined && e.length !== 0;
}
function c(e, t, n) {
  if (e.length < n) {
    n = e.length;
  }
  const r = t === "," ? "" : " ";
  let i = `"0":${r}${e[0]}`;
  for (let s = 1; s < n; s++) {
    i += `${t}"${s}":${r}${e[s]}`;
  }
  return i;
}
function u(e, t) {
  let r;
  if (n.call(e, t)) {
    r = e[t];
    if (typeof r != "number") {
      throw new TypeError(`The "${t}" argument must be of type number`);
    }
    if (!Number.isInteger(r)) {
      throw new TypeError(`The "${t}" argument must be an integer`);
    }
    if (r < 1) {
      throw new RangeError(`The "${t}" argument must be >= 1`);
    }
  }
  if (r === undefined) {
    return Infinity;
  } else {
    return r;
  }
}
function d(e) {
  if (e === 1) {
    return "1 item";
  } else {
    return `${e} items`;
  }
}
function _(e) {
  const t = function (e) {
    if (n.call(e, "strict")) {
      const t = e.strict;
      if (typeof t != "boolean") {
        throw new TypeError("The \"strict\" argument must be of type boolean");
      }
      if (t) {
        return e => {
          let t = "Object can not safely be stringified. Received type " + typeof e;
          if (typeof e != "function") {
            t += ` (${e.toString()})`;
          }
          throw new Error(t);
        };
      }
    }
  }(e = {
    ...e
  });
  if (t) {
    if (e.bigint === undefined) {
      e.bigint = false;
    }
    if (!("circularValue" in e)) {
      e.circularValue = Error;
    }
  }
  const r = function (e) {
    if (n.call(e, "circularValue")) {
      const t = e.circularValue;
      if (typeof t == "string") {
        return `"${t}"`;
      }
      if (t == null) {
        return t;
      }
      if (t === Error || t === TypeError) {
        return {
          toString() {
            throw new TypeError("Converting circular structure to JSON");
          }
        };
      }
      throw new TypeError("The \"circularValue\" argument must be of type string or the value null or undefined");
    }
    return "\"[Circular]\"";
  }(e);
  const i = function (e, t) {
    let r;
    if (n.call(e, t) && (r = e[t], typeof r != "boolean")) {
      throw new TypeError(`The "${t}" argument must be of type boolean`);
    }
    return r === undefined || r;
  }(e, "bigint");
  const a = function (e) {
    let t;
    if (n.call(e, "deterministic") && (t = e.deterministic, typeof t != "boolean" && typeof t != "function")) {
      throw new TypeError("The \"deterministic\" argument must be of type boolean or comparator function");
    }
    return t === undefined || t;
  }(e);
  const _ = typeof a == "function" ? a : undefined;
  const h = u(e, "maximumDepth");
  const f = u(e, "maximumBreadth");
  function p(e, n, c, u, m, g) {
    let y = n[e];
    if (typeof y == "object" && y !== null && typeof y.toJSON == "function") {
      y = y.toJSON(e);
    }
    y = u.call(n, e, y);
    switch (typeof y) {
      case "string":
        return s(y);
      case "object":
        {
          if (y === null) {
            return "null";
          }
          if (c.indexOf(y) !== -1) {
            return r;
          }
          let e = "";
          let t = ",";
          const n = g;
          if (Array.isArray(y)) {
            if (y.length === 0) {
              return "[]";
            }
            if (h < c.length + 1) {
              return "\"[Array]\"";
            }
            c.push(y);
            if (m !== "") {
              e += `\n${g += m}`;
              t = `,\n${g}`;
            }
            const r = Math.min(y.length, f);
            let i = 0;
            for (; i < r - 1; i++) {
              const n = p(String(i), y, c, u, m, g);
              e += n !== undefined ? n : "null";
              e += t;
            }
            const s = p(String(i), y, c, u, m, g);
            e += s !== undefined ? s : "null";
            if (y.length - 1 > f) {
              e += `${t}"... ${d(y.length - f - 1)} not stringified"`;
            }
            if (m !== "") {
              e += `\n${n}`;
            }
            c.pop();
            return `[${e}]`;
          }
          let i = Object.keys(y);
          const b = i.length;
          if (b === 0) {
            return "{}";
          }
          if (h < c.length + 1) {
            return "\"[Object]\"";
          }
          let w = "";
          let T = "";
          if (m !== "") {
            t = `,\n${g += m}`;
            w = " ";
          }
          const E = Math.min(b, f);
          if (a && !l(y)) {
            i = o(i, _);
          }
          c.push(y);
          for (let n = 0; n < E; n++) {
            const r = i[n];
            const o = p(r, y, c, u, m, g);
            if (o !== undefined) {
              e += `${T}${s(r)}:${w}${o}`;
              T = t;
            }
          }
          if (b > f) {
            e += `${T}"...":${w}"${d(b - f)} not stringified"`;
            T = t;
          }
          if (m !== "" && T.length > 1) {
            e = `\n${g}${e}\n${n}`;
          }
          c.pop();
          return `{${e}}`;
        }
      case "number":
        if (isFinite(y)) {
          return String(y);
        } else if (t) {
          return t(y);
        } else {
          return "null";
        }
      case "boolean":
        if (y === true) {
          return "true";
        } else {
          return "false";
        }
      case "undefined":
        return;
      case "bigint":
        if (i) {
          return String(y);
        }
      default:
        if (t) {
          return t(y);
        } else {
          return undefined;
        }
    }
  }
  function m(e, n, o, a, l, c) {
    if (typeof n == "object" && n !== null && typeof n.toJSON == "function") {
      n = n.toJSON(e);
    }
    switch (typeof n) {
      case "string":
        return s(n);
      case "object":
        {
          if (n === null) {
            return "null";
          }
          if (o.indexOf(n) !== -1) {
            return r;
          }
          const e = c;
          let t = "";
          let i = ",";
          if (Array.isArray(n)) {
            if (n.length === 0) {
              return "[]";
            }
            if (h < o.length + 1) {
              return "\"[Array]\"";
            }
            o.push(n);
            if (l !== "") {
              t += `\n${c += l}`;
              i = `,\n${c}`;
            }
            const r = Math.min(n.length, f);
            let s = 0;
            for (; s < r - 1; s++) {
              const e = m(String(s), n[s], o, a, l, c);
              t += e !== undefined ? e : "null";
              t += i;
            }
            const u = m(String(s), n[s], o, a, l, c);
            t += u !== undefined ? u : "null";
            if (n.length - 1 > f) {
              t += `${i}"... ${d(n.length - f - 1)} not stringified"`;
            }
            if (l !== "") {
              t += `\n${e}`;
            }
            o.pop();
            return `[${t}]`;
          }
          o.push(n);
          let u = "";
          if (l !== "") {
            i = `,\n${c += l}`;
            u = " ";
          }
          let _ = "";
          for (const e of a) {
            const r = m(e, n[e], o, a, l, c);
            if (r !== undefined) {
              t += `${_}${s(e)}:${u}${r}`;
              _ = i;
            }
          }
          if (l !== "" && _.length > 1) {
            t = `\n${c}${t}\n${e}`;
          }
          o.pop();
          return `{${t}}`;
        }
      case "number":
        if (isFinite(n)) {
          return String(n);
        } else if (t) {
          return t(n);
        } else {
          return "null";
        }
      case "boolean":
        if (n === true) {
          return "true";
        } else {
          return "false";
        }
      case "undefined":
        return;
      case "bigint":
        if (i) {
          return String(n);
        }
      default:
        if (t) {
          return t(n);
        } else {
          return undefined;
        }
    }
  }
  function g(e, n, u, p, m) {
    switch (typeof n) {
      case "string":
        return s(n);
      case "object":
        {
          if (n === null) {
            return "null";
          }
          if (typeof n.toJSON == "function") {
            if (typeof (n = n.toJSON(e)) != "object") {
              return g(e, n, u, p, m);
            }
            if (n === null) {
              return "null";
            }
          }
          if (u.indexOf(n) !== -1) {
            return r;
          }
          const t = m;
          if (Array.isArray(n)) {
            if (n.length === 0) {
              return "[]";
            }
            if (h < u.length + 1) {
              return "\"[Array]\"";
            }
            u.push(n);
            let e = `\n${m += p}`;
            const r = `,\n${m}`;
            const i = Math.min(n.length, f);
            let s = 0;
            for (; s < i - 1; s++) {
              const t = g(String(s), n[s], u, p, m);
              e += t !== undefined ? t : "null";
              e += r;
            }
            const o = g(String(s), n[s], u, p, m);
            e += o !== undefined ? o : "null";
            if (n.length - 1 > f) {
              e += `${r}"... ${d(n.length - f - 1)} not stringified"`;
            }
            e += `\n${t}`;
            u.pop();
            return `[${e}]`;
          }
          let i = Object.keys(n);
          const y = i.length;
          if (y === 0) {
            return "{}";
          }
          if (h < u.length + 1) {
            return "\"[Object]\"";
          }
          const b = `,\n${m += p}`;
          let w = "";
          let T = "";
          let E = Math.min(y, f);
          if (l(n)) {
            w += c(n, b, f);
            i = i.slice(n.length);
            E -= n.length;
            T = b;
          }
          if (a) {
            i = o(i, _);
          }
          u.push(n);
          for (let e = 0; e < E; e++) {
            const t = i[e];
            const r = g(t, n[t], u, p, m);
            if (r !== undefined) {
              w += `${T}${s(t)}: ${r}`;
              T = b;
            }
          }
          if (y > f) {
            w += `${T}"...": "${d(y - f)} not stringified"`;
            T = b;
          }
          if (T !== "") {
            w = `\n${m}${w}\n${t}`;
          }
          u.pop();
          return `{${w}}`;
        }
      case "number":
        if (isFinite(n)) {
          return String(n);
        } else if (t) {
          return t(n);
        } else {
          return "null";
        }
      case "boolean":
        if (n === true) {
          return "true";
        } else {
          return "false";
        }
      case "undefined":
        return;
      case "bigint":
        if (i) {
          return String(n);
        }
      default:
        if (t) {
          return t(n);
        } else {
          return undefined;
        }
    }
  }
  function y(e, n, u) {
    switch (typeof n) {
      case "string":
        return s(n);
      case "object":
        {
          if (n === null) {
            return "null";
          }
          if (typeof n.toJSON == "function") {
            if (typeof (n = n.toJSON(e)) != "object") {
              return y(e, n, u);
            }
            if (n === null) {
              return "null";
            }
          }
          if (u.indexOf(n) !== -1) {
            return r;
          }
          let t = "";
          const i = n.length !== undefined;
          if (i && Array.isArray(n)) {
            if (n.length === 0) {
              return "[]";
            }
            if (h < u.length + 1) {
              return "\"[Array]\"";
            }
            u.push(n);
            const e = Math.min(n.length, f);
            let r = 0;
            for (; r < e - 1; r++) {
              const e = y(String(r), n[r], u);
              t += e !== undefined ? e : "null";
              t += ",";
            }
            const i = y(String(r), n[r], u);
            t += i !== undefined ? i : "null";
            if (n.length - 1 > f) {
              t += `,"... ${d(n.length - f - 1)} not stringified"`;
            }
            u.pop();
            return `[${t}]`;
          }
          let p = Object.keys(n);
          const m = p.length;
          if (m === 0) {
            return "{}";
          }
          if (h < u.length + 1) {
            return "\"[Object]\"";
          }
          let g = "";
          let b = Math.min(m, f);
          if (i && l(n)) {
            t += c(n, ",", f);
            p = p.slice(n.length);
            b -= n.length;
            g = ",";
          }
          if (a) {
            p = o(p, _);
          }
          u.push(n);
          for (let e = 0; e < b; e++) {
            const r = p[e];
            const i = y(r, n[r], u);
            if (i !== undefined) {
              t += `${g}${s(r)}:${i}`;
              g = ",";
            }
          }
          if (m > f) {
            t += `${g}"...":"${d(m - f)} not stringified"`;
          }
          u.pop();
          return `{${t}}`;
        }
      case "number":
        if (isFinite(n)) {
          return String(n);
        } else if (t) {
          return t(n);
        } else {
          return "null";
        }
      case "boolean":
        if (n === true) {
          return "true";
        } else {
          return "false";
        }
      case "undefined":
        return;
      case "bigint":
        if (i) {
          return String(n);
        }
      default:
        if (t) {
          return t(n);
        } else {
          return undefined;
        }
    }
  }
  return function (e, t, n) {
    if (arguments.length > 1) {
      let r = "";
      if (typeof n == "number") {
        r = " ".repeat(Math.min(n, 10));
      } else if (typeof n == "string") {
        r = n.slice(0, 10);
      }
      if (t != null) {
        if (typeof t == "function") {
          return p("", {
            "": e
          }, [], t, r, "");
        }
        if (Array.isArray(t)) {
          return m("", e, [], function (e) {
            const t = new Set();
            for (const n of e) {
              if (typeof n == "string" || typeof n == "number") {
                t.add(String(n));
              }
            }
            return t;
          }(t), r, "");
        }
      }
      if (r.length !== 0) {
        return g("", e, [], r, "");
      }
    }
    return y("", e, []);
  };
}