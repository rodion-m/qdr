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
exports.CosyConfig = undefined;
exports.getCosyLspServerPid = function () {
  const e = p.getCosyInfo();
  if (!_.existsSync(e)) {
    return "";
  }
  let t = _.readFileSync(e).toString().trim();
  if (t && t.split("\n").length > 0) {
    return t.split("\n")[0];
  } else {
    return "";
  }
};
const l = o(require("./22037.js"));
const c = o(require("./89496.js"));
const u = require("./66758.js");
const d = require("./41809.js");
const _ = o(require("./57147.js"));
const h = a(require("./71017.js"));
const f = require("./41809.js");
class p {
  static checkWritePermission(e) {
    try {
      if (_.existsSync(e)) {
        _.accessSync(e, _.constants.W_OK);
        return true;
      } else {
        _.mkdirSync(e, {
          recursive: true
        });
        return true;
      }
    } catch (e) {
      return false;
    }
  }
  static getSystemArch() {
    let e;
    if (process.arch === "ia32" || process.arch === "x64") {
      e = "x86_64";
    } else {
      if (process.arch !== "arm64") {
        throw new Error(`Cosy does't support the architecture '${process.arch}'.`);
      }
      e = "aarch64";
    }
    return e;
  }
  static getPlatformName() {
    let e = null;
    if (process.platform === "win32") {
      e = "windows";
    } else if (process.platform === "darwin") {
      e = "darwin";
    } else {
      if (process.platform !== "linux") {
        throw new Error(`Qoder don't support the platform '${process.platform}'.`);
      }
      e = "linux";
    }
    return e;
  }
  static getIdeDataPath() {
    let e = "Qoder";
    if (process.env.VSCODE_DEV) {
      e = "code-oss-dev";
    }
    const t = process.env.VSCODE_PORTABLE;
    if (t) {
      return h.default.join(t, "user-data");
    }
    let n = process.env.VSCODE_APPDATA;
    if (n) {
      return h.default.join(n, e);
    }
    switch (process.platform) {
      case "win32":
        n = process.env.APPDATA;
        if (!n) {
          const e = process.env.USERPROFILE;
          if (typeof e != "string") {
            throw new Error("Windows: Unexpected undefined %USERPROFILE% environment variable");
          }
          n = h.default.join(e, "AppData", "Roaming");
        }
        break;
      case "darwin":
        n = h.default.join(l.homedir(), "Library", "Application Support");
        break;
      case "linux":
        n = process.env.XDG_CONFIG_HOME || h.default.join(l.homedir(), ".config");
        break;
      default:
        throw new Error("Platform not supported");
    }
    return h.default.join(n, e);
  }
  static getCosyBinParentPath() {
    return h.default.join(__dirname, "../");
  }
  static getCosyBinPath() {
    return h.default.join(__dirname, "../", "bin");
  }
  static getCosyDataPath() {
    if ((0, f.isQIDE)()) {
      return h.default.join(p.getIdeDataPath(), "SharedClientCache");
    } else {
      return p.getCosyBinParentPath();
    }
  }
  static getCosyInfo() {
    return h.default.join(p.getCosyDataPath(), ".info");
  }
  static getExecutableName() {
    if (p.getPlatformName() === u.PlatformEnum.Windows) {
      return "Qoder.exe";
    } else {
      return "Qoder";
    }
  }
  static getIdeVersion() {
    return (0, d.isOwnIDE)() && c.productVersion || c.version;
  }
  static getCosyTmpDirPath() {
    const e = p.getCosyDataPath();
    return h.default.join(e, "tmp", "vsc");
  }
  static isCosyRuleDirPath(e) {
    return !!e && e.replace(/\\/g, "/").includes(".qoder/rules");
  }
}
exports.CosyConfig = p;
p.SYSTEM_ARCH = p.getSystemArch();
p.PLATFORM_NAME = p.getPlatformName();
p.IDE_VERSION = p.getIdeVersion();
p.IDE_NAME = (0, d.isOwnIDE)() ? "Qoder IDE" : "vscode";
p.IDE_SERIES = (0, d.isOwnIDE)() ? "Qoder IDE" : "VSCode";
p.PUBLISHER = "aliyun";
p.PLUGIN_NAME = "Qoder";
p.APP_ROOT = c.env.appRoot;