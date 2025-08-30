const {
  Writable: r
} = require("./12781.js");
const i = require("./75196.js");
const {
  BINARY_TYPES: s,
  EMPTY_BUFFER: o,
  kStatusCode: a,
  kWebSocket: l
} = require("./41872.js");
const {
  concat: c,
  toArrayBuffer: u,
  unmask: d
} = require("./30977.js");
const {
  isValidStatusCode: _,
  isValidUTF8: h
} = require("./6746.js");
const f = Buffer[Symbol.species];
module.exports = class extends r {
  constructor(e = {}) {
    super();
    this._allowSynchronousEvents = e.allowSynchronousEvents === undefined || e.allowSynchronousEvents;
    this._binaryType = e.binaryType || s[0];
    this._extensions = e.extensions || {};
    this._isServer = !!e.isServer;
    this._maxPayload = e.maxPayload | 0;
    this._skipUTF8Validation = !!e.skipUTF8Validation;
    this[l] = undefined;
    this._bufferedBytes = 0;
    this._buffers = [];
    this._compressed = false;
    this._payloadLength = 0;
    this._mask = undefined;
    this._fragmented = 0;
    this._masked = false;
    this._fin = false;
    this._opcode = 0;
    this._totalPayloadLength = 0;
    this._messageLength = 0;
    this._fragments = [];
    this._errored = false;
    this._loop = false;
    this._state = 0;
  }
  _write(e, t, n) {
    if (this._opcode === 8 && this._state == 0) {
      return n();
    }
    this._bufferedBytes += e.length;
    this._buffers.push(e);
    this.startLoop(n);
  }
  consume(e) {
    this._bufferedBytes -= e;
    if (e === this._buffers[0].length) {
      return this._buffers.shift();
    }
    if (e < this._buffers[0].length) {
      const t = this._buffers[0];
      this._buffers[0] = new f(t.buffer, t.byteOffset + e, t.length - e);
      return new f(t.buffer, t.byteOffset, e);
    }
    const t = Buffer.allocUnsafe(e);
    do {
      const n = this._buffers[0];
      const r = t.length - e;
      if (e >= n.length) {
        t.set(this._buffers.shift(), r);
      } else {
        t.set(new Uint8Array(n.buffer, n.byteOffset, e), r);
        this._buffers[0] = new f(n.buffer, n.byteOffset + e, n.length - e);
      }
      e -= n.length;
    } while (e > 0);
    return t;
  }
  startLoop(e) {
    this._loop = true;
    do {
      switch (this._state) {
        case 0:
          this.getInfo(e);
          break;
        case 1:
          this.getPayloadLength16(e);
          break;
        case 2:
          this.getPayloadLength64(e);
          break;
        case 3:
          this.getMask();
          break;
        case 4:
          this.getData(e);
          break;
        case 5:
        case 6:
          this._loop = false;
          return;
      }
    } while (this._loop);
    if (!this._errored) {
      e();
    }
  }
  getInfo(e) {
    if (this._bufferedBytes < 2) {
      this._loop = false;
      return;
    }
    const t = this.consume(2);
    if (t[0] & 48) {
      e(this.createError(RangeError, "RSV2 and RSV3 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_2_3"));
      return;
    }
    const n = !(~t[0] & 64);
    if (!n || this._extensions[i.extensionName]) {
      this._fin = !(~t[0] & 128);
      this._opcode = t[0] & 15;
      this._payloadLength = t[1] & 127;
      if (this._opcode === 0) {
        if (n) {
          e(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
          return;
        }
        if (!this._fragmented) {
          e(this.createError(RangeError, "invalid opcode 0", true, 1002, "WS_ERR_INVALID_OPCODE"));
          return;
        }
        this._opcode = this._fragmented;
      } else if (this._opcode === 1 || this._opcode === 2) {
        if (this._fragmented) {
          e(this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE"));
          return;
        }
        this._compressed = n;
      } else {
        if (!(this._opcode > 7) || !(this._opcode < 11)) {
          e(this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE"));
          return;
        }
        if (!this._fin) {
          e(this.createError(RangeError, "FIN must be set", true, 1002, "WS_ERR_EXPECTED_FIN"));
          return;
        }
        if (n) {
          e(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
          return;
        }
        if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
          e(this.createError(RangeError, `invalid payload length ${this._payloadLength}`, true, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"));
          return;
        }
      }
      if (!this._fin && !this._fragmented) {
        this._fragmented = this._opcode;
      }
      this._masked = !(~t[1] & 128);
      if (this._isServer) {
        if (!this._masked) {
          e(this.createError(RangeError, "MASK must be set", true, 1002, "WS_ERR_EXPECTED_MASK"));
          return;
        }
      } else if (this._masked) {
        e(this.createError(RangeError, "MASK must be clear", true, 1002, "WS_ERR_UNEXPECTED_MASK"));
        return;
      }
      if (this._payloadLength === 126) {
        this._state = 1;
      } else if (this._payloadLength === 127) {
        this._state = 2;
      } else {
        this.haveLength(e);
      }
    } else {
      e(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
    }
  }
  getPayloadLength16(e) {
    if (this._bufferedBytes < 2) {
      this._loop = false;
    } else {
      this._payloadLength = this.consume(2).readUInt16BE(0);
      this.haveLength(e);
    }
  }
  getPayloadLength64(e) {
    if (this._bufferedBytes < 8) {
      this._loop = false;
      return;
    }
    const t = this.consume(8);
    const n = t.readUInt32BE(0);
    if (n > Math.pow(2, 21) - 1) {
      e(this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", false, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"));
    } else {
      this._payloadLength = n * Math.pow(2, 32) + t.readUInt32BE(4);
      this.haveLength(e);
    }
  }
  haveLength(e) {
    if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
      e(this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
    } else if (this._masked) {
      this._state = 3;
    } else {
      this._state = 4;
    }
  }
  getMask() {
    if (this._bufferedBytes < 4) {
      this._loop = false;
    } else {
      this._mask = this.consume(4);
      this._state = 4;
    }
  }
  getData(e) {
    let t = o;
    if (this._payloadLength) {
      if (this._bufferedBytes < this._payloadLength) {
        this._loop = false;
        return;
      }
      t = this.consume(this._payloadLength);
      if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
        d(t, this._mask);
      }
    }
    if (this._opcode > 7) {
      this.controlMessage(t, e);
    } else {
      if (this._compressed) {
        this._state = 5;
        this.decompress(t, e);
        return;
      }
      if (t.length) {
        this._messageLength = this._totalPayloadLength;
        this._fragments.push(t);
      }
      this.dataMessage(e);
    }
  }
  decompress(e, t) {
    this._extensions[i.extensionName].decompress(e, this._fin, (e, n) => {
      if (e) {
        return t(e);
      }
      if (n.length) {
        this._messageLength += n.length;
        if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
          const e = this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
          t(e);
          return;
        }
        this._fragments.push(n);
      }
      this.dataMessage(t);
      if (this._state === 0) {
        this.startLoop(t);
      }
    });
  }
  dataMessage(e) {
    if (!this._fin) {
      this._state = 0;
      return;
    }
    const t = this._messageLength;
    const n = this._fragments;
    this._totalPayloadLength = 0;
    this._messageLength = 0;
    this._fragmented = 0;
    this._fragments = [];
    if (this._opcode === 2) {
      let r;
      r = this._binaryType === "nodebuffer" ? c(n, t) : this._binaryType === "arraybuffer" ? u(c(n, t)) : this._binaryType === "blob" ? new Blob(n) : n;
      if (this._allowSynchronousEvents) {
        this.emit("message", r, true);
        this._state = 0;
      } else {
        this._state = 6;
        setImmediate(() => {
          this.emit("message", r, true);
          this._state = 0;
          this.startLoop(e);
        });
      }
    } else {
      const r = c(n, t);
      if (!this._skipUTF8Validation && !h(r)) {
        const t = this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8");
        e(t);
        return;
      }
      if (this._state === 5 || this._allowSynchronousEvents) {
        this.emit("message", r, false);
        this._state = 0;
      } else {
        this._state = 6;
        setImmediate(() => {
          this.emit("message", r, false);
          this._state = 0;
          this.startLoop(e);
        });
      }
    }
  }
  controlMessage(e, t) {
    if (this._opcode !== 8) {
      if (this._allowSynchronousEvents) {
        this.emit(this._opcode === 9 ? "ping" : "pong", e);
        this._state = 0;
      } else {
        this._state = 6;
        setImmediate(() => {
          this.emit(this._opcode === 9 ? "ping" : "pong", e);
          this._state = 0;
          this.startLoop(t);
        });
      }
    } else {
      if (e.length === 0) {
        this._loop = false;
        this.emit("conclude", 1005, o);
        this.end();
      } else {
        const n = e.readUInt16BE(0);
        if (!_(n)) {
          const e = this.createError(RangeError, `invalid status code ${n}`, true, 1002, "WS_ERR_INVALID_CLOSE_CODE");
          t(e);
          return;
        }
        const r = new f(e.buffer, e.byteOffset + 2, e.length - 2);
        if (!this._skipUTF8Validation && !h(r)) {
          const e = this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8");
          t(e);
          return;
        }
        this._loop = false;
        this.emit("conclude", n, r);
        this.end();
      }
      this._state = 0;
    }
  }
  createError(e, t, n, r, i) {
    this._loop = false;
    this._errored = true;
    const s = new e(n ? `Invalid WebSocket frame: ${t}` : t);
    Error.captureStackTrace(s, this.createError);
    s.code = i;
    s[a] = r;
    return s;
  }
};