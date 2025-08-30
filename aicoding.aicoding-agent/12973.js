function r(e, t = false) {
  const n = e.length;
  let r = 0;
  let a = "";
  let l = 0;
  let c = 16;
  let u = 0;
  let d = 0;
  let _ = 0;
  let h = 0;
  let f = 0;
  function p(t, n) {
    let i = 0;
    let s = 0;
    while (i < t || !n) {
      let t = e.charCodeAt(r);
      if (t >= 48 && t <= 57) {
        s = s * 16 + t - 48;
      } else if (t >= 65 && t <= 70) {
        s = s * 16 + t - 65 + 10;
      } else {
        if (!(t >= 97) || !(t <= 102)) {
          break;
        }
        s = s * 16 + t - 97 + 10;
      }
      r++;
      i++;
    }
    if (i < t) {
      s = -1;
    }
    return s;
  }
  function m() {
    a = "";
    f = 0;
    l = r;
    d = u;
    h = _;
    if (r >= n) {
      l = n;
      return c = 17;
    }
    let t = e.charCodeAt(r);
    if (i(t)) {
      do {
        r++;
        a += String.fromCharCode(t);
        t = e.charCodeAt(r);
      } while (i(t));
      return c = 15;
    }
    if (s(t)) {
      r++;
      a += String.fromCharCode(t);
      if (t === 13 && e.charCodeAt(r) === 10) {
        r++;
        a += "\n";
      }
      u++;
      _ = r;
      return c = 14;
    }
    switch (t) {
      case 123:
        r++;
        return c = 1;
      case 125:
        r++;
        return c = 2;
      case 91:
        r++;
        return c = 3;
      case 93:
        r++;
        return c = 4;
      case 58:
        r++;
        return c = 6;
      case 44:
        r++;
        return c = 5;
      case 34:
        r++;
        a = function () {
          let t = "";
          let i = r;
          while (true) {
            if (r >= n) {
              t += e.substring(i, r);
              f = 2;
              break;
            }
            const o = e.charCodeAt(r);
            if (o === 34) {
              t += e.substring(i, r);
              r++;
              break;
            }
            if (o !== 92) {
              if (o >= 0 && o <= 31) {
                if (s(o)) {
                  t += e.substring(i, r);
                  f = 2;
                  break;
                }
                f = 6;
              }
              r++;
            } else {
              t += e.substring(i, r);
              r++;
              if (r >= n) {
                f = 2;
                break;
              }
              switch (e.charCodeAt(r++)) {
                case 34:
                  t += "\"";
                  break;
                case 92:
                  t += "\\";
                  break;
                case 47:
                  t += "/";
                  break;
                case 98:
                  t += "\b";
                  break;
                case 102:
                  t += "\f";
                  break;
                case 110:
                  t += "\n";
                  break;
                case 114:
                  t += "\r";
                  break;
                case 116:
                  t += "\t";
                  break;
                case 117:
                  const e = p(4, true);
                  if (e >= 0) {
                    t += String.fromCharCode(e);
                  } else {
                    f = 4;
                  }
                  break;
                default:
                  f = 5;
              }
              i = r;
            }
          }
          return t;
        }();
        return c = 10;
      case 47:
        const i = r - 1;
        if (e.charCodeAt(r + 1) === 47) {
          for (r += 2; r < n && !s(e.charCodeAt(r));) {
            r++;
          }
          a = e.substring(i, r);
          return c = 12;
        }
        if (e.charCodeAt(r + 1) === 42) {
          r += 2;
          const t = n - 1;
          let o = false;
          while (r < t) {
            const t = e.charCodeAt(r);
            if (t === 42 && e.charCodeAt(r + 1) === 47) {
              r += 2;
              o = true;
              break;
            }
            r++;
            if (s(t)) {
              if (t === 13 && e.charCodeAt(r) === 10) {
                r++;
              }
              u++;
              _ = r;
            }
          }
          if (!o) {
            r++;
            f = 1;
          }
          a = e.substring(i, r);
          return c = 13;
        }
        a += String.fromCharCode(t);
        r++;
        return c = 16;
      case 45:
        a += String.fromCharCode(t);
        r++;
        if (r === n || !o(e.charCodeAt(r))) {
          return c = 16;
        }
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        a += function () {
          let t = r;
          if (e.charCodeAt(r) === 48) {
            r++;
          } else {
            for (r++; r < e.length && o(e.charCodeAt(r));) {
              r++;
            }
          }
          if (r < e.length && e.charCodeAt(r) === 46) {
            r++;
            if (!(r < e.length) || !o(e.charCodeAt(r))) {
              f = 3;
              return e.substring(t, r);
            }
            for (r++; r < e.length && o(e.charCodeAt(r));) {
              r++;
            }
          }
          let n = r;
          if (r < e.length && (e.charCodeAt(r) === 69 || e.charCodeAt(r) === 101)) {
            r++;
            if (r < e.length && e.charCodeAt(r) === 43 || e.charCodeAt(r) === 45) {
              r++;
            }
            if (r < e.length && o(e.charCodeAt(r))) {
              for (r++; r < e.length && o(e.charCodeAt(r));) {
                r++;
              }
              n = r;
            } else {
              f = 3;
            }
          }
          return e.substring(t, n);
        }();
        return c = 11;
      default:
        while (r < n && g(t)) {
          r++;
          t = e.charCodeAt(r);
        }
        if (l !== r) {
          a = e.substring(l, r);
          switch (a) {
            case "true":
              return c = 8;
            case "false":
              return c = 9;
            case "null":
              return c = 7;
          }
          return c = 16;
        }
        a += String.fromCharCode(t);
        r++;
        return c = 16;
    }
  }
  function g(e) {
    if (i(e) || s(e)) {
      return false;
    }
    switch (e) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return false;
    }
    return true;
  }
  return {
    setPosition: function (e) {
      r = e;
      a = "";
      l = 0;
      c = 16;
      f = 0;
    },
    getPosition: () => r,
    scan: t ? function () {
      let e;
      do {
        e = m();
      } while (e >= 12 && e <= 15);
      return e;
    } : m,
    getToken: () => c,
    getTokenValue: () => a,
    getTokenOffset: () => l,
    getTokenLength: () => r - l,
    getTokenStartLine: () => d,
    getTokenStartCharacter: () => l - h,
    getTokenError: () => f
  };
}
function i(e) {
  return e === 32 || e === 9;
}
function s(e) {
  return e === 10 || e === 13;
}
function o(e) {
  return e >= 48 && e <= 57;
}
var a;
(function (e) {
  e[e.lineFeed = 10] = "lineFeed";
  e[e.carriageReturn = 13] = "carriageReturn";
  e[e.space = 32] = "space";
  e[e._0 = 48] = "_0";
  e[e._1 = 49] = "_1";
  e[e._2 = 50] = "_2";
  e[e._3 = 51] = "_3";
  e[e._4 = 52] = "_4";
  e[e._5 = 53] = "_5";
  e[e._6 = 54] = "_6";
  e[e._7 = 55] = "_7";
  e[e._8 = 56] = "_8";
  e[e._9 = 57] = "_9";
  e[e.a = 97] = "a";
  e[e.b = 98] = "b";
  e[e.c = 99] = "c";
  e[e.d = 100] = "d";
  e[e.e = 101] = "e";
  e[e.f = 102] = "f";
  e[e.g = 103] = "g";
  e[e.h = 104] = "h";
  e[e.i = 105] = "i";
  e[e.j = 106] = "j";
  e[e.k = 107] = "k";
  e[e.l = 108] = "l";
  e[e.m = 109] = "m";
  e[e.n = 110] = "n";
  e[e.o = 111] = "o";
  e[e.p = 112] = "p";
  e[e.q = 113] = "q";
  e[e.r = 114] = "r";
  e[e.s = 115] = "s";
  e[e.t = 116] = "t";
  e[e.u = 117] = "u";
  e[e.v = 118] = "v";
  e[e.w = 119] = "w";
  e[e.x = 120] = "x";
  e[e.y = 121] = "y";
  e[e.z = 122] = "z";
  e[e.A = 65] = "A";
  e[e.B = 66] = "B";
  e[e.C = 67] = "C";
  e[e.D = 68] = "D";
  e[e.E = 69] = "E";
  e[e.F = 70] = "F";
  e[e.G = 71] = "G";
  e[e.H = 72] = "H";
  e[e.I = 73] = "I";
  e[e.J = 74] = "J";
  e[e.K = 75] = "K";
  e[e.L = 76] = "L";
  e[e.M = 77] = "M";
  e[e.N = 78] = "N";
  e[e.O = 79] = "O";
  e[e.P = 80] = "P";
  e[e.Q = 81] = "Q";
  e[e.R = 82] = "R";
  e[e.S = 83] = "S";
  e[e.T = 84] = "T";
  e[e.U = 85] = "U";
  e[e.V = 86] = "V";
  e[e.W = 87] = "W";
  e[e.X = 88] = "X";
  e[e.Y = 89] = "Y";
  e[e.Z = 90] = "Z";
  e[e.asterisk = 42] = "asterisk";
  e[e.backslash = 92] = "backslash";
  e[e.closeBrace = 125] = "closeBrace";
  e[e.closeBracket = 93] = "closeBracket";
  e[e.colon = 58] = "colon";
  e[e.comma = 44] = "comma";
  e[e.dot = 46] = "dot";
  e[e.doubleQuote = 34] = "doubleQuote";
  e[e.minus = 45] = "minus";
  e[e.openBrace = 123] = "openBrace";
  e[e.openBracket = 91] = "openBracket";
  e[e.plus = 43] = "plus";
  e[e.slash = 47] = "slash";
  e[e.formFeed = 12] = "formFeed";
  e[e.tab = 9] = "tab";
})(a ||= {});
const l = new Array(20).fill(0).map((e, t) => " ".repeat(t));
const c = 200;
const u = {
  " ": {
    "\n": new Array(c).fill(0).map((e, t) => "\n" + " ".repeat(t)),
    "\r": new Array(c).fill(0).map((e, t) => "\r" + " ".repeat(t)),
    "\r\n": new Array(c).fill(0).map((e, t) => "\r\n" + " ".repeat(t))
  },
  "\t": {
    "\n": new Array(c).fill(0).map((e, t) => "\n" + "\t".repeat(t)),
    "\r": new Array(c).fill(0).map((e, t) => "\r" + "\t".repeat(t)),
    "\r\n": new Array(c).fill(0).map((e, t) => "\r\n" + "\t".repeat(t))
  }
};
const d = ["\n", "\r", "\r\n"];
function _(e, t, n) {
  let i;
  let s;
  let o;
  let a;
  let c;
  if (t) {
    a = t.offset;
    c = a + t.length;
    o = a;
    while (o > 0 && !f(e, o - 1)) {
      o--;
    }
    let r = c;
    while (r < e.length && !f(e, r)) {
      r++;
    }
    s = e.substring(o, r);
    i = function (e, t) {
      let n = 0;
      let r = 0;
      const i = t.tabSize || 4;
      while (n < e.length) {
        let t = e.charAt(n);
        if (t === l[1]) {
          r++;
        } else {
          if (t !== "\t") {
            break;
          }
          r += i;
        }
        n++;
      }
      return Math.floor(r / i);
    }(s, n);
  } else {
    s = e;
    i = 0;
    o = 0;
    a = 0;
    c = e.length;
  }
  const _ = function (e, t) {
    for (let e = 0; e < t.length; e++) {
      const n = t.charAt(e);
      if (n === "\r") {
        if (e + 1 < t.length && t.charAt(e + 1) === "\n") {
          return "\r\n";
        } else {
          return "\r";
        }
      }
      if (n === "\n") {
        return "\n";
      }
    }
    return e && e.eol || "\n";
  }(n, e);
  const p = d.includes(_);
  let m;
  let g = 0;
  let y = 0;
  m = n.insertSpaces ? l[n.tabSize || 4] ?? h(l[1], n.tabSize || 4) : "\t";
  const b = m === "\t" ? "\t" : " ";
  let w = r(s, false);
  let T = false;
  function E() {
    if (g > 1) {
      return h(_, g) + h(m, i + y);
    }
    const e = m.length * (i + y);
    if (!p || e > u[b][_].length) {
      return _ + h(m, i + y);
    } else if (e <= 0) {
      return _;
    } else {
      return u[b][_][e];
    }
  }
  function M() {
    let e = w.scan();
    for (g = 0; e === 15 || e === 14;) {
      if (e === 14 && n.keepLines) {
        g += 1;
      } else if (e === 14) {
        g = 1;
      }
      e = w.scan();
    }
    T = e === 16 || w.getTokenError() !== 0;
    return e;
  }
  const v = [];
  function S(n, r, i) {
    if (!T && (!t || !!(r < c) && !!(i > a)) && e.substring(r, i) !== n) {
      v.push({
        offset: r,
        length: i - r,
        content: n
      });
    }
  }
  let C = M();
  if (n.keepLines && g > 0) {
    S(h(_, g), 0, 0);
  }
  if (C !== 17) {
    let e = w.getTokenOffset() + o;
    S(m.length * i < 20 && n.insertSpaces ? l[m.length * i] : h(m, i), o, e);
  }
  while (C !== 17) {
    let e = w.getTokenOffset() + w.getTokenLength() + o;
    let t = M();
    let r = "";
    let i = false;
    while (g === 0 && (t === 12 || t === 13)) {
      let n = w.getTokenOffset() + o;
      S(l[1], e, n);
      e = w.getTokenOffset() + w.getTokenLength() + o;
      i = t === 12;
      r = i ? E() : "";
      t = M();
    }
    if (t === 2) {
      if (C !== 1) {
        y--;
      }
      if (n.keepLines && g > 0 || !n.keepLines && C !== 1) {
        r = E();
      } else if (n.keepLines) {
        r = l[1];
      }
    } else if (t === 4) {
      if (C !== 3) {
        y--;
      }
      if (n.keepLines && g > 0 || !n.keepLines && C !== 3) {
        r = E();
      } else if (n.keepLines) {
        r = l[1];
      }
    } else {
      switch (C) {
        case 3:
        case 1:
          y++;
          r = n.keepLines && g > 0 || !n.keepLines ? E() : l[1];
          break;
        case 5:
          r = n.keepLines && g > 0 || !n.keepLines ? E() : l[1];
          break;
        case 12:
          r = E();
          break;
        case 13:
          if (g > 0) {
            r = E();
          } else if (!i) {
            r = l[1];
          }
          break;
        case 6:
          if (n.keepLines && g > 0) {
            r = E();
          } else if (!i) {
            r = l[1];
          }
          break;
        case 10:
          if (n.keepLines && g > 0) {
            r = E();
          } else if (t === 6 && !i) {
            r = "";
          }
          break;
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          if (n.keepLines && g > 0) {
            r = E();
          } else if (t !== 12 && t !== 13 || i) {
            if (t !== 5 && t !== 17) {
              T = true;
            }
          } else {
            r = l[1];
          }
          break;
        case 16:
          T = true;
      }
      if (g > 0 && (t === 12 || t === 13)) {
        r = E();
      }
    }
    if (t === 17) {
      r = n.keepLines && g > 0 ? E() : n.insertFinalNewline ? _ : "";
    }
    S(r, e, w.getTokenOffset() + o);
    C = t;
  }
  return v;
}
function h(e, t) {
  let n = "";
  for (let r = 0; r < t; r++) {
    n += e;
  }
  return n;
}
function f(e, t) {
  return "\r\n".indexOf(e.charAt(t)) !== -1;
}
var p;
function m(e, t = [], n = p.DEFAULT) {
  let r = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: undefined
  };
  function i(e) {
    if (r.type === "property") {
      r.length = e - r.offset;
      r = r.parent;
    }
  }
  function s(e) {
    r.children.push(e);
    return e;
  }
  y(e, {
    onObjectBegin: e => {
      r = s({
        type: "object",
        offset: e,
        length: -1,
        parent: r,
        children: []
      });
    },
    onObjectProperty: (e, t, n) => {
      r = s({
        type: "property",
        offset: t,
        length: -1,
        parent: r,
        children: []
      });
      r.children.push({
        type: "string",
        value: e,
        offset: t,
        length: n,
        parent: r
      });
    },
    onObjectEnd: (e, t) => {
      i(e + t);
      r.length = e + t - r.offset;
      r = r.parent;
      i(e + t);
    },
    onArrayBegin: (e, t) => {
      r = s({
        type: "array",
        offset: e,
        length: -1,
        parent: r,
        children: []
      });
    },
    onArrayEnd: (e, t) => {
      r.length = e + t - r.offset;
      r = r.parent;
      i(e + t);
    },
    onLiteralValue: (e, t, n) => {
      s({
        type: b(e),
        offset: t,
        length: n,
        parent: r,
        value: e
      });
      i(t + n);
    },
    onSeparator: (e, t, n) => {
      if (r.type === "property") {
        if (e === ":") {
          r.colonOffset = t;
        } else if (e === ",") {
          i(t);
        }
      }
    },
    onError: (e, n, r) => {
      t.push({
        error: e,
        offset: n,
        length: r
      });
    }
  }, n);
  const o = r.children[0];
  if (o) {
    delete o.parent;
  }
  return o;
}
function g(e, t) {
  if (!e) {
    return;
  }
  let n = e;
  for (let e of t) {
    if (typeof e == "string") {
      if (n.type !== "object" || !Array.isArray(n.children)) {
        return;
      }
      let t = false;
      for (const r of n.children) {
        if (Array.isArray(r.children) && r.children[0].value === e && r.children.length === 2) {
          n = r.children[1];
          t = true;
          break;
        }
      }
      if (!t) {
        return;
      }
    } else {
      const t = e;
      if (n.type !== "array" || t < 0 || !Array.isArray(n.children) || t >= n.children.length) {
        return;
      }
      n = n.children[t];
    }
  }
  return n;
}
function y(e, t, n = p.DEFAULT) {
  const i = r(e, false);
  const s = [];
  let o = 0;
  function a(e) {
    if (e) {
      return t => o === 0 && e(t, i.getTokenOffset(), i.getTokenLength(), i.getTokenStartLine(), i.getTokenStartCharacter());
    } else {
      return () => true;
    }
  }
  function l(e) {
    if (e) {
      return t => o === 0 && e(t, i.getTokenOffset(), i.getTokenLength(), i.getTokenStartLine(), i.getTokenStartCharacter(), () => s.slice());
    } else {
      return () => true;
    }
  }
  function c(e) {
    if (e) {
      return () => {
        if (o > 0) {
          o++;
        } else if (e(i.getTokenOffset(), i.getTokenLength(), i.getTokenStartLine(), i.getTokenStartCharacter(), () => s.slice()) === false) {
          o = 1;
        }
      };
    } else {
      return () => true;
    }
  }
  function u(e) {
    if (e) {
      return () => {
        if (o > 0) {
          o--;
        }
        if (o === 0) {
          e(i.getTokenOffset(), i.getTokenLength(), i.getTokenStartLine(), i.getTokenStartCharacter());
        }
      };
    } else {
      return () => true;
    }
  }
  const d = c(t.onObjectBegin);
  const _ = l(t.onObjectProperty);
  const h = u(t.onObjectEnd);
  const f = c(t.onArrayBegin);
  const m = u(t.onArrayEnd);
  const g = l(t.onLiteralValue);
  const y = a(t.onSeparator);
  const b = (T = t.onComment) ? () => o === 0 && T(i.getTokenOffset(), i.getTokenLength(), i.getTokenStartLine(), i.getTokenStartCharacter()) : () => true;
  const w = a(t.onError);
  var T;
  const E = n && n.disallowComments;
  const M = n && n.allowTrailingComma;
  function v() {
    while (true) {
      const e = i.scan();
      switch (i.getTokenError()) {
        case 4:
          S(14);
          break;
        case 5:
          S(15);
          break;
        case 3:
          S(13);
          break;
        case 1:
          if (!E) {
            S(11);
          }
          break;
        case 2:
          S(12);
          break;
        case 6:
          S(16);
      }
      switch (e) {
        case 12:
        case 13:
          if (E) {
            S(10);
          } else {
            b();
          }
          break;
        case 16:
          S(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return e;
      }
    }
  }
  function S(e, t = [], n = []) {
    w(e);
    if (t.length + n.length > 0) {
      let e = i.getToken();
      while (e !== 17) {
        if (t.indexOf(e) !== -1) {
          v();
          break;
        }
        if (n.indexOf(e) !== -1) {
          break;
        }
        e = v();
      }
    }
  }
  function C(e) {
    const t = i.getTokenValue();
    if (e) {
      g(t);
    } else {
      _(t);
      s.push(t);
    }
    v();
    return true;
  }
  function L() {
    if (i.getToken() !== 10) {
      S(3, [], [2, 5]);
      return false;
    } else {
      C(false);
      if (i.getToken() === 6) {
        y(":");
        v();
        if (!P()) {
          S(4, [], [2, 5]);
        }
      } else {
        S(5, [], [2, 5]);
      }
      s.pop();
      return true;
    }
  }
  function P() {
    switch (i.getToken()) {
      case 3:
        return function () {
          f();
          v();
          let e = true;
          let t = false;
          while (i.getToken() !== 4 && i.getToken() !== 17) {
            if (i.getToken() === 5) {
              if (!t) {
                S(4, [], []);
              }
              y(",");
              v();
              if (i.getToken() === 4 && M) {
                break;
              }
            } else if (t) {
              S(6, [], []);
            }
            if (e) {
              s.push(0);
              e = false;
            } else {
              s[s.length - 1]++;
            }
            if (!P()) {
              S(4, [], [4, 5]);
            }
            t = true;
          }
          m();
          if (!e) {
            s.pop();
          }
          if (i.getToken() !== 4) {
            S(8, [4], []);
          } else {
            v();
          }
          return true;
        }();
      case 1:
        return function () {
          d();
          v();
          let e = false;
          while (i.getToken() !== 2 && i.getToken() !== 17) {
            if (i.getToken() === 5) {
              if (!e) {
                S(4, [], []);
              }
              y(",");
              v();
              if (i.getToken() === 2 && M) {
                break;
              }
            } else if (e) {
              S(6, [], []);
            }
            if (!L()) {
              S(4, [], [2, 5]);
            }
            e = true;
          }
          h();
          if (i.getToken() !== 2) {
            S(7, [2], []);
          } else {
            v();
          }
          return true;
        }();
      case 10:
        return C(true);
      default:
        return function () {
          switch (i.getToken()) {
            case 11:
              const e = i.getTokenValue();
              let t = Number(e);
              if (isNaN(t)) {
                S(2);
                t = 0;
              }
              g(t);
              break;
            case 7:
              g(null);
              break;
            case 8:
              g(true);
              break;
            case 9:
              g(false);
              break;
            default:
              return false;
          }
          v();
          return true;
        }();
    }
  }
  v();
  if (i.getToken() === 17) {
    return !!n.allowEmptyContent || (S(4, [], []), false);
  } else if (P()) {
    if (i.getToken() !== 17) {
      S(9, [], []);
    }
    return true;
  } else {
    S(4, [], []);
    return false;
  }
}
function b(e) {
  switch (typeof e) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      if (e) {
        if (Array.isArray(e)) {
          return "array";
        } else {
          return "object";
        }
      } else {
        return "null";
      }
    default:
      return "null";
  }
}
function w(e, t, n) {
  if (!n.formattingOptions) {
    return [t];
  }
  let r = T(e, t);
  let i = t.offset;
  let s = t.offset + t.content.length;
  if (t.length === 0 || t.content.length === 0) {
    while (i > 0 && !f(r, i - 1)) {
      i--;
    }
    while (s < r.length && !f(r, s)) {
      s++;
    }
  }
  const o = _(r, {
    offset: i,
    length: s - i
  }, {
    ...n.formattingOptions,
    keepLines: false
  });
  for (let e = o.length - 1; e >= 0; e--) {
    const t = o[e];
    r = T(r, t);
    i = Math.min(i, t.offset);
    s = Math.max(s, t.offset + t.length);
    s += t.content.length - t.length;
  }
  return [{
    offset: i,
    length: e.length - (r.length - s) - i,
    content: r.substring(i, s)
  }];
}
function T(e, t) {
  return e.substring(0, t.offset) + t.content + e.substring(t.offset + t.length);
}
(function (e) {
  e.DEFAULT = {
    allowTrailingComma: false
  };
})(p ||= {});
export const createScanner = r;
export var ScanError;
export var SyntaxKind;
(function (e) {
  e[e.None = 0] = "None";
  e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment";
  e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString";
  e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber";
  e[e.InvalidUnicode = 4] = "InvalidUnicode";
  e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter";
  e[e.InvalidCharacter = 6] = "InvalidCharacter";
})(ScanError ||= {});
(function (e) {
  e[e.OpenBraceToken = 1] = "OpenBraceToken";
  e[e.CloseBraceToken = 2] = "CloseBraceToken";
  e[e.OpenBracketToken = 3] = "OpenBracketToken";
  e[e.CloseBracketToken = 4] = "CloseBracketToken";
  e[e.CommaToken = 5] = "CommaToken";
  e[e.ColonToken = 6] = "ColonToken";
  e[e.NullKeyword = 7] = "NullKeyword";
  e[e.TrueKeyword = 8] = "TrueKeyword";
  e[e.FalseKeyword = 9] = "FalseKeyword";
  e[e.StringLiteral = 10] = "StringLiteral";
  e[e.NumericLiteral = 11] = "NumericLiteral";
  e[e.LineCommentTrivia = 12] = "LineCommentTrivia";
  e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia";
  e[e.LineBreakTrivia = 14] = "LineBreakTrivia";
  e[e.Trivia = 15] = "Trivia";
  e[e.Unknown = 16] = "Unknown";
  e[e.EOF = 17] = "EOF";
})(SyntaxKind ||= {});
export const getLocation = function (e, t) {
  const n = [];
  const r = new Object();
  let i;
  const s = {
    value: {},
    offset: 0,
    length: 0,
    type: "object",
    parent: undefined
  };
  let o = false;
  function a(e, t, n, r) {
    s.value = e;
    s.offset = t;
    s.length = n;
    s.type = r;
    s.colonOffset = undefined;
    i = s;
  }
  try {
    y(e, {
      onObjectBegin: (e, s) => {
        if (t <= e) {
          throw r;
        }
        i = undefined;
        o = t > e;
        n.push("");
      },
      onObjectProperty: (e, i, s) => {
        if (t < i) {
          throw r;
        }
        a(e, i, s, "property");
        n[n.length - 1] = e;
        if (t <= i + s) {
          throw r;
        }
      },
      onObjectEnd: (e, s) => {
        if (t <= e) {
          throw r;
        }
        i = undefined;
        n.pop();
      },
      onArrayBegin: (e, s) => {
        if (t <= e) {
          throw r;
        }
        i = undefined;
        n.push(0);
      },
      onArrayEnd: (e, s) => {
        if (t <= e) {
          throw r;
        }
        i = undefined;
        n.pop();
      },
      onLiteralValue: (e, n, i) => {
        if (t < n) {
          throw r;
        }
        a(e, n, i, b(e));
        if (t <= n + i) {
          throw r;
        }
      },
      onSeparator: (e, s, a) => {
        if (t <= s) {
          throw r;
        }
        if (e === ":" && i && i.type === "property") {
          i.colonOffset = s;
          o = false;
          i = undefined;
        } else if (e === ",") {
          const e = n[n.length - 1];
          if (typeof e == "number") {
            n[n.length - 1] = e + 1;
          } else {
            o = true;
            n[n.length - 1] = "";
          }
          i = undefined;
        }
      }
    });
  } catch (e) {
    if (e !== r) {
      throw e;
    }
  }
  return {
    path: n,
    previousNode: i,
    isAtPropertyKey: o,
    matches: e => {
      let t = 0;
      for (let r = 0; t < e.length && r < n.length; r++) {
        if (e[t] === n[r] || e[t] === "*") {
          t++;
        } else if (e[t] !== "**") {
          return false;
        }
      }
      return t === e.length;
    }
  };
};
export const parse = function (e, t = [], n = p.DEFAULT) {
  let r = null;
  let i = [];
  const s = [];
  function o(e) {
    if (Array.isArray(i)) {
      i.push(e);
    } else if (r !== null) {
      i[r] = e;
    }
  }
  y(e, {
    onObjectBegin: () => {
      const e = {};
      o(e);
      s.push(i);
      i = e;
      r = null;
    },
    onObjectProperty: e => {
      r = e;
    },
    onObjectEnd: () => {
      i = s.pop();
    },
    onArrayBegin: () => {
      const e = [];
      o(e);
      s.push(i);
      i = e;
      r = null;
    },
    onArrayEnd: () => {
      i = s.pop();
    },
    onLiteralValue: o,
    onError: (e, n, r) => {
      t.push({
        error: e,
        offset: n,
        length: r
      });
    }
  }, n);
  return i[0];
};
export const parseTree = m;
export const findNodeAtLocation = g;
export const findNodeAtOffset = function e(t, n, r = false) {
  if (function (e, t, n = false) {
    return t >= e.offset && t < e.offset + e.length || n && t === e.offset + e.length;
  }(t, n, r)) {
    const i = t.children;
    if (Array.isArray(i)) {
      for (let t = 0; t < i.length && i[t].offset <= n; t++) {
        const s = e(i[t], n, r);
        if (s) {
          return s;
        }
      }
    }
    return t;
  }
};
export const getNodePath = function e(t) {
  if (!t.parent || !t.parent.children) {
    return [];
  }
  const n = e(t.parent);
  if (t.parent.type === "property") {
    const e = t.parent.children[0].value;
    n.push(e);
  } else if (t.parent.type === "array") {
    const e = t.parent.children.indexOf(t);
    if (e !== -1) {
      n.push(e);
    }
  }
  return n;
};
export const getNodeValue = function e(t) {
  switch (t.type) {
    case "array":
      return t.children.map(e);
    case "object":
      const n = Object.create(null);
      for (let r of t.children) {
        const t = r.children[1];
        if (t) {
          n[r.children[0].value] = e(t);
        }
      }
      return n;
    case "null":
    case "string":
    case "number":
    case "boolean":
      return t.value;
    default:
      return;
  }
};
export const visit = y;
export const stripComments = function (e, t) {
  let n;
  let i;
  let s = r(e);
  let o = [];
  let a = 0;
  do {
    i = s.getPosition();
    n = s.scan();
    switch (n) {
      case 12:
      case 13:
      case 17:
        if (a !== i) {
          o.push(e.substring(a, i));
        }
        if (t !== undefined) {
          o.push(s.getTokenValue().replace(/[^\r\n]/g, t));
        }
        a = s.getPosition();
    }
  } while (n !== 17);
  return o.join("");
};
export var ParseErrorCode;
export function printParseErrorCode(e) {
  switch (e) {
    case 1:
      return "InvalidSymbol";
    case 2:
      return "InvalidNumberFormat";
    case 3:
      return "PropertyNameExpected";
    case 4:
      return "ValueExpected";
    case 5:
      return "ColonExpected";
    case 6:
      return "CommaExpected";
    case 7:
      return "CloseBraceExpected";
    case 8:
      return "CloseBracketExpected";
    case 9:
      return "EndOfFileExpected";
    case 10:
      return "InvalidCommentToken";
    case 11:
      return "UnexpectedEndOfComment";
    case 12:
      return "UnexpectedEndOfString";
    case 13:
      return "UnexpectedEndOfNumber";
    case 14:
      return "InvalidUnicode";
    case 15:
      return "InvalidEscapeCharacter";
    case 16:
      return "InvalidCharacter";
  }
  return "<unknown ParseErrorCode>";
}
export function format(e, t, n) {
  return _(e, t, n);
}
export function modify(e, t, n, r) {
  return function (e, t, n, r) {
    const i = t.slice();
    const s = m(e, []);
    let o;
    let a;
    while (i.length > 0 && (a = i.pop(), o = g(s, i), o === undefined && n !== undefined)) {
      n = typeof a == "string" ? {
        [a]: n
      } : [n];
    }
    if (o) {
      if (o.type === "object" && typeof a == "string" && Array.isArray(o.children)) {
        const t = g(o, [a]);
        if (t !== undefined) {
          if (n === undefined) {
            if (!t.parent) {
              throw new Error("Malformed AST");
            }
            const n = o.children.indexOf(t.parent);
            let i;
            let s = t.parent.offset + t.parent.length;
            if (n > 0) {
              let e = o.children[n - 1];
              i = e.offset + e.length;
            } else {
              i = o.offset + 1;
              if (o.children.length > 1) {
                s = o.children[1].offset;
              }
            }
            return w(e, {
              offset: i,
              length: s - i,
              content: ""
            }, r);
          }
          return w(e, {
            offset: t.offset,
            length: t.length,
            content: JSON.stringify(n)
          }, r);
        }
        {
          if (n === undefined) {
            return [];
          }
          const t = `${JSON.stringify(a)}: ${JSON.stringify(n)}`;
          const i = r.getInsertionIndex ? r.getInsertionIndex(o.children.map(e => e.children[0].value)) : o.children.length;
          let s;
          if (i > 0) {
            let e = o.children[i - 1];
            s = {
              offset: e.offset + e.length,
              length: 0,
              content: "," + t
            };
          } else {
            s = o.children.length === 0 ? {
              offset: o.offset + 1,
              length: 0,
              content: t
            } : {
              offset: o.offset + 1,
              length: 0,
              content: t + ","
            };
          }
          return w(e, s, r);
        }
      }
      if (o.type === "array" && typeof a == "number" && Array.isArray(o.children)) {
        const t = a;
        if (t === -1) {
          const t = `${JSON.stringify(n)}`;
          let i;
          if (o.children.length === 0) {
            i = {
              offset: o.offset + 1,
              length: 0,
              content: t
            };
          } else {
            const e = o.children[o.children.length - 1];
            i = {
              offset: e.offset + e.length,
              length: 0,
              content: "," + t
            };
          }
          return w(e, i, r);
        }
        if (n === undefined && o.children.length >= 0) {
          const t = a;
          const n = o.children[t];
          let i;
          if (o.children.length === 1) {
            i = {
              offset: o.offset + 1,
              length: o.length - 2,
              content: ""
            };
          } else if (o.children.length - 1 === t) {
            let e = o.children[t - 1];
            let n = e.offset + e.length;
            i = {
              offset: n,
              length: o.offset + o.length - 2 - n,
              content: ""
            };
          } else {
            i = {
              offset: n.offset,
              length: o.children[t + 1].offset - n.offset,
              content: ""
            };
          }
          return w(e, i, r);
        }
        if (n !== undefined) {
          let t;
          const i = `${JSON.stringify(n)}`;
          if (!r.isArrayInsertion && o.children.length > a) {
            const e = o.children[a];
            t = {
              offset: e.offset,
              length: e.length,
              content: i
            };
          } else if (o.children.length === 0 || a === 0) {
            t = {
              offset: o.offset + 1,
              length: 0,
              content: o.children.length === 0 ? i : i + ","
            };
          } else {
            const e = a > o.children.length ? o.children.length : a;
            const n = o.children[e - 1];
            t = {
              offset: n.offset + n.length,
              length: 0,
              content: "," + i
            };
          }
          return w(e, t, r);
        }
        throw new Error(`Can not ${n === undefined ? "remove" : r.isArrayInsertion ? "insert" : "modify"} Array index ${t} as length is not sufficient`);
      }
      throw new Error(`Can not add ${typeof a != "number" ? "index" : "property"} to parent of type ${o.type}`);
    }
    if (n === undefined) {
      throw new Error("Can not delete in empty document");
    }
    return w(e, {
      offset: s ? s.offset : 0,
      length: s ? s.length : 0,
      content: JSON.stringify(n)
    }, r);
  }(e, t, n, r);
}
export function applyEdits(e, t) {
  let n = t.slice(0).sort((e, t) => {
    const n = e.offset - t.offset;
    if (n === 0) {
      return e.length - t.length;
    } else {
      return n;
    }
  });
  let r = e.length;
  for (let t = n.length - 1; t >= 0; t--) {
    let i = n[t];
    if (!(i.offset + i.length <= r)) {
      throw new Error("Overlapping edit");
    }
    e = T(e, i);
    r = i.offset;
  }
  return e;
}
(function (e) {
  e[e.InvalidSymbol = 1] = "InvalidSymbol";
  e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat";
  e[e.PropertyNameExpected = 3] = "PropertyNameExpected";
  e[e.ValueExpected = 4] = "ValueExpected";
  e[e.ColonExpected = 5] = "ColonExpected";
  e[e.CommaExpected = 6] = "CommaExpected";
  e[e.CloseBraceExpected = 7] = "CloseBraceExpected";
  e[e.CloseBracketExpected = 8] = "CloseBracketExpected";
  e[e.EndOfFileExpected = 9] = "EndOfFileExpected";
  e[e.InvalidCommentToken = 10] = "InvalidCommentToken";
  e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment";
  e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString";
  e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber";
  e[e.InvalidUnicode = 14] = "InvalidUnicode";
  e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter";
  e[e.InvalidCharacter = 16] = "InvalidCharacter";
})(ParseErrorCode ||= {});