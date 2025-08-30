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
exports.SetLogLevel = undefined;
const a = require("./77893.js");
const l = require("./27116.js");
const c = o(require("./89496.js"));
const u = require("./12862.js");
exports.SetLogLevel = class {
  async executeCMD() {
    const e = a.Global.extensionContext.workspaceState.get(l.Constants.LOG_LEVEL) || "Info";
    const t = [{
      label: (e === "Info" ? "✔ " : "") + "Info",
      identifier: "Info"
    }, {
      label: (e === "Trace" ? "✔ " : "") + "Trace",
      identifier: "Trace"
    }];
    const n = await c.window.showQuickPick(t, {
      placeHolder: u.L10nUtils.t("common.cosy.set.logLevelOfExt")
    });
    if (!n) {
      return;
    }
    const r = n.identifier;
    a.Global.extensionContext.workspaceState.update(l.Constants.LOG_LEVEL, r);
  }
};