Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WriteableStreamMessageWriter = exports.AbstractMessageWriter = exports.MessageWriter = undefined;
const r = require("./30147.js");
const i = require("./67574.js");
const s = require("./80142.js");
const o = require("./27135.js");
var a;
var l;
(function (e) {
  e.is = function (e) {
    let t = e;
    return t && i.func(t.dispose) && i.func(t.onClose) && i.func(t.onError) && i.func(t.write);
  };
})(a || (exports.MessageWriter = a = {}));
class c {
  constructor() {
    this.errorEmitter = new o.Emitter();
    this.closeEmitter = new o.Emitter();
  }
  dispose() {
    this.errorEmitter.dispose();
    this.closeEmitter.dispose();
  }
  get onError() {
    return this.errorEmitter.event;
  }
  fireError(e, t, n) {
    this.errorEmitter.fire([this.asError(e), t, n]);
  }
  get onClose() {
    return this.closeEmitter.event;
  }
  fireClose() {
    this.closeEmitter.fire(undefined);
  }
  asError(e) {
    if (e instanceof Error) {
      return e;
    } else {
      return new Error(`Writer received error. Reason: ${i.string(e.message) ? e.message : "unknown"}`);
    }
  }
}
exports.AbstractMessageWriter = c;
(function (e) {
  e.fromOptions = function (e) {
    if (e === undefined || typeof e == "string") {
      return {
        charset: e ?? "utf-8",
        contentTypeEncoder: (0, r.default)().applicationJson.encoder
      };
    } else {
      return {
        charset: e.charset ?? "utf-8",
        contentEncoder: e.contentEncoder,
        contentTypeEncoder: e.contentTypeEncoder ?? (0, r.default)().applicationJson.encoder
      };
    }
  };
})(l ||= {});
exports.WriteableStreamMessageWriter = class extends c {
  constructor(e, t) {
    super();
    this.writable = e;
    this.options = l.fromOptions(t);
    this.errorCount = 0;
    this.writeSemaphore = new s.Semaphore(1);
    this.writable.onError(e => this.fireError(e));
    this.writable.onClose(() => this.fireClose());
  }
  async write(e) {
    return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(e => this.options.contentEncoder !== undefined ? this.options.contentEncoder.encode(e) : e).then(t => {
      const n = [];
      n.push("Content-Length: ", t.byteLength.toString(), "\r\n");
      n.push("\r\n");
      return this.doWrite(e, n, t);
    }, e => {
      this.fireError(e);
      throw e;
    }));
  }
  async doWrite(e, t, n) {
    try {
      await this.writable.write(t.join(""), "ascii");
      return this.writable.write(n);
    } catch (t) {
      this.handleError(t, e);
      return Promise.reject(t);
    }
  }
  handleError(e, t) {
    this.errorCount++;
    this.fireError(e, t, this.errorCount);
  }
  end() {
    this.writable.end();
  }
};