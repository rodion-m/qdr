Object.defineProperty(exports, "__esModule", {
  value: true
});
const r = require("./82361.js");
const i = require("./55923.js");
const s = require("./10373.js");
const o = require("./26865.js");
const a = require("./85274.js");
class l extends a.default {
  constructor(e, t) {
    super(e, t);
    this._settings = t;
    this._scandir = i.scandir;
    this._emitter = new r.EventEmitter();
    this._queue = s(this._worker.bind(this), this._settings.concurrency);
    this._isFatalError = false;
    this._isDestroyed = false;
    this._queue.drain = () => {
      if (!this._isFatalError) {
        this._emitter.emit("end");
      }
    };
  }
  read() {
    this._isFatalError = false;
    this._isDestroyed = false;
    setImmediate(() => {
      this._pushToQueue(this._root, this._settings.basePath);
    });
    return this._emitter;
  }
  get isDestroyed() {
    return this._isDestroyed;
  }
  destroy() {
    if (this._isDestroyed) {
      throw new Error("The reader is already destroyed");
    }
    this._isDestroyed = true;
    this._queue.killAndDrain();
  }
  onEntry(e) {
    this._emitter.on("entry", e);
  }
  onError(e) {
    this._emitter.once("error", e);
  }
  onEnd(e) {
    this._emitter.once("end", e);
  }
  _pushToQueue(e, t) {
    const n = {
      directory: e,
      base: t
    };
    this._queue.push(n, e => {
      if (e !== null) {
        this._handleError(e);
      }
    });
  }
  _worker(e, t) {
    this._scandir(e.directory, this._settings.fsScandirSettings, (n, r) => {
      if (n === null) {
        for (const t of r) {
          this._handleEntry(t, e.base);
        }
        t(null, undefined);
      } else {
        t(n, undefined);
      }
    });
  }
  _handleError(e) {
    if (!this._isDestroyed && o.isFatalError(this._settings, e)) {
      this._isFatalError = true;
      this._isDestroyed = true;
      this._emitter.emit("error", e);
    }
  }
  _handleEntry(e, t) {
    if (this._isDestroyed || this._isFatalError) {
      return;
    }
    const n = e.path;
    if (t !== undefined) {
      e.path = o.joinPathSegments(t, e.name, this._settings.pathSegmentSeparator);
    }
    if (o.isAppliedFilter(this._settings.entryFilter, e)) {
      this._emitEntry(e);
    }
    if (e.dirent.isDirectory() && o.isAppliedFilter(this._settings.deepFilter, e)) {
      this._pushToQueue(n, t === undefined ? undefined : e.path);
    }
  }
  _emitEntry(e) {
    this._emitter.emit("entry", e);
  }
}
exports.default = l;