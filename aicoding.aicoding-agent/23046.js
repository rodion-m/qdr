Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./94426.js");
exports.default = class {
  constructor(e) {
    this._settings = e;
  }
  getFilter() {
    return e => this._isNonFatalError(e);
  }
  _isNonFatalError(e) {
    return r.errno.isEnoentCodeError(e) || this._settings.suppressErrors;
  }
};