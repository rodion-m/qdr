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
exports.openRecentChat = async function () {
  const e = u.workspace.workspaceFolders || [];
  if (!e || e?.length === 0) {
    return;
  }
  const t = new l.ShowChatHistoryCmdHandler(c.Global.extensionContext);
  if (c.Global.languageClient && c.Global.languageClient.isWsOpen()) {
    const n = c.Global.extensionContext.workspaceState.get(a.Constants.CURRENT_RECENT_OPEN_SESSION_ID);
    if (n === "latest") {
      const e = await t.getCurrentWorkspaceSessions();
      if (e.length > 0) {
        t.openMainCosyView(e[0].sessionId, e[0].sessionTitle);
      }
    } else if (n) {
      const r = await c.Global.languageClient.getSessionById(n);
      const i = e.map(e => e.name);
      if (r && i.includes(r.projectName)) {
        t.openMainCosyView(r.sessionId, r.sessionTitle);
      }
    }
  }
};
const a = require("./27116.js");
const l = require("./68765.js");
const c = require("./77893.js");
const u = o(require("./89496.js"));