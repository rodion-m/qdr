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
exports.CosyInfo = undefined;
exports.checkAndUpdateCosyBinary = async function (e = false) {
  return new Promise(async (t, n) => {
    try {
      const n = c.CosyConfig.getCosyBinParentPath();
      const i = c.CosyConfig.getCosyBinPath();
      _.Global.updateProgress = m.UpdateProgressEnum.Checking;
      if (!l.existsSync(n)) {
        try {
          l.mkdirSync(n, {
            recursive: true
          });
        } catch (e) {
          h.CosyLogger.error("fail to create cosy home directory " + e.message);
          return;
        }
      }
      if (!l.existsSync(i)) {
        l.mkdirSync(i, {
          recursive: true
        });
      }
      const s = g.default.join(n, "bin", "config.json");
      if (s !== undefined && l.existsSync(s) && (r = i, l.readdirSync(r).length !== 0)) {
        const t = l.readFileSync(s, "utf8");
        if (t && t.trim() !== "") {
          h.CosyLogger.info("check exist binary path, no need update.");
          _.Global.updateProgress = m.UpdateProgressEnum.NoUpdateNeeded;
        } else {
          await S(e);
        }
      } else {
        await S(e);
      }
      t();
    } catch (e) {
      h.CosyLogger.error("check update bin error: " + e?.message);
      _.Global.updateProgress = m.UpdateProgressEnum.UpdateError;
      n(e);
    }
    var r;
  });
};
exports.checkStartCosyAsync = async function (e = false) {
  setTimeout(async () => {
    if (C(_.Global.extensionRoot)) {
      let t = false;
      _.Global.updateProgress = m.UpdateProgressEnum.Starting;
      let n = O();
      if (n && n.pid) {
        if (!(await d.ProcessUtils.checkWsAlive(n.port))) {
          t = true;
          h.CosyLogger.info(`Process[pid=${n.pid}, port=${n.port}] check port not alive, start process now.`);
          await M(c.CosyConfig.getCosyBinPath(), e);
        }
      } else {
        t = true;
        h.CosyLogger.info("Read cosy info empty, start process now. ");
        await M(c.CosyConfig.getCosyBinPath(), e);
      }
      if (t) {
        await (0, f.waitFnTime)(b() ? 10000 : 3000);
      }
      if (_.Global.updateProgress !== m.UpdateProgressEnum.UpdateError) {
        if (_.Global.languageClient) {
          if (!_.Global.languageClient.isWsOpen() && !(await u.CosyUtils.checkCosyWsState(true))) {
            _.Global.languageClient.reconnect();
          }
        } else {
          let e = new p.LanguageClient();
          _.Global.languageClient = e;
          e.initialize();
        }
      }
      if (_.Global.updateProgress < 10) {
        for (let e = 0; e < 10 && (h.CosyLogger.info("try to create ws connection" + (e > 0 ? `,retry times: ${e}` : "")), await (0, f.waitFnTime)(5000), !_.Global.languageClient.isWsOpen()); e++) {
          _.Global.languageClient.reconnect();
        }
        if (!_.Global.languageClient.isWsOpen() && (h.CosyLogger.error("create ws connection failed."), _.Global.updateProgress = m.UpdateProgressEnum.Error, e)) {
          throw new Error("create ws connection failed.");
        }
      } else {
        h.CosyLogger.info(`Current update progress: ${_.Global.updateProgress}`);
      }
    } else {
      const e = b() ? 30000 : 15000;
      const t = await k(undefined, e, 1000);
      if (t) {
        h.CosyLogger.info(`Got cosy info, now waiting for WebSocket port ${t.port} to be available`);
        if (!(await d.ProcessUtils.waitForWsAlive(t.port, 15000, 1000))) {
          h.CosyLogger.warn(`WebSocket port ${t.port} is not ready after timeout, will continue anyway`);
        }
      } else {
        h.CosyLogger.warn("Failed to get cosy info after starting new process, will continue anyway");
      }
      if (t) {
        if (_.Global.languageClient) {
          if (!_.Global.languageClient.isWsOpen() && !(await u.CosyUtils.checkCosyWsState(true))) {
            _.Global.languageClient.reconnect();
          }
        } else {
          let e = new p.LanguageClient();
          _.Global.languageClient = e;
          e.initialize();
        }
      }
    }
  });
};
exports.initOrUpdateBinary = S;
exports.readCosyInfo = O;
exports.waitForCosyInfo = k;
exports.getProcessFromInfoFileAndKill = I;
const l = o(require("./57147.js"));
const c = require("./6474.js");
const u = require("./78262.js");
const d = require("./21234.js");
const _ = require("./77893.js");
const h = require("./7137.js");
const f = require("./23530.js");
const p = require("./39339.js");
const m = require("./84044.js");
const g = a(require("./71017.js"));
const y = require("./22037.js");
var b = d.ProcessUtils.isWindowsOS;
const w = "cosy.core.version";
let T = false;
let E = -1;
async function M(e, t) {
  let n = new Date().getTime();
  if (!T && (!(E > 0) || !(n - E < 30000))) {
    E = n;
    T = true;
    try {
      h.CosyLogger.info("try to start process.");
      let n = function (e) {
        if (!l.existsSync(e)) {
          return;
        }
        const t = l.readdirSync(e);
        if (t.length === 0) {
          h.CosyLogger.info("no cosy binaries, try later.");
          return;
        }
        if (t.length === 1) {
          return t[0];
        }
        let n = "0.0.0";
        for (let e of t) {
          if (u.CosyUtils.isValidVersion(e) && u.CosyUtils.compareVersion(e, n) > 0) {
            n = e;
          }
        }
        return n;
      }(e);
      if (n === undefined) {
        h.CosyLogger.error("try to get bin version, but receive empty");
        _.Global.updateProgress = m.UpdateProgressEnum.UpdateError;
        if (t) {
          throw new Error("create ws connection failed.");
        }
        return;
      }
      const {
        executeBinPath: r,
        binaryPath: i
      } = function (e) {
        const t = g.default.join(e, `${c.CosyConfig.SYSTEM_ARCH}_${c.CosyConfig.getPlatformName()}`);
        try {
          if (function () {
            if (!b()) {
              return false;
            }
            const e = y.release();
            return parseInt(e?.split(".")[0], 10) < 10;
          }()) {
            const e = g.default.join(t, "Qoder.exe");
            const n = g.default.join(t, "QoderBak.exe");
            const r = g.default.join(t, "QoderWin7.exe");
            if (l.existsSync(r)) {
              if (l.existsSync(e)) {
                l.renameSync(e, n);
              }
              l.copyFileSync(r, e);
            }
          }
        } catch (e) {
          h.CosyLogger.error("fail to copy win7 binary file to target binary file" + e?.toString());
        }
        return {
          executeBinPath: g.default.join(t, c.CosyConfig.getExecutableName()),
          binaryPath: t
        };
      }(e);
      if (!l.existsSync(r)) {
        h.CosyLogger.warn("cannot find binaries, will try later. binary path: " + r);
        return;
      }
      v(g.default.dirname(r));
      d.ProcessUtils.startCosyProcess(r, i, t);
      h.CosyLogger.info("start process successfully. binPath=" + r);
    } catch (e) {
      h.CosyLogger.info("start cosy process error" + e.message);
    } finally {
      T = false;
    }
  }
}
function v(e) {
  if (l.existsSync(e)) {
    l.chmodSync(e, "755");
  }
  const t = l.readdirSync(e);
  if (t.length > 0) {
    for (const n of t) {
      let t = [e, n].join("/");
      if (l.statSync(t).isDirectory()) {
        v(t);
      } else {
        l.chmodSync(t, "755");
      }
    }
  }
  h.CosyLogger.trace("finish change binary permissions.");
}
async function S(e = false) {
  h.CosyLogger.info(`start update binary: ${_.Global.extensionRoot}`);
  if (e) {
    T = false;
    E = -1;
  } else {
    await I();
  }
  await async function (e) {
    h.CosyLogger.info("copyBin: start");
    _.Global.updateProgress = m.UpdateProgressEnum.Unzipping;
    const t = C(e);
    if (t === undefined) {
      h.CosyLogger.error("copyBin: binary directory not found");
      return;
    }
    const n = c.CosyConfig.getCosyBinPath();
    try {
      if (!l.existsSync(n)) {
        l.mkdirSync(n, {
          recursive: true
        });
      }
    } catch (e) {
      h.CosyLogger.error(`copyBin binary fail, can not mkdir ${n}, ${e}`);
    }
    const r = t.version;
    const i = `${c.CosyConfig.SYSTEM_ARCH}_${c.CosyConfig.PLATFORM_NAME}`;
    await async function (e, t, n, r) {
      return new Promise((i, s) => {
        try {
          h.CosyLogger.info(`copyBin: start copying files. version=${t}, platform=${n}`);
          if (l.existsSync(r)) {
            try {
              l.rmSync(r, {
                force: true,
                recursive: true
              });
              h.CosyLogger.info(`copyBin: cleared target directory ${r}`);
            } catch (e) {
              h.CosyLogger.warn(`copyBin: failed to clear target directory: ${e.message}`);
            }
          }
          l.mkdirSync(r, {
            recursive: true
          });
          const o = g.default.join(r, t);
          l.mkdirSync(o, {
            recursive: true
          });
          const a = g.default.join(e, t);
          if (l.existsSync(a)) {
            h.CosyLogger.info(`copyBin: copying version directory from ${a} to ${o}`);
            const e = g.default.join(a, n);
            const t = g.default.join(a, "extension");
            const r = g.default.join(o, n);
            const i = g.default.join(o, "extension");
            L(e, r);
            L(t, i);
          }
          const c = ["config.json", "env.json"];
          for (const t of c) {
            const n = g.default.join(e, t);
            const i = g.default.join(r, t);
            if (l.existsSync(n)) {
              l.copyFileSync(n, i);
              h.CosyLogger.info(`copyBin: copied config file ${t}`);
            }
          }
          const u = g.default.join(o, n);
          if (!l.existsSync(u)) {
            const e = `copyBin: platform directory not found after copy. platform=${n}`;
            h.CosyLogger.error(e);
            s(new Error(e));
            return;
          }
          const d = l.readdirSync(u);
          if (d.length === 0) {
            const e = `copyBin: no files found in platform directory. platform=${n}`;
            h.CosyLogger.error(e);
            s(new Error(e));
            return;
          }
          h.CosyLogger.info(`copyBin: successfully copied ${d.length} files for platform ${n}`);
          i();
        } catch (e) {
          h.CosyLogger.error("copyBin: error copying files: " + e.message);
          s(e);
        }
      });
    }(t.binPath, r, i, n);
    v(n);
  }(_.Global.extensionRoot);
}
function C(e) {
  const t = g.default.join(e, "../", "bin");
  if (!l.existsSync(t)) {
    return;
  }
  const n = l.readdirSync(t);
  if (n.length === 0) {
    return;
  }
  let r = "";
  try {
    const e = g.default.join(t, "config.json");
    if (l.existsSync(e)) {
      const t = l.readFileSync(e, "utf8");
      if (t && t.trim() !== "") {
        r = JSON.parse(t)[w];
      }
    }
  } catch (e) {
    h.CosyLogger.warn(`getExtensionBinPath: failed to read preferred version from config.json: ${e.message}`);
  }
  h.CosyLogger.info(`getExtensionBinPath: multiple versions found [${n.join(", ")}], selected latest: ${r}`);
  return {
    binPath: t,
    version: r
  };
}
function L(e, t) {
  if (!l.existsSync(e)) {
    return;
  }
  if (!l.existsSync(t)) {
    l.mkdirSync(t, {
      recursive: true
    });
  }
  const n = l.readdirSync(e);
  for (const r of n) {
    const n = g.default.join(e, r);
    const i = g.default.join(t, r);
    if (l.statSync(n).isDirectory()) {
      L(n, i);
    } else {
      l.copyFileSync(n, i);
    }
  }
}
class P {}
function O(e) {
  let t = g.default.join(e || c.CosyConfig.getCosyDataPath(), ".info");
  if (!l.existsSync(t)) {
    h.CosyLogger.info(".info not exist. infoFile=" + t);
    return;
  }
  h.CosyLogger.info(".info exist. infoFile=" + t);
  let n = l.readFileSync(t, "utf8");
  if (!n || n.length <= 0) {
    return;
  }
  let r = n.split("\n");
  let i = new P();
  i.port = parseInt(r[0]);
  i.pid = parseInt(r[1]);
  return i;
}
async function k(e, t = 60000, n = 1000) {
  const r = Date.now();
  const i = g.default.join(e || c.CosyConfig.getCosyDataPath(), ".info");
  for (h.CosyLogger.info(`Starting to wait for cosy info file ${i} to be available, timeout: ${t}ms, retry interval: ${n}ms`); Date.now() - r < t;) {
    try {
      const t = O(e);
      if (t && t.port && t.pid && !isNaN(t.port) && !isNaN(t.pid) && t.port > 0 && t.pid > 0) {
        h.CosyLogger.info(`Cosy info file is now available after ${Date.now() - r}ms, port: ${t.port}, pid: ${t.pid}`);
        return t;
      }
    } catch (e) {
      h.CosyLogger.warn(`Error reading cosy info file: ${e.message}`);
    }
    await new Promise(e => {
      setTimeout(e, n);
    });
  }
  h.CosyLogger.warn(`Cosy info file is still not available or invalid after ${t}ms timeout`);
}
async function I(e) {
  const t = O(e);
  h.CosyLogger.info("read info. pid=" + t?.pid);
  if (t && t.pid) {
    d.ProcessUtils.killProcess(t.pid);
    h.CosyLogger.info("kill process finish.");
  }
  const n = b() ? 2000 : 50;
  await (0, f.waitFnTime)(n);
}
exports.CosyInfo = P;