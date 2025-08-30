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
exports.buildCosyStatusBar = function () {
  if ((0, _.isQIDE)()) {
    return;
  }
  let e = a.window.createStatusBarItem("cosy-status-bar", a.StatusBarAlignment.Right, 100);
  e.command = u.Commands.COSY_OPEN_SETTINGS_QUICK_PICK;
  e.text = h;
  e.show();
  return e;
};
exports.updateCosyStatusBar = m;
exports.updateStatusBarToGenerating = function () {
  if (l.Global.statusBarItem) {
    l.Global.statusBarItem.text = p;
  }
};
exports.showCosyThinkingStatus = function () {
  if (l.Global.statusBarItem) {
    l.Global.statusBarItem.text = p;
    l.Global.statusBarItem.show();
  }
};
exports.showCosyDefaultStatus = function () {
  m();
};
const a = o(require("./89496.js"));
const l = require("./77893.js");
const c = require("./27734.js");
const u = require("./51289.js");
const d = require("./89496.js");
const _ = require("./41809.js");
const h = "$(qoder-icon)";
const f = "$(qoder-error-icon)";
const p = "$(loading~spin)";
async function m() {
  let e = l.Global.authStatus;
  if (e && e.id !== undefined) {
    (function (e) {
      if (l.Global.statusBarItem) {
        l.Global.statusBarItem.text = h;
        if (e.whitelist !== c.AuthStatusWhitelistEnum.PASS) {
          l.Global.statusBarItem.backgroundColor = new d.ThemeColor("statusBarItem.warningBackground");
        } else {
          l.Global.statusBarItem.backgroundColor = undefined;
        }
      }
    })(e);
  } else if (l.Global.statusBarItem) {
    l.Global.statusBarItem.text = f;
    l.Global.statusBarItem.backgroundColor = undefined;
  }
}