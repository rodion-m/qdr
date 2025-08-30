Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./73837.js");
const i = require("./23870.js");
class s extends i.AbstractMessageBuffer {
  constructor(e = "utf-8") {
    super(e);
  }
  emptyBuffer() {
    return s.emptyBuffer;
  }
  fromString(e, t) {
    return Buffer.from(e, t);
  }
  toString(e, t) {
    if (e instanceof Buffer) {
      return e.toString(t);
    } else {
      return new r.TextDecoder(t).decode(e);
    }
  }
  asNative(e, t) {
    if (t === undefined) {
      if (e instanceof Buffer) {
        return e;
      } else {
        return Buffer.from(e);
      }
    } else if (e instanceof Buffer) {
      return e.slice(0, t);
    } else {
      return Buffer.from(e, 0, t);
    }
  }
  allocNative(e) {
    return Buffer.allocUnsafe(e);
  }
}
s.emptyBuffer = Buffer.allocUnsafe(0);
class o {
  constructor(e) {
    this.stream = e;
  }
  onClose(e) {
    this.stream.on("close", e);
    return i.Disposable.create(() => this.stream.off("close", e));
  }
  onError(e) {
    this.stream.on("error", e);
    return i.Disposable.create(() => this.stream.off("error", e));
  }
  onEnd(e) {
    this.stream.on("end", e);
    return i.Disposable.create(() => this.stream.off("end", e));
  }
  onData(e) {
    this.stream.on("data", e);
    return i.Disposable.create(() => this.stream.off("data", e));
  }
}
class a {
  constructor(e) {
    this.stream = e;
  }
  onClose(e) {
    this.stream.on("close", e);
    return i.Disposable.create(() => this.stream.off("close", e));
  }
  onError(e) {
    this.stream.on("error", e);
    return i.Disposable.create(() => this.stream.off("error", e));
  }
  onEnd(e) {
    this.stream.on("end", e);
    return i.Disposable.create(() => this.stream.off("end", e));
  }
  write(e, t) {
    return new Promise((n, r) => {
      const i = e => {
        if (e == null) {
          n();
        } else {
          r(e);
        }
      };
      if (typeof e == "string") {
        this.stream.write(e, t, i);
      } else {
        this.stream.write(e, i);
      }
    });
  }
  end() {
    this.stream.end();
  }
}
const l = Object.freeze({
  messageBuffer: Object.freeze({
    create: e => new s(e)
  }),
  applicationJson: Object.freeze({
    encoder: Object.freeze({
      name: "application/json",
      encode: (e, t) => {
        try {
          return Promise.resolve(Buffer.from(JSON.stringify(e, undefined, 0), t.charset));
        } catch (e) {
          return Promise.reject(e);
        }
      }
    }),
    decoder: Object.freeze({
      name: "application/json",
      decode: (e, t) => {
        try {
          if (e instanceof Buffer) {
            return Promise.resolve(JSON.parse(e.toString(t.charset)));
          } else {
            return Promise.resolve(JSON.parse(new r.TextDecoder(t.charset).decode(e)));
          }
        } catch (e) {
          return Promise.reject(e);
        }
      }
    })
  }),
  stream: Object.freeze({
    asReadableStream: e => new o(e),
    asWritableStream: e => new a(e)
  }),
  console,
  timer: Object.freeze({
    setTimeout(e, t, ...n) {
      const r = setTimeout(e, t, ...n);
      return {
        dispose: () => clearTimeout(r)
      };
    },
    setImmediate(e, ...t) {
      const n = setImmediate(e, ...t);
      return {
        dispose: () => clearImmediate(n)
      };
    },
    setInterval(e, t, ...n) {
      const r = setInterval(e, t, ...n);
      return {
        dispose: () => clearInterval(r)
      };
    }
  })
});
function c() {
  return l;
}
(function (e) {
  e.install = function () {
    i.RAL.install(l);
  };
})(c ||= {});
exports.default = c;