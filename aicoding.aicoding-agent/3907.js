const r = require("./57147.js");
const i = require("./22037.js");
const s = require("./71017.js");
const o = require("./73837.js");
const a = require("./59796.js");
const l = require("./49807.js");
const c = require("./15396.js").MESSAGE;
const u = require("./12781.js").PassThrough;
const d = require("./71037.js");
const _ = {
  json: false,
  colorize: false,
  eol: i.EOL,
  logstash: null,
  prettyPrint: false,
  label: null,
  stringify: false,
  depth: null,
  showLevel: true,
  timestamp: () => new Date().toISOString()
};
const h = function (e) {
  e = e || {};
  d.call(this, e);
  this.options = Object.assign({}, _, e);
  if (e.stream) {
    (function (t) {
      Array.prototype.slice.call(arguments, 1).forEach(n => {
        if (e[n]) {
          throw new Error("Cannot set " + n + " and " + t + " together");
        }
      });
    })("stream", "filename", "maxsize");
    this.logStream = new u();
    this.logStream.pipe(e.stream);
  } else {
    this.filename = e.filename ? s.basename(e.filename) : "winston.log";
    this.dirname = e.dirname || s.dirname(e.filename);
    i = this.filename;
    if (/["<>|:*?\\/\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f]/g.test(i) || (t = this.dirname, /["<>|\x00\x01\x02\x03\x04\x05\x06\x07\x08\x09\x0a\x0b\x0c\x0d\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f]/g.test(t))) {
      throw new Error("Your path or filename contain an invalid character.");
    }
    this.logStream = require("./75293.js").getStream({
      filename: s.join(this.dirname, this.filename),
      frequency: e.frequency ? e.frequency : "custom",
      date_format: e.datePattern ? e.datePattern : "YYYY-MM-DD",
      verbose: false,
      size: function (e) {
        if (e && typeof e == "string") {
          if (e.toLowerCase().match(/^((?:0\.)?\d+)([kmg])$/)) {
            return e;
          }
        } else if (e && Number.isInteger(e)) {
          const t = Math.round(e / 1024);
          if (t === 0) {
            return "1k";
          } else {
            return t + "k";
          }
        }
        return null;
      }(e.maxSize),
      max_logs: e.maxFiles,
      end_stream: true,
      audit_file: e.auditFile ? e.auditFile : s.join(this.dirname, "." + l(e) + "-audit.json"),
      file_options: e.options ? e.options : {
        flags: "a"
      },
      utc: !!e.utc && e.utc,
      extension: e.extension ? e.extension : "",
      create_symlink: !!e.createSymlink && e.createSymlink,
      symlink_name: e.symlinkName ? e.symlinkName : "current.log",
      watch_log: !!e.watchLog && e.watchLog,
      audit_hash_type: e.auditHashType ? e.auditHashType : "sha256"
    });
    this.logStream.on("new", e => {
      this.emit("new", e);
    });
    this.logStream.on("rotate", (e, t) => {
      this.emit("rotate", e, t);
    });
    this.logStream.on("logRemoved", t => {
      if (e.zippedArchive) {
        const e = t.name + ".gz";
        try {
          r.unlinkSync(e);
        } catch (t) {
          if (t.code !== "ENOENT") {
            t.message = `Error occurred while removing ${e}: ${t.message}`;
            this.emit("error", t);
            return;
          }
        }
        this.emit("logRemoved", e);
        return;
      }
      this.emit("logRemoved", t.name);
    });
    if (e.zippedArchive) {
      this.logStream.on("rotate", e => {
        try {
          if (!r.existsSync(e)) {
            return;
          }
        } catch (t) {
          t.message = `Error occurred while checking existence of ${e}: ${t.message}`;
          this.emit("error", t);
          return;
        }
        try {
          if (r.existsSync(`${e}.gz`)) {
            return;
          }
        } catch (t) {
          t.message = `Error occurred while checking existence of ${e}.gz: ${t.message}`;
          this.emit("error", t);
          return;
        }
        const t = a.createGzip();
        const n = r.createReadStream(e);
        n.on("error", t => {
          t.message = `Error occurred while reading ${e}: ${t.message}`;
          this.emit("error", t);
        });
        const i = r.createWriteStream(e + ".gz");
        i.on("error", t => {
          t.message = `Error occurred while writing ${e}.gz: ${t.message}`;
          this.emit("error", t);
        });
        n.pipe(t).pipe(i).on("finish", () => {
          try {
            r.unlinkSync(e);
          } catch (t) {
            if (t.code !== "ENOENT") {
              t.message = `Error occurred while removing ${e}: ${t.message}`;
              this.emit("error", t);
              return;
            }
          }
          this.emit("archive", e + ".gz");
        });
      });
    }
    if (e.watchLog) {
      this.logStream.on("addWatcher", e => {
        this.emit("addWatcher", e);
      });
    }
  }
  var t;
  var i;
};
module.exports = h;
o.inherits(h, d);
h.prototype.name = "dailyRotateFile";
const f = function () {};
h.prototype.log = function (e, t) {
  t = t || f;
  this.logStream.write(e[c] + this.options.eol);
  this.emit("logged", e);
  t(null, true);
};
h.prototype.close = function () {
  if (this.logStream) {
    this.logStream.end(() => {
      this.emit("finish");
    });
  }
};
h.prototype.query = function (e, t) {
  if (typeof e == "function") {
    t = e;
    e = {};
  }
  if (!this.options.json) {
    throw new Error("query() may not be used without the json option being set to true");
  }
  if (!this.filename) {
    throw new Error("query() may not be used when initializing with a stream");
  }
  let n = [];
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
  const i = (() => {
    const e = new RegExp(this.filename.replace("%DATE%", ".*"), "i");
    return r.readdirSync(this.dirname).filter(t => s.basename(t).match(e));
  })();
  if (i.length === 0 && t) {
    t(null, n);
  }
  const o = l => {
    if (!l) {
      return;
    }
    const c = s.join(this.dirname, l);
    let d;
    let _ = "";
    if (l.endsWith(".gz")) {
      d = new u();
      const e = r.createReadStream(c);
      e.on("error", e => {
        e.message = `Error occurred while reading ${c}: ${e.message}`;
        d.emit("error", e);
      });
      e.pipe(a.createGunzip()).pipe(d);
    } else {
      d = r.createReadStream(c, {
        encoding: "utf8"
      });
    }
    function h(t, r) {
      try {
        const r = JSON.parse(t);
        if (!r || typeof r != "object") {
          return;
        }
        const i = new Date(r.timestamp);
        if (e.from && i < e.from || e.until && i > e.until || e.level && e.level !== r.level) {
          return;
        }
        n.push(r);
      } catch (e) {
        if (!r) {
          d.emit("error", e);
        }
      }
    }
    d.on("error", e => {
      if (d.readable) {
        d.destroy();
      }
      if (t) {
        if (e.code === "ENOENT") {
          return t(null, n);
        } else {
          return t(e);
        }
      }
    });
    d.on("data", e => {
      const t = (e = (_ + e).split(/\n+/)).length - 1;
      for (let n = 0; n < t; n++) {
        h(e[n]);
      }
      _ = e[t];
    });
    d.on("end", () => {
      if (_) {
        h(_, true);
      }
      if (i.length) {
        o(i.shift());
      } else if (t) {
        n.sort((e, t) => {
          const n = new Date(e.timestamp).getTime();
          const r = new Date(t.timestamp).getTime();
          if (n > r) {
            return 1;
          } else if (n < r) {
            return -1;
          } else {
            return 0;
          }
        });
        if (e.order === "desc") {
          n = n.reverse();
        }
        const r = e.start || 0;
        const i = e.limit || n.length;
        n = n.slice(r, r + i);
        if (e.fields) {
          n = n.map(t => {
            const n = {};
            e.fields.forEach(e => {
              n[e] = t[e];
            });
            return n;
          });
        }
        t(null, n);
      }
    });
  };
  o(i.shift());
};