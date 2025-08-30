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
exports.ProcessUtils = undefined;
const l = o(require("./32081.js"));
const c = o(require("./22037.js"));
const u = require("./7137.js");
const d = a(require("./57147.js"));
const _ = o(require("./89496.js"));
const h = a(require("./71017.js"));
const f = require("./6474.js");
const p = require("./8777.js");
const m = require("./77893.js");
const g = require("./84044.js");
const y = require("./41809.js");
const b = require("./4914.js");
var w;
(function (e) {
  function t(e, t, n) {
    return l.exec(e, {
      encoding: "buffer"
    }, (n, r, i) => {
      let s = new TextDecoder(t).decode(r);
      let o = new TextDecoder(t).decode(i);
      let a = o && o !== "" ? u.LogLevel.Warning : u.LogLevel.Debug;
      u.CosyLogger.log(a, `retry start Qoder process command=${e}, output=${s}, stderr=${o}`);
      if (o && o !== "") {
        w(o);
      }
    });
  }
  function n() {
    let e = false;
    try {
      const t = h.default.win32.join("C:", "Windows", "System32", "cmd.exe");
      u.CosyLogger.trace("cmdExeFilePath:" + t);
      d.default.accessSync(t, d.default.constants.F_OK | d.default.constants.X_OK);
      u.CosyLogger.trace("cmdExeFilePath:" + t + " exist");
      e = true;
    } catch (e) {}
    return e;
  }
  function r(t, r = false) {
    function i(e) {
      if (e.includes("(")) {
        e = e.replace("(", "^(");
      }
      if (e.includes(")")) {
        e = e.replace(")", "^)");
      }
      if (e.includes("&")) {
        e = e.replace("&", "^&");
      }
      e = "\"" + e + "\"";
      u.CosyLogger.trace("processed windows binary path :" + e);
      return e;
    }
    const s = [];
    if (r || n()) {
      s.push("C:\\Windows\\System32\\cmd.exe");
    } else {
      s.push("cmd");
    }
    s.push("/c");
    const o = [];
    if (e.isWindowsOS()) {
      t = i(t);
    }
    o.push(t);
    o.push("start");
    if ((0, y.isQIDE)()) {
      o.push("--workDir");
      o.push(i(f.CosyConfig.getCosyDataPath()));
    }
    const a = o.join(" ");
    s.push(`"${a}"`);
    return s.join(" ");
  }
  async function i(e) {
    let t = new Promise((t, n) => {
      try {
        let n = "ws://127.0.0.1:" + e;
        let r = new p.WebSocket(n, {
          handshakeTimeout: 1000
        });
        r.onopen = () => {
          r.close();
          t(true);
        };
      } catch (e) {
        u.CosyLogger.error("checkWsAlive error " + e.message);
        t(false);
      }
    });
    const n = new Promise((e, t) => {
      setTimeout(() => {
        e(false);
      }, 1000);
    });
    return Promise.race([t, n]);
  }
  function s() {
    const e = c.platform();
    return e && e.startsWith("win");
  }
  function o() {
    const e = c.platform();
    return e && (e.startsWith("mac") || e.startsWith("darwin"));
  }
  function a() {
    const e = c.platform();
    return e && (e.endsWith("nux") || e.endsWith("nix"));
  }
  function w(e) {
    if (e && e.includes("dgraph-io")) {
      u.CosyLogger.info("Qoder recover from local db index crash");
      let e = f.CosyConfig.getCosyDataPath();
      let t = h.default.join(e, "tmp");
      if (d.default.existsSync(t)) {
        d.default.rmSync(t, {
          recursive: true,
          force: true
        });
      }
      return true;
    }
    return false;
  }
  e.killProcess = function (e) {
    u.CosyLogger.info("start kill Qoder process, pid=" + e);
    let t = s() ? function (e, t = false) {
      const r = [];
      if (t || n()) {
        r.push("C:\\Windows\\System32\\cmd.exe");
      } else {
        r.push("cmd");
      }
      r.push("/c", `taskkill /F /PID ${e}`);
      return r.join(" ");
    }(e) : `kill ${e}`;
    try {
      m.Global?.languageClient?.killGoProcess();
      setTimeout(() => {
        l.spawnSync(t, {
          encoding: "buffer",
          shell: true
        });
      }, 50);
      u.CosyLogger.info("kill Qoder process finished");
    } catch (e) {
      u.CosyLogger.error(`kill Qoder process failed, error=${e.message}`);
    }
  };
  e.startCosyProcess = function (n, i, c) {
    let _ = function () {
      try {
        if (s()) {
          try {
            const e = l.execSync("chcp").toString().split(":")[1].trim();
            let t = b.encodingExists(`cp${e}`) ? `cp${e}` : "utf-8";
            if (t === "cp936") {
              return "gbk";
            } else {
              return t;
            }
          } catch (e) {
            return "gbk";
          }
        } else {
          if (o()) {
            return "utf-8";
          }
          if (a()) {
            try {
              const e = d.default.readFileSync("/etc/locale.conf", "utf-8").match(/CHARSET=(.*)/);
              if (e) {
                return e[1].toLowerCase();
              } else {
                return "utf-8";
              }
            } catch (e) {
              return "utf-8";
            }
          }
        }
      } catch (e) {
        u.CosyLogger.warn("get system default encoding error." + e.message);
      }
      return "utf-8";
    }();
    let h = e.isWindowsOS() ? r(n) : function (e) {
      const t = [];
      t.push(e);
      t.push("start");
      if ((0, y.isQIDE)()) {
        t.push("--workDir");
        t.push(`"${f.CosyConfig.getCosyDataPath()}"`);
      }
      return t.join(" ");
    }(n);
    try {
      let e = l.exec(h, {
        encoding: "buffer"
      }, (i, o, a) => {
        let l = new TextDecoder(_).decode(o);
        let c = new TextDecoder(_).decode(a);
        let d = c && c !== "" ? u.LogLevel.Warning : u.LogLevel.Debug;
        u.CosyLogger.log(d, `start Qoder process command=${h}, output=${l}, stderr=${c}`);
        if (c && c !== "") {
          if (w(c)) {
            e = t(h, _);
          } else if (s()) {
            h = r(n, true);
            e = t(h, _);
          }
        }
      });
      if (e) {
        e.addListener("exit", (t, n) => {
          m.Global.updateProgress = g.UpdateProgressEnum.Error;
          u.CosyLogger.info(`Qoder process exit. pid=${e.pid}, code=${t}, signal=${n}`);
          if (c) {
            throw new Error("create ws connection failed.");
          }
        });
        e.addListener("error", t => {
          m.Global.updateProgress = g.UpdateProgressEnum.Error;
          u.CosyLogger.warn(`Qoder process error. pid=${e.pid}, error=${t.message}`);
          if (c) {
            throw new Error("create ws connection failed.");
          }
        });
      }
    } catch (e) {}
  };
  "[, ], *, ?, $, ., {, }, (, ), |, +, -, !".split(",").map(e => e.trim());
  s();
  e.checkWsAlive = i;
  e.waitForWsAlive = async function (e, t = 60000, n = 1000) {
    const r = Date.now();
    for (u.CosyLogger.info(`Starting to wait for WebSocket port ${e} to be available, timeout: ${t}ms, retry interval: ${n}ms`); Date.now() - r < t;) {
      try {
        if (await i(e)) {
          u.CosyLogger.info(`WebSocket port ${e} is now available after ${Date.now() - r}ms`);
          return true;
        }
      } catch (t) {
        u.CosyLogger.warn(`Error checking WebSocket port ${e}: ${t.message}`);
      }
      await new Promise(e => {
        setTimeout(e, n);
      });
    }
    u.CosyLogger.warn(`WebSocket port ${e} is still not available after ${t}ms timeout`);
    return false;
  };
  e.isWindowsOS = s;
  e.isMacOS = o;
  e.isUnixLikeOS = a;
  e.getWinVscodeBinPath = function () {
    let e = process.env.VSCODE_CWD;
    if (e === undefined) {
      u.CosyLogger.warn("restart code, env['VSCODE_CWD'] not configured.");
    } else {
      u.CosyLogger.trace("win env['VSCODE_CWD']: " + e);
    }
    if (e && e !== "") {
      return h.default.resolve(e, `${_.env.appName.replace("Visual Studio ", "")}.exe`);
    }
    let t = function () {
      let e = process.env.PATH;
      u.CosyLogger.trace("win env['PATH']: " + e);
      if (!e || e === "") {
        return;
      }
      const t = e.split(";");
      for (const e of t) {
        if (e && e.includes("Microsoft VS Code")) {
          return e;
        }
      }
    }();
    if (t && t !== "") {
      return t;
    } else {
      return function () {
        let e = process.execPath;
        u.CosyLogger.trace("vscode exec path: " + e);
        return e;
      }();
    }
  };
})(w || (exports.ProcessUtils = w = {}));