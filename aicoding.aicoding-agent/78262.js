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
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CosyUtils = undefined;
const a = o(require("./89496.js"));
const l = require("./6474.js");
const c = require("./77893.js");
const u = require("./62481.js");
const d = require("./14499.js");
const _ = require("./7137.js");
const h = require("./21363.js");
const f = require("./5712.js");
var p;
(function (e) {
  function t(e) {
    return e == null;
  }
  function n() {
    let e = new Date().getTime();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (t) {
      var n = (e + Math.random() * 16) % 16 | 0;
      e = Math.floor(e / 16);
      return (t === "x" ? n : n & 3 | 8).toString(16);
    });
  }
  e.isNullOrUndefined = t;
  e.isNotNullOrUndefined = function (e) {
    return !t(e);
  };
  e.length = function (e) {
    if (e == null) {
      return 0;
    }
    if (e instanceof Array) {
      return e.length;
    }
    throw new Error("Invalid type");
  };
  e.generateUUID = n;
  e.generateShortUuid = function (e) {
    let t = n();
    if (e > t.length) {
      return t;
    }
    let r = t.substring(0, e);
    if (r.endsWith("-")) {
      r = r.substring(0, r.length - 1);
    }
    return r;
  };
  e.configIdeProps = function (e) {
    e.ideVersion = l.CosyConfig.IDE_VERSION;
    e.idePlatform = l.CosyConfig.IDE_NAME;
    e.ideSeries = l.CosyConfig.IDE_SERIES;
    e.pluginPublisher = l.CosyConfig.PUBLISHER;
    e.pluginName = l.CosyConfig.PLUGIN_NAME;
    e.appRoot = l.CosyConfig.APP_ROOT;
    e.pluginVersion = (0, d.getExtensionVersion)(c.Global.extensionContext.extension.packageJSON);
    e.allowStatistics = c.Global.settings.allowStatistics;
    e.preferredLanguage = (0, f.getPreferredLanguage)(h.SettingKey.PreferredLanguageForAIResponse);
    const t = a.workspace.getConfiguration(h.Settings.CONFIG_KEY).get(h.SettingKey.isEnableAutoMemory);
    e.isEnableAutoMemory = !!t;
  };
  e.compareVersion = function (e, t) {
    if (e === t) {
      return 0;
    }
    if (t === undefined) {
      return 1;
    }
    const n = e.split(".");
    const r = t.split(".");
    for (let e = 0; e < Math.max(n.length, r.length); e++) {
      const t = parseInt(n[e]) || 0;
      const i = parseInt(r[e]) || 0;
      if (t < i) {
        return -1;
      }
      if (t > i) {
        return 1;
      }
    }
    return 0;
  };
  e.isValidVersion = function (e) {
    return /^\d+(\.\d+){0,5}$/.test(e);
  };
  e.checkUpdateAndStartAsync = function (e = false) {
    setTimeout(async () => {
      (0, u.checkStartCosyAsync)();
    });
  };
  e.checkCosyWsState = async function (e = false) {
    if (!e) {
      return c.Global.languageClient && c.Global.languageClient.isWsOpen();
    }
    let t = false;
    try {
      t = (await c.Global.languageClient.ping()) !== undefined;
    } catch (e) {
      _.CosyLogger.trace("Qoder language server ping unreached.");
    }
    return t;
  };
})(p || (exports.CosyUtils = p = {}));