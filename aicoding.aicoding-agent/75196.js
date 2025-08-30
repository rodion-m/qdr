const r = require("./59796.js");
const i = require("./30977.js");
const s = require("./10305.js");
const {
  kStatusCode: o
} = require("./41872.js");
const a = Buffer[Symbol.species];
const l = Buffer.from([0, 0, 255, 255]);
const c = Symbol("permessage-deflate");
const u = Symbol("total-length");
const d = Symbol("callback");
const _ = Symbol("buffers");
const h = Symbol("error");
let f;
function p(e) {
  this[_].push(e);
  this[u] += e.length;
}
function m(e) {
  this[u] += e.length;
  if (this[c]._maxPayload < 1 || this[u] <= this[c]._maxPayload) {
    this[_].push(e);
  } else {
    this[h] = new RangeError("Max payload size exceeded");
    this[h].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
    this[h][o] = 1009;
    this.removeListener("data", m);
    this.reset();
  }
}
function g(e) {
  this[c]._inflate = null;
  if (this[h]) {
    this[d](this[h]);
  } else {
    e[o] = 1007;
    this[d](e);
  }
}
module.exports = class {
  constructor(e, t, n) {
    this._maxPayload = n | 0;
    this._options = e || {};
    this._threshold = this._options.threshold !== undefined ? this._options.threshold : 1024;
    this._isServer = !!t;
    this._deflate = null;
    this._inflate = null;
    this.params = null;
    if (!f) {
      const e = this._options.concurrencyLimit !== undefined ? this._options.concurrencyLimit : 10;
      f = new s(e);
    }
  }
  static get extensionName() {
    return "permessage-deflate";
  }
  offer() {
    const e = {};
    if (this._options.serverNoContextTakeover) {
      e.server_no_context_takeover = true;
    }
    if (this._options.clientNoContextTakeover) {
      e.client_no_context_takeover = true;
    }
    if (this._options.serverMaxWindowBits) {
      e.server_max_window_bits = this._options.serverMaxWindowBits;
    }
    if (this._options.clientMaxWindowBits) {
      e.client_max_window_bits = this._options.clientMaxWindowBits;
    } else if (this._options.clientMaxWindowBits == null) {
      e.client_max_window_bits = true;
    }
    return e;
  }
  accept(e) {
    e = this.normalizeParams(e);
    this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e);
    return this.params;
  }
  cleanup() {
    if (this._inflate) {
      this._inflate.close();
      this._inflate = null;
    }
    if (this._deflate) {
      const e = this._deflate[d];
      this._deflate.close();
      this._deflate = null;
      if (e) {
        e(new Error("The deflate stream was closed while data was being processed"));
      }
    }
  }
  acceptAsServer(e) {
    const t = this._options;
    const n = e.find(e => (t.serverNoContextTakeover !== false || !e.server_no_context_takeover) && (!e.server_max_window_bits || t.serverMaxWindowBits !== false && (typeof t.serverMaxWindowBits != "number" || !(t.serverMaxWindowBits > e.server_max_window_bits))) && (typeof t.clientMaxWindowBits != "number" || !!e.client_max_window_bits));
    if (!n) {
      throw new Error("None of the extension offers can be accepted");
    }
    if (t.serverNoContextTakeover) {
      n.server_no_context_takeover = true;
    }
    if (t.clientNoContextTakeover) {
      n.client_no_context_takeover = true;
    }
    if (typeof t.serverMaxWindowBits == "number") {
      n.server_max_window_bits = t.serverMaxWindowBits;
    }
    if (typeof t.clientMaxWindowBits == "number") {
      n.client_max_window_bits = t.clientMaxWindowBits;
    } else if (n.client_max_window_bits === true || t.clientMaxWindowBits === false) {
      delete n.client_max_window_bits;
    }
    return n;
  }
  acceptAsClient(e) {
    const t = e[0];
    if (this._options.clientNoContextTakeover === false && t.client_no_context_takeover) {
      throw new Error("Unexpected parameter \"client_no_context_takeover\"");
    }
    if (t.client_max_window_bits) {
      if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits == "number" && t.client_max_window_bits > this._options.clientMaxWindowBits) {
        throw new Error("Unexpected or invalid parameter \"client_max_window_bits\"");
      }
    } else if (typeof this._options.clientMaxWindowBits == "number") {
      t.client_max_window_bits = this._options.clientMaxWindowBits;
    }
    return t;
  }
  normalizeParams(e) {
    e.forEach(e => {
      Object.keys(e).forEach(t => {
        let n = e[t];
        if (n.length > 1) {
          throw new Error(`Parameter "${t}" must have only a single value`);
        }
        n = n[0];
        if (t === "client_max_window_bits") {
          if (n !== true) {
            const e = +n;
            if (!Number.isInteger(e) || e < 8 || e > 15) {
              throw new TypeError(`Invalid value for parameter "${t}": ${n}`);
            }
            n = e;
          } else if (!this._isServer) {
            throw new TypeError(`Invalid value for parameter "${t}": ${n}`);
          }
        } else if (t === "server_max_window_bits") {
          const e = +n;
          if (!Number.isInteger(e) || e < 8 || e > 15) {
            throw new TypeError(`Invalid value for parameter "${t}": ${n}`);
          }
          n = e;
        } else {
          if (t !== "client_no_context_takeover" && t !== "server_no_context_takeover") {
            throw new Error(`Unknown parameter "${t}"`);
          }
          if (n !== true) {
            throw new TypeError(`Invalid value for parameter "${t}": ${n}`);
          }
        }
        e[t] = n;
      });
    });
    return e;
  }
  decompress(e, t, n) {
    f.add(r => {
      this._decompress(e, t, (e, t) => {
        r();
        n(e, t);
      });
    });
  }
  compress(e, t, n) {
    f.add(r => {
      this._compress(e, t, (e, t) => {
        r();
        n(e, t);
      });
    });
  }
  _decompress(e, t, n) {
    const s = this._isServer ? "client" : "server";
    if (!this._inflate) {
      const e = `${s}_max_window_bits`;
      const t = typeof this.params[e] != "number" ? r.Z_DEFAULT_WINDOWBITS : this.params[e];
      this._inflate = r.createInflateRaw({
        ...this._options.zlibInflateOptions,
        windowBits: t
      });
      this._inflate[c] = this;
      this._inflate[u] = 0;
      this._inflate[_] = [];
      this._inflate.on("error", g);
      this._inflate.on("data", m);
    }
    this._inflate[d] = n;
    this._inflate.write(e);
    if (t) {
      this._inflate.write(l);
    }
    this._inflate.flush(() => {
      const e = this._inflate[h];
      if (e) {
        this._inflate.close();
        this._inflate = null;
        n(e);
        return;
      }
      const r = i.concat(this._inflate[_], this._inflate[u]);
      if (this._inflate._readableState.endEmitted) {
        this._inflate.close();
        this._inflate = null;
      } else {
        this._inflate[u] = 0;
        this._inflate[_] = [];
        if (t && this.params[`${s}_no_context_takeover`]) {
          this._inflate.reset();
        }
      }
      n(null, r);
    });
  }
  _compress(e, t, n) {
    const s = this._isServer ? "server" : "client";
    if (!this._deflate) {
      const e = `${s}_max_window_bits`;
      const t = typeof this.params[e] != "number" ? r.Z_DEFAULT_WINDOWBITS : this.params[e];
      this._deflate = r.createDeflateRaw({
        ...this._options.zlibDeflateOptions,
        windowBits: t
      });
      this._deflate[u] = 0;
      this._deflate[_] = [];
      this._deflate.on("data", p);
    }
    this._deflate[d] = n;
    this._deflate.write(e);
    this._deflate.flush(r.Z_SYNC_FLUSH, () => {
      if (!this._deflate) {
        return;
      }
      let e = i.concat(this._deflate[_], this._deflate[u]);
      if (t) {
        e = new a(e.buffer, e.byteOffset, e.length - 4);
      }
      this._deflate[d] = null;
      this._deflate[u] = 0;
      this._deflate[_] = [];
      if (t && this.params[`${s}_no_context_takeover`]) {
        this._deflate.reset();
      }
      n(null, e);
    });
  }
};