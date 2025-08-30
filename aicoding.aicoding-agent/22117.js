Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./71017.js");
const i = require("./66203.js");
const s = require("./94426.js");
exports.default = class {
  constructor(e) {
    this._settings = e;
    this._fsStatSettings = new i.Settings({
      followSymbolicLink: this._settings.followSymbolicLinks,
      fs: this._settings.fs,
      throwErrorOnBrokenSymbolicLink: this._settings.followSymbolicLinks
    });
  }
  _getFullEntryPath(e) {
    return r.resolve(this._settings.cwd, e);
  }
  _makeEntry(e, t) {
    const n = {
      name: t,
      path: t,
      dirent: s.fs.createDirentFromStats(t, e)
    };
    if (this._settings.stats) {
      n.stats = e;
    }
    return n;
  }
  _isFatalError(e) {
    return !s.errno.isEnoentCodeError(e) && !this._settings.suppressErrors;
  }
};