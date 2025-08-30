Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./79555.js");
exports.default = class {
  constructor(e, t) {
    this._root = e;
    this._settings = t;
    this._reader = new r.default(this._root, this._settings);
  }
  read() {
    return this._reader.read();
  }
};