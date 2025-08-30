var r = this && this.__createBinding || (Object.create ? function (e, t, n, r = n) {
  var i = Object.getOwnPropertyDescriptor(t, n);
  if (!i || !!("get" in i ? !t.__esModule : i.writable || i.configurable)) {
    i = {
      enumerable: true,
      get: function () {
        return t[n];
      }
    };
  }
  Object.defineProperty(e, r, i);
} : function (e, t, n, r = n) {
  e[r] = t[n];
});
var i = this && this.__exportStar || function (e, t) {
  for (var n in e) {
    if (n !== "default" && !Object.prototype.hasOwnProperty.call(t, n)) {
      r(t, e, n);
    }
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createMessageConnection = exports.createServerSocketTransport = exports.createClientSocketTransport = exports.createServerPipeTransport = exports.createClientPipeTransport = exports.generateRandomPipeName = exports.StreamMessageWriter = exports.StreamMessageReader = exports.SocketMessageWriter = exports.SocketMessageReader = exports.PortMessageWriter = exports.PortMessageReader = exports.IPCMessageWriter = exports.IPCMessageReader = undefined;
const s = require("./23034.js");
s.default.install();
const o = require("./71017.js");
const a = require("./22037.js");
const l = require("./6113.js");
const c = require("./41808.js");
const u = require("./23870.js");
i(require("./23870.js"), exports);
class d extends u.AbstractMessageReader {
  constructor(e) {
    super();
    this.process = e;
    let t = this.process;
    t.on("error", e => this.fireError(e));
    t.on("close", () => this.fireClose());
  }
  listen(e) {
    this.process.on("message", e);
    return u.Disposable.create(() => this.process.off("message", e));
  }
}
exports.IPCMessageReader = d;
class _ extends u.AbstractMessageWriter {
  constructor(e) {
    super();
    this.process = e;
    this.errorCount = 0;
    const t = this.process;
    t.on("error", e => this.fireError(e));
    t.on("close", () => this.fireClose);
  }
  write(e) {
    try {
      if (typeof this.process.send == "function") {
        this.process.send(e, undefined, undefined, t => {
          if (t) {
            this.errorCount++;
            this.handleError(t, e);
          } else {
            this.errorCount = 0;
          }
        });
      }
      return Promise.resolve();
    } catch (t) {
      this.handleError(t, e);
      return Promise.reject(t);
    }
  }
  handleError(e, t) {
    this.errorCount++;
    this.fireError(e, t, this.errorCount);
  }
  end() {}
}
exports.IPCMessageWriter = _;
class h extends u.AbstractMessageReader {
  constructor(e) {
    super();
    this.onData = new u.Emitter();
    e.on("close", () => this.fireClose);
    e.on("error", e => this.fireError(e));
    e.on("message", e => {
      this.onData.fire(e);
    });
  }
  listen(e) {
    return this.onData.event(e);
  }
}
exports.PortMessageReader = h;
class f extends u.AbstractMessageWriter {
  constructor(e) {
    super();
    this.port = e;
    this.errorCount = 0;
    e.on("close", () => this.fireClose());
    e.on("error", e => this.fireError(e));
  }
  write(e) {
    try {
      this.port.postMessage(e);
      return Promise.resolve();
    } catch (t) {
      this.handleError(t, e);
      return Promise.reject(t);
    }
  }
  handleError(e, t) {
    this.errorCount++;
    this.fireError(e, t, this.errorCount);
  }
  end() {}
}
exports.PortMessageWriter = f;
class p extends u.ReadableStreamMessageReader {
  constructor(e, t = "utf-8") {
    super((0, s.default)().stream.asReadableStream(e), t);
  }
}
exports.SocketMessageReader = p;
class m extends u.WriteableStreamMessageWriter {
  constructor(e, t) {
    super((0, s.default)().stream.asWritableStream(e), t);
    this.socket = e;
  }
  dispose() {
    super.dispose();
    this.socket.destroy();
  }
}
exports.SocketMessageWriter = m;
class g extends u.ReadableStreamMessageReader {
  constructor(e, t) {
    super((0, s.default)().stream.asReadableStream(e), t);
  }
}
exports.StreamMessageReader = g;
class y extends u.WriteableStreamMessageWriter {
  constructor(e, t) {
    super((0, s.default)().stream.asWritableStream(e), t);
  }
}
exports.StreamMessageWriter = y;
const b = process.env.XDG_RUNTIME_DIR;
const w = new Map([["linux", 107], ["darwin", 103]]);
exports.generateRandomPipeName = function () {
  const e = (0, l.randomBytes)(21).toString("hex");
  if (process.platform === "win32") {
    return `\\\\.\\pipe\\vscode-jsonrpc-${e}-sock`;
  }
  let t;
  t = b ? o.join(b, `vscode-ipc-${e}.sock`) : o.join(a.tmpdir(), `vscode-${e}.sock`);
  const n = w.get(process.platform);
  if (n !== undefined && t.length > n) {
    (0, s.default)().console.warn(`WARNING: IPC handle "${t}" is longer than ${n} characters.`);
  }
  return t;
};
exports.createClientPipeTransport = function (e, t = "utf-8") {
  let n;
  const r = new Promise((e, t) => {
    n = e;
  });
  return new Promise((i, s) => {
    let o = (0, c.createServer)(e => {
      o.close();
      n([new p(e, t), new m(e, t)]);
    });
    o.on("error", s);
    o.listen(e, () => {
      o.removeListener("error", s);
      i({
        onConnected: () => r
      });
    });
  });
};
exports.createServerPipeTransport = function (e, t = "utf-8") {
  const n = (0, c.createConnection)(e);
  return [new p(n, t), new m(n, t)];
};
exports.createClientSocketTransport = function (e, t = "utf-8") {
  let n;
  const r = new Promise((e, t) => {
    n = e;
  });
  return new Promise((i, s) => {
    const o = (0, c.createServer)(e => {
      o.close();
      n([new p(e, t), new m(e, t)]);
    });
    o.on("error", s);
    o.listen(e, "127.0.0.1", () => {
      o.removeListener("error", s);
      i({
        onConnected: () => r
      });
    });
  });
};
exports.createServerSocketTransport = function (e, t = "utf-8") {
  const n = (0, c.createConnection)(e, "127.0.0.1");
  return [new p(n, t), new m(n, t)];
};
exports.createMessageConnection = function (e, t, n, r) {
  n ||= u.NullLogger;
  const i = function (e) {
    const t = e;
    return t.read !== undefined && t.addListener !== undefined;
  }(e) ? new g(e) : e;
  const s = function (e) {
    const t = e;
    return t.write !== undefined && t.addListener !== undefined;
  }(t) ? new y(t) : t;
  if (u.ConnectionStrategy.is(r)) {
    r = {
      connectionStrategy: r
    };
  }
  return (0, u.createMessageConnection)(i, s, n, r);
};