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
exports.ShowChatHistoryCmdHandler = exports.END_MARKER_REGEX = exports.END_MARKER = exports.START_MARKER_REGEX = exports.START_MARKER = undefined;
const l = o(require("./89496.js"));
const c = require("./77893.js");
const u = require("./27116.js");
const d = require("./91720.js");
const _ = require("./82763.js");
const h = require("./12862.js");
const f = require("./31477.js");
const p = require("./22315.js");
const m = require("./47196.js");
const g = require("./37038.js");
const y = require("./7137.js");
const b = require("./69434.js");
const w = require("./88061.js");
const T = a(require("./71017.js"));
const E = require("./18378.js");
exports.START_MARKER = "{{";
exports.START_MARKER_REGEX = "\\{\\{";
exports.END_MARKER = "}}";
exports.END_MARKER_REGEX = "\\}\\}";
exports.ShowChatHistoryCmdHandler = class {
  constructor(e) {
    this.context = e;
  }
  async executeCMD(...e) {
    const n = await c.Global.languageClient.listAllSessions();
    const r = l.window.createQuickPick();
    const i = {
      iconPath: new l.ThemeIcon("notebook-delete-cell"),
      tooltip: h.L10nUtils.t("chat.history.delete")
    };
    const s = new RegExp(`${exports.START_MARKER_REGEX}([@/#][^}]*)${exports.END_MARKER_REGEX}`, "g");
    let o = (n || []).filter(e => e.chatRecords).map(e => {
      const {
        chatRecords: t
      } = e;
      const {
        chatContext: n,
        chatTask: r,
        extra: o
      } = t[0];
      let a = "";
      let l = "";
      try {
        const e = JSON.parse(n || "{}");
        a = e?.text || "";
        const t = e?.features || [];
        if (t.length > 0) {
          l = t.map(e => e.name).join(" ");
        }
      } catch (e) {
        console.error("Error parsing chatContext:", e);
      }
      let c = (0, f.getTaskTitleByType)(r);
      let u = r === "FREE_INPUT" ? `${a || ""}` : `${c || ""} ${a || ""}`;
      let d = {};
      try {
        d = JSON.parse(o);
      } catch (e) {
        console.error("Error parsing extra:", e);
      }
      if (d?.originalContent) {
        u = d.originalContent.replace(s, "$1 ");
      } else if (l) {
        u = `${l} ${a || ""}`;
      }
      return {
        label: u,
        description: (0, E.timeFormat)(e.gmtCreate),
        sessionId: e.sessionId,
        sessionType: e.sessionType,
        buttons: [i],
        session: e
      };
    });
    r.items = o;
    const a = c.Global.activeSession?.assistant?.sessionId;
    if (a) {
      const e = o.findIndex(e => e.sessionId === a);
      if (e !== -1) {
        r.activeItems = [o[e]];
      }
    }
    r.onDidTriggerItemButton(e => {
      const t = e.item;
      if (e.button === i) {
        c.Global.languageClient.deleteSessionById(t.sessionId);
        o = o?.filter(e => e !== t) || [];
        r.items = o;
        c.Global.postMessageToWebView(_.WebViewMessageTypes.MSG_GET_WORKSPACE_SESSIONS_RESULT, {
          sessions: o.map(e => e.session)
        });
      }
    });
    r.title = h.L10nUtils.t("chat.history");
    r.placeholder = r.items.length ? h.L10nUtils.t("chat.history.search") : h.L10nUtils.t("chat.history.empty");
    r.onDidChangeSelection(e => {
      const t = e[0];
      if (t) {
        this.openMainCosyView(t.sessionId, t.label);
        (0, p.asyncSendStatistics)("", m.StatEventType.CHAT_HISTORY_RECOVER, {
          session_type: t.sessionType,
          sessionId: t.sessionId
        });
        this.context.workspaceState.update(u.Constants.CURRENT_RECENT_OPEN_SESSION_ID, e[0].sessionId);
      }
    });
    r.onDidHide(() => r.dispose());
    r.show();
  }
  async getCurrentWorkspaceSessions() {
    const e = await c.Global.languageClient.listAllSessions();
    if (!e) {
      return [];
    }
    const t = (l.workspace.workspaceFolders || []).map(e => e.name);
    if (t.length > 0) {
      return e.filter(e => t.includes(e.projectName));
    } else {
      return e;
    }
  }
  async openMainCosyView(e, t) {
    c.Global.postMessageToWebView(_.WebViewMessageTypes.MSG_TYPE_BEFORE_RENDER_HISTORY_SESSION, {
      type: _.WebViewMessageTypes.MSG_TYPE_BEFORE_RENDER_HISTORY_SESSION
    });
    (0, w.showCosyDefaultStatus)();
    const n = await c.Global.languageClient.getSessionById(e);
    const r = await c.Global.languageClient.getToolCallResults({
      sessionId: e
    });
    let i = [];
    let s = [];
    let o = [];
    let a = [];
    if (n && (n.sessionType === g.SessionTypeEnum.DEVELOPER || n.sessionType === g.SessionTypeEnum.ASSISTANT)) {
      const e = e => (e || []).map(e => ({
        ...e,
        fileName: T.default.basename(e.fileId)
      }));
      try {
        const t = await c.Global.languageClient.getSnapShotList({
          sessionId: n.sessionId
        });
        i = t?.snapshots || [];
        const r = i?.[0];
        if (r) {
          const t = await c.Global.languageClient.getSnapShotWorkSpaceFileList({
            snapshotId: r.id
          });
          o = e(t?.workingSpaceFiles || []);
        }
        const l = n.chatRecords || [];
        if (l.length) {
          (await Promise.all(l.map(e => c.Global.languageClient.getSnapShotWorkSpaceFileList({
            sessionId: n.sessionId,
            requestId: e.requestId
          })))).forEach(t => {
            if (t?.workingSpaceFiles) {
              const n = e(t?.workingSpaceFiles);
              s.push(...n);
            }
          });
        }
        const u = await c.Global.languageClient.getCurrentActiveSession();
        a = u?.currentSessionIds || [];
      } catch (e) {
        y.CosyLogger.warn("Failed to get snapshot list for history session:", e);
      }
    }
    if ((0, b.getFeature)("enableAiAssistant") && n && (n.sessionType === g.SessionTypeEnum.CHAT && !(0, b.getFeature)("enableAiChat") || n.sessionType === g.SessionTypeEnum.DEVELOPER && !(0, b.getFeature)("enableAiDeveloper"))) {
      n.sessionType = g.SessionTypeEnum.ASSISTANT;
    }
    if (n) {
      c.Global.newSession(n.sessionType, n);
    }
    await c.Global.showPanel(n?.sessionType);
    c.Global.postMessageToWebView(_.WebViewMessageTypes.MSG_TYPE_RENDER_HISTORY_SESSION, {
      session: n,
      toolResult: r,
      snapShotList: i,
      snapShotFileList: s,
      latestSnapShotFileList: o,
      currentSessionIds: a
    });
  }
  async openStandaloneWebview(e, t) {
    const n = c.Global.extensionContext.workspaceState.get(u.Constants.OPENED_WEBVIEWS) || [];
    let r = n.find(t => t.sessionId === e)?.webview;
    if (r) {
      r.reveal(l.ViewColumn.One);
    } else {
      r = l.window.createWebviewPanel("webViewPanel", `Qoder Chat History - ${t}`, l.ViewColumn.One, {
        enableScripts: true
      });
      r.webview.options = {
        enableScripts: true,
        localResourceRoots: [this.context.extensionUri]
      };
      const i = await c.Global.languageClient.getSessionById(e);
      r.webview.html = await d.CosyMainPanel.getWebviewContent(r.webview, this.context.extensionUri, i);
      d.CosyMainPanel.setWebviewMessageListener(r.webview);
      r.onDidDispose(() => {
        r = undefined;
        const t = c.Global.extensionContext.workspaceState.get(u.Constants.OPENED_WEBVIEWS) || [];
        c.Global.extensionContext.workspaceState.update(u.Constants.OPENED_WEBVIEWS, t.filter(t => t.sessionId !== e));
      }, null, this.context.subscriptions);
      c.Global.extensionContext.workspaceState.update(u.Constants.OPENED_WEBVIEWS, [...n, {
        sessionId: e,
        webview: r
      }]);
    }
  }
};