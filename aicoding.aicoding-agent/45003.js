Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RemoteWebSocketClient = undefined;
const r = require("./74389.js");
const i = require("./50615.js");
const s = require("./7137.js");
const o = require("./8777.js");
const a = require("./32472.js");
const l = require("./89458.js");
const c = require("./68988.js");
const u = require("./89496.js");
class d {
  constructor() {
    this.isWebSocketConnecting = false;
    this.wsUri = "";
    this.taskId = "";
    this.onErrorEmitter = new u.EventEmitter();
    this.onError = this.onErrorEmitter.event;
  }
  async initialize(e, t) {
    this.wsUri = e;
    this.taskId = t;
    await this.initializeConnection(e);
  }
  async reconnect() {
    if (this.isWebSocketConnecting) {
      throw new Error("WebSocket is already connecting");
    }
    await this.initializeConnection(this.wsUri);
  }
  isWsOpen() {
    return this.webSocket && this.webSocket.readyState === o.OPEN;
  }
  dispose() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = undefined;
    }
    if (this.connection) {
      this.connection.dispose();
    }
    if (this.webSocket) {
      this.webSocket.close();
    }
    this.isWebSocketConnecting = false;
  }
  initializeConnection(e) {
    return new Promise((t, n) => {
      try {
        let u = new o.WebSocket(e, {
          handshakeTimeout: 10000
        });
        if (this.webSocket) {
          this.dispose();
        }
        u.onopen = () => {
          const e = (0, i.toSocket)(u);
          const n = new c.WebSocketMessageReader(e);
          const _ = new c.WebSocketMessageWriter(e);
          const h = (0, r.createMessageConnection)(n, _);
          this.isWebSocketConnecting = true;
          this.heartbeatInterval = setInterval(() => {
            if (u && u.readyState === o.OPEN) {
              u.ping(d.PING_BUFFER);
            }
          }, d.HEARTBEAT_INTERVAL);
          h.listen();
          h.onError(e => {
            if (this.heartbeatInterval) {
              clearInterval(this.heartbeatInterval);
              this.heartbeatInterval = undefined;
            }
            this.isWebSocketConnecting = false;
            s.CosyLogger.error(`Remote WebSocket connection error ${this.wsUri}: ${e.toString()}`);
            this.onErrorEmitter.fire({
              error: e
            });
          });
          h.onClose(e => {
            if (this.heartbeatInterval) {
              clearInterval(this.heartbeatInterval);
              this.heartbeatInterval = undefined;
            }
            this.isWebSocketConnecting = false;
            s.CosyLogger.info(`Remote WebSocket connection closed ${this.wsUri}`);
            a.eventBus.emit(l.EventTypes.REMOTE_WS_CLOSED, {
              taskId: this.taskId
            });
            h.dispose();
          });
          this.connection = h;
          this.webSocket = u;
          s.CosyLogger.info(`Remote WebSocket connection established ${this.wsUri}`);
          t();
        };
        u.onerror = e => {
          this.isWebSocketConnecting = false;
          s.CosyLogger.error(`Failed to establish remote WebSocket connection ${this.wsUri}: ${e.message}`);
          this.onErrorEmitter.fire({
            error: e
          });
          n(e);
        };
      } catch (e) {
        this.isWebSocketConnecting = false;
        s.CosyLogger.error(`Error initializing remote WebSocket connection, ${this.wsUri}: ${e}`);
        n(e);
      }
    });
  }
}
exports.RemoteWebSocketClient = d;
d.PING_BUFFER = "Ping";
d.HEARTBEAT_INTERVAL = 120000;