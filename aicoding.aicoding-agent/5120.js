const r = require("./22037.js");
const i = require("./78058.js");
const s = require("./93420.js")("winston:exception");
const o = require("./33138.js");
const a = require("./77911.js");
const l = require("./25193.js");
module.exports = class {
  constructor(e) {
    if (!e) {
      throw new Error("Logger is required to handle exceptions");
    }
    this.logger = e;
    this.handlers = new Map();
  }
  handle(...e) {
    e.forEach(e => {
      if (Array.isArray(e)) {
        return e.forEach(e => this._addHandler(e));
      }
      this._addHandler(e);
    });
    if (!this.catcher) {
      this.catcher = this._uncaughtException.bind(this);
      process.on("uncaughtException", this.catcher);
    }
  }
  unhandle() {
    if (this.catcher) {
      process.removeListener("uncaughtException", this.catcher);
      this.catcher = false;
      Array.from(this.handlers.values()).forEach(e => this.logger.unpipe(e));
    }
  }
  getAllInfo(e) {
    let t = null;
    if (e) {
      t = typeof e == "string" ? e : e.message;
    }
    return {
      error: e,
      level: "error",
      message: [`uncaughtException: ${t || "(no error message)"}`, e && e.stack || "  No stack trace"].join("\n"),
      stack: e && e.stack,
      exception: true,
      date: new Date().toString(),
      process: this.getProcessInfo(),
      os: this.getOsInfo(),
      trace: this.getTrace(e)
    };
  }
  getProcessInfo() {
    return {
      pid: process.pid,
      uid: process.getuid ? process.getuid() : null,
      gid: process.getgid ? process.getgid() : null,
      cwd: process.cwd(),
      execPath: process.execPath,
      version: process.version,
      argv: process.argv,
      memoryUsage: process.memoryUsage()
    };
  }
  getOsInfo() {
    return {
      loadavg: r.loadavg(),
      uptime: r.uptime()
    };
  }
  getTrace(e) {
    return (e ? a.parse(e) : a.get()).map(e => ({
      column: e.getColumnNumber(),
      file: e.getFileName(),
      function: e.getFunctionName(),
      line: e.getLineNumber(),
      method: e.getMethodName(),
      native: e.isNative()
    }));
  }
  _addHandler(e) {
    if (!this.handlers.has(e)) {
      e.handleExceptions = true;
      const t = new l(e);
      this.handlers.set(e, t);
      this.logger.pipe(t);
    }
  }
  _uncaughtException(e) {
    const t = this.getAllInfo(e);
    const n = this._getExceptionHandlers();
    let r;
    let a = typeof this.logger.exitOnError == "function" ? this.logger.exitOnError(e) : this.logger.exitOnError;
    function l() {
      s("doExit", a);
      s("process._exiting", process._exiting);
      if (a && !process._exiting) {
        if (r) {
          clearTimeout(r);
        }
        process.exit(1);
      }
    }
    if (!n.length && a) {
      console.warn("winston: exitOnError cannot be true with no exception handlers.");
      console.warn("winston: not exiting process.");
      a = false;
    }
    if (!n || n.length === 0) {
      return process.nextTick(l);
    }
    i(n, (e, t) => {
      const n = o(t);
      const r = e.transport || e;
      function i(e) {
        return () => {
          s(e);
          n();
        };
      }
      r._ending = true;
      r.once("finish", i("finished"));
      r.once("error", i("error"));
    }, () => a && l());
    this.logger.log(t);
    if (a) {
      r = setTimeout(l, 3000);
    }
  }
  _getExceptionHandlers() {
    return this.logger.transports.filter(e => (e.transport || e).handleExceptions);
  }
};