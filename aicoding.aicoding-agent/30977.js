const {
  EMPTY_BUFFER: r
} = require("./41872.js");
const i = Buffer[Symbol.species];
function s(e, t, n, r, i) {
  for (let s = 0; s < i; s++) {
    n[r + s] = e[s] ^ t[s & 3];
  }
}
function o(e, t) {
  for (let n = 0; n < e.length; n++) {
    e[n] ^= t[n & 3];
  }
}
module.exports = {
  concat: function (e, t) {
    if (e.length === 0) {
      return r;
    }
    if (e.length === 1) {
      return e[0];
    }
    const n = Buffer.allocUnsafe(t);
    let s = 0;
    for (let t = 0; t < e.length; t++) {
      const r = e[t];
      n.set(r, s);
      s += r.length;
    }
    if (s < t) {
      return new i(n.buffer, n.byteOffset, s);
    } else {
      return n;
    }
  },
  mask: s,
  toArrayBuffer: function (e) {
    if (e.length === e.buffer.byteLength) {
      return e.buffer;
    } else {
      return e.buffer.slice(e.byteOffset, e.byteOffset + e.length);
    }
  },
  toBuffer: function e(t) {
    e.readOnly = true;
    if (Buffer.isBuffer(t)) {
      return t;
    }
    let n;
    if (t instanceof ArrayBuffer) {
      n = new i(t);
    } else if (ArrayBuffer.isView(t)) {
      n = new i(t.buffer, t.byteOffset, t.byteLength);
    } else {
      n = Buffer.from(t);
      e.readOnly = false;
    }
    return n;
  },
  unmask: o
};
if (!process.env.WS_NO_BUFFER_UTIL) {
  try {
    const t = require("./41891.js");
    module.exports.mask = function (e, n, r, i, o) {
      if (o < 48) {
        s(e, n, r, i, o);
      } else {
        t.mask(e, n, r, i, o);
      }
    };
    module.exports.unmask = function (e, n) {
      if (e.length < 32) {
        o(e, n);
      } else {
        t.unmask(e, n);
      }
    };
  } catch (e) {}
}