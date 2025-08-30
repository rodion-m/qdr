const r = require("./82361.js");
const i = require("./13685.js");
const {
  Duplex: s
} = require("./12781.js");
const {
  createHash: o
} = require("./6113.js");
const a = require("./51503.js");
const l = require("./75196.js");
const c = require("./10640.js");
const u = require("./88762.js");
const {
  GUID: d,
  kWebSocket: _
} = require("./41872.js");
const h = /^[+/0-9A-Za-z]{22}==$/;
function f(e) {
  e._state = 2;
  e.emit("close");
}
function p() {
  this.destroy();
}
function m(e, t, n, r) {
  n = n || i.STATUS_CODES[t];
  r = {
    Connection: "close",
    "Content-Type": "text/html",
    "Content-Length": Buffer.byteLength(n),
    ...r
  };
  e.once("finish", e.destroy);
  e.end(`HTTP/1.1 ${t} ${i.STATUS_CODES[t]}\r\n${Object.keys(r).map(e => `${e}: ${r[e]}`).join("\r\n")}\r
\r
${n}`);
}
function g(e, t, n, r, i, s) {
  if (e.listenerCount("wsClientError")) {
    const r = new Error(i);
    Error.captureStackTrace(r, g);
    e.emit("wsClientError", r, n, t);
  } else {
    m(n, r, i, s);
  }
}
module.exports = class extends r {
  constructor(e, t) {
    super();
    if ((e = {
      allowSynchronousEvents: true,
      autoPong: true,
      maxPayload: 104857600,
      skipUTF8Validation: false,
      perMessageDeflate: false,
      handleProtocols: null,
      clientTracking: true,
      verifyClient: null,
      noServer: false,
      backlog: null,
      server: null,
      host: null,
      path: null,
      port: null,
      WebSocket: u,
      ...e
    }).port == null && !e.server && !e.noServer || e.port != null && (e.server || e.noServer) || e.server && e.noServer) {
      throw new TypeError("One and only one of the \"port\", \"server\", or \"noServer\" options must be specified");
    }
    if (e.port != null) {
      this._server = i.createServer((e, t) => {
        const n = i.STATUS_CODES[426];
        t.writeHead(426, {
          "Content-Length": n.length,
          "Content-Type": "text/plain"
        });
        t.end(n);
      });
      this._server.listen(e.port, e.host, e.backlog, t);
    } else if (e.server) {
      this._server = e.server;
    }
    if (this._server) {
      const e = this.emit.bind(this, "connection");
      this._removeListeners = function (e, t) {
        for (const n of Object.keys(t)) {
          e.on(n, t[n]);
        }
        return function () {
          for (const n of Object.keys(t)) {
            e.removeListener(n, t[n]);
          }
        };
      }(this._server, {
        listening: this.emit.bind(this, "listening"),
        error: this.emit.bind(this, "error"),
        upgrade: (t, n, r) => {
          this.handleUpgrade(t, n, r, e);
        }
      });
    }
    if (e.perMessageDeflate === true) {
      e.perMessageDeflate = {};
    }
    if (e.clientTracking) {
      this.clients = new Set();
      this._shouldEmitClose = false;
    }
    this.options = e;
    this._state = 0;
  }
  address() {
    if (this.options.noServer) {
      throw new Error("The server is operating in \"noServer\" mode");
    }
    if (this._server) {
      return this._server.address();
    } else {
      return null;
    }
  }
  close(e) {
    if (this._state === 2) {
      if (e) {
        this.once("close", () => {
          e(new Error("The server is not running"));
        });
      }
      process.nextTick(f, this);
      return;
    }
    if (e) {
      this.once("close", e);
    }
    if (this._state !== 1) {
      this._state = 1;
      if (this.options.noServer || this.options.server) {
        if (this._server) {
          this._removeListeners();
          this._removeListeners = this._server = null;
        }
        if (this.clients && this.clients.size) {
          this._shouldEmitClose = true;
        } else {
          process.nextTick(f, this);
        }
      } else {
        const e = this._server;
        this._removeListeners();
        this._removeListeners = this._server = null;
        e.close(() => {
          f(this);
        });
      }
    }
  }
  shouldHandle(e) {
    if (this.options.path) {
      const t = e.url.indexOf("?");
      if ((t !== -1 ? e.url.slice(0, t) : e.url) !== this.options.path) {
        return false;
      }
    }
    return true;
  }
  handleUpgrade(e, t, n, r) {
    t.on("error", p);
    const i = e.headers["sec-websocket-key"];
    const s = e.headers.upgrade;
    const o = +e.headers["sec-websocket-version"];
    if (e.method !== "GET") {
      g(this, e, t, 405, "Invalid HTTP method");
      return;
    }
    if (s === undefined || s.toLowerCase() !== "websocket") {
      g(this, e, t, 400, "Invalid Upgrade header");
      return;
    }
    if (i === undefined || !h.test(i)) {
      g(this, e, t, 400, "Missing or invalid Sec-WebSocket-Key header");
      return;
    }
    if (o !== 13 && o !== 8) {
      g(this, e, t, 400, "Missing or invalid Sec-WebSocket-Version header", {
        "Sec-WebSocket-Version": "13, 8"
      });
      return;
    }
    if (!this.shouldHandle(e)) {
      m(t, 400);
      return;
    }
    const u = e.headers["sec-websocket-protocol"];
    let d = new Set();
    if (u !== undefined) {
      try {
        d = c.parse(u);
      } catch (n) {
        g(this, e, t, 400, "Invalid Sec-WebSocket-Protocol header");
        return;
      }
    }
    const _ = e.headers["sec-websocket-extensions"];
    const f = {};
    if (this.options.perMessageDeflate && _ !== undefined) {
      const n = new l(this.options.perMessageDeflate, true, this.options.maxPayload);
      try {
        const e = a.parse(_);
        if (e[l.extensionName]) {
          n.accept(e[l.extensionName]);
          f[l.extensionName] = n;
        }
      } catch (n) {
        g(this, e, t, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
        return;
      }
    }
    if (this.options.verifyClient) {
      const s = {
        origin: e.headers[o === 8 ? "sec-websocket-origin" : "origin"],
        secure: !!e.socket.authorized || !!e.socket.encrypted,
        req: e
      };
      if (this.options.verifyClient.length === 2) {
        this.options.verifyClient(s, (s, o, a, l) => {
          if (!s) {
            return m(t, o || 401, a, l);
          }
          this.completeUpgrade(f, i, d, e, t, n, r);
        });
        return;
      }
      if (!this.options.verifyClient(s)) {
        return m(t, 401);
      }
    }
    this.completeUpgrade(f, i, d, e, t, n, r);
  }
  completeUpgrade(e, t, n, r, i, s, c) {
    if (!i.readable || !i.writable) {
      return i.destroy();
    }
    if (i[_]) {
      throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
    }
    if (this._state > 0) {
      return m(i, 503);
    }
    const u = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${o("sha1").update(t + d).digest("base64")}`];
    const h = new this.options.WebSocket(null, undefined, this.options);
    if (n.size) {
      const e = this.options.handleProtocols ? this.options.handleProtocols(n, r) : n.values().next().value;
      if (e) {
        u.push(`Sec-WebSocket-Protocol: ${e}`);
        h._protocol = e;
      }
    }
    if (e[l.extensionName]) {
      const t = e[l.extensionName].params;
      const n = a.format({
        [l.extensionName]: [t]
      });
      u.push(`Sec-WebSocket-Extensions: ${n}`);
      h._extensions = e;
    }
    this.emit("headers", u, r);
    i.write(u.concat("\r\n").join("\r\n"));
    i.removeListener("error", p);
    h.setSocket(i, s, {
      allowSynchronousEvents: this.options.allowSynchronousEvents,
      maxPayload: this.options.maxPayload,
      skipUTF8Validation: this.options.skipUTF8Validation
    });
    if (this.clients) {
      this.clients.add(h);
      h.on("close", () => {
        this.clients.delete(h);
        if (this._shouldEmitClose && !this.clients.size) {
          process.nextTick(f, this);
        }
      });
    }
    c(h, r);
  }
};