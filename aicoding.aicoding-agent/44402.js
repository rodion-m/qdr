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
exports.getLatestTerminalOutput = async function () {
  const e = await (0, l.readTextFromClipboard)();
  try {
    await a.commands.executeCommand("workbench.action.terminal.selectAll");
    await a.commands.executeCommand("workbench.action.terminal.copySelection");
    await a.commands.executeCommand("workbench.action.terminal.clearSelection");
    let t = (await (0, l.readTextFromClipboard)()).trim();
    if (t === e) {
      return "";
    }
    const n = t.split("\n");
    const r = n.pop()?.trim();
    if (r) {
      let e = n.length - 1;
      while (e >= 0 && !n[e].trim().startsWith(r)) {
        e--;
      }
      t = n.slice(Math.max(e, 0)).join("\n");
    }
    return t;
  } finally {
    await (0, l.writeTextToClipboard)(e);
  }
};
const a = o(require("./89496.js"));
const l = require("./90225.js");