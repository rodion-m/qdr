Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./34714.js");
exports.default = class {
  constructor(e, t) {
    this._root = e;
    this._settings = t;
    this._reader = new r.default(this._root, this._settings);
    this._storage = [];
  }
  read(e) {
    this._reader.onError(t => {
      (function (e, t) {
        e(t);
      })(e, t);
    });
    this._reader.onEntry(e => {
      this._storage.push(e);
    });
    this._reader.onEnd(() => {
      (function (e, t) {
        e(null, t);
      })(e, this._storage);
    });
    this._reader.read();
  }
};