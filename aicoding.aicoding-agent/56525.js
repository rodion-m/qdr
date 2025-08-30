Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ReadableStreamMessageReader = exports.AbstractMessageReader = exports.MessageReader = undefined;
const r = require("./30147.js");
const i = require("./67574.js");
const s = require("./27135.js");
const o = require("./80142.js");
var a;
var l;
(function (e) {
  e.is = function (e) {
    let t = e;
    return t && i.func(t.listen) && i.func(t.dispose) && i.func(t.onError) && i.func(t.onClose) && i.func(t.onPartialMessage);
  };
})(a || (exports.MessageReader = a = {}));
class c {
  constructor() {
    this.errorEmitter = new s.Emitter();
    this.closeEmitter = new s.Emitter();
    this.partialMessageEmitter = new s.Emitter();
  }
  dispose() {
    this.errorEmitter.dispose();
    this.closeEmitter.dispose();
  }
  get onError() {
    return this.errorEmitter.event;
  }
  fireError(e) {
    this.errorEmitter.fire(this.asError(e));
  }
  get onClose() {
    return this.closeEmitter.event;
  }
  fireClose() {
    this.closeEmitter.fire(undefined);
  }
  get onPartialMessage() {
    return this.partialMessageEmitter.event;
  }
  firePartialMessage(e) {
    this.partialMessageEmitter.fire(e);
  }
  asError(e) {
    if (e instanceof Error) {
      return e;
    } else {
      return new Error(`Reader received error. Reason: ${i.string(e.message) ? e.message : "unknown"}`);
    }
  }
}
exports.AbstractMessageReader = c;
(function (e) {
  e.fromOptions = function (e) {
    let t;
    let n;
    const i = new Map();
    let s;
    const o = new Map();
    if (e === undefined || typeof e == "string") {
      t = e ?? "utf-8";
    } else {
      t = e.charset ?? "utf-8";
      if (e.contentDecoder !== undefined) {
        n = e.contentDecoder;
        i.set(n.name, n);
      }
      if (e.contentDecoders !== undefined) {
        for (const t of e.contentDecoders) {
          i.set(t.name, t);
        }
      }
      if (e.contentTypeDecoder !== undefined) {
        s = e.contentTypeDecoder;
        o.set(s.name, s);
      }
      if (e.contentTypeDecoders !== undefined) {
        for (const t of e.contentTypeDecoders) {
          o.set(t.name, t);
        }
      }
    }
    if (s === undefined) {
      s = (0, r.default)().applicationJson.decoder;
      o.set(s.name, s);
    }
    return {
      charset: t,
      contentDecoder: n,
      contentDecoders: i,
      contentTypeDecoder: s,
      contentTypeDecoders: o
    };
  };
})(l ||= {});
exports.ReadableStreamMessageReader = class extends c {
  constructor(e, t) {
    super();
    this.readable = e;
    this.options = l.fromOptions(t);
    this.buffer = (0, r.default)().messageBuffer.create(this.options.charset);
    this._partialMessageTimeout = 10000;
    this.nextMessageLength = -1;
    this.messageToken = 0;
    this.readSemaphore = new o.Semaphore(1);
  }
  set partialMessageTimeout(e) {
    this._partialMessageTimeout = e;
  }
  get partialMessageTimeout() {
    return this._partialMessageTimeout;
  }
  listen(e) {
    this.nextMessageLength = -1;
    this.messageToken = 0;
    this.partialMessageTimer = undefined;
    this.callback = e;
    const t = this.readable.onData(e => {
      this.onData(e);
    });
    this.readable.onError(e => this.fireError(e));
    this.readable.onClose(() => this.fireClose());
    return t;
  }
  onData(e) {
    try {
      for (this.buffer.append(e);;) {
        if (this.nextMessageLength === -1) {
          const e = this.buffer.tryReadHeaders(true);
          if (!e) {
            return;
          }
          const t = e.get("content-length");
          if (!t) {
            this.fireError(new Error(`Header must provide a Content-Length property.\n${JSON.stringify(Object.fromEntries(e))}`));
            return;
          }
          const n = parseInt(t);
          if (isNaN(n)) {
            this.fireError(new Error(`Content-Length value must be a number. Got ${t}`));
            return;
          }
          this.nextMessageLength = n;
        }
        const e = this.buffer.tryReadBody(this.nextMessageLength);
        if (e === undefined) {
          this.setPartialMessageTimer();
          return;
        }
        this.clearPartialMessageTimer();
        this.nextMessageLength = -1;
        this.readSemaphore.lock(async () => {
          const t = this.options.contentDecoder !== undefined ? await this.options.contentDecoder.decode(e) : e;
          const n = await this.options.contentTypeDecoder.decode(t, this.options);
          this.callback(n);
        }).catch(e => {
          this.fireError(e);
        });
      }
    } catch (e) {
      this.fireError(e);
    }
  }
  clearPartialMessageTimer() {
    if (this.partialMessageTimer) {
      this.partialMessageTimer.dispose();
      this.partialMessageTimer = undefined;
    }
  }
  setPartialMessageTimer() {
    this.clearPartialMessageTimer();
    if (!(this._partialMessageTimeout <= 0)) {
      this.partialMessageTimer = (0, r.default)().timer.setTimeout((e, t) => {
        this.partialMessageTimer = undefined;
        if (e === this.messageToken) {
          this.firePartialMessage({
            messageToken: e,
            waitingTime: t
          });
          this.setPartialMessageTimer();
        }
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout);
    }
  }
};