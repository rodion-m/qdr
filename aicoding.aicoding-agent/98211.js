Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SharedArrayReceiverStrategy = exports.SharedArraySenderStrategy = undefined;
const r = require("./13881.js");
var i;
(function (e) {
  e.Continue = 0;
  e.Cancelled = 1;
})(i ||= {});
exports.SharedArraySenderStrategy = class {
  constructor() {
    this.buffers = new Map();
  }
  enableCancellation(e) {
    if (e.id === null) {
      return;
    }
    const t = new SharedArrayBuffer(4);
    new Int32Array(t, 0, 1)[0] = i.Continue;
    this.buffers.set(e.id, t);
    e.$cancellationData = t;
  }
  async sendCancellation(e, t) {
    const n = this.buffers.get(t);
    if (n === undefined) {
      return;
    }
    const r = new Int32Array(n, 0, 1);
    Atomics.store(r, 0, i.Cancelled);
  }
  cleanup(e) {
    this.buffers.delete(e);
  }
  dispose() {
    this.buffers.clear();
  }
};
class s {
  constructor(e) {
    this.data = new Int32Array(e, 0, 1);
  }
  get isCancellationRequested() {
    return Atomics.load(this.data, 0) === i.Cancelled;
  }
  get onCancellationRequested() {
    throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
  }
}
class o {
  constructor(e) {
    this.token = new s(e);
  }
  cancel() {}
  dispose() {}
}
exports.SharedArrayReceiverStrategy = class {
  constructor() {
    this.kind = "request";
  }
  createCancellationTokenSource(e) {
    const t = e.$cancellationData;
    if (t === undefined) {
      return new r.CancellationTokenSource();
    } else {
      return new o(t);
    }
  }
};