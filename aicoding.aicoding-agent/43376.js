const r = require("./61006.js");
const i = require("./28702.js");
const {
  MAX_LENGTH: s,
  POSIX_REGEX_SOURCE: o,
  REGEX_NON_SPECIAL_CHARS: a,
  REGEX_SPECIAL_CHARS_BACKREF: l,
  REPLACEMENTS: c
} = r;
const u = (e, t) => {
  if (typeof t.expandRange == "function") {
    return t.expandRange(...e, t);
  }
  e.sort();
  const n = `[${e.join("-")}]`;
  try {
    new RegExp(n);
  } catch (t) {
    return e.map(e => i.escapeRegex(e)).join("..");
  }
  return n;
};
const d = (e, t) => `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`;
const _ = (e, t) => {
  if (typeof e != "string") {
    throw new TypeError("Expected a string");
  }
  e = c[e] || e;
  const n = {
    ...t
  };
  const h = typeof n.maxLength == "number" ? Math.min(s, n.maxLength) : s;
  let f = e.length;
  if (f > h) {
    throw new SyntaxError(`Input length: ${f}, exceeds maximum allowed length: ${h}`);
  }
  const p = {
    type: "bos",
    value: "",
    output: n.prepend || ""
  };
  const m = [p];
  const g = n.capture ? "" : "?:";
  const y = i.isWindows(t);
  const b = r.globChars(y);
  const w = r.extglobChars(b);
  const {
    DOT_LITERAL: T,
    PLUS_LITERAL: E,
    SLASH_LITERAL: M,
    ONE_CHAR: v,
    DOTS_SLASH: S,
    NO_DOT: C,
    NO_DOT_SLASH: L,
    NO_DOTS_SLASH: P,
    QMARK: O,
    QMARK_NO_DOT: k,
    STAR: I,
    START_ANCHOR: D
  } = b;
  const x = e => `(${g}(?:(?!${D}${e.dot ? S : T}).)*?)`;
  const A = n.dot ? "" : C;
  const N = n.dot ? O : k;
  let R = n.bash === true ? x(n) : I;
  if (n.capture) {
    R = `(${R})`;
  }
  if (typeof n.noext == "boolean") {
    n.noextglob = n.noext;
  }
  const Y = {
    input: e,
    index: -1,
    start: 0,
    dot: n.dot === true,
    consumed: "",
    output: "",
    prefix: "",
    backtrack: false,
    negated: false,
    brackets: 0,
    braces: 0,
    parens: 0,
    quotes: 0,
    globstar: false,
    tokens: m
  };
  e = i.removePrefix(e, Y);
  f = e.length;
  const j = [];
  const G = [];
  const F = [];
  let H;
  let W = p;
  const U = () => Y.index === f - 1;
  const B = Y.peek = (t = 1) => e[Y.index + t];
  const $ = Y.advance = () => e[++Y.index] || "";
  const V = () => e.slice(Y.index + 1);
  const q = (e = "", t = 0) => {
    Y.consumed += e;
    Y.index += t;
  };
  const z = e => {
    Y.output += e.output ?? e.value;
    q(e.value);
  };
  const K = () => {
    let e = 1;
    while (B() === "!" && (B(2) !== "(" || B(3) === "?")) {
      $();
      Y.start++;
      e++;
    }
    return e % 2 != 0 && (Y.negated = true, Y.start++, true);
  };
  const J = e => {
    Y[e]++;
    F.push(e);
  };
  const Q = e => {
    Y[e]--;
    F.pop();
  };
  const X = e => {
    if (W.type === "globstar") {
      const t = Y.braces > 0 && (e.type === "comma" || e.type === "brace");
      const n = e.extglob === true || j.length && (e.type === "pipe" || e.type === "paren");
      if (e.type !== "slash" && e.type !== "paren" && !t && !n) {
        Y.output = Y.output.slice(0, -W.output.length);
        W.type = "star";
        W.value = "*";
        W.output = R;
        Y.output += W.output;
      }
    }
    if (j.length && e.type !== "paren") {
      j[j.length - 1].inner += e.value;
    }
    if (e.value || e.output) {
      z(e);
    }
    if (W && W.type === "text" && e.type === "text") {
      W.value += e.value;
      W.output = (W.output || "") + e.value;
      return;
    }
    e.prev = W;
    m.push(e);
    W = e;
  };
  const Z = (e, t) => {
    const r = {
      ...w[t],
      conditions: 1,
      inner: ""
    };
    r.prev = W;
    r.parens = Y.parens;
    r.output = Y.output;
    const i = (n.capture ? "(" : "") + r.open;
    J("parens");
    X({
      type: e,
      value: t,
      output: Y.output ? "" : v
    });
    X({
      type: "paren",
      extglob: true,
      value: $(),
      output: i
    });
    j.push(r);
  };
  const ee = e => {
    let r;
    let i = e.close + (n.capture ? ")" : "");
    if (e.type === "negate") {
      let s = R;
      if (e.inner && e.inner.length > 1 && e.inner.includes("/")) {
        s = x(n);
      }
      if (s !== R || U() || /^\)+$/.test(V())) {
        i = e.close = `)$))${s}`;
      }
      if (e.inner.includes("*") && (r = V()) && /^\.[^\\/.]+$/.test(r)) {
        const n = _(r, {
          ...t,
          fastpaths: false
        }).output;
        i = e.close = `)${n})${s})`;
      }
      if (e.prev.type === "bos") {
        Y.negatedExtglob = true;
      }
    }
    X({
      type: "paren",
      extglob: true,
      value: H,
      output: i
    });
    Q("parens");
  };
  if (n.fastpaths !== false && !/(^[*!]|[/()[\]{}"])/.test(e)) {
    let r = false;
    let s = e.replace(l, (e, t, n, i, s, o) => i === "\\" ? (r = true, e) : i === "?" ? t ? t + i + (s ? O.repeat(s.length) : "") : o === 0 ? N + (s ? O.repeat(s.length) : "") : O.repeat(n.length) : i === "." ? T.repeat(n.length) : i === "*" ? t ? t + i + (s ? R : "") : R : t ? e : `\\${e}`);
    if (r === true) {
      s = n.unescape === true ? s.replace(/\\/g, "") : s.replace(/\\+/g, e => e.length % 2 == 0 ? "\\\\" : e ? "\\" : "");
    }
    if (s === e && n.contains === true) {
      Y.output = e;
      return Y;
    } else {
      Y.output = i.wrapOutput(s, Y, t);
      return Y;
    }
  }
  while (!U()) {
    H = $();
    if (H === "\0") {
      continue;
    }
    if (H === "\\") {
      const e = B();
      if (e === "/" && n.bash !== true) {
        continue;
      }
      if (e === "." || e === ";") {
        continue;
      }
      if (!e) {
        H += "\\";
        X({
          type: "text",
          value: H
        });
        continue;
      }
      const t = /^\\+/.exec(V());
      let r = 0;
      if (t && t[0].length > 2) {
        r = t[0].length;
        Y.index += r;
        if (r % 2 != 0) {
          H += "\\";
        }
      }
      if (n.unescape === true) {
        H = $();
      } else {
        H += $();
      }
      if (Y.brackets === 0) {
        X({
          type: "text",
          value: H
        });
        continue;
      }
    }
    if (Y.brackets > 0 && (H !== "]" || W.value === "[" || W.value === "[^")) {
      if (n.posix !== false && H === ":") {
        const e = W.value.slice(1);
        if (e.includes("[") && (W.posix = true, e.includes(":"))) {
          const e = W.value.lastIndexOf("[");
          const t = W.value.slice(0, e);
          const n = W.value.slice(e + 2);
          const r = o[n];
          if (r) {
            W.value = t + r;
            Y.backtrack = true;
            $();
            if (!p.output && m.indexOf(W) === 1) {
              p.output = v;
            }
            continue;
          }
        }
      }
      if (H === "[" && B() !== ":" || H === "-" && B() === "]") {
        H = `\\${H}`;
      }
      if (H === "]" && (W.value === "[" || W.value === "[^")) {
        H = `\\${H}`;
      }
      if (n.posix === true && H === "!" && W.value === "[") {
        H = "^";
      }
      W.value += H;
      z({
        value: H
      });
      continue;
    }
    if (Y.quotes === 1 && H !== "\"") {
      H = i.escapeRegex(H);
      W.value += H;
      z({
        value: H
      });
      continue;
    }
    if (H === "\"") {
      Y.quotes = Y.quotes === 1 ? 0 : 1;
      if (n.keepQuotes === true) {
        X({
          type: "text",
          value: H
        });
      }
      continue;
    }
    if (H === "(") {
      J("parens");
      X({
        type: "paren",
        value: H
      });
      continue;
    }
    if (H === ")") {
      if (Y.parens === 0 && n.strictBrackets === true) {
        throw new SyntaxError(d("opening", "("));
      }
      const e = j[j.length - 1];
      if (e && Y.parens === e.parens + 1) {
        ee(j.pop());
        continue;
      }
      X({
        type: "paren",
        value: H,
        output: Y.parens ? ")" : "\\)"
      });
      Q("parens");
      continue;
    }
    if (H === "[") {
      if (n.nobracket !== true && V().includes("]")) {
        J("brackets");
      } else {
        if (n.nobracket !== true && n.strictBrackets === true) {
          throw new SyntaxError(d("closing", "]"));
        }
        H = `\\${H}`;
      }
      X({
        type: "bracket",
        value: H
      });
      continue;
    }
    if (H === "]") {
      if (n.nobracket === true || W && W.type === "bracket" && W.value.length === 1) {
        X({
          type: "text",
          value: H,
          output: `\\${H}`
        });
        continue;
      }
      if (Y.brackets === 0) {
        if (n.strictBrackets === true) {
          throw new SyntaxError(d("opening", "["));
        }
        X({
          type: "text",
          value: H,
          output: `\\${H}`
        });
        continue;
      }
      Q("brackets");
      const e = W.value.slice(1);
      if (W.posix !== true && e[0] === "^" && !e.includes("/")) {
        H = `/${H}`;
      }
      W.value += H;
      z({
        value: H
      });
      if (n.literalBrackets === false || i.hasRegexChars(e)) {
        continue;
      }
      const t = i.escapeRegex(W.value);
      Y.output = Y.output.slice(0, -W.value.length);
      if (n.literalBrackets === true) {
        Y.output += t;
        W.value = t;
        continue;
      }
      W.value = `(${g}${t}|${W.value})`;
      Y.output += W.value;
      continue;
    }
    if (H === "{" && n.nobrace !== true) {
      J("braces");
      const e = {
        type: "brace",
        value: H,
        output: "(",
        outputIndex: Y.output.length,
        tokensIndex: Y.tokens.length
      };
      G.push(e);
      X(e);
      continue;
    }
    if (H === "}") {
      const e = G[G.length - 1];
      if (n.nobrace === true || !e) {
        X({
          type: "text",
          value: H,
          output: H
        });
        continue;
      }
      let t = ")";
      if (e.dots === true) {
        const e = m.slice();
        const r = [];
        for (let t = e.length - 1; t >= 0 && (m.pop(), e[t].type !== "brace"); t--) {
          if (e[t].type !== "dots") {
            r.unshift(e[t].value);
          }
        }
        t = u(r, n);
        Y.backtrack = true;
      }
      if (e.comma !== true && e.dots !== true) {
        const n = Y.output.slice(0, e.outputIndex);
        const r = Y.tokens.slice(e.tokensIndex);
        e.value = e.output = "\\{";
        H = t = "\\}";
        Y.output = n;
        for (const e of r) {
          Y.output += e.output || e.value;
        }
      }
      X({
        type: "brace",
        value: H,
        output: t
      });
      Q("braces");
      G.pop();
      continue;
    }
    if (H === "|") {
      if (j.length > 0) {
        j[j.length - 1].conditions++;
      }
      X({
        type: "text",
        value: H
      });
      continue;
    }
    if (H === ",") {
      let e = H;
      const t = G[G.length - 1];
      if (t && F[F.length - 1] === "braces") {
        t.comma = true;
        e = "|";
      }
      X({
        type: "comma",
        value: H,
        output: e
      });
      continue;
    }
    if (H === "/") {
      if (W.type === "dot" && Y.index === Y.start + 1) {
        Y.start = Y.index + 1;
        Y.consumed = "";
        Y.output = "";
        m.pop();
        W = p;
        continue;
      }
      X({
        type: "slash",
        value: H,
        output: M
      });
      continue;
    }
    if (H === ".") {
      if (Y.braces > 0 && W.type === "dot") {
        if (W.value === ".") {
          W.output = T;
        }
        const e = G[G.length - 1];
        W.type = "dots";
        W.output += H;
        W.value += H;
        e.dots = true;
        continue;
      }
      if (Y.braces + Y.parens === 0 && W.type !== "bos" && W.type !== "slash") {
        X({
          type: "text",
          value: H,
          output: T
        });
        continue;
      }
      X({
        type: "dot",
        value: H,
        output: T
      });
      continue;
    }
    if (H === "?") {
      if ((!W || W.value !== "(") && n.noextglob !== true && B() === "(" && B(2) !== "?") {
        Z("qmark", H);
        continue;
      }
      if (W && W.type === "paren") {
        const e = B();
        let t = H;
        if (e === "<" && !i.supportsLookbehinds()) {
          throw new Error("Node.js v10 or higher is required for regex lookbehinds");
        }
        if (W.value === "(" && !/[!=<:]/.test(e) || e === "<" && !/<([!=]|\w+>)/.test(V())) {
          t = `\\${H}`;
        }
        X({
          type: "text",
          value: H,
          output: t
        });
        continue;
      }
      if (n.dot !== true && (W.type === "slash" || W.type === "bos")) {
        X({
          type: "qmark",
          value: H,
          output: k
        });
        continue;
      }
      X({
        type: "qmark",
        value: H,
        output: O
      });
      continue;
    }
    if (H === "!") {
      if (n.noextglob !== true && B() === "(" && (B(2) !== "?" || !/[!=<:]/.test(B(3)))) {
        Z("negate", H);
        continue;
      }
      if (n.nonegate !== true && Y.index === 0) {
        K();
        continue;
      }
    }
    if (H === "+") {
      if (n.noextglob !== true && B() === "(" && B(2) !== "?") {
        Z("plus", H);
        continue;
      }
      if (W && W.value === "(" || n.regex === false) {
        X({
          type: "plus",
          value: H,
          output: E
        });
        continue;
      }
      if (W && (W.type === "bracket" || W.type === "paren" || W.type === "brace") || Y.parens > 0) {
        X({
          type: "plus",
          value: H
        });
        continue;
      }
      X({
        type: "plus",
        value: E
      });
      continue;
    }
    if (H === "@") {
      if (n.noextglob !== true && B() === "(" && B(2) !== "?") {
        X({
          type: "at",
          extglob: true,
          value: H,
          output: ""
        });
        continue;
      }
      X({
        type: "text",
        value: H
      });
      continue;
    }
    if (H !== "*") {
      if (H === "$" || H === "^") {
        H = `\\${H}`;
      }
      const e = a.exec(V());
      if (e) {
        H += e[0];
        Y.index += e[0].length;
      }
      X({
        type: "text",
        value: H
      });
      continue;
    }
    if (W && (W.type === "globstar" || W.star === true)) {
      W.type = "star";
      W.star = true;
      W.value += H;
      W.output = R;
      Y.backtrack = true;
      Y.globstar = true;
      q(H);
      continue;
    }
    let t = V();
    if (n.noextglob !== true && /^\([^?]/.test(t)) {
      Z("star", H);
      continue;
    }
    if (W.type === "star") {
      if (n.noglobstar === true) {
        q(H);
        continue;
      }
      const r = W.prev;
      const i = r.prev;
      const s = r.type === "slash" || r.type === "bos";
      const o = i && (i.type === "star" || i.type === "globstar");
      if (n.bash === true && (!s || t[0] && t[0] !== "/")) {
        X({
          type: "star",
          value: H,
          output: ""
        });
        continue;
      }
      const a = Y.braces > 0 && (r.type === "comma" || r.type === "brace");
      const l = j.length && (r.type === "pipe" || r.type === "paren");
      if (!s && r.type !== "paren" && !a && !l) {
        X({
          type: "star",
          value: H,
          output: ""
        });
        continue;
      }
      while (t.slice(0, 3) === "/**") {
        const n = e[Y.index + 4];
        if (n && n !== "/") {
          break;
        }
        t = t.slice(3);
        q("/**", 3);
      }
      if (r.type === "bos" && U()) {
        W.type = "globstar";
        W.value += H;
        W.output = x(n);
        Y.output = W.output;
        Y.globstar = true;
        q(H);
        continue;
      }
      if (r.type === "slash" && r.prev.type !== "bos" && !o && U()) {
        Y.output = Y.output.slice(0, -(r.output + W.output).length);
        r.output = `(?:${r.output}`;
        W.type = "globstar";
        W.output = x(n) + (n.strictSlashes ? ")" : "|$)");
        W.value += H;
        Y.globstar = true;
        Y.output += r.output + W.output;
        q(H);
        continue;
      }
      if (r.type === "slash" && r.prev.type !== "bos" && t[0] === "/") {
        const e = t[1] !== undefined ? "|$" : "";
        Y.output = Y.output.slice(0, -(r.output + W.output).length);
        r.output = `(?:${r.output}`;
        W.type = "globstar";
        W.output = `${x(n)}${M}|${M}${e})`;
        W.value += H;
        Y.output += r.output + W.output;
        Y.globstar = true;
        q(H + $());
        X({
          type: "slash",
          value: "/",
          output: ""
        });
        continue;
      }
      if (r.type === "bos" && t[0] === "/") {
        W.type = "globstar";
        W.value += H;
        W.output = `(?:^|${M}|${x(n)}${M})`;
        Y.output = W.output;
        Y.globstar = true;
        q(H + $());
        X({
          type: "slash",
          value: "/",
          output: ""
        });
        continue;
      }
      Y.output = Y.output.slice(0, -W.output.length);
      W.type = "globstar";
      W.output = x(n);
      W.value += H;
      Y.output += W.output;
      Y.globstar = true;
      q(H);
      continue;
    }
    const r = {
      type: "star",
      value: H,
      output: R
    };
    if (n.bash !== true) {
      if (!W || W.type !== "bracket" && W.type !== "paren" || n.regex !== true) {
        if (Y.index === Y.start || W.type === "slash" || W.type === "dot") {
          if (W.type === "dot") {
            Y.output += L;
            W.output += L;
          } else if (n.dot === true) {
            Y.output += P;
            W.output += P;
          } else {
            Y.output += A;
            W.output += A;
          }
          if (B() !== "*") {
            Y.output += v;
            W.output += v;
          }
        }
        X(r);
      } else {
        r.output = H;
        X(r);
      }
    } else {
      r.output = ".*?";
      if (W.type === "bos" || W.type === "slash") {
        r.output = A + r.output;
      }
      X(r);
    }
  }
  while (Y.brackets > 0) {
    if (n.strictBrackets === true) {
      throw new SyntaxError(d("closing", "]"));
    }
    Y.output = i.escapeLast(Y.output, "[");
    Q("brackets");
  }
  while (Y.parens > 0) {
    if (n.strictBrackets === true) {
      throw new SyntaxError(d("closing", ")"));
    }
    Y.output = i.escapeLast(Y.output, "(");
    Q("parens");
  }
  while (Y.braces > 0) {
    if (n.strictBrackets === true) {
      throw new SyntaxError(d("closing", "}"));
    }
    Y.output = i.escapeLast(Y.output, "{");
    Q("braces");
  }
  if (n.strictSlashes !== true && (W.type === "star" || W.type === "bracket")) {
    X({
      type: "maybe_slash",
      value: "",
      output: `${M}?`
    });
  }
  if (Y.backtrack === true) {
    Y.output = "";
    for (const e of Y.tokens) {
      Y.output += e.output ?? e.value;
      if (e.suffix) {
        Y.output += e.suffix;
      }
    }
  }
  return Y;
};
_.fastpaths = (e, t) => {
  const n = {
    ...t
  };
  const o = typeof n.maxLength == "number" ? Math.min(s, n.maxLength) : s;
  const a = e.length;
  if (a > o) {
    throw new SyntaxError(`Input length: ${a}, exceeds maximum allowed length: ${o}`);
  }
  e = c[e] || e;
  const l = i.isWindows(t);
  const {
    DOT_LITERAL: u,
    SLASH_LITERAL: d,
    ONE_CHAR: _,
    DOTS_SLASH: h,
    NO_DOT: f,
    NO_DOTS: p,
    NO_DOTS_SLASH: m,
    STAR: g,
    START_ANCHOR: y
  } = r.globChars(l);
  const b = n.dot ? p : f;
  const w = n.dot ? m : f;
  const T = n.capture ? "" : "?:";
  let E = n.bash === true ? ".*?" : g;
  if (n.capture) {
    E = `(${E})`;
  }
  const M = e => e.noglobstar === true ? E : `(${T}(?:(?!${y}${e.dot ? h : u}).)*?)`;
  const v = e => {
    switch (e) {
      case "*":
        return `${b}${_}${E}`;
      case ".*":
        return `${u}${_}${E}`;
      case "*.*":
        return `${b}${E}${u}${_}${E}`;
      case "*/*":
        return `${b}${E}${d}${_}${w}${E}`;
      case "**":
        return b + M(n);
      case "**/*":
        return `(?:${b}${M(n)}${d})?${w}${_}${E}`;
      case "**/*.*":
        return `(?:${b}${M(n)}${d})?${w}${E}${u}${_}${E}`;
      case "**/.*":
        return `(?:${b}${M(n)}${d})?${u}${_}${E}`;
      default:
        {
          const t = /^(.*?)\.(\w+)$/.exec(e);
          if (!t) {
            return;
          }
          const n = v(t[1]);
          if (!n) {
            return;
          }
          return n + u + t[2];
        }
    }
  };
  const S = i.removePrefix(e, {
    negated: false,
    prefix: ""
  });
  let C = v(S);
  if (C && n.strictSlashes !== true) {
    C += `${d}?`;
  }
  return C;
};
module.exports = _;