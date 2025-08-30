Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CancellationTokenSource = exports.CancellationToken = undefined;
const r = require("./30147.js");
const i = require("./67574.js");
const s = require("./27135.js");
var o;
(function (e) {
  e.None = Object.freeze({
    isCancellationRequested: false,
    onCancellationRequested: s.Event.None
  });
  e.Cancelled = Object.freeze({
    isCancellationRequested: true,
    onCancellationRequested: s.Event.None
  });
  e.is = function (t) {
    const n = t;
    return n && (n === e.None || n === e.Cancelled || i.boolean(n.isCancellationRequested) && !!n.onCancellationRequested);
  };
})(o || (exports.CancellationToken = o = {}));
const a = Object.freeze(function (e, t) {
  const n = (0, r.default)().timer.setTimeout(e.bind(t), 0);
  return {
    dispose() {
      n.dispose();
    }
  };
});
class l {
  constructor() {
    this._isCancelled = false;
  }
  cancel() {
    if (!this._isCancelled) {
      this._isCancelled = true;
      if (this._emitter) {
        this._emitter.fire(undefined);
        this.dispose();
      }
    }
  }
  get isCancellationRequested() {
    return this._isCancelled;
  }
  get onCancellationRequested() {
    if (this._isCancelled) {
      return a;
    } else {
      this._emitter ||= new s.Emitter();
      return this._emitter.event;
    }
  }
  dispose() {
    if (this._emitter) {
      this._emitter.dispose();
      this._emitter = undefined;
    }
  }
}
exports.CancellationTokenSource = class {
  get token() {
    this._token ||= new l();
    return this._token;
  }
  cancel() {
    if (this._token) {
      this._token.cancel();
    } else {
      this._token = o.Cancelled;
    }
  }
  dispose() {
    if (this._token) {
      if (this._token instanceof l) {
        this._token.dispose();
      }
    } else {
      this._token = o.None;
    }
  }
};