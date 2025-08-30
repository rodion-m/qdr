const {
  Stream: r,
  Transform: i
} = require("./70514.js");
const s = require("./78058.js");
const {
  LEVEL: o,
  SPLAT: a
} = require("./15396.js");
const l = require("./24970.js");
const c = require("./5120.js");
const u = require("./35724.js");
const d = require("./54201.js");
const _ = require("./20046.js");
const {
  warn: h
} = require("./82850.js");
const f = require("./40448.js");
const p = /%[scdjifoO%]/g;
class m extends i {
  constructor(e) {
    super({
      objectMode: true
    });
    this.configure(e);
  }
  child(e) {
    const t = this;
    return Object.create(t, {
      write: {
        value: function (n) {
          const r = Object.assign({}, e, n);
          if (n instanceof Error) {
            r.stack = n.stack;
            r.message = n.message;
          }
          t.write(r);
        }
      }
    });
  }
  configure({
    silent: e,
    format: t,
    defaultMeta: r,
    levels: i,
    level: s = "info",
    exitOnError: o = true,
    transports: a,
    colors: l,
    emitErrs: d,
    formatters: _,
    padLevels: h,
    rewriters: p,
    stripColors: m,
    exceptionHandlers: g,
    rejectionHandlers: y
  } = {}) {
    if (this.transports.length) {
      this.clear();
    }
    this.silent = e;
    this.format = t || this.format || require("./13922.js")();
    this.defaultMeta = r || null;
    this.levels = i || this.levels || f.npm.levels;
    this.level = s;
    if (this.exceptions) {
      this.exceptions.unhandle();
    }
    if (this.rejections) {
      this.rejections.unhandle();
    }
    this.exceptions = new c(this);
    this.rejections = new u(this);
    this.profilers = {};
    this.exitOnError = o;
    if (a) {
      (a = Array.isArray(a) ? a : [a]).forEach(e => this.add(e));
    }
    if (l || d || _ || h || p || m) {
      throw new Error(["{ colors, emitErrs, formatters, padLevels, rewriters, stripColors } were removed in winston@3.0.0.", "Use a custom winston.format(function) instead.", "See: https://github.com/winstonjs/winston/tree/master/UPGRADE-3.0.md"].join("\n"));
    }
    if (g) {
      this.exceptions.handle(g);
    }
    if (y) {
      this.rejections.handle(y);
    }
  }
  isLevelEnabled(e) {
    const t = g(this.levels, e);
    if (t === null) {
      return false;
    }
    const n = g(this.levels, this.level);
    return n !== null && (this.transports && this.transports.length !== 0 ? this.transports.findIndex(e => {
      let r = g(this.levels, e.level);
      if (r === null) {
        r = n;
      }
      return r >= t;
    }) !== -1 : n >= t);
  }
  log(e, t, ...n) {
    if (arguments.length === 1) {
      e[o] = e.level;
      this._addDefaultMeta(e);
      this.write(e);
      return this;
    }
    if (arguments.length === 2) {
      if (t && typeof t == "object") {
        t[o] = t.level = e;
        this._addDefaultMeta(t);
        this.write(t);
        return this;
      } else {
        t = {
          [o]: e,
          level: e,
          message: t
        };
        this._addDefaultMeta(t);
        this.write(t);
        return this;
      }
    }
    const [r] = n;
    if (typeof r == "object" && r !== null && (!t || !t.match || !t.match(p))) {
      const i = Object.assign({}, this.defaultMeta, r, {
        [o]: e,
        [a]: n,
        level: e,
        message: t
      });
      if (r.message) {
        i.message = `${i.message} ${r.message}`;
      }
      if (r.stack) {
        i.stack = r.stack;
      }
      if (r.cause) {
        i.cause = r.cause;
      }
      this.write(i);
      return this;
    }
    this.write(Object.assign({}, this.defaultMeta, {
      [o]: e,
      [a]: n,
      level: e,
      message: t
    }));
    return this;
  }
  _transform(e, t, n) {
    if (this.silent) {
      return n();
    }
    e[o] ||= e.level;
    if (!this.levels[e[o]] && this.levels[e[o]] !== 0) {
      console.error("[winston] Unknown logger level: %s", e[o]);
    }
    if (!this._readableState.pipes) {
      console.error("[winston] Attempt to write logs with no transports, which can increase memory usage: %j", e);
    }
    try {
      this.push(this.format.transform(e, this.format.options));
    } finally {
      this._writableState.sync = false;
      n();
    }
  }
  _final(e) {
    const t = this.transports.slice();
    s(t, (e, t) => {
      if (!e || e.finished) {
        return setImmediate(t);
      }
      e.once("finish", t);
      e.end();
    }, e);
  }
  add(e) {
    const t = !l(e) || e.log.length > 2 ? new d({
      transport: e
    }) : e;
    if (!t._writableState || !t._writableState.objectMode) {
      throw new Error("Transports must WritableStreams in objectMode. Set { objectMode: true }.");
    }
    this._onEvent("error", t);
    this._onEvent("warn", t);
    this.pipe(t);
    if (e.handleExceptions) {
      this.exceptions.handle();
    }
    if (e.handleRejections) {
      this.rejections.handle();
    }
    return this;
  }
  remove(e) {
    if (!e) {
      return this;
    }
    let t = e;
    if (!l(e) || e.log.length > 2) {
      t = this.transports.filter(t => t.transport === e)[0];
    }
    if (t) {
      this.unpipe(t);
    }
    return this;
  }
  clear() {
    this.unpipe();
    return this;
  }
  close() {
    this.exceptions.unhandle();
    this.rejections.unhandle();
    this.clear();
    this.emit("close");
    return this;
  }
  setLevels() {
    h.deprecated("setLevels");
  }
  query(e, t) {
    if (typeof e == "function") {
      t = e;
      e = {};
    }
    e = e || {};
    const n = {};
    const r = Object.assign({}, e.query || {});
    s(this.transports.filter(e => !!e.query), function (t, i) {
      (function (t, n) {
        if (e.query && typeof t.formatQuery == "function") {
          e.query = t.formatQuery(r);
        }
        t.query(e, (r, i) => {
          if (r) {
            return n(r);
          }
          if (typeof t.formatResults == "function") {
            i = t.formatResults(i, e.format);
          }
          n(null, i);
        });
      })(t, (e, r) => {
        if (i) {
          if (r = e || r) {
            n[t.name] = r;
          }
          i();
        }
        i = null;
      });
    }, () => t(null, n));
  }
  stream(e = {}) {
    const t = new r();
    const n = [];
    t._streams = n;
    t.destroy = () => {
      let e = n.length;
      while (e--) {
        n[e].destroy();
      }
    };
    this.transports.filter(e => !!e.stream).forEach(r => {
      const i = r.stream(e);
      if (i) {
        n.push(i);
        i.on("log", e => {
          e.transport = e.transport || [];
          e.transport.push(r.name);
          t.emit("log", e);
        });
        i.on("error", e => {
          e.transport = e.transport || [];
          e.transport.push(r.name);
          t.emit("error", e);
        });
      }
    });
    return t;
  }
  startTimer() {
    return new _(this);
  }
  profile(e, ...t) {
    const n = Date.now();
    if (this.profilers[e]) {
      const r = this.profilers[e];
      delete this.profilers[e];
      if (typeof t[t.length - 2] == "function") {
        console.warn("Callback function no longer supported as of winston@3.0.0");
        t.pop();
      }
      const i = typeof t[t.length - 1] == "object" ? t.pop() : {};
      i.level = i.level || "info";
      i.durationMs = n - r;
      i.message = i.message || e;
      return this.write(i);
    }
    this.profilers[e] = n;
    return this;
  }
  handleExceptions(...e) {
    console.warn("Deprecated: .handleExceptions() will be removed in winston@4. Use .exceptions.handle()");
    this.exceptions.handle(...e);
  }
  unhandleExceptions(...e) {
    console.warn("Deprecated: .unhandleExceptions() will be removed in winston@4. Use .exceptions.unhandle()");
    this.exceptions.unhandle(...e);
  }
  cli() {
    throw new Error(["Logger.cli() was removed in winston@3.0.0", "Use a custom winston.formats.cli() instead.", "See: https://github.com/winstonjs/winston/tree/master/UPGRADE-3.0.md"].join("\n"));
  }
  _onEvent(e, t) {
    if (!t["__winston" + e]) {
      t["__winston" + e] = function (n) {
        if (e === "error" && !this.transports.includes(t)) {
          this.add(t);
        }
        this.emit(e, n, t);
      }.bind(this);
      t.on(e, t["__winston" + e]);
    }
  }
  _addDefaultMeta(e) {
    if (this.defaultMeta) {
      Object.assign(e, this.defaultMeta);
    }
  }
}
function g(e, t) {
  const n = e[t];
  if (n || n === 0) {
    return n;
  } else {
    return null;
  }
}
Object.defineProperty(m.prototype, "transports", {
  configurable: false,
  enumerable: true,
  get() {
    const {
      pipes: e
    } = this._readableState;
    if (Array.isArray(e)) {
      return e;
    } else {
      return [e].filter(Boolean);
    }
  }
});
module.exports = m;