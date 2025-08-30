Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WebSocketMessageReader = exports.WebSocketMessageWriter = undefined;
exports.initializeWebSocketConnection = function (e, t) {
  try {
    let n = new u.WebSocket(t, {
      handshakeTimeout: 5000
    });
    if (e.webSocket) {
      c.CosyLogger.info("Qoder try to close the old connection to language server.");
      e.webSocket.close();
    }
    c.CosyLogger.info("Qoder try to connect to language server.");
    l.Global.updateProgress = p.UpdateProgressEnum.CreatingWS;
    n.onopen = () => {
      const t = (0, i.toSocket)(n);
      const r = new v(t);
      const s = new M(t);
      const d = (0, o.createMessageConnection)(r, s);
      w = setInterval(() => {
        try {
          if (n && n.readyState === u.OPEN) {
            n.ping(y);
          }
        } catch (e) {}
      }, b);
      d.listen();
      d.onError(t => {
        E("error", e);
      });
      d.onClose(t => {
        E("close", e);
      });
      l.Global.cosyState = a.CosyStateEnum.RUNNING;
      (0, f.showCosyDefaultStatus)();
      c.CosyLogger.info("Qoder connected to language server successfully.");
      e.connection = d;
      e.webSocket = n;
      e.onInitialize();
      h.eventBus.emit(_.EventTypes.LANGUAGE_SERVER_CONNECTED);
    };
  } catch (e) {
    c.CosyLogger.info("connecting to language server error. ", e.message);
  } finally {
    e.languageClientStarting = false;
  }
};
const r = require("./96654.js");
const i = require("./50615.js");
const s = require("./56525.js");
const o = require("./74389.js");
const a = require("./20434.js");
const l = require("./77893.js");
const c = require("./7137.js");
const u = require("./8777.js");
const d = require("./62481.js");
const _ = require("./89458.js");
const h = require("./32472.js");
const f = require("./88061.js");
const p = require("./84044.js");
const m = "Content-Length: ";
const g = "\r\n";
const y = "Ping";
const b = 120000;
let w;
let T;
function E(e, t) {
  if (T && Date.now() - T < 100) {
    T = Date.now();
  } else {
    if (t) {
      t.languageClientStarting = false;
    }
    c.CosyLogger.trace(`websocket ${e}, try reconnect later.`);
    if (w) {
      clearInterval(w);
      w = undefined;
    }
    setTimeout(() => {
      (0, d.checkStartCosyAsync)();
    }, 300000);
  }
}
class M extends r.AbstractMessageWriter {
  constructor(e) {
    super();
    this.socket = e;
    this.errorCount = 0;
  }
  end() {}
  async write(e) {
    try {
      const t = JSON.stringify(e);
      const n = this.calMessageLength(t);
      if (n > 10240000) {
        c.CosyLogger.warn(`message length is too long: ${n}, discard it.`);
        return;
      }
      this.socket.send(this.appendContentLengthHeader(t, n) + t);
    } catch (t) {
      this.errorCount++;
      this.fireError(t, e, this.errorCount);
    }
  }
  appendContentLengthHeader(e, t) {
    const n = [];
    if (t !== undefined && t > 0) {
      n.push(m, t.toString(), g);
    } else {
      const t = new TextEncoder().encode(e);
      n.push(m, t.byteLength.toString(), g);
    }
    n.push(g);
    return n.join("");
  }
  calMessageLength(e) {
    return new TextEncoder().encode(e).byteLength;
  }
}
exports.WebSocketMessageWriter = M;
class v extends s.AbstractMessageReader {
  constructor(e) {
    super();
    this.socket = e;
    this.state = "initial";
    this.events = [];
    this.socket.onMessage(e => this.readMessage(e));
    this.socket.onError(e => this.fireError(e));
    this.socket.onClose((e, t) => {
      if (e !== 1000) {
        const n = {
          name: "" + e,
          message: `Error during socket reconnect: code = ${e}, reason = ${t}`
        };
        this.fireError(n);
      }
      this.fireClose();
    });
  }
  listen(e) {
    if (this.state === "initial") {
      this.state = "listening";
      this.callback = e;
      while (this.events.length !== 0) {
        const e = this.events.pop();
        if (e.message) {
          this.readMessage(e.message);
        } else if (e.error) {
          this.fireError(e.error);
        } else {
          this.fireClose();
        }
      }
    }
    return {
      dispose: () => {
        if (this.callback === e) {
          this.callback = undefined;
        }
      }
    };
  }
  readMessage(e) {
    if (this.state === "initial") {
      this.events.splice(0, 0, {
        message: e
      });
    } else if (this.state === "listening") {
      try {
        e = this.consumeHeaders(e);
        const t = JSON.parse(e);
        this.callback(t);
      } catch (e) {
        const t = {
          name: "400",
          message: `Error during message parsing, reason = ${typeof e == "object" ? e.message : "unknown"}`
        };
        this.fireError(t);
      }
    }
  }
  consumeHeaders(e) {
    try {
      let t = e.split(g);
      if (t.length > 1) {
        return t[t.length - 1];
      }
    } catch (e) {}
    return e;
  }
  fireError(e) {
    if (this.state === "initial") {
      this.events.splice(0, 0, {
        error: e
      });
    } else if (this.state === "listening") {
      super.fireError(e);
    }
  }
  fireClose() {
    if (this.state === "initial") {
      this.events.splice(0, 0, {});
    } else if (this.state === "listening") {
      super.fireClose();
    }
    this.state = "closed";
  }
}
exports.WebSocketMessageReader = v;