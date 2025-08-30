Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.STREAM_QUEUE_TIMEOUT_MS = undefined;
const r = require("./7137.js");
exports.STREAM_QUEUE_TIMEOUT_MS = 2000;
class i {
  constructor(e, t, n, r, i) {
    this.connection = e;
    this.requestId = t;
    this.endpoint = n;
    this.isDone = false;
    this.queue = [];
    this.onCancelDetached = i;
    this.connection.onRequest(this.endpoint, e => {
      if (e?.data?.RequestId === this.requestId) {
        this.resetTimeout();
        if (this.resolveNext) {
          this.resolveNext({
            value: {
              completion: e,
              canceled: false
            },
            done: false
          });
          this.resolveNext = undefined;
          this.lastPart = e;
        } else {
          this.queue.push(e);
        }
      }
    });
    r.onCancellationRequested(() => {
      if (this.onCancelDetached) {
        this.onCancelDetached();
      }
      this.dispose(true);
    });
    this.setTimeout();
  }
  resetTimeout() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.timeoutId = undefined;
  }
  setTimeout() {
    this.timeoutId ||= setTimeout(() => {
      r.CosyLogger.debug(`Detached stream ${this.requestId} detected, performing cleanup`);
      if (this.onCancelDetached) {
        this.onCancelDetached();
      }
      this.dispose();
    }, exports.STREAM_QUEUE_TIMEOUT_MS);
  }
  [Symbol.asyncIterator]() {
    return this;
  }
  async next() {
    this.resetTimeout();
    if (this.isDone) {
      return {
        value: {
          completion: this.lastPart,
          canceled: false
        },
        done: true
      };
    }
    if (this.queue.length > 0) {
      const e = this.queue.shift();
      this.lastPart = e;
      return {
        value: {
          completion: e,
          canceled: false
        },
        done: false
      };
    }
    return new Promise(e => {
      this.resolveNext = t => {
        this.resetTimeout();
        e(t);
      };
      this.setTimeout();
    });
  }
  dispose(e = false) {
    this.resetTimeout();
    this.isDone = true;
    if (this.resolveNext) {
      this.resolveNext({
        value: {
          completion: this.lastPart,
          canceled: e
        },
        done: true
      });
    }
  }
}
exports.default = i;