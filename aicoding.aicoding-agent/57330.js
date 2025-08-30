const {
  Duplex: r
} = require("./12781.js");
const {
  randomFillSync: i
} = require("./6113.js");
const s = require("./75196.js");
const {
  EMPTY_BUFFER: o,
  kWebSocket: a,
  NOOP: l
} = require("./41872.js");
const {
  isBlob: c,
  isValidStatusCode: u
} = require("./6746.js");
const {
  mask: d,
  toBuffer: _
} = require("./30977.js");
const h = Symbol("kByteLength");
const f = Buffer.alloc(4);
const p = 8192;
let m;
let g = p;
class y {
  constructor(e, t, n) {
    this._extensions = t || {};
    if (n) {
      this._generateMask = n;
      this._maskBuffer = Buffer.alloc(4);
    }
    this._socket = e;
    this._firstFragment = true;
    this._compress = false;
    this._bufferedBytes = 0;
    this._queue = [];
    this._state = 0;
    this.onerror = l;
    this[a] = undefined;
  }
  static frame(e, t) {
    let n;
    let r;
    let s = false;
    let o = 2;
    let a = false;
    if (t.mask) {
      n = t.maskBuffer || f;
      if (t.generateMask) {
        t.generateMask(n);
      } else {
        if (g === p) {
          if (m === undefined) {
            m = Buffer.alloc(p);
          }
          i(m, 0, p);
          g = 0;
        }
        n[0] = m[g++];
        n[1] = m[g++];
        n[2] = m[g++];
        n[3] = m[g++];
      }
      a = (n[0] | n[1] | n[2] | n[3]) === 0;
      o = 6;
    }
    if (typeof e == "string") {
      r = t.mask && !a || t[h] === undefined ? (e = Buffer.from(e)).length : t[h];
    } else {
      r = e.length;
      s = t.mask && t.readOnly && !a;
    }
    let l = r;
    if (r >= 65536) {
      o += 8;
      l = 127;
    } else if (r > 125) {
      o += 2;
      l = 126;
    }
    const c = Buffer.allocUnsafe(s ? r + o : o);
    c[0] = t.fin ? t.opcode | 128 : t.opcode;
    if (t.rsv1) {
      c[0] |= 64;
    }
    c[1] = l;
    if (l === 126) {
      c.writeUInt16BE(r, 2);
    } else if (l === 127) {
      c[2] = c[3] = 0;
      c.writeUIntBE(r, 4, 6);
    }
    if (t.mask) {
      c[1] |= 128;
      c[o - 4] = n[0];
      c[o - 3] = n[1];
      c[o - 2] = n[2];
      c[o - 1] = n[3];
      if (a) {
        return [c, e];
      } else if (s) {
        d(e, n, c, o, r);
        return [c];
      } else {
        d(e, n, e, 0, r);
        return [c, e];
      }
    } else {
      return [c, e];
    }
  }
  close(e, t, n, r) {
    let i;
    if (e === undefined) {
      i = o;
    } else {
      if (typeof e != "number" || !u(e)) {
        throw new TypeError("First argument must be a valid error code number");
      }
      if (t !== undefined && t.length) {
        const n = Buffer.byteLength(t);
        if (n > 123) {
          throw new RangeError("The message must not be greater than 123 bytes");
        }
        i = Buffer.allocUnsafe(2 + n);
        i.writeUInt16BE(e, 0);
        if (typeof t == "string") {
          i.write(t, 2);
        } else {
          i.set(t, 2);
        }
      } else {
        i = Buffer.allocUnsafe(2);
        i.writeUInt16BE(e, 0);
      }
    }
    const s = {
      [h]: i.length,
      fin: true,
      generateMask: this._generateMask,
      mask: n,
      maskBuffer: this._maskBuffer,
      opcode: 8,
      readOnly: false,
      rsv1: false
    };
    if (this._state !== 0) {
      this.enqueue([this.dispatch, i, false, s, r]);
    } else {
      this.sendFrame(y.frame(i, s), r);
    }
  }
  ping(e, t, n) {
    let r;
    let i;
    if (typeof e == "string") {
      r = Buffer.byteLength(e);
      i = false;
    } else if (c(e)) {
      r = e.size;
      i = false;
    } else {
      r = (e = _(e)).length;
      i = _.readOnly;
    }
    if (r > 125) {
      throw new RangeError("The data size must not be greater than 125 bytes");
    }
    const s = {
      [h]: r,
      fin: true,
      generateMask: this._generateMask,
      mask: t,
      maskBuffer: this._maskBuffer,
      opcode: 9,
      readOnly: i,
      rsv1: false
    };
    if (c(e)) {
      if (this._state !== 0) {
        this.enqueue([this.getBlobData, e, false, s, n]);
      } else {
        this.getBlobData(e, false, s, n);
      }
    } else if (this._state !== 0) {
      this.enqueue([this.dispatch, e, false, s, n]);
    } else {
      this.sendFrame(y.frame(e, s), n);
    }
  }
  pong(e, t, n) {
    let r;
    let i;
    if (typeof e == "string") {
      r = Buffer.byteLength(e);
      i = false;
    } else if (c(e)) {
      r = e.size;
      i = false;
    } else {
      r = (e = _(e)).length;
      i = _.readOnly;
    }
    if (r > 125) {
      throw new RangeError("The data size must not be greater than 125 bytes");
    }
    const s = {
      [h]: r,
      fin: true,
      generateMask: this._generateMask,
      mask: t,
      maskBuffer: this._maskBuffer,
      opcode: 10,
      readOnly: i,
      rsv1: false
    };
    if (c(e)) {
      if (this._state !== 0) {
        this.enqueue([this.getBlobData, e, false, s, n]);
      } else {
        this.getBlobData(e, false, s, n);
      }
    } else if (this._state !== 0) {
      this.enqueue([this.dispatch, e, false, s, n]);
    } else {
      this.sendFrame(y.frame(e, s), n);
    }
  }
  send(e, t, n) {
    const r = this._extensions[s.extensionName];
    let i;
    let o;
    let a = t.binary ? 2 : 1;
    let l = t.compress;
    if (typeof e == "string") {
      i = Buffer.byteLength(e);
      o = false;
    } else if (c(e)) {
      i = e.size;
      o = false;
    } else {
      i = (e = _(e)).length;
      o = _.readOnly;
    }
    if (this._firstFragment) {
      this._firstFragment = false;
      if (l && r && r.params[r._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
        l = i >= r._threshold;
      }
      this._compress = l;
    } else {
      l = false;
      a = 0;
    }
    if (t.fin) {
      this._firstFragment = true;
    }
    const u = {
      [h]: i,
      fin: t.fin,
      generateMask: this._generateMask,
      mask: t.mask,
      maskBuffer: this._maskBuffer,
      opcode: a,
      readOnly: o,
      rsv1: l
    };
    if (c(e)) {
      if (this._state !== 0) {
        this.enqueue([this.getBlobData, e, this._compress, u, n]);
      } else {
        this.getBlobData(e, this._compress, u, n);
      }
    } else if (this._state !== 0) {
      this.enqueue([this.dispatch, e, this._compress, u, n]);
    } else {
      this.dispatch(e, this._compress, u, n);
    }
  }
  getBlobData(e, t, n, r) {
    this._bufferedBytes += n[h];
    this._state = 2;
    e.arrayBuffer().then(e => {
      if (this._socket.destroyed) {
        const e = new Error("The socket was closed while the blob was being read");
        process.nextTick(b, this, e, r);
        return;
      }
      this._bufferedBytes -= n[h];
      const i = _(e);
      if (t) {
        this.dispatch(i, t, n, r);
      } else {
        this._state = 0;
        this.sendFrame(y.frame(i, n), r);
        this.dequeue();
      }
    }).catch(e => {
      process.nextTick(w, this, e, r);
    });
  }
  dispatch(e, t, n, r) {
    if (!t) {
      this.sendFrame(y.frame(e, n), r);
      return;
    }
    const i = this._extensions[s.extensionName];
    this._bufferedBytes += n[h];
    this._state = 1;
    i.compress(e, n.fin, (e, t) => {
      if (this._socket.destroyed) {
        b(this, new Error("The socket was closed while data was being compressed"), r);
      } else {
        this._bufferedBytes -= n[h];
        this._state = 0;
        n.readOnly = false;
        this.sendFrame(y.frame(t, n), r);
        this.dequeue();
      }
    });
  }
  dequeue() {
    while (this._state === 0 && this._queue.length) {
      const e = this._queue.shift();
      this._bufferedBytes -= e[3][h];
      Reflect.apply(e[0], this, e.slice(1));
    }
  }
  enqueue(e) {
    this._bufferedBytes += e[3][h];
    this._queue.push(e);
  }
  sendFrame(e, t) {
    if (e.length === 2) {
      this._socket.cork();
      this._socket.write(e[0]);
      this._socket.write(e[1], t);
      this._socket.uncork();
    } else {
      this._socket.write(e[0], t);
    }
  }
}
function b(e, t, n) {
  if (typeof n == "function") {
    n(t);
  }
  for (let n = 0; n < e._queue.length; n++) {
    const r = e._queue[n];
    const i = r[r.length - 1];
    if (typeof i == "function") {
      i(t);
    }
  }
}
function w(e, t, n) {
  b(e, t, n);
  e.onerror(t);
}
module.exports = y;