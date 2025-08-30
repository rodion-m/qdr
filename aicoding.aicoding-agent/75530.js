Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AbstractMessageBuffer = undefined;
exports.AbstractMessageBuffer = class {
  constructor(e = "utf-8") {
    this._encoding = e;
    this._chunks = [];
    this._totalLength = 0;
  }
  get encoding() {
    return this._encoding;
  }
  append(e) {
    const t = typeof e == "string" ? this.fromString(e, this._encoding) : e;
    this._chunks.push(t);
    this._totalLength += t.byteLength;
  }
  tryReadHeaders(e = false) {
    if (this._chunks.length === 0) {
      return;
    }
    let t = 0;
    let n = 0;
    let r = 0;
    let i = 0;
    e: while (n < this._chunks.length) {
      const e = this._chunks[n];
      for (r = 0; r < e.length;) {
        switch (e[r]) {
          case 13:
            switch (t) {
              case 0:
                t = 1;
                break;
              case 2:
                t = 3;
                break;
              default:
                t = 0;
            }
            break;
          case 10:
            switch (t) {
              case 1:
                t = 2;
                break;
              case 3:
                t = 4;
                r++;
                break e;
              default:
                t = 0;
            }
            break;
          default:
            t = 0;
        }
        r++;
      }
      i += e.byteLength;
      n++;
    }
    if (t !== 4) {
      return;
    }
    const s = this._read(i + r);
    const o = new Map();
    const a = this.toString(s, "ascii").split("\r\n");
    if (a.length < 2) {
      return o;
    }
    for (let t = 0; t < a.length - 2; t++) {
      const n = a[t];
      const r = n.indexOf(":");
      if (r === -1) {
        throw new Error(`Message header must separate key and value using ':'\n${n}`);
      }
      const i = n.substr(0, r);
      const s = n.substr(r + 1).trim();
      o.set(e ? i.toLowerCase() : i, s);
    }
    return o;
  }
  tryReadBody(e) {
    if (!(this._totalLength < e)) {
      return this._read(e);
    }
  }
  get numberOfBytes() {
    return this._totalLength;
  }
  _read(e) {
    if (e === 0) {
      return this.emptyBuffer();
    }
    if (e > this._totalLength) {
      throw new Error("Cannot read so many bytes!");
    }
    if (this._chunks[0].byteLength === e) {
      const t = this._chunks[0];
      this._chunks.shift();
      this._totalLength -= e;
      return this.asNative(t);
    }
    if (this._chunks[0].byteLength > e) {
      const t = this._chunks[0];
      const n = this.asNative(t, e);
      this._chunks[0] = t.slice(e);
      this._totalLength -= e;
      return n;
    }
    const t = this.allocNative(e);
    let n = 0;
    while (e > 0) {
      const r = this._chunks[0];
      if (r.byteLength > e) {
        const i = r.slice(0, e);
        t.set(i, n);
        n += e;
        this._chunks[0] = r.slice(e);
        this._totalLength -= e;
        e -= e;
      } else {
        t.set(r, n);
        n += r.byteLength;
        this._chunks.shift();
        this._totalLength -= r.byteLength;
        e -= r.byteLength;
      }
    }
    return t;
  }
};