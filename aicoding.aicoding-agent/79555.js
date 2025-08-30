Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./55923.js");
const i = require("./26865.js");
const s = require("./85274.js");
class o extends s.default {
  constructor() {
    super(...arguments);
    this._scandir = r.scandirSync;
    this._storage = [];
    this._queue = new Set();
  }
  read() {
    this._pushToQueue(this._root, this._settings.basePath);
    this._handleQueue();
    return this._storage;
  }
  _pushToQueue(e, t) {
    this._queue.add({
      directory: e,
      base: t
    });
  }
  _handleQueue() {
    for (const e of this._queue.values()) {
      this._handleDirectory(e.directory, e.base);
    }
  }
  _handleDirectory(e, t) {
    try {
      const n = this._scandir(e, this._settings.fsScandirSettings);
      for (const e of n) {
        this._handleEntry(e, t);
      }
    } catch (e) {
      this._handleError(e);
    }
  }
  _handleError(e) {
    if (i.isFatalError(this._settings, e)) {
      throw e;
    }
  }
  _handleEntry(e, t) {
    const n = e.path;
    if (t !== undefined) {
      e.path = i.joinPathSegments(t, e.name, this._settings.pathSegmentSeparator);
    }
    if (i.isAppliedFilter(this._settings.entryFilter, e)) {
      this._pushToStorage(e);
    }
    if (e.dirent.isDirectory() && i.isAppliedFilter(this._settings.deepFilter, e)) {
      this._pushToQueue(n, t === undefined ? undefined : e.path);
    }
  }
  _pushToStorage(e) {
    this._storage.push(e);
  }
}
exports.default = o;