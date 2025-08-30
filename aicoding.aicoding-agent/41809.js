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
exports.isOwnIDE = c;
exports.isDevIDE = u;
exports.isLingmaIDE = d;
exports.isQIDE = _;
exports.sendDataToOwnIde = function (e) {
  if (c()) {
    a.commands.executeCommand(l.Commands.COSY_SEND_DATA_TO_IDE, e);
  }
};
const a = o(require("./89496.js"));
const l = require("./51289.js");
function c() {
  return d() || _();
}
function u() {
  return a.env.appName === "Code - OSS Dev" || false;
}
function d() {
  return a.env.appName === "Lingma" || u();
}
function _() {
  return a.env.appName === "Qoder" || u();
}