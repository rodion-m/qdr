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
exports.Global = undefined;
const a = o(require("./89496.js"));
const l = require("./78889.js");
const c = require("./20434.js");
const u = require("./21363.js");
const d = require("./27734.js");
const _ = require("./23530.js");
const h = require("./84210.js");
const f = require("./66919.js");
const p = require("./90297.js");
const m = require("./81040.js");
const g = require("./82763.js");
const y = require("./78262.js");
const b = require("./27116.js");
const w = o(require("./71017.js"));
const T = require("./37038.js");
const E = require("./6474.js");
const M = require("./99028.js");
const v = require("./84044.js");
const S = require("./10460.js");
const C = require("./41809.js");
const L = require("./69434.js");
class P {
  static updateAuthStatus(e) {
    P.authStatus = e;
    (0, C.sendDataToOwnIde)({
      type: "user:authStatus",
      data: e
    });
  }
  static saveIdeDiffApplyFileMap() {
    try {
      if (!P.extensionContext) {
        return;
      }
      const e = {};
      P.ideDiffApplyFileMap.forEach((t, n) => {
        e[n] = t;
      });
      P.extensionContext.globalState.update(b.Constants.IDE_DIFF_APPLY_FILE_MAP, e);
    } catch (e) {
      console.error("Failed to save ideDiffApplyFileMap:", e);
    }
  }
  static restoreIdeDiffApplyFileMap() {
    try {
      if (!P.extensionContext) {
        return;
      }
      const e = P.extensionContext.globalState.get(b.Constants.IDE_DIFF_APPLY_FILE_MAP);
      if (e) {
        P.ideDiffApplyFileMap.clear();
        Object.entries(e).forEach(([e, t]) => {
          P.ideDiffApplyFileMap.set(e, t);
        });
      }
    } catch (e) {
      console.error("Failed to restore ideDiffApplyFileMap:", e);
    }
  }
  static clearIdeDiffApplyFileMapPersistence() {
    try {
      if (!P.extensionContext) {
        return;
      }
      P.extensionContext.globalState.update(b.Constants.IDE_DIFF_APPLY_FILE_MAP, undefined);
    } catch (e) {
      console.error("Failed to clear ideDiffApplyFileMap persistence:", e);
    }
  }
  static newSession(e, t) {
    P.activeSession = new l.ChatSession(e, t);
    return P.activeSession;
  }
  static getCreateSession(e, t) {
    if (!P.activeSession?.[e]) {
      if (t) {
        P.activeSession = new l.ChatSession(e);
      }
    }
    return P.activeSession;
  }
  static startQuestSession(e) {
    P.isQuestSessionActive = true;
    P.currentQuestSessionId = e;
    P.lastQuestSessionId = e;
  }
  static stopQuestSession() {
    console.log("[Global] stopQuestSession");
    P.isQuestSessionActive = false;
    P.currentQuestSessionId = undefined;
    P.lastQuestSessionId = undefined;
  }
  static isQuestSessionRunning() {
    return P.isQuestSessionActive && !!P.currentQuestSessionId;
  }
  static getChatTaskCacheFeaturesText(e) {
    if (!P.chatTaskCacheFeaturesText) {
      if (e) {
        P.chatTaskCacheFeaturesText = new m.ChatTaskCacheFeaturesText();
      }
    }
    return P.chatTaskCacheFeaturesText;
  }
  static updateModels(e, t = true) {
    if (e && Object.keys(e).length) {
      const n = undefined;
      if (t) {
        Object.values(T.SessionTypeEnum).forEach(t => {
          if (n) {
            const r = n?.[t];
            const i = r ? e[t].findIndex(e => r === e.key) : -1;
            if (i !== -1) {
              e[t][i].selected = true;
            } else if (e[t]?.[0]) {
              e[t][0].selected = true;
            }
          } else if (e[t]?.[0]) {
            e[t][0].selected = true;
          }
        });
      }
    }
    P.models = e;
    P.postUpdateModelsMessageToWebView();
    P.inlineChatController?.reregisterChatModels();
  }
  static postUpdateModelsMessageToWebView() {
    P.postMessageToWebView(g.WebViewMessageTypes.MSG_TYPE_UPDATE_MODELS, {
      models: P.models
    });
  }
  static updateSelectedChatMode(e) {
    if (e) {
      if (e === M.ChatModeEnum.AGENT && P.editorSelection && P.editorSelection.selectedCode.range.start.line === P.editorSelection.selectedCode.range.end.line && P.editorSelection.selectedCode.range.start.character === P.editorSelection.selectedCode.range.end.character) {
        P.clearEditorSelectionWithoutCondition();
      }
      if (P.selectedChatMode !== e) {
        P.extensionContext.globalState.update(b.Constants.GLOBAL_STATE_SELECTED_CHAT_MODE, e);
        P.selectedChatMode = e;
      }
    }
  }
  static updateDefaultSelectedChatMode(e) {
    if (!e) {
      return;
    }
    const t = P.extensionContext.globalState.get(b.Constants.GLOBAL_STATE_SELECTED_CHAT_MODE);
    if (!t || t !== e) {
      P.extensionContext.globalState.update(b.Constants.GLOBAL_STATE_DEFAULT_SELECTED_CHAT_MODE, e);
      if (!P.extensionContext.globalState.get(b.Constants.GLOBAL_STATE_SELECTED_CHAT_MODE)) {
        P.selectedChatMode = e;
        P.postMessageToWebView(g.WebViewMessageTypes.MSG_TYPE_UPDATE_DEFAULT_SELECTED_CHAT_MODE, {
          selectedChatMode: e
        });
      }
    }
  }
  static updateCustomExtension(e) {
    if (e?.commandShowPosition) {
      e.contextProviders ||= [];
      P.customExtension = e;
    }
    P.postUpdateCustomExtensionMessageToWebView();
  }
  static postUpdateCustomExtensionMessageToWebView() {
    P.postMessageToWebView(g.WebViewMessageTypes.MSG_TYPE_UPDATE_CUSTOM_COMMANDS, {
      customExtension: P.customExtension
    });
  }
  static updateRecentFiles(e) {
    const {
      scheme: t,
      fsPath: n
    } = e.uri;
    const r = P.recentlyFileList || [];
    const i = E.CosyConfig.getCosyTmpDirPath();
    if (t === "file" && !n?.toLocaleLowerCase().startsWith(i?.toLocaleLowerCase())) {
      const t = {
        name: w.basename(n),
        path: n,
        uri: e.uri.toString(),
        fileType: (0, h.getLanguageByFileName)(w.basename(n)),
        ext: w.extname(n),
        type: "file",
        relativePath: (0, S.normalizePath)(a.workspace.asRelativePath(e.uri))
      };
      if (r.some(e => e.path === n)) {
        P.recentlyFileList = [t, ...r.filter(e => e.path !== n)];
      } else {
        P.recentlyFileList = [t, ...r];
      }
    }
  }
  static updateUploadSuccessImages(e) {
    P.uploadSuccessImages = [...(P.uploadSuccessImages || []), e];
  }
  static updateUploadTimeoutImages(e) {
    P.uploadTimeoutImages = [...(P.uploadTimeoutImages || []), e];
  }
  static pushPartialAnswerContentToSession(e, t) {
    if (!P.activeSession?.[e] || t === null || t === "") {
      return;
    }
    let n = P.activeSession.peek(e);
    if (n !== null) {
      n.answer = (n.answer || "") + t;
    }
  }
  static getCurrentSessionAnswerContent(e) {
    return P.activeSession?.[e] && P.activeSession.peek(e)?.answer || "";
  }
  static async postMessageToWebView(e, t) {
    t.type = e;
    if (P.mainCosyView && P.mainCosyView.webview) {
      await P.mainCosyView.webview.postMessage(t);
    }
  }
  static async updateEditorSelection(e) {
    const t = e?.document;
    if (!t || !["file", "untitled", "vscode-notebook-cell", "vscode-vfs"].includes(t?.uri?.scheme)) {
      return;
    }
    if (P.diffController?.getDiffApplyByUri(t?.uri)) {
      return;
    }
    const n = e.selection;
    const r = t.getText(n);
    const i = n.start;
    const s = n.end;
    const o = {
      filePath: t.uri.fsPath,
      fileName: w.basename(t.uri.fsPath),
      fileType: (0, h.getLanguageByFileName)(w.basename(t.uri.fsPath)),
      isUntitled: t.isUntitled
    };
    const a = {
      text: r,
      range: {
        start: {
          line: i.line,
          character: i.character
        },
        end: {
          line: s.line,
          character: s.character
        }
      }
    };
    const l = {
      currentFile: o,
      selectedCode: a,
      uuid: y.CosyUtils.generateUUID()
    };
    if (P.selectedChatMode === M.ChatModeEnum.AGENT && a.range.start.line === a.range.end.line && a.range.start.character === a.range.end.character) {
      P.clearEditorSelectionWithoutCondition();
    }
    P.editorSelection = l;
    P.postMessageToWebView(g.WebViewMessageTypes.MSG_TYPE_CHANGE_EDITOR_SELECTION, l);
  }
  static async clearEditorSelection(e) {
    if (e && ["file", "untitled", "vscode-notebook-cell"].includes(e?.uri?.scheme)) {
      P.clearEditorSelectionWithoutCondition();
    }
  }
  static async clearEditorSelectionWithoutCondition() {
    P.editorSelection = undefined;
    P.postMessageToWebView(g.WebViewMessageTypes.MSG_TYPE_CHANGE_EDITOR_SELECTION, {});
  }
  static disposeChatEditSession() {}
  static async showPanel(e) {
    await a.commands.executeCommand(f.MainPanelReactViewProvider.LingmaViewId + ".focus");
    P.postMessageToWebView(g.WebViewMessageTypes.MSG_TYPE_CHANGE_CHAT_TYPE, {
      activeChatTab: e
    });
    if (!P.cosyPanelActivated) {
      P.cosyPanelActivated = true;
      let e = Date.now();
      for (await (0, _.waitFnTime)(50); !P.cosyPanelViewResolved && !(Date.now() - e > 5000);) {
        await (0, _.waitFnTime)(10);
      }
    }
  }
}
exports.Global = P;
P.authStatus = d.UNLOGIN_AUTH;
P.updateProgress = v.UpdateProgressEnum.NoUpdateNeeded;
P.latestInlineCompleteRequestId = null;
P.latestInlineEditRequestId = null;
P.latestPreCompletionWhenCursorChangeRequestId = null;
P.cosyState = c.CosyStateEnum.UNINITIALIZED;
P.ideDiffApplyFileMap = new Map();
P.workSpaceFileMap = new Map();
P.isQuestSessionActive = false;
P.settings = new u.Settings();
P.extensionRoot = __dirname;
P.runMode = p.VscodeRunMode.LOCAL;
P.localMachineVariables = {};
P.isInComposition = false;
P.chatModes = [M.ChatModeEnum.CHAT, ...((0, L.getFeature)("enableModeEdit") ? [M.ChatModeEnum.EDIT] : []), ...((0, L.getFeature)("enableModeAgent") ? [M.ChatModeEnum.AGENT] : [])];
P.isInlineEditDisposed = false;
P.cosyPanelActivated = false;
P.cosyPanelViewResolved = false;
P.activeChatTab = (0, S.getDefaultActiveChatTab)();