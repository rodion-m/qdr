const r = require("./13349.js");
const {
  MAX_LENGTH: i,
  CHAR_BACKSLASH: s,
  CHAR_BACKTICK: o,
  CHAR_COMMA: a,
  CHAR_DOT: l,
  CHAR_LEFT_PARENTHESES: c,
  CHAR_RIGHT_PARENTHESES: u,
  CHAR_LEFT_CURLY_BRACE: d,
  CHAR_RIGHT_CURLY_BRACE: _,
  CHAR_LEFT_SQUARE_BRACKET: h,
  CHAR_RIGHT_SQUARE_BRACKET: f,
  CHAR_DOUBLE_QUOTE: p,
  CHAR_SINGLE_QUOTE: m,
  CHAR_NO_BREAK_SPACE: g,
  CHAR_ZERO_WIDTH_NOBREAK_SPACE: y
} = require("./86611.js");
module.exports = (e, t = {}) => {
  if (typeof e != "string") {
    throw new TypeError("Expected a string");
  }
  const n = t || {};
  const b = typeof n.maxLength == "number" ? Math.min(i, n.maxLength) : i;
  if (e.length > b) {
    throw new SyntaxError(`Input length (${e.length}), exceeds max characters (${b})`);
  }
  const w = {
    type: "root",
    input: e,
    nodes: []
  };
  const T = [w];
  let E = w;
  let M = w;
  let v = 0;
  const S = e.length;
  let C;
  let L = 0;
  let P = 0;
  const O = () => e[L++];
  const k = e => {
    if (e.type === "text" && M.type === "dot") {
      M.type = "text";
    }
    if (!M || M.type !== "text" || e.type !== "text") {
      E.nodes.push(e);
      e.parent = E;
      e.prev = M;
      M = e;
      return e;
    }
    M.value += e.value;
  };
  for (k({
    type: "bos"
  }); L < S;) {
    E = T[T.length - 1];
    C = O();
    if (C !== y && C !== g) {
      if (C !== s) {
        if (C !== f) {
          if (C === h) {
            let e;
            for (v++; L < S && (e = O());) {
              C += e;
              if (e !== h) {
                if (e !== s) {
                  if (e === f && (v--, v === 0)) {
                    break;
                  }
                } else {
                  C += O();
                }
              } else {
                v++;
              }
            }
            k({
              type: "text",
              value: C
            });
            continue;
          }
          if (C !== c) {
            if (C !== u) {
              if (C === p || C === m || C === o) {
                const e = C;
                let n;
                for (t.keepQuotes !== true && (C = ""); L < S && (n = O());) {
                  if (n !== s) {
                    if (n === e) {
                      if (t.keepQuotes === true) {
                        C += n;
                      }
                      break;
                    }
                    C += n;
                  } else {
                    C += n + O();
                  }
                }
                k({
                  type: "text",
                  value: C
                });
                continue;
              }
              if (C === d) {
                P++;
                const e = M.value && M.value.slice(-1) === "$" || E.dollar === true;
                E = k({
                  type: "brace",
                  open: true,
                  close: false,
                  dollar: e,
                  depth: P,
                  commas: 0,
                  ranges: 0,
                  nodes: []
                });
                T.push(E);
                k({
                  type: "open",
                  value: C
                });
                continue;
              }
              if (C === _) {
                if (E.type !== "brace") {
                  k({
                    type: "text",
                    value: C
                  });
                  continue;
                }
                const e = "close";
                E = T.pop();
                E.close = true;
                k({
                  type: e,
                  value: C
                });
                P--;
                E = T[T.length - 1];
                continue;
              }
              if (C === a && P > 0) {
                if (E.ranges > 0) {
                  E.ranges = 0;
                  const e = E.nodes.shift();
                  E.nodes = [e, {
                    type: "text",
                    value: r(E)
                  }];
                }
                k({
                  type: "comma",
                  value: C
                });
                E.commas++;
              } else {
                if (C === l && P > 0 && E.commas === 0) {
                  const e = E.nodes;
                  if (P === 0 || e.length === 0) {
                    k({
                      type: "text",
                      value: C
                    });
                    continue;
                  }
                  if (M.type === "dot") {
                    E.range = [];
                    M.value += C;
                    M.type = "range";
                    if (E.nodes.length !== 3 && E.nodes.length !== 5) {
                      E.invalid = true;
                      E.ranges = 0;
                      M.type = "text";
                      continue;
                    }
                    E.ranges++;
                    E.args = [];
                    continue;
                  }
                  if (M.type === "range") {
                    e.pop();
                    const t = e[e.length - 1];
                    t.value += M.value + C;
                    M = t;
                    E.ranges--;
                    continue;
                  }
                  k({
                    type: "dot",
                    value: C
                  });
                  continue;
                }
                k({
                  type: "text",
                  value: C
                });
              }
            } else {
              if (E.type !== "paren") {
                k({
                  type: "text",
                  value: C
                });
                continue;
              }
              E = T.pop();
              k({
                type: "text",
                value: C
              });
              E = T[T.length - 1];
            }
          } else {
            E = k({
              type: "paren",
              nodes: []
            });
            T.push(E);
            k({
              type: "text",
              value: C
            });
          }
        } else {
          k({
            type: "text",
            value: "\\" + C
          });
        }
      } else {
        k({
          type: "text",
          value: (t.keepEscaping ? C : "") + O()
        });
      }
    }
  }
  do {
    E = T.pop();
    if (E.type !== "root") {
      E.nodes.forEach(e => {
        if (!e.nodes) {
          if (e.type === "open") {
            e.isOpen = true;
          }
          if (e.type === "close") {
            e.isClose = true;
          }
          if (!e.nodes) {
            e.type = "text";
          }
          e.invalid = true;
        }
      });
      const e = T[T.length - 1];
      const t = e.nodes.indexOf(E);
      e.nodes.splice(t, 1, ...E.nodes);
    }
  } while (T.length > 0);
  k({
    type: "eos"
  });
  return w;
};