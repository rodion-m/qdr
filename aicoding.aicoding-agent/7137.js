var r;
var i = this && this.__createBinding || (Object.create ? function (e, t, n, r = n) {
  var i = Object.getOwnPropertyDescriptor(t, n);
  if (!i || !!("get" in i ? !t.__esModule : i.writable || i.configurable)) {
    i = {
      enumerable: true,
      get: function () {
        return t[n];
      }
    };
  }
  Object.defineProperty(e, r, i);
} : function (e, t, n, r = n) {
  e[r] = t[n];
});
var s = this && this.__setModuleDefault || (Object.create ? function (e, t) {
  Object.defineProperty(e, "default", {
    enumerable: true,
    value: t
  });
} : function (e, t) {
  e.default = t;
});
var o = this && this.__importStar || (r = function (e) {
  r = Object.getOwnPropertyNames || function (e) {
    var t = [];
    for (var n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        t[t.length] = n;
      }
    }
    return t;
  };
  return r(e);
}, function (e) {
  if (e && e.__esModule) {
    return e;
  }
  var t = {};
  if (e != null) {
    for (var n = r(e), o = 0; o < n.length; o++) {
      if (n[o] !== "default") {
        i(t, e, n[o]);
      }
    }
  }
  s(t, e);
  return t;
});
var a = this && this.__importDefault || function (e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e
    };
  }
};
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CosyLogger = exports.LogLevel = undefined;
const l = o(require("./89496.js"));
const c = require("./77893.js");
const u = require("./27116.js");
const d = a(require("./41756.js"));
var _;
(function (e) {
  e[e.Off = 0] = "Off";
  e[e.Debug = 1] = "Debug";
  e[e.Trace = 2] = "Trace";
  e[e.Info = 3] = "Info";
  e[e.Warning = 4] = "Warning";
  e[e.Error = 5] = "Error";
})(_ || (exports.LogLevel = _ = {}));
class h {
  get logLevel() {
    const e = c.Global.extensionContext.workspaceState.get(u.Constants.LOG_LEVEL) || "Info";
    return _[e];
  }
  log(e, t, ...n) {
    switch (e) {
      case _?.Trace:
        this.trace(t, ...n);
        break;
      case _?.Debug:
        this.debug(t, ...n);
        break;
      case _?.Info:
        this.info(t, ...n);
        break;
      case _?.Warning:
        this.warn(t, ...n);
        break;
      case _?.Error:
        this.error(t, ...n);
    }
  }
  getTime() {
    const e = new Date();
    return `${e.getFullYear()}-${(e.getMonth() + 1).toString().padStart(2, "0")}-${e.getDate().toString().padStart(2, "0")} ${e.getHours().toString().padStart(2, "0")}:${e.getMinutes().toString().padStart(2, "0")}:${e.getSeconds().toString().padStart(2, "0")}.${e.getMilliseconds().toString().padStart(3, "0")}`;
  }
  isDebugEnabled() {
    return false;
  }
  isTraceEnabled() {
    return _?.Trace >= this.logLevel;
  }
  isInfoEnabled() {
    return _?.Info >= this.logLevel;
  }
  isWarnEnabled() {
    return _?.Warning >= this.logLevel;
  }
  isErrorEnabled() {
    return _?.Error >= this.logLevel;
  }
  info(e, ...t) {
    if (this.isInfoEnabled()) {
      h.logChannel.appendLine?.(`${this.getTime()} [info] ${e}`);
      d.default.info(e);
    }
  }
  debug(e, ...t) {
    if (this.isDebugEnabled()) {
      h.logChannel.appendLine?.(`${this.getTime()} [debug] ${e}`);
      d.default.debug(e);
      console.log(e, ...t);
    }
  }
  trace(e, ...t) {
    if (this.isTraceEnabled()) {
      h.logChannel.appendLine?.(`${this.getTime()} [trace] ${e}`);
      d.default.verbose(e);
      console.log(e, ...t);
    }
  }
  error(e, ...t) {
    if (this.isErrorEnabled()) {
      h.logChannel.appendLine?.(`${this.getTime()} [error] ${e}`);
      d.default.error(e);
      console.log(e, ...t);
    }
  }
  warn(e, ...t) {
    if (this.isWarnEnabled()) {
      h.logChannel.appendLine?.(`${this.getTime()} [warn] ${e}`);
      console.log(e, ...t);
    }
  }
}
h.logChannel = l.window.createOutputChannel("Qoder");
exports.CosyLogger = new h();