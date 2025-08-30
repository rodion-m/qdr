const r = require("./82361.js");
const i = require("./95687.js");
const s = require("./13685.js");
const o = require("./41808.js");
const a = require("./24404.js");
const {
  randomBytes: l,
  createHash: c
} = require("./6113.js");
const {
  Duplex: u,
  Readable: d
} = require("./12781.js");
const {
  URL: _
} = require("./57310.js");
const h = require("./75196.js");
const f = require("./32957.js");
const p = require("./57330.js");
const {
  isBlob: m
} = require("./6746.js");
const {
  BINARY_TYPES: g,
  EMPTY_BUFFER: y,
  GUID: b,
  kForOnEventAttribute: w,
  kListener: T,
  kStatusCode: E,
  kWebSocket: M,
  NOOP: v
} = require("./41872.js");
const {
  EventTarget: {
    addEventListener: S,
    removeEventListener: C
  }
} = require("./10062.js");
const {
  format: L,
  parse: P
} = require("./51503.js");
const {
  toBuffer: O
} = require("./30977.js");
const k = Symbol("kAborted");
const I = [8, 13];
const D = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
const x = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
class A extends r {
  constructor(e, t, n) {
    super();
    this._binaryType = g[0];
    this._closeCode = 1006;
    this._closeFrameReceived = false;
    this._closeFrameSent = false;
    this._closeMessage = y;
    this._closeTimer = null;
    this._errorEmitted = false;
    this._extensions = {};
    this._paused = false;
    this._protocol = "";
    this._readyState = A.CONNECTING;
    this._receiver = null;
    this._sender = null;
    this._socket = null;
    if (e !== null) {
      this._bufferedAmount = 0;
      this._isServer = false;
      this._redirects = 0;
      if (t === undefined) {
        t = [];
      } else if (!Array.isArray(t)) {
        if (typeof t == "object" && t !== null) {
          n = t;
          t = [];
        } else {
          t = [t];
        }
      }
      N(this, e, t, n);
    } else {
      this._autoPong = n.autoPong;
      this._isServer = true;
    }
  }
  get binaryType() {
    return this._binaryType;
  }
  set binaryType(e) {
    if (g.includes(e)) {
      this._binaryType = e;
      if (this._receiver) {
        this._receiver._binaryType = e;
      }
    }
  }
  get bufferedAmount() {
    if (this._socket) {
      return this._socket._writableState.length + this._sender._bufferedBytes;
    } else {
      return this._bufferedAmount;
    }
  }
  get extensions() {
    return Object.keys(this._extensions).join();
  }
  get isPaused() {
    return this._paused;
  }
  get onclose() {
    return null;
  }
  get onerror() {
    return null;
  }
  get onopen() {
    return null;
  }
  get onmessage() {
    return null;
  }
  get protocol() {
    return this._protocol;
  }
  get readyState() {
    return this._readyState;
  }
  get url() {
    return this._url;
  }
  setSocket(e, t, n) {
    const r = new f({
      allowSynchronousEvents: n.allowSynchronousEvents,
      binaryType: this.binaryType,
      extensions: this._extensions,
      isServer: this._isServer,
      maxPayload: n.maxPayload,
      skipUTF8Validation: n.skipUTF8Validation
    });
    const i = new p(e, this._extensions, n.generateMask);
    this._receiver = r;
    this._sender = i;
    this._socket = e;
    r[M] = this;
    i[M] = this;
    e[M] = this;
    r.on("conclude", H);
    r.on("drain", W);
    r.on("error", U);
    r.on("message", $);
    r.on("ping", V);
    r.on("pong", q);
    i.onerror = K;
    if (e.setTimeout) {
      e.setTimeout(0);
    }
    if (e.setNoDelay) {
      e.setNoDelay();
    }
    if (t.length > 0) {
      e.unshift(t);
    }
    e.on("close", Q);
    e.on("data", X);
    e.on("end", Z);
    e.on("error", ee);
    this._readyState = A.OPEN;
    this.emit("open");
  }
  emitClose() {
    if (!this._socket) {
      this._readyState = A.CLOSED;
      this.emit("close", this._closeCode, this._closeMessage);
      return;
    }
    if (this._extensions[h.extensionName]) {
      this._extensions[h.extensionName].cleanup();
    }
    this._receiver.removeAllListeners();
    this._readyState = A.CLOSED;
    this.emit("close", this._closeCode, this._closeMessage);
  }
  close(e, t) {
    if (this.readyState !== A.CLOSED) {
      if (this.readyState === A.CONNECTING) {
        const e = "WebSocket was closed before the connection was established";
        G(this, this._req, e);
        return;
      }
      if (this.readyState !== A.CLOSING) {
        this._readyState = A.CLOSING;
        this._sender.close(e, t, !this._isServer, e => {
          if (!e) {
            this._closeFrameSent = true;
            if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
              this._socket.end();
            }
          }
        });
        J(this);
      } else if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
        this._socket.end();
      }
    }
  }
  pause() {
    if (this.readyState !== A.CONNECTING && this.readyState !== A.CLOSED) {
      this._paused = true;
      this._socket.pause();
    }
  }
  ping(e, t, n) {
    if (this.readyState === A.CONNECTING) {
      throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
    }
    if (typeof e == "function") {
      n = e;
      e = t = undefined;
    } else if (typeof t == "function") {
      n = t;
      t = undefined;
    }
    if (typeof e == "number") {
      e = e.toString();
    }
    if (this.readyState === A.OPEN) {
      if (t === undefined) {
        t = !this._isServer;
      }
      this._sender.ping(e || y, t, n);
    } else {
      F(this, e, n);
    }
  }
  pong(e, t, n) {
    if (this.readyState === A.CONNECTING) {
      throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
    }
    if (typeof e == "function") {
      n = e;
      e = t = undefined;
    } else if (typeof t == "function") {
      n = t;
      t = undefined;
    }
    if (typeof e == "number") {
      e = e.toString();
    }
    if (this.readyState === A.OPEN) {
      if (t === undefined) {
        t = !this._isServer;
      }
      this._sender.pong(e || y, t, n);
    } else {
      F(this, e, n);
    }
  }
  resume() {
    if (this.readyState !== A.CONNECTING && this.readyState !== A.CLOSED) {
      this._paused = false;
      if (!this._receiver._writableState.needDrain) {
        this._socket.resume();
      }
    }
  }
  send(e, t, n) {
    if (this.readyState === A.CONNECTING) {
      throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
    }
    if (typeof t == "function") {
      n = t;
      t = {};
    }
    if (typeof e == "number") {
      e = e.toString();
    }
    if (this.readyState !== A.OPEN) {
      F(this, e, n);
      return;
    }
    const r = {
      binary: typeof e != "string",
      mask: !this._isServer,
      compress: true,
      fin: true,
      ...t
    };
    if (!this._extensions[h.extensionName]) {
      r.compress = false;
    }
    this._sender.send(e || y, r, n);
  }
  terminate() {
    if (this.readyState !== A.CLOSED) {
      if (this.readyState === A.CONNECTING) {
        const e = "WebSocket was closed before the connection was established";
        G(this, this._req, e);
        return;
      }
      if (this._socket) {
        this._readyState = A.CLOSING;
        this._socket.destroy();
      }
    }
  }
}
function N(e, t, n, r) {
  const o = {
    allowSynchronousEvents: true,
    autoPong: true,
    protocolVersion: I[1],
    maxPayload: 104857600,
    skipUTF8Validation: false,
    perMessageDeflate: true,
    followRedirects: false,
    maxRedirects: 10,
    ...r,
    socketPath: undefined,
    hostname: undefined,
    protocol: undefined,
    timeout: undefined,
    method: "GET",
    host: undefined,
    path: undefined,
    port: undefined
  };
  e._autoPong = o.autoPong;
  if (!I.includes(o.protocolVersion)) {
    throw new RangeError(`Unsupported protocol version: ${o.protocolVersion} (supported versions: ${I.join(", ")})`);
  }
  let a;
  if (t instanceof _) {
    a = t;
  } else {
    try {
      a = new _(t);
    } catch (e) {
      throw new SyntaxError(`Invalid URL: ${t}`);
    }
  }
  if (a.protocol === "http:") {
    a.protocol = "ws:";
  } else if (a.protocol === "https:") {
    a.protocol = "wss:";
  }
  e._url = a.href;
  const u = a.protocol === "wss:";
  const d = a.protocol === "ws+unix:";
  let f;
  if (a.protocol === "ws:" || u || d) {
    if (d && !a.pathname) {
      f = "The URL's pathname is empty";
    } else if (a.hash) {
      f = "The URL contains a fragment identifier";
    }
  } else {
    f = "The URL's protocol must be one of \"ws:\", \"wss:\", \"http:\", \"https:\", or \"ws+unix:\"";
  }
  if (f) {
    const t = new SyntaxError(f);
    if (e._redirects === 0) {
      throw t;
    }
    R(e, t);
    return;
  }
  const p = u ? 443 : 80;
  const m = l(16).toString("base64");
  const g = u ? i.request : s.request;
  const y = new Set();
  let w;
  let T;
  o.createConnection = o.createConnection || (u ? j : Y);
  o.defaultPort = o.defaultPort || p;
  o.port = a.port || p;
  o.host = a.hostname.startsWith("[") ? a.hostname.slice(1, -1) : a.hostname;
  o.headers = {
    ...o.headers,
    "Sec-WebSocket-Version": o.protocolVersion,
    "Sec-WebSocket-Key": m,
    Connection: "Upgrade",
    Upgrade: "websocket"
  };
  o.path = a.pathname + a.search;
  o.timeout = o.handshakeTimeout;
  if (o.perMessageDeflate) {
    w = new h(o.perMessageDeflate !== true ? o.perMessageDeflate : {}, false, o.maxPayload);
    o.headers["Sec-WebSocket-Extensions"] = L({
      [h.extensionName]: w.offer()
    });
  }
  if (n.length) {
    for (const e of n) {
      if (typeof e != "string" || !x.test(e) || y.has(e)) {
        throw new SyntaxError("An invalid or duplicated subprotocol was specified");
      }
      y.add(e);
    }
    o.headers["Sec-WebSocket-Protocol"] = n.join(",");
  }
  if (o.origin) {
    if (o.protocolVersion < 13) {
      o.headers["Sec-WebSocket-Origin"] = o.origin;
    } else {
      o.headers.Origin = o.origin;
    }
  }
  if (a.username || a.password) {
    o.auth = `${a.username}:${a.password}`;
  }
  if (d) {
    const e = o.path.split(":");
    o.socketPath = e[0];
    o.path = e[1];
  }
  if (o.followRedirects) {
    if (e._redirects === 0) {
      e._originalIpc = d;
      e._originalSecure = u;
      e._originalHostOrSocketPath = d ? o.socketPath : a.host;
      const t = r && r.headers;
      r = {
        ...r,
        headers: {}
      };
      if (t) {
        for (const [e, n] of Object.entries(t)) {
          r.headers[e.toLowerCase()] = n;
        }
      }
    } else if (e.listenerCount("redirect") === 0) {
      const t = d ? !!e._originalIpc && o.socketPath === e._originalHostOrSocketPath : !e._originalIpc && a.host === e._originalHostOrSocketPath;
      if (!t || e._originalSecure && !u) {
        delete o.headers.authorization;
        delete o.headers.cookie;
        if (!t) {
          delete o.headers.host;
        }
        o.auth = undefined;
      }
    }
    if (o.auth && !r.headers.authorization) {
      r.headers.authorization = "Basic " + Buffer.from(o.auth).toString("base64");
    }
    T = e._req = g(o);
    if (e._redirects) {
      e.emit("redirect", e.url, T);
    }
  } else {
    T = e._req = g(o);
  }
  if (o.timeout) {
    T.on("timeout", () => {
      G(e, T, "Opening handshake has timed out");
    });
  }
  T.on("error", t => {
    if (T !== null && !T[k]) {
      T = e._req = null;
      R(e, t);
    }
  });
  T.on("response", i => {
    const s = i.headers.location;
    const a = i.statusCode;
    if (s && o.followRedirects && a >= 300 && a < 400) {
      if (++e._redirects > o.maxRedirects) {
        G(e, T, "Maximum redirects exceeded");
        return;
      }
      let i;
      T.abort();
      try {
        i = new _(s, t);
      } catch (t) {
        const n = new SyntaxError(`Invalid URL: ${s}`);
        R(e, n);
        return;
      }
      N(e, i, n, r);
    } else if (!e.emit("unexpected-response", T, i)) {
      G(e, T, `Unexpected server response: ${i.statusCode}`);
    }
  });
  T.on("upgrade", (t, n, r) => {
    e.emit("upgrade", t);
    if (e.readyState !== A.CONNECTING) {
      return;
    }
    T = e._req = null;
    const i = t.headers.upgrade;
    if (i === undefined || i.toLowerCase() !== "websocket") {
      G(e, n, "Invalid Upgrade header");
      return;
    }
    const s = c("sha1").update(m + b).digest("base64");
    if (t.headers["sec-websocket-accept"] !== s) {
      G(e, n, "Invalid Sec-WebSocket-Accept header");
      return;
    }
    const a = t.headers["sec-websocket-protocol"];
    let l;
    if (a !== undefined) {
      if (y.size) {
        if (!y.has(a)) {
          l = "Server sent an invalid subprotocol";
        }
      } else {
        l = "Server sent a subprotocol but none was requested";
      }
    } else if (y.size) {
      l = "Server sent no subprotocol";
    }
    if (l) {
      G(e, n, l);
      return;
    }
    if (a) {
      e._protocol = a;
    }
    const u = t.headers["sec-websocket-extensions"];
    if (u !== undefined) {
      if (!w) {
        G(e, n, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
        return;
      }
      let t;
      try {
        t = P(u);
      } catch (t) {
        G(e, n, "Invalid Sec-WebSocket-Extensions header");
        return;
      }
      const r = Object.keys(t);
      if (r.length !== 1 || r[0] !== h.extensionName) {
        G(e, n, "Server indicated an extension that was not requested");
        return;
      }
      try {
        w.accept(t[h.extensionName]);
      } catch (t) {
        G(e, n, "Invalid Sec-WebSocket-Extensions header");
        return;
      }
      e._extensions[h.extensionName] = w;
    }
    e.setSocket(n, r, {
      allowSynchronousEvents: o.allowSynchronousEvents,
      generateMask: o.generateMask,
      maxPayload: o.maxPayload,
      skipUTF8Validation: o.skipUTF8Validation
    });
  });
  if (o.finishRequest) {
    o.finishRequest(T, e);
  } else {
    T.end();
  }
}
function R(e, t) {
  e._readyState = A.CLOSING;
  e._errorEmitted = true;
  e.emit("error", t);
  e.emitClose();
}
function Y(e) {
  e.path = e.socketPath;
  return o.connect(e);
}
function j(e) {
  e.path = undefined;
  if (!e.servername && e.servername !== "") {
    e.servername = o.isIP(e.host) ? "" : e.host;
  }
  return a.connect(e);
}
function G(e, t, n) {
  e._readyState = A.CLOSING;
  const r = new Error(n);
  Error.captureStackTrace(r, G);
  if (t.setHeader) {
    t[k] = true;
    t.abort();
    if (t.socket && !t.socket.destroyed) {
      t.socket.destroy();
    }
    process.nextTick(R, e, r);
  } else {
    t.destroy(r);
    t.once("error", e.emit.bind(e, "error"));
    t.once("close", e.emitClose.bind(e));
  }
}
function F(e, t, n) {
  if (t) {
    const n = m(t) ? t.size : O(t).length;
    if (e._socket) {
      e._sender._bufferedBytes += n;
    } else {
      e._bufferedAmount += n;
    }
  }
  if (n) {
    const t = new Error(`WebSocket is not open: readyState ${e.readyState} (${D[e.readyState]})`);
    process.nextTick(n, t);
  }
}
function H(e, t) {
  const n = this[M];
  n._closeFrameReceived = true;
  n._closeMessage = t;
  n._closeCode = e;
  if (n._socket[M] !== undefined) {
    n._socket.removeListener("data", X);
    process.nextTick(z, n._socket);
    if (e === 1005) {
      n.close();
    } else {
      n.close(e, t);
    }
  }
}
function W() {
  const e = this[M];
  if (!e.isPaused) {
    e._socket.resume();
  }
}
function U(e) {
  const t = this[M];
  if (t._socket[M] !== undefined) {
    t._socket.removeListener("data", X);
    process.nextTick(z, t._socket);
    t.close(e[E]);
  }
  if (!t._errorEmitted) {
    t._errorEmitted = true;
    t.emit("error", e);
  }
}
function B() {
  this[M].emitClose();
}
function $(e, t) {
  this[M].emit("message", e, t);
}
function V(e) {
  const t = this[M];
  if (t._autoPong) {
    t.pong(e, !this._isServer, v);
  }
  t.emit("ping", e);
}
function q(e) {
  this[M].emit("pong", e);
}
function z(e) {
  e.resume();
}
function K(e) {
  const t = this[M];
  if (t.readyState !== A.CLOSED) {
    if (t.readyState === A.OPEN) {
      t._readyState = A.CLOSING;
      J(t);
    }
    this._socket.end();
    if (!t._errorEmitted) {
      t._errorEmitted = true;
      t.emit("error", e);
    }
  }
}
function J(e) {
  e._closeTimer = setTimeout(e._socket.destroy.bind(e._socket), 30000);
}
function Q() {
  const e = this[M];
  let t;
  this.removeListener("close", Q);
  this.removeListener("data", X);
  this.removeListener("end", Z);
  e._readyState = A.CLOSING;
  if (!this._readableState.endEmitted && !e._closeFrameReceived && !e._receiver._writableState.errorEmitted && (t = e._socket.read()) !== null) {
    e._receiver.write(t);
  }
  e._receiver.end();
  this[M] = undefined;
  clearTimeout(e._closeTimer);
  if (e._receiver._writableState.finished || e._receiver._writableState.errorEmitted) {
    e.emitClose();
  } else {
    e._receiver.on("error", B);
    e._receiver.on("finish", B);
  }
}
function X(e) {
  if (!this[M]._receiver.write(e)) {
    this.pause();
  }
}
function Z() {
  const e = this[M];
  e._readyState = A.CLOSING;
  e._receiver.end();
  this.end();
}
function ee() {
  const e = this[M];
  this.removeListener("error", ee);
  this.on("error", v);
  if (e) {
    e._readyState = A.CLOSING;
    this.destroy();
  }
}
Object.defineProperty(A, "CONNECTING", {
  enumerable: true,
  value: D.indexOf("CONNECTING")
});
Object.defineProperty(A.prototype, "CONNECTING", {
  enumerable: true,
  value: D.indexOf("CONNECTING")
});
Object.defineProperty(A, "OPEN", {
  enumerable: true,
  value: D.indexOf("OPEN")
});
Object.defineProperty(A.prototype, "OPEN", {
  enumerable: true,
  value: D.indexOf("OPEN")
});
Object.defineProperty(A, "CLOSING", {
  enumerable: true,
  value: D.indexOf("CLOSING")
});
Object.defineProperty(A.prototype, "CLOSING", {
  enumerable: true,
  value: D.indexOf("CLOSING")
});
Object.defineProperty(A, "CLOSED", {
  enumerable: true,
  value: D.indexOf("CLOSED")
});
Object.defineProperty(A.prototype, "CLOSED", {
  enumerable: true,
  value: D.indexOf("CLOSED")
});
["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(e => {
  Object.defineProperty(A.prototype, e, {
    enumerable: true
  });
});
["open", "error", "close", "message"].forEach(e => {
  Object.defineProperty(A.prototype, `on${e}`, {
    enumerable: true,
    get() {
      for (const t of this.listeners(e)) {
        if (t[w]) {
          return t[T];
        }
      }
      return null;
    },
    set(t) {
      for (const t of this.listeners(e)) {
        if (t[w]) {
          this.removeListener(e, t);
          break;
        }
      }
      if (typeof t == "function") {
        this.addEventListener(e, t, {
          [w]: true
        });
      }
    }
  });
});
A.prototype.addEventListener = S;
A.prototype.removeEventListener = C;
module.exports = A;