const r = require("./28702.js");
const {
  CHAR_ASTERISK: i,
  CHAR_AT: s,
  CHAR_BACKWARD_SLASH: o,
  CHAR_COMMA: a,
  CHAR_DOT: l,
  CHAR_EXCLAMATION_MARK: c,
  CHAR_FORWARD_SLASH: u,
  CHAR_LEFT_CURLY_BRACE: d,
  CHAR_LEFT_PARENTHESES: _,
  CHAR_LEFT_SQUARE_BRACKET: h,
  CHAR_PLUS: f,
  CHAR_QUESTION_MARK: p,
  CHAR_RIGHT_CURLY_BRACE: m,
  CHAR_RIGHT_PARENTHESES: g,
  CHAR_RIGHT_SQUARE_BRACKET: y
} = require("./61006.js");
const b = e => e === u || e === o;
const w = e => {
  if (e.isPrefix !== true) {
    e.depth = e.isGlobstar ? Infinity : 1;
  }
};
module.exports = (e, t) => {
  const n = t || {};
  const T = e.length - 1;
  const E = n.parts === true || n.scanToEnd === true;
  const M = [];
  const v = [];
  const S = [];
  let C;
  let L;
  let P = e;
  let O = -1;
  let k = 0;
  let I = 0;
  let D = false;
  let x = false;
  let A = false;
  let N = false;
  let R = false;
  let Y = false;
  let j = false;
  let G = false;
  let F = false;
  let H = false;
  let W = 0;
  let U = {
    value: "",
    depth: 0,
    isGlob: false
  };
  const B = () => O >= T;
  const $ = () => P.charCodeAt(O + 1);
  const V = () => {
    C = L;
    return P.charCodeAt(++O);
  };
  while (O < T) {
    let e;
    L = V();
    if (L !== o) {
      if (Y === true || L === d) {
        for (W++; B() !== true && (L = V());) {
          if (L !== o) {
            if (L !== d) {
              if (Y !== true && L === l && (L = V()) === l) {
                D = U.isBrace = true;
                A = U.isGlob = true;
                H = true;
                if (E === true) {
                  continue;
                }
                break;
              }
              if (Y !== true && L === a) {
                D = U.isBrace = true;
                A = U.isGlob = true;
                H = true;
                if (E === true) {
                  continue;
                }
                break;
              }
              if (L === m && (W--, W === 0)) {
                Y = false;
                D = U.isBrace = true;
                H = true;
                break;
              }
            } else {
              W++;
            }
          } else {
            j = U.backslashes = true;
            V();
          }
        }
        if (E === true) {
          continue;
        }
        break;
      }
      if (L !== u) {
        if (n.noext !== true && (L === f || L === s || L === i || L === p || L === c) == true && $() === _) {
          A = U.isGlob = true;
          N = U.isExtglob = true;
          H = true;
          if (L === c && O === k) {
            F = true;
          }
          if (E === true) {
            while (B() !== true && (L = V())) {
              if (L !== o) {
                if (L === g) {
                  A = U.isGlob = true;
                  H = true;
                  break;
                }
              } else {
                j = U.backslashes = true;
                L = V();
              }
            }
            continue;
          }
          break;
        }
        if (L === i) {
          if (C === i) {
            R = U.isGlobstar = true;
          }
          A = U.isGlob = true;
          H = true;
          if (E === true) {
            continue;
          }
          break;
        }
        if (L === p) {
          A = U.isGlob = true;
          H = true;
          if (E === true) {
            continue;
          }
          break;
        }
        if (L === h) {
          while (B() !== true && (e = V())) {
            if (e !== o) {
              if (e === y) {
                x = U.isBracket = true;
                A = U.isGlob = true;
                H = true;
                break;
              }
            } else {
              j = U.backslashes = true;
              V();
            }
          }
          if (E === true) {
            continue;
          }
          break;
        }
        if (n.nonegate === true || L !== c || O !== k) {
          if (n.noparen !== true && L === _) {
            A = U.isGlob = true;
            if (E === true) {
              while (B() !== true && (L = V())) {
                if (L !== _) {
                  if (L === g) {
                    H = true;
                    break;
                  }
                } else {
                  j = U.backslashes = true;
                  L = V();
                }
              }
              continue;
            }
            break;
          }
          if (A === true) {
            H = true;
            if (E === true) {
              continue;
            }
            break;
          }
        } else {
          G = U.negated = true;
          k++;
        }
      } else {
        M.push(O);
        v.push(U);
        U = {
          value: "",
          depth: 0,
          isGlob: false
        };
        if (H === true) {
          continue;
        }
        if (C === l && O === k + 1) {
          k += 2;
          continue;
        }
        I = O + 1;
      }
    } else {
      j = U.backslashes = true;
      L = V();
      if (L === d) {
        Y = true;
      }
    }
  }
  if (n.noext === true) {
    N = false;
    A = false;
  }
  let q = P;
  let z = "";
  let K = "";
  if (k > 0) {
    z = P.slice(0, k);
    P = P.slice(k);
    I -= k;
  }
  if (q && A === true && I > 0) {
    q = P.slice(0, I);
    K = P.slice(I);
  } else if (A === true) {
    q = "";
    K = P;
  } else {
    q = P;
  }
  if (q && q !== "" && q !== "/" && q !== P && b(q.charCodeAt(q.length - 1))) {
    q = q.slice(0, -1);
  }
  if (n.unescape === true) {
    K &&= r.removeBackslashes(K);
    if (q && j === true) {
      q = r.removeBackslashes(q);
    }
  }
  const J = {
    prefix: z,
    input: e,
    start: k,
    base: q,
    glob: K,
    isBrace: D,
    isBracket: x,
    isGlob: A,
    isExtglob: N,
    isGlobstar: R,
    negated: G,
    negatedExtglob: F
  };
  if (n.tokens === true) {
    J.maxDepth = 0;
    if (!b(L)) {
      v.push(U);
    }
    J.tokens = v;
  }
  if (n.parts === true || n.tokens === true) {
    let t;
    for (let r = 0; r < M.length; r++) {
      const i = t ? t + 1 : k;
      const s = M[r];
      const o = e.slice(i, s);
      if (n.tokens) {
        if (r === 0 && k !== 0) {
          v[r].isPrefix = true;
          v[r].value = z;
        } else {
          v[r].value = o;
        }
        w(v[r]);
        J.maxDepth += v[r].depth;
      }
      if (r !== 0 || o !== "") {
        S.push(o);
      }
      t = s;
    }
    if (t && t + 1 < e.length) {
      const r = e.slice(t + 1);
      S.push(r);
      if (n.tokens) {
        v[v.length - 1].value = r;
        w(v[v.length - 1]);
        J.maxDepth += v[v.length - 1].depth;
      }
    }
    J.slashes = M;
    J.parts = S;
  }
  return J;
};