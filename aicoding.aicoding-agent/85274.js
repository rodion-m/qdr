Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./26865.js");
exports.default = class {
  constructor(e, t) {
    this._root = e;
    this._settings = t;
    this._root = r.replacePathSegmentSeparator(e, t.pathSegmentSeparator);
  }
};