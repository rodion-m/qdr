const r = require("./57147.js");
const i = require("./71017.js");
const s = require("./48415.js");
const o = require("./59796.js");
const {
  MESSAGE: a
} = require("./15396.js");
const {
  Stream: l,
  PassThrough: c
} = require("./70514.js");
const u = require("./71037.js");
const d = require("./93420.js")("winston:file");
const _ = require("./22037.js");
const h = require("./4778.js");
module.exports = class extends u {
  constructor(e = {}) {
    function t(t, ...n) {
      n.slice(1).forEach(n => {
        if (e[n]) {
          throw new Error(`Cannot set ${n} and ${t} together`);
        }
      });
    }
    super(e);
    this.name = e.name || "file";
    this._stream = new c();
    this._stream.setMaxListeners(30);
    this._onError = this._onError.bind(this);
    if (e.filename || e.dirname) {
      t("filename or dirname", "stream");
      this._basename = this.filename = e.filename ? i.basename(e.filename) : "winston.log";
      this.dirname = e.dirname || i.dirname(e.filename);
      this.options = e.options || {
        flags: "a"
      };
    } else {
      if (!e.stream) {
        throw new Error("Cannot log to file without filename or stream.");
      }
      console.warn("options.stream will be removed in winston@4. Use winston.transports.Stream");
      t("stream", "filename", "maxsize");
      this._dest = this._stream.pipe(this._setupStream(e.stream));
      this.dirname = i.dirname(this._dest.path);
    }
    this.maxsize = e.maxsize || null;
    this.rotationFormat = e.rotationFormat || false;
    this.zippedArchive = e.zippedArchive || false;
    this.maxFiles = e.maxFiles || null;
    this.eol = typeof e.eol == "string" ? e.eol : _.EOL;
    this.tailable = e.tailable || false;
    this.lazy = e.lazy || false;
    this._size = 0;
    this._pendingSize = 0;
    this._created = 0;
    this._drain = false;
    this._opening = false;
    this._ending = false;
    this._fileExist = false;
    if (this.dirname) {
      this._createLogDirIfNotExist(this.dirname);
    }
    if (!this.lazy) {
      this.open();
    }
  }
  finishIfEnding() {
    if (this._ending) {
      if (this._opening) {
        this.once("open", () => {
          this._stream.once("finish", () => this.emit("finish"));
          setImmediate(() => this._stream.end());
        });
      } else {
        this._stream.once("finish", () => this.emit("finish"));
        setImmediate(() => this._stream.end());
      }
    }
  }
  log(e, t = () => {}) {
    if (this.silent) {
      t();
      return true;
    }
    if (this._drain) {
      this._stream.once("drain", () => {
        this._drain = false;
        this.log(e, t);
      });
      return;
    }
    if (this._rotate) {
      this._stream.once("rotate", () => {
        this._rotate = false;
        this.log(e, t);
      });
      return;
    }
    if (this.lazy) {
      if (!this._fileExist) {
        if (!this._opening) {
          this.open();
        }
        this.once("open", () => {
          this._fileExist = true;
          this.log(e, t);
        });
        return;
      }
      if (this._needsNewFile(this._pendingSize)) {
        this._dest.once("close", () => {
          if (!this._opening) {
            this.open();
          }
          this.once("open", () => {
            this.log(e, t);
          });
        });
        return;
      }
    }
    const n = `${e[a]}${this.eol}`;
    const r = Buffer.byteLength(n);
    this._pendingSize += r;
    if (this._opening && !this.rotatedWhileOpening && this._needsNewFile(this._size + this._pendingSize)) {
      this.rotatedWhileOpening = true;
    }
    const i = this._stream.write(n, function () {
      this._size += r;
      this._pendingSize -= r;
      d("logged %s %s", this._size, n);
      this.emit("logged", e);
      if (!this._rotate && !this._opening) {
        if (this._needsNewFile()) {
          if (this.lazy) {
            this._endStream(() => {
              this.emit("fileclosed");
            });
          } else {
            this._rotate = true;
            this._endStream(() => this._rotateFile());
          }
        }
      }
    }.bind(this));
    if (i) {
      t();
    } else {
      this._drain = true;
      this._stream.once("drain", () => {
        this._drain = false;
        t();
      });
    }
    d("written", i, this._drain);
    this.finishIfEnding();
    return i;
  }
  query(e, t) {
    if (typeof e == "function") {
      t = e;
      e = {};
    }
    e = function (e) {
      (e = e || {}).rows = e.rows || e.limit || 10;
      e.start = e.start || 0;
      e.until = e.until || new Date();
      if (typeof e.until != "object") {
        e.until = new Date(e.until);
      }
      e.from = e.from || e.until - 86400000;
      if (typeof e.from != "object") {
        e.from = new Date(e.from);
      }
      e.order = e.order || "desc";
      return e;
    }(e);
    const n = i.join(this.dirname, this.filename);
    let s = "";
    let o = [];
    let a = 0;
    const l = r.createReadStream(n, {
      encoding: "utf8"
    });
    function c(t, n) {
      try {
        const n = JSON.parse(t);
        if (function (t) {
          if (!t) {
            return;
          }
          if (typeof t != "object") {
            return;
          }
          const n = new Date(t.timestamp);
          return (!e.from || !(n < e.from)) && (!e.until || !(n > e.until)) && (!e.level || e.level === t.level) || undefined;
        }(n)) {
          (function (t) {
            if (e.rows && o.length >= e.rows && e.order !== "desc") {
              if (l.readable) {
                l.destroy();
              }
            } else {
              if (e.fields) {
                t = e.fields.reduce((e, n) => {
                  e[n] = t[n];
                  return e;
                }, {});
              }
              if (e.order === "desc" && o.length >= e.rows) {
                o.shift();
              }
              o.push(t);
            }
          })(n);
        }
      } catch (e) {
        if (!n) {
          l.emit("error", e);
        }
      }
    }
    l.on("error", e => {
      if (l.readable) {
        l.destroy();
      }
      if (t) {
        if (e.code !== "ENOENT") {
          return t(e);
        } else {
          return t(null, o);
        }
      }
    });
    l.on("data", t => {
      const n = (t = (s + t).split(/\n+/)).length - 1;
      let r = 0;
      for (; r < n; r++) {
        if (!e.start || a >= e.start) {
          c(t[r]);
        }
        a++;
      }
      s = t[n];
    });
    l.on("close", () => {
      if (s) {
        c(s, true);
      }
      if (e.order === "desc") {
        o = o.reverse();
      }
      if (t) {
        t(null, o);
      }
    });
  }
  stream(e = {}) {
    const t = i.join(this.dirname, this.filename);
    const n = new l();
    const r = {
      file: t,
      start: e.start
    };
    n.destroy = h(r, (e, t) => {
      if (e) {
        return n.emit("error", e);
      }
      try {
        n.emit("data", t);
        t = JSON.parse(t);
        n.emit("log", t);
      } catch (e) {
        n.emit("error", e);
      }
    });
    return n;
  }
  open() {
    if (this.filename) {
      if (!this._opening) {
        this._opening = true;
        this.stat((e, t) => {
          if (e) {
            return this.emit("error", e);
          }
          d("stat done: %s { size: %s }", this.filename, t);
          this._size = t;
          this._dest = this._createStream(this._stream);
          this._opening = false;
          this.once("open", () => {
            if (!this._stream.emit("rotate")) {
              this._rotate = false;
            }
          });
        });
      }
    }
  }
  stat(e) {
    const t = this._getFile();
    const n = i.join(this.dirname, t);
    r.stat(n, (r, i) => r && r.code === "ENOENT" ? (d("ENOENT\xA0ok", n), this.filename = t, e(null, 0)) : r ? (d(`err ${r.code} ${n}`), e(r)) : !i || this._needsNewFile(i.size) ? this._incFile(() => this.stat(e)) : (this.filename = t, void e(null, i.size)));
  }
  close(e) {
    if (this._stream) {
      this._stream.end(() => {
        if (e) {
          e();
        }
        this.emit("flush");
        this.emit("closed");
      });
    }
  }
  _needsNewFile(e) {
    e = e || this._size;
    return this.maxsize && e >= this.maxsize;
  }
  _onError(e) {
    this.emit("error", e);
  }
  _setupStream(e) {
    e.on("error", this._onError);
    return e;
  }
  _cleanupStream(e) {
    e.removeListener("error", this._onError);
    e.destroy();
    return e;
  }
  _rotateFile() {
    this._incFile(() => this.open());
  }
  _endStream(e = () => {}) {
    if (this._dest) {
      this._stream.unpipe(this._dest);
      this._dest.end(() => {
        this._cleanupStream(this._dest);
        e();
      });
    } else {
      e();
    }
  }
  _createStream(e) {
    const t = i.join(this.dirname, this.filename);
    d("create stream start", t, this.options);
    const n = r.createWriteStream(t, this.options).on("error", e => d(e)).on("close", () => d("close", n.path, n.bytesWritten)).on("open", () => {
      d("file open ok", t);
      this.emit("open", t);
      e.pipe(n);
      if (this.rotatedWhileOpening) {
        this._stream = new c();
        this._stream.setMaxListeners(30);
        this._rotateFile();
        this.rotatedWhileOpening = false;
        this._cleanupStream(n);
        e.end();
      }
    });
    d("create stream ok", t);
    return n;
  }
  _incFile(e) {
    d("_incFile", this.filename);
    const t = i.extname(this._basename);
    const n = i.basename(this._basename, t);
    const r = [];
    if (this.zippedArchive) {
      r.push(function (e) {
        const r = this._created > 0 && !this.tailable ? this._created : "";
        this._compressFile(i.join(this.dirname, `${n}${r}${t}`), i.join(this.dirname, `${n}${r}${t}.gz`), e);
      }.bind(this));
    }
    r.push(function (e) {
      if (this.tailable) {
        this._checkMaxFilesTailable(t, n, e);
      } else {
        this._created += 1;
        this._checkMaxFilesIncrementing(t, n, e);
      }
    }.bind(this));
    s(r, e);
  }
  _getFile() {
    const e = i.extname(this._basename);
    const t = i.basename(this._basename, e);
    const n = this.rotationFormat ? this.rotationFormat() : this._created;
    if (!this.tailable && this._created) {
      return `${t}${n}${e}`;
    } else {
      return `${t}${e}`;
    }
  }
  _checkMaxFilesIncrementing(e, t, n) {
    if (!this.maxFiles || this._created < this.maxFiles) {
      return setImmediate(n);
    }
    const s = this._created - this.maxFiles;
    const o = `${t}${s !== 0 ? s : ""}${e}${this.zippedArchive ? ".gz" : ""}`;
    const a = i.join(this.dirname, o);
    r.unlink(a, n);
  }
  _checkMaxFilesTailable(e, t, n) {
    const o = [];
    if (!this.maxFiles) {
      return;
    }
    const a = this.zippedArchive ? ".gz" : "";
    for (let n = this.maxFiles - 1; n > 1; n--) {
      o.push(function (n, s) {
        let o = `${t}${n - 1}${e}${a}`;
        const l = i.join(this.dirname, o);
        r.exists(l, c => {
          if (!c) {
            return s(null);
          }
          o = `${t}${n}${e}${a}`;
          r.rename(l, i.join(this.dirname, o), s);
        });
      }.bind(this, n));
    }
    s(o, () => {
      r.rename(i.join(this.dirname, `${t}${e}${a}`), i.join(this.dirname, `${t}1${e}${a}`), n);
    });
  }
  _compressFile(e, t, n) {
    r.access(e, r.F_OK, i => {
      if (i) {
        return n();
      }
      var s = o.createGzip();
      var a = r.createReadStream(e);
      var l = r.createWriteStream(t);
      l.on("finish", () => {
        r.unlink(e, n);
      });
      a.pipe(s).pipe(l);
    });
  }
  _createLogDirIfNotExist(e) {
    if (!r.existsSync(e)) {
      r.mkdirSync(e, {
        recursive: true
      });
    }
  }
};