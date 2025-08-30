Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./94426.js");
exports.default = class {
  constructor(e) {
    this._settings = e;
  }
  getTransformer() {
    return e => this._transform(e);
  }
  _transform(e) {
    let t = e.path;
    if (this._settings.absolute) {
      t = r.path.makeAbsolute(this._settings.cwd, t);
      t = r.path.unixify(t);
    }
    if (this._settings.markDirectories && e.dirent.isDirectory()) {
      t += "/";
    }
    if (this._settings.objectMode) {
      return Object.assign(Object.assign({}, e), {
        path: t
      });
    } else {
      return t;
    }
  }
};