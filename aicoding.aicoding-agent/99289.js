var r = this && this.__importDefault || function (e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CompletionStream = exports.getStreamContextId = undefined;
const i = r(require("./89496.js"));
const s = r(require("./57167.js"));
exports.getStreamContextId = (e, t) => `${e.uri.toString()}|${t.line}|${t.character}`;
exports.CompletionStream = class {
  constructor({
    connection: e,
    requestId: t,
    triggerContext: n,
    onCancelDetached: r
  }, o) {
    this.done = false;
    this.requestId = t;
    this.cancellationTokenSource = new i.default.CancellationTokenSource();
    this.triggerContext = n;
    this._iterator = new s.default(e, t, o, this.cancellationTokenSource.token, () => r());
  }
  get iterator() {
    return this._iterator;
  }
  cancel() {
    this.done = true;
    return this.cancellationTokenSource.cancel();
  }
};