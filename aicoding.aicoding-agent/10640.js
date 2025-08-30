const {
  tokenChars: r
} = require("./6746.js");
module.exports = {
  parse: function (e) {
    const t = new Set();
    let n = -1;
    let i = -1;
    let s = 0;
    for (; s < e.length; s++) {
      const o = e.charCodeAt(s);
      if (i === -1 && r[o] === 1) {
        if (n === -1) {
          n = s;
        }
      } else if (s === 0 || o !== 32 && o !== 9) {
        if (o !== 44) {
          throw new SyntaxError(`Unexpected character at index ${s}`);
        }
        {
          if (n === -1) {
            throw new SyntaxError(`Unexpected character at index ${s}`);
          }
          if (i === -1) {
            i = s;
          }
          const r = e.slice(n, i);
          if (t.has(r)) {
            throw new SyntaxError(`The "${r}" subprotocol is duplicated`);
          }
          t.add(r);
          n = i = -1;
        }
      } else if (i === -1 && n !== -1) {
        i = s;
      }
    }
    if (n === -1 || i !== -1) {
      throw new SyntaxError("Unexpected end of input");
    }
    const o = e.slice(n, s);
    if (t.has(o)) {
      throw new SyntaxError(`The "${o}" subprotocol is duplicated`);
    }
    t.add(o);
    return t;
  }
};