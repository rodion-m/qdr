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
exports.showLoginProgress = function () {
  a.window.withProgress({
    location: l.ProgressLocation.Notification,
    title: c.L10nUtils.t("progress.login.status.waiting.aliyun.auth.text"),
    cancellable: true
  }, (e, t) => {
    t.onCancellationRequested(() => {
      console.log("User canceled the authentication.");
    });
    e.report({
      increment: 99,
      message: c.L10nUtils.t("notification.button.copied.auth.url.text")
    });
    const n = new Promise(e => {
      setTimeout(() => {
        e();
      }, 60000);
    });
    d = (0, u.getPromiseWithAbort)(n);
    return d.promiseWrapper;
  });
};
exports.finishLoginProgress = function () {
  if (d) {
    d.finish();
    d = undefined;
  }
};
const a = o(require("./89496.js"));
const l = require("./89496.js");
const c = require("./12862.js");
const u = require("./10460.js");
let d;