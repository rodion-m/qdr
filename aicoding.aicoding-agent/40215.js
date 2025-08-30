Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./12781.js");
const i = require("./34714.js");
exports.default = class {
  constructor(e, t) {
    this._root = e;
    this._settings = t;
    this._reader = new i.default(this._root, this._settings);
    this._stream = new r.Readable({
      objectMode: true,
      read: () => {},
      destroy: () => {
        if (!this._reader.isDestroyed) {
          this._reader.destroy();
        }
      }
    });
  }
  read() {
    this._reader.onError(e => {
      this._stream.emit("error", e);
    });
    this._reader.onEntry(e => {
      this._stream.push(e);
    });
    this._reader.onEnd(() => {
      this._stream.push(null);
    });
    this._reader.read();
    return this._stream;
  }
};