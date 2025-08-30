const {
  tokenChars: r
} = require("./6746.js");
function i(e, t, n) {
  if (e[t] === undefined) {
    e[t] = [n];
  } else {
    e[t].push(n);
  }
}
module.exports = {
  format: function (e) {
    return Object.keys(e).map(t => {
      let n = e[t];
      if (!Array.isArray(n)) {
        n = [n];
      }
      return n.map(e => [t].concat(Object.keys(e).map(t => {
        let n = e[t];
        if (!Array.isArray(n)) {
          n = [n];
        }
        return n.map(e => e === true ? t : `${t}=${e}`).join("; ");
      })).join("; ")).join(", ");
    }).join(", ");
  },
  parse: function (e) {
    const t = Object.create(null);
    let n;
    let s;
    let o = Object.create(null);
    let a = false;
    let l = false;
    let c = false;
    let u = -1;
    let d = -1;
    let _ = -1;
    let h = 0;
    for (; h < e.length; h++) {
      d = e.charCodeAt(h);
      if (n === undefined) {
        if (_ === -1 && r[d] === 1) {
          if (u === -1) {
            u = h;
          }
        } else if (h === 0 || d !== 32 && d !== 9) {
          if (d !== 59 && d !== 44) {
            throw new SyntaxError(`Unexpected character at index ${h}`);
          }
          {
            if (u === -1) {
              throw new SyntaxError(`Unexpected character at index ${h}`);
            }
            if (_ === -1) {
              _ = h;
            }
            const r = e.slice(u, _);
            if (d === 44) {
              i(t, r, o);
              o = Object.create(null);
            } else {
              n = r;
            }
            u = _ = -1;
          }
        } else if (_ === -1 && u !== -1) {
          _ = h;
        }
      } else if (s === undefined) {
        if (_ === -1 && r[d] === 1) {
          if (u === -1) {
            u = h;
          }
        } else if (d === 32 || d === 9) {
          if (_ === -1 && u !== -1) {
            _ = h;
          }
        } else if (d === 59 || d === 44) {
          if (u === -1) {
            throw new SyntaxError(`Unexpected character at index ${h}`);
          }
          if (_ === -1) {
            _ = h;
          }
          i(o, e.slice(u, _), true);
          if (d === 44) {
            i(t, n, o);
            o = Object.create(null);
            n = undefined;
          }
          u = _ = -1;
        } else {
          if (d !== 61 || u === -1 || _ !== -1) {
            throw new SyntaxError(`Unexpected character at index ${h}`);
          }
          s = e.slice(u, h);
          u = _ = -1;
        }
      } else if (l) {
        if (r[d] !== 1) {
          throw new SyntaxError(`Unexpected character at index ${h}`);
        }
        if (u === -1) {
          u = h;
        } else {
          a ||= true;
        }
        l = false;
      } else if (c) {
        if (r[d] === 1) {
          if (u === -1) {
            u = h;
          }
        } else if (d === 34 && u !== -1) {
          c = false;
          _ = h;
        } else {
          if (d !== 92) {
            throw new SyntaxError(`Unexpected character at index ${h}`);
          }
          l = true;
        }
      } else if (d === 34 && e.charCodeAt(h - 1) === 61) {
        c = true;
      } else if (_ === -1 && r[d] === 1) {
        if (u === -1) {
          u = h;
        }
      } else if (u === -1 || d !== 32 && d !== 9) {
        if (d !== 59 && d !== 44) {
          throw new SyntaxError(`Unexpected character at index ${h}`);
        }
        {
          if (u === -1) {
            throw new SyntaxError(`Unexpected character at index ${h}`);
          }
          if (_ === -1) {
            _ = h;
          }
          let r = e.slice(u, _);
          if (a) {
            r = r.replace(/\\/g, "");
            a = false;
          }
          i(o, s, r);
          if (d === 44) {
            i(t, n, o);
            o = Object.create(null);
            n = undefined;
          }
          s = undefined;
          u = _ = -1;
        }
      } else if (_ === -1) {
        _ = h;
      }
    }
    if (u === -1 || c || d === 32 || d === 9) {
      throw new SyntaxError("Unexpected end of input");
    }
    if (_ === -1) {
      _ = h;
    }
    const f = e.slice(u, _);
    if (n === undefined) {
      i(t, f, o);
    } else {
      if (s === undefined) {
        i(o, f, true);
      } else {
        i(o, s, a ? f.replace(/\\/g, "") : f);
      }
      i(t, n, o);
    }
    return t;
  }
};