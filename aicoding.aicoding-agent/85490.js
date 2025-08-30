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
exports.WebViewMessageHandler = undefined;
const l = require("./7137.js");
const c = require("./77893.js");
const u = require("./82763.js");
const d = o(require("./89496.js"));
const _ = require("./51289.js");
const h = require("./27116.js");
const f = require("./60068.js");
const p = require("./22315.js");
const m = require("./47196.js");
const g = o(require("./57147.js"));
const y = o(require("./71017.js"));
const b = o(require("./22037.js"));
const w = a(require("./13294.js"));
const T = require("./78262.js");
const E = require("./12862.js");
const M = require("./84210.js");
const v = require("./69434.js");
const S = require("./10460.js");
const C = require("./32487.js");
const L = o(require("./38114.js"));
const P = require("./6474.js");
const O = require("./89496.js");
const k = require("./5712.js");
const I = require("./70453.js");
const D = require("./40508.js");
const x = require("./24106.js");
const A = require("./64302.js");
const N = require("./21234.js");
const R = require("./37038.js");
const Y = require("./60863.js");
const j = require("./14499.js");
const G = require("./88061.js");
const F = require("./96486.js");
const H = require("./22622.js");
const W = require("./41809.js");
const U = require("./84323.js");
const B = require("./21363.js");
const $ = require("./75172.js");
const V = require("./68765.js");
const q = (0, v.getFeature)("enableChatImage") ? ["png", "jpg", "jpeg", "webp"] : [];
const z = () => {
  const e = ["swift", "m", "mm", "csv", "ipynb"];
  Object.values(L.suffix).forEach(t => {
    t.split(",").forEach(t => {
      e.push(t.slice(1));
    });
  });
  return [...e, ...q].join(",");
};
async function K(e = null, t) {
  const n = d.workspace.workspaceFolders;
  if (!n || n.length <= 0) {
    return [];
  }
  const r = n[0].uri.fsPath;
  const i = [];
  (function t(n, s = 0) {
    if ((e === null || !(i.length >= e)) && !(s > 100) && g.existsSync(n)) {
      if (n !== r) {
        i.push(n.replace(/\\/g, "/"));
      }
      if (e !== null && i.length >= e) {
        return;
      }
      g.readdirSync(n).forEach(r => {
        if (e !== null && i.length >= e) {
          return;
        }
        const o = y.join(n, r);
        if (g.statSync(o).isDirectory() && !r.startsWith(".") && r !== "node_modules") {
          t(o, s + 1);
        }
      });
    }
  })(r);
  if (t && t.trim() !== "") {
    const e = t.toLowerCase();
    return i.filter(t => y.basename(t).toLowerCase().includes(e));
  }
  if (e !== null) {
    return i.slice(0, e);
  } else {
    return i;
  }
}
function J(e) {
  let t = [];
  let n = [];
  let r = [];
  const i = P.CosyConfig.getCosyTmpDirPath();
  if (d.window.activeTextEditor) {
    const {
      document: e
    } = d.window.activeTextEditor;
    t = e.uri.fsPath?.toLocaleLowerCase().startsWith(i?.toLocaleLowerCase()) || P.CosyConfig.isCosyRuleDirPath(e.uri.fsPath) ? [] : [{
      uri: e.uri.toString(),
      name: y.basename(d.window.activeTextEditor.document.fileName),
      path: d.window.activeTextEditor.document.fileName,
      fileType: (0, M.getLanguageByFileName)(y.basename(d.window.activeTextEditor.document.fileName)),
      ext: y.extname(d.window.activeTextEditor.document.fileName),
      isCurrent: true,
      type: "file",
      invalid: d.window.activeTextEditor.document.isUntitled
    }];
  }
  const s = d.window.tabGroups.all.flatMap(e => e.tabs);
  for (const e of s) {
    const r = e.input;
    if (r instanceof d.TabInputText) {
      const e = r.uri;
      const s = (0, S.isFileExist)(e);
      if (["file"].includes(e.scheme) && s && !e.fsPath?.toLocaleLowerCase().startsWith(i?.toLocaleLowerCase()) && !P.CosyConfig.isCosyRuleDirPath(e.fsPath) && !t.some(t => t.path === e.fsPath)) {
        const t = y.extname(e.fsPath);
        if (z().split(",").includes(t.slice(1))) {
          const r = d.workspace.asRelativePath(e);
          const i = r === e.fsPath || r.startsWith("../");
          n.push({
            uri: e.toString(),
            name: y.basename(e.fsPath),
            path: e.fsPath,
            relativePath: (0, S.normalizePath)(i ? e.fsPath : r),
            fileType: (0, M.getLanguageByFileName)(y.basename(e.fsPath)),
            ext: t,
            type: "file",
            invalid: false
          });
        }
      }
    }
  }
  if (c.Global.recentlyFileList) {
    r = c.Global.recentlyFileList.filter(e => (0, S.isFileExist)(d.Uri.file(e.path)) && ![...t, ...n].some(t => t.path === e.path) && z().split(",").includes(e.ext.slice(1)) && !P.CosyConfig.isCosyRuleDirPath(e.path));
  }
  let o = [...t, ...n, ...r];
  if (e && e.trim() !== "") {
    const t = e.toLowerCase();
    o = o.filter(e => e.name.includes(t));
  }
  return o;
}
const Q = e => ({
  valueKey: e !== R.SessionTypeEnum.CHAT ? `${e}_lastInputValues` : "lastInputValues",
  indexKey: e !== R.SessionTypeEnum.CHAT ? `${e}_lastInputValuesIndex` : "lastInputValuesIndex"
});
function X(e, t) {
  const n = {
    sourceRequestId: t?.record?.requestId,
    sourceType: t?.record?.taskType === x.ChatTaskEnum.CUSTOM_COMMAND ? t?.record?.chatContext?.customCommand?.identifier : t?.record?.taskType
  };
  const r = t.codeText;
  if ([m.StatEventType.KEY_COPY_TYPE, m.StatEventType.CHAT_BUTTON_COPY_TYPE, m.StatEventType.CHAT_BUTTON_SAVE_FILE_TYPE, m.StatEventType.CHAT_BUTTON_INSERT_TYPE].includes(e) && r) {
    n.acceptNewLineCount = String((0, S.getLinesCountOfTextWithLineTirm)(r) || 0);
    n.acceptCharLength = String((0, S.getTextWithLineTirm)(r).length || 0);
  }
  if ([m.StatEventType.CHAT_CODE_EXPAND, m.StatEventType.CHAT_CODE_COLLAPSE].includes(e) && r) {
    n.totalNewLineCount = String((0, S.getLinesCountOfTextWithLineTirm)(r) || 0);
    n.totalCharLength = String((0, S.getTextWithLineTirm)(r).length || 0);
  }
  (0, p.asyncSendStatistics)(t?.record?.requestId, e, n);
}
exports.WebViewMessageHandler = class {
  static async handle(e, t) {
    switch (e) {
      case u.WebViewMessageTypes.MSG_TYPE_UPDATE_MODELS:
        c.Global.updateModels(t.models, false);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_UPDATE_SELECTED_CHAT_MODE:
        c.Global.updateSelectedChatMode(t.to);
        if (t.from !== t.to) {
          (0, p.asyncSendStatistics)("", m.StatEventType.ChangeChatMode, {
            from: t.from,
            to: t.to
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_WINDOW_OPEN:
        d.env.openExternal(d.Uri.parse(t.url));
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_SETTING:
        d.commands.executeCommand(_.Commands.COSY_OPEN_SETTINGS);
        break;
      case u.WebViewMessageTypes.COSY_OPEN_AI_SETTINGS_MEMORY:
        d.commands.executeCommand(_.Commands.COSY_OPEN_AI_SETTINGS, "app.config.memory.autoGenerateMemory");
        break;
      case u.WebViewMessageTypes.COSY_OPEN_AI_SETTINGS_INDEXING:
        d.commands.executeCommand(_.Commands.COSY_OPEN_AI_SETTINGS, "app.config.codebase");
        break;
      case u.WebViewMessageTypes.MSG_TYPE_ISSUE_REPORT_FEEDBACK:
        let n = t.imageUris || [];
        if (t.imageBuffers && Array.isArray(t.imageBuffers) && t.imageBuffers.length > 0) {
          const e = P.CosyConfig.getCosyTmpDirPath();
          if (!g.existsSync(e)) {
            g.mkdirSync(e, {
              recursive: true
            });
          }
          n = [];
          const r = t.imageBuffers.map((t, r) => {
            const i = `feedback-img-${Date.now()}-${r}.png`;
            const s = y.join(e, i);
            n.push(s);
            try {
              let e;
              if (t instanceof Uint8Array) {
                e = Buffer.from(t);
              } else {
                if (!t || typeof t != "object") {
                  throw new Error("Unsupported uint8Array type: " + typeof t);
                }
                {
                  const n = Object.values(t);
                  if (n.length > 0 && typeof n[0] == "number") {
                    e = Buffer.from(n);
                  } else {
                    const n = Object.keys(t).filter(e => !isNaN(Number(e))).map(e => t[e]).filter(e => typeof e == "number");
                    e = Buffer.from(n);
                  }
                }
              }
              return g.promises.writeFile(s, e);
            } catch (e) {
              l.CosyLogger.error(`issue.report.feedback.image.write.error: ${e}`);
              return Promise.resolve();
            }
          });
          await Promise.all(r);
        }
        c.Global.languageClient.sendIssueReportFeedback({
          feedback: t.feedback,
          pluginLogFile: `${P.CosyConfig.getCosyDataPath()}/logs/ext.log`,
          imageUris: n,
          ideLogDir: y.join(P.CosyConfig.getIdeDataPath(), "logs")
        }).then(e => {
          if (!e?.result?.feedbackId) {
            throw new Error(e.errorMessage);
          }
          d.env.clipboard.writeText(e.result.feedbackId);
          d.window.showInformationMessage(E.L10nUtils.t("issue.report.after.submit"));
        }).catch(e => {
          d.window.showErrorMessage(E.L10nUtils.t("issue.report.error"));
          l.CosyLogger.error(`issue.report.feedback.error: ${JSON.stringify(e)}`);
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_GLOBAL_CONFIG:
        if (c.Global.profileClient?.isWebSocketConnecting) {
          if (!c.Global.profileClient.isWsOpen()) {
            c.Global.profileClient.reconnect();
          }
        } else {
          const e = await c.Global.languageClient?.getProfileGlobalConfig(t);
          if (!e?.profile_websocket_port) {
            return;
          }
          (0, W.sendDataToOwnIde)({
            type: "profile:configUpdated",
            data: e
          });
          const n = `ws://127.0.0.1:${e.profile_websocket_port || "58510"}/ws?state=${e.state}`;
          let r = new H.ProfileClient();
          c.Global.profileClient = r;
          r.initialize(n).then(() => {
            (0, W.sendDataToOwnIde)({
              type: "profile:init",
              data: {}
            });
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_GET_PROFILE_CLOSE_WS:
        c.Global.profileClient?.dispose();
        break;
      case u.WebViewMessageTypes.MSG_TYPE_UPDATE_PROFILE_PAGE:
        c.Global.languageClient.updateProfilePage(t);
        break;
      case u.WebViewMessageTypes.SHOW_DIFF_FOR_SINGLE_WORKING_SPACE_FILE:
        if ((0, W.isOwnIDE)()) {
          (0, U.handleOpenWorkSpaceFile)(t);
        } else {
          c.Global.diffController?.showOrCreateDiffApplyView({
            id: t.sessionId,
            snapshotId: t.snapshotId,
            filesSort: t.filesSort,
            activeFile: t.file
          });
        }
        break;
      case u.WebViewMessageTypes.SHOW_DIFF_FOR_SNAPSHOT_WORKING_SPACE_FILES:
        if ((0, W.isOwnIDE)()) {
          (0, U.handleOpenWorkSpaceDiff)(t);
        } else {
          c.Global.diffController?.showOrCreateDiffApplyView({
            id: t.sessionId,
            snapshotId: t.snapshotId,
            filesSort: t.filesSort
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_CLEAR_NEW_CHAT:
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_CLEAR_NEW_CHAT, {
          chatType: t.chatType
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_NEW_CONVERSATION:
        if (c.Global.activeSession) {
          c.Global.activeSession[t.chatType] = undefined;
        }
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_CLEAR_NEW_CHAT, {
          chatType: t.chatType
        });
        (0, p.asyncSendStatistics)("", m.StatEventType.CHAT_NEW_SESSION, {
          session_type: t.chatType
        });
        c.Global.extensionContext.workspaceState.update(h.Constants.CURRENT_RECENT_OPEN_SESSION_ID, "");
        break;
      case u.WebViewMessageTypes.MSG_TYPE_DELETE_CHAT_BY_ID:
        c.Global.languageClient.deleteChatById(t.sessionId, t.requestId);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_CHANGE_CHAT_TYPE:
        c.Global.activeChatTab = t.activeChatTab;
        break;
      case u.WebViewMessageTypes.MSG_TYPE_SEND_STATISTICS:
        (0, p.asyncSendStatistics)(t.requestId || "", t.eventType, t.eventData);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_DID_MOUNT:
        {
          c.Global.cosyPanelViewResolved = true;
          c.Global.postUpdateModelsMessageToWebView();
          c.Global.postUpdateCustomExtensionMessageToWebView();
          const e = d.window.activeTextEditor;
          if (e) {
            c.Global.updateEditorSelection(e);
          }
          (0, $.openRecentChat)();
          l.CosyLogger.info("Chat webview did mount.");
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_THUMBS:
        c.Global.languageClient.sendChatLike(t);
        (0, p.asyncSendStatistics)(t.requestId, t.like === 1 ? m.StatEventType.CHAT_ANSWER_CODE_LIKE : m.StatEventType.CHAT_ANSWER_CODE_DISLIKE, {
          chatTask: t?.type,
          session_type: t?.session_type
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_ACQUIRE_LOGIN_STATUS:
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_SYNC_LOGIN_STATUS, {
          type: e,
          authStatus: c.Global.authStatus
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_LOGIN:
        {
          const e = t?.regionEnv;
          const n = t?.loginDedicatedType;
          d.commands.executeCommand((0, C.getDefaultLoginCmd)(), {
            regionEnv: e,
            loginDedicatedType: n
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_LOGOUT:
        d.commands.executeCommand(_.Commands.COSY_LOGOUT);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_FETCH_ORGANIZATION_LIST:
        (0, C.getAuthGetGrantInfos)(t.userId);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_SWITCH_ORGANIZATION:
        c.Global.languageClient.switchAccount({
          userId: t.userId,
          orgId: t.orgId
        });
        break;
      case u.WebViewMessageTypes.MSG_JOIN_WAITLIST:
        d.commands.executeCommand(_.Commands.COSY_JOIN_WAITLIST);
        break;
      case u.WebViewMessageTypes.MSG_SYNC_AUTH:
        (0, A.syncLocalAuth)(true);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_TRIGGER_HELP:
        d.commands.executeCommand(_.Commands.COSY_TRIGGER_HELP);
        break;
      case u.WebViewMessageTypes.KEY_COPY_TYPE:
        {
          const e = {
            codeText: t.codeText,
            chatTask: t?.record?.chatContext?.customCommand?.identifier || t?.record?.chatTask || ""
          };
          c.Global.extensionContext.workspaceState.update(h.Constants.WATI_FOR_ACCEPT_CODE_FROM_CHAT, e);
          X(m.StatEventType.KEY_COPY_TYPE, t);
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_COPY_CODE:
        {
          const e = {
            codeText: t.codeText,
            chatTask: t?.record?.chatContext?.customCommand?.identifier || t?.record?.chatTask || ""
          };
          c.Global.extensionContext.workspaceState.update(h.Constants.WATI_FOR_ACCEPT_CODE_FROM_CHAT, e);
          X(m.StatEventType.CHAT_BUTTON_COPY_TYPE, t);
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_TEXT_DOCUMENT:
        {
          let e = t.path;
          try {
            if (!g.existsSync(e)) {
              d.window.showErrorMessage(E.L10nUtils.t("ToolCallError.ErrorCode30404"));
              return;
            }
          } catch (e) {
            l.CosyLogger.error(`Failed to check file exists: ${JSON.stringify(e)}`);
          }
          const n = await d.workspace.openTextDocument(e);
          if (t.startLine) {
            const e = new d.Position(t.startLine - 1, 0);
            (await d.window.showTextDocument(n, {
              selection: new d.Range(e, e)
            })).selection = new d.Selection(t.startLine - 1, 0, t.endLine - 1, n.lineAt(t.endLine - 1).text.length);
          } else {
            await d.window.showTextDocument(n);
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_FOLDER:
        try {
          if (!g.existsSync(t.path)) {
            d.window.showErrorMessage(E.L10nUtils.t("ToolCallError.ErrorCode31404"));
            return;
          }
        } catch (e) {
          l.CosyLogger.error(`Failed to check folder exists: ${JSON.stringify(e)}`);
        }
        await d.commands.executeCommand("workbench.view.explorer");
        try {
          await d.commands.executeCommand("revealInExplorer", d.Uri.file(t.path));
          await d.commands.executeCommand("list.expand", d.Uri.file(t.path));
        } catch (e) {
          l.CosyLogger.error(`Failed to reveal in explorer: ${JSON.stringify(e)}`);
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_SAVE_CODE:
        {
          let e = t.codeText;
          const n = {
            codeText: e,
            chatTask: t?.record?.chatContext?.customCommand?.identifier || t?.record?.chatTask || ""
          };
          c.Global.extensionContext.workspaceState.update(h.Constants.WATI_FOR_ACCEPT_CODE_FROM_CHAT, n);
          setTimeout(async () => {
            let n;
            let r = t.record?.taskType;
            let i = (0, D.getTimestampFilePath)((0, D.getSaveFilePath)(t.record?.filePath, r, t.language));
            try {
              const e = (0, D.extractFileName)(t.firstLine);
              if (e) {
                const n = y.join(y.dirname(t.record.filePath || ""), y.dirname(i));
                i = n ? (0, D.getTimestampFilePath)(y.join(n, y.basename(e))) : (0, D.getTimestampFilePath)(e);
              }
              const s = (0, D.getTestFilePath)(t.record?.filePath);
              if (r === x.ChatTaskEnum.GENERATE_TESTCASE && s) {
                i = s;
              }
              const o = await d.window.showSaveDialog({
                defaultUri: d.Uri.file((0, D.getTimestampFilePath)(i))
              });
              if (!o) {
                return;
              }
              g.writeFileSync(o.fsPath, "", {
                flag: "a"
              });
              n = await d.workspace.openTextDocument(o);
            } catch (e) {
              l.CosyLogger.warn("Qoder save.code error ", e);
              n = await d.workspace.openTextDocument({
                language: (0, k.getActiveDocumentLanguage)() || "text"
              });
            }
            const s = await d.window.showTextDocument(n, {
              preserveFocus: false,
              preview: true
            });
            s.edit(t => {
              const n = s.document.lineAt(0);
              const r = s.document.lineAt(s.document.lineCount - 1);
              const i = new d.Range(n.range.start, r.range.end);
              t.replace(i, e);
            });
          });
          X(m.StatEventType.CHAT_BUTTON_SAVE_FILE_TYPE, t);
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_CODE_APPLY:
        {
          const {
            language: e,
            filePath: n,
            code: r,
            record: i
          } = t;
          c.Global.languageClient.applyCode({
            sessionId: i?.sessionId,
            requestId: i?.requestId,
            projectPath: "",
            filePath: n,
            language: e,
            codeEdit: r
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_DIFF_CODE:
        {
          let e = t.selectCodeText || t.record?.chatContext?.code;
          let n = t.codeText;
          let r = t.filePath;
          if (r && !g.existsSync(r)) {
            if (e && n) {
              const t = r ? y.basename(r) : ".txt";
              const i = P.CosyConfig.getCosyTmpDirPath();
              if (!g.existsSync(i)) {
                g.mkdirSync(i, {
                  recursive: true
                });
              }
              const s = y.join(i, `temp-before-${T.CosyUtils.generateShortUuid(8)}-${t}`);
              const o = y.join(i, `temp-after-${T.CosyUtils.generateShortUuid(8)}-${t}`);
              g.writeFileSync(s, e);
              g.writeFileSync(o, n);
              d.commands.executeCommand("vscode.diff", O.Uri.file(s), O.Uri.file(o), "Qoder Diff Preview");
            }
          } else if (r && g.existsSync(r)) {
            let t = await d.workspace.openTextDocument(r);
            let i = t.getText();
            const s = (0, D.minIndent)(e || "");
            const o = (0, D.addIndentForCode)(n, s);
            if (t.isDirty && t.getText().includes(o)) {
              await d.window.showTextDocument(t);
              break;
            }
            const a = new d.WorkspaceEdit();
            i = i.includes(e) ? i.replace(e, o.replace(/\$/g, "$$$$")) : i + (t.eol === d.EndOfLine.CRLF ? "\r\n" : "\n") + o;
            a.replace(t.uri, new d.Range(0, 0, t.lineCount, 0), i);
            await d.workspace.applyEdit(a);
            await d.window.showTextDocument(t);
            const l = d.window.activeTextEditor?.document;
            await d.commands.executeCommand("workbench.files.action.compareWithSaved");
            let c = d.window.visibleTextEditors;
            d.window.onDidChangeVisibleTextEditors(async e => {
              let t = c.find(e => e.document.uri.scheme === "showModifications" && e.document.uri.fsPath === l?.uri?.fsPath) && !e.find(e => e.document.uri.scheme === "showModifications" && e.document.uri.fsPath === l?.uri?.fsPath);
              c = e;
              if (l && t && l && l.isDirty) {
                await d.window.showTextDocument(l);
                await d.commands.executeCommand("workbench.action.closeActiveEditor");
                await d.window.showTextDocument(l);
              }
            });
          }
          X(m.StatEventType.CHAT_BUTTON_DIFF_TYPE, t);
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_INSERT_CODE:
        {
          const e = d.window.activeTextEditor;
          let n = t.codeText;
          if (t?.record?.chatContext?.sourceCode && n) {
            const e = (0, D.minIndent)(t.record.chatContext.sourceCode);
            let r = (n.split("\n") || []).map(t => e + t).join("\n");
            n = r;
          }
          const r = {
            codeText: n,
            chatTask: t?.record?.chatContext?.customCommand?.identifier || t?.record?.chatTask || ""
          };
          c.Global.extensionContext.workspaceState.update(h.Constants.WATI_FOR_ACCEPT_CODE_FROM_CHAT, r);
          if (e && n) {
            const t = e.selection.active;
            const r = e.selection.anchor;
            if (t.isEqual(r)) {
              await e.edit(e => {
                e.insert(t, n);
              });
            } else {
              await e.edit(e => {
                e.replace(new d.Selection(r, t), n);
              });
            }
          }
          X(m.StatEventType.CHAT_BUTTON_INSERT_TYPE, t);
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_INSERT_TERMINAL:
        if (t.shouldExecute) {
          const e = t.codeText;
          if (e && e.trim()) {
            const t = {
              type: "shell"
            };
            const n = new d.ShellExecution(e);
            const r = new d.Task(t, d.TaskScope.Workspace, `${E.L10nUtils.t("execute.command")}: ${e.length > 50 ? e.substring(0, 50) + "..." : e}`, "Qoder", n);
            d.tasks.executeTask(r);
          }
        } else {
          const e = d.window.activeTerminal;
          const n = t.codeText;
          let r;
          r = e || d.window.createTerminal();
          r.sendText(n, false);
          r.show(true);
        }
        break;
      case u.WebViewMessageTypes.MSG_BUTTON_MERMAID_PANEL_CHANGE:
        X(t.expand ? m.StatEventType.CHAT_CODE_EXPAND : m.StatEventType.CHAT_CODE_COLLAPSE, t);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_CLEAR_CONTEXT:
        {
          let e = {
            sessionId: t?.sessionId || c.Global.getCreateSession(c.Global.activeChatTab, false)[c.Global.activeChatTab]?.sessionId || "",
            requestId: t?.requestId || T.CosyUtils.generateUUID()
          };
          d.commands.executeCommand(_.Commands.COSY_CLEAR_CONTEXT, e);
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_RESET_LAST_INPUT_VALUES_INDEX:
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_RECEIVE_INPUT_VALUE, {
          message: undefined,
          idx: undefined,
          chatType: t.chatType
        });
        c.Global.extensionContext.workspaceState.update(Q(t.chatType).indexKey, undefined);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_RECORD_INPUT_VALUE:
        {
          const {
            inputValue: e,
            chatType: n,
            contextVale: r
          } = t;
          const {
            valueKey: i,
            indexKey: s
          } = Q(n);
          const o = c.Global.extensionContext.workspaceState.get(`${i}`) || [];
          if (o.length >= 20) {
            o.shift();
          }
          const a = {
            contextVale: r,
            inputValue: e
          };
          c.Global.extensionContext.workspaceState.update(`${i}`, [...o, JSON.stringify(a)]);
          c.Global.extensionContext.workspaceState.update(`${s}`, undefined);
          c.Global.extensionContext.workspaceState.update(h.Constants.CURRENT_RECENT_OPEN_SESSION_ID, "latest");
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_TRIGGER_KEYDOWN:
        {
          const {
            valueKey: e,
            indexKey: n
          } = Q(t.chatType);
          const r = c.Global.extensionContext.workspaceState.get(`${e}`) || [];
          let i = c.Global.extensionContext.workspaceState.get(`${n}`);
          if (i === undefined) {
            i = -1;
          }
          let s = i < r.length - 1 ? i : -1;
          if (s >= -1) {
            const e = r[s + 1];
            c.Global.extensionContext.workspaceState.update(`${n}`, s + 1);
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_RECEIVE_INPUT_VALUE, {
              message: (0, S.isJSON)(e) ? JSON.parse(e).inputValue : e,
              contextValue: (0, S.isJSON)(e) ? JSON.parse(e).contextVale : undefined,
              idx: s + 1,
              chatType: t.chatType
            });
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_TRIGGER_KEYUP:
        {
          const {
            valueKey: e,
            indexKey: n
          } = Q(t.chatType);
          const r = c.Global.extensionContext.workspaceState.get(`${e}`) || [];
          let i = c.Global.extensionContext.workspaceState.get(`${n}`);
          if (i === undefined || i >= r.length) {
            i = r.length;
          }
          let s = i >= 1 ? i : r.length;
          if (s >= 1) {
            const e = r[s - 1];
            c.Global.extensionContext.workspaceState.update(`${n}`, s - 1);
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_RECEIVE_INPUT_VALUE, {
              message: (0, S.isJSON)(e) ? JSON.parse(e).inputValue : e,
              contextValue: (0, S.isJSON)(e) ? JSON.parse(e).contextVale : undefined,
              idx: s - 1,
              chatType: t.chatType
            });
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_STOP_GENERATE:
        {
          const {
            requestId: e,
            sessionId: n,
            isDelete: r,
            sessionType: i,
            isGenereteContent: s
          } = t.data;
          await c.Global.languageClient.stopChat({
            sessionId: n,
            requestId: e
          });
          (0, I.handleFinish)(e, n, i, r);
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_STOP_QUEUE:
        {
          const {
            requestId: e,
            sessionId: n
          } = t.data;
          await c.Global.languageClient.stopChat({
            sessionId: n,
            requestId: e
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_DONT_REMAIN_AGAIN:
        await c.Global.languageClient.doNotRemaindThisMonth();
        break;
      case u.WebViewMessageTypes.MSG_TYPE_WEBVIEW_DELETE_HISTORY_SESSION:
        (0, I.handleDelete)(t.data.requestId);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_SEND_DISLIKE:
        {
          const e = {
            ...t.message
          };
          await c.Global.languageClient.sendChatFeedbackDisLike(e);
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_CREATE_RAG_FILE:
        {
          const {
            pageContent: e,
            fileName: n,
            section: r
          } = t.data;
          try {
            let t = b.tmpdir();
            if (t) {
              let i = n;
              const s = n.split(".");
              if (s && s.length > 1) {
                i = `${s[0]}_${E.L10nUtils.t("chatAnserItemSection")}${r}.${s[1]}`;
                const n = t;
                const o = d.Uri.file(y.join(n, i));
                await d.workspace.fs.writeFile(o, Buffer.from(e, "utf-8"));
                const a = await d.workspace.openTextDocument(o);
                await d.window.showTextDocument(a);
              }
            }
          } catch (e) {
            console.error(e);
          }
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_FILE_OR_FOLDER:
        {
          const {
            filePath: e,
            startLineNumber: n,
            endLineNumber: r
          } = t;
          let i = y.normalize(decodeURIComponent(e));
          if (!g.existsSync(i)) {
            if (!y.isAbsolute(i)) {
              const e = d.workspace.workspaceFolders;
              if (e && e.length > 0) {
                i = y.join(e[0].uri.fsPath, i);
              }
            }
            if (!g.existsSync(i)) {
              const t = d.workspace.workspaceFolders;
              if (!t || !(t.length > 0)) {
                d.window.showErrorMessage(E.L10nUtils.t("unable.open.file"));
                return;
              }
              {
                const n = new d.RelativePattern(t[0], `**/${e}`);
                const r = await d.workspace.findFiles(n);
                if (!(r.length > 0)) {
                  d.window.showErrorMessage(E.L10nUtils.t("unable.open.file"));
                  return;
                }
                i = r[0].fsPath;
              }
            }
          }
          if (g.lstatSync(i).isDirectory()) {
            d.commands.executeCommand("revealInExplorer", d.Uri.file(i));
          } else {
            d.commands.executeCommand("vscode.open", d.Uri.file(i)).then(() => {
              d.commands.executeCommand("revealLine", {
                lineNumber: n - 1,
                at: "center"
              }).then(() => {
                const e = d.window.activeTextEditor;
                if (e && n <= 0 && r <= 0) {
                  e.selection = new d.Selection(0, 0, 0, 0);
                } else if (e && n !== r) {
                  const t = new d.Position(n - 1 >= 0 ? n - 1 : 0, 0);
                  const i = new d.Position(r >= 0 ? r - 1 : 0, Number.MAX_VALUE);
                  const s = new d.Range(t, i);
                  e.selection = new d.Selection(s.start, s.end);
                  e.revealRange(s, d.TextEditorRevealType.Default);
                }
              });
            });
          }
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_SCM:
        d.commands.executeCommand("workbench.view.scm");
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_IMAGE:
        d.commands.executeCommand("vscode.open", d.Uri.file(t.imagePath));
        break;
      case u.WebViewMessageTypes.MSG_TYPE_CODE_PREVIEW_RESULT:
        (0, p.asyncSendStatistics)(t.requestId, m.StatEventType.CHAT_PREVIEW_RESULT, {
          chatTask: t?.record.chatTask,
          result: t?.result,
          Language: t?.language
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_FIND_FILES:
        {
          const {
            query: e,
            emptyResult: n,
            page: r = 1,
            pageSize: i = 30
          } = t;
          let s = [];
          const o = r * i;
          if (n) {
            s = [];
          } else {
            const t = e => {
              const t = [];
              e.forEach(e => {
                if (!t.some(t => t.path === e.path)) {
                  t.push(e);
                }
              });
              return t.filter(e => ["file"].includes(e.scheme) && !P.CosyConfig.isCosyRuleDirPath(e.path)).map(e => ({
                uri: e.toString(),
                name: y.basename(e.fsPath),
                relativePath: (0, S.normalizePath)(d.workspace.asRelativePath(e)),
                path: N.ProcessUtils.isWindowsOS() ? e.fsPath.replace(/^\/+/, "") : e.fsPath,
                fileType: (0, M.getLanguageByFileName)(y.basename(e.fsPath)),
                ext: y.extname(e.fsPath),
                type: "file"
              }));
            };
            const n = e => e.replace(/([a-zA-Z])/g, e => `[${e.toUpperCase()}, ${e.toLowerCase()}]`);
            if (e === "/") {
              s = [];
            } else if (e.includes(".")) {
              const r = e.split(".");
              const i = r.slice(0, -1).join(".");
              const a = r[r.length - 1];
              const l = z().split(",").filter(e => e.includes(a.toLowerCase()));
              const c = l.join(",");
              if (i === "") {
                if (l.length > 0) {
                  s = t(await d.workspace.findFiles(`**/*.{${c}}`, "**/node_modules/**", o));
                }
              } else {
                s = l.length > 0 ? t(await d.workspace.findFiles(`**/*${n(i)}*.{${c}}`, "**/node_modules/**", o)) : [];
              }
            } else {
              const r = await d.workspace.findFiles(`**/*${n(e)}*.{${z()}}`, "**/node_modules/**", o);
              let i = [];
              const a = z().split(",").filter(t => t.includes(e.toLowerCase()));
              const l = a.join(",");
              if (a.length > 0) {
                i = await d.workspace.findFiles(`**/*.{${l}}`, "**/node_modules/**", o);
              }
              s = t([...r, ...i]);
            }
          }
          if (n) {
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_FIND_FILES_RESULT, {
              message: [],
              page: 1,
              isMore: false
            });
          } else {
            const t = J(e);
            const n = (r - 1) * i;
            const o = n + i;
            const a = (0, F.uniqBy)([...t, ...s], "uri").slice(n, o);
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_FIND_FILES_RESULT, {
              message: a,
              page: r,
              isMore: a.length >= i
            });
          }
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_FIND_FILES_FOLDERS:
        {
          const {
            query: e,
            page: n,
            pageSize: r
          } = t;
          const i = n * r;
          const s = await async function (e, t) {
            const n = d.workspace.workspaceFolders;
            if (!n || n.length === 0) {
              return [];
            }
            const r = n[0].uri.fsPath;
            const i = e => e.replace(/([a-zA-Z])/g, e => `[${e.toUpperCase()}, ${e.toLowerCase()}]`);
            const s = y.basename(e, y.extname(e));
            const o = y.extname(e);
            const a = e => {
              const t = e.startsWith(".") ? e.slice(1) : e;
              return z().split(",").map(e => e.trim()).filter(e => e.toLowerCase() === t.toLowerCase());
            };
            if (e === "/") {
              return [];
            }
            {
              let n;
              if (o) {
                if (o === ".") {
                  n = [`**/*${i(s)}*.*`, `**/*${i(s)}*/`];
                } else {
                  const e = a(o);
                  n = [`**/*${i(s)}.${e}`, `**/*${i(s)}*/`];
                }
              } else {
                n = [`**/*.${a(e)}`, `**/*${i(s)}*`, `**/*${i(e)}*/`];
              }
              const l = await async function (e, t, n) {
                return new Promise((r, i) => {
                  const s = w.default.stream(e, n);
                  const o = [];
                  s.on("data", e => {
                    if (g.statSync(e.toString()).isFile() && function (e) {
                      const t = y.extname(e).slice(1);
                      return z().split(",").filter(e => e.includes(t.toLowerCase())).length;
                    }(e.toString())) {
                      o.push(e.toString());
                      if (o.length >= t) {
                        s.destroy();
                        r(o);
                      }
                    }
                    const n = g.statSync(e.toString()).isDirectory();
                    const i = !y.basename(e.toString()).startsWith(".");
                    if (n && i) {
                      o.push(e.toString());
                      if (o.length >= t) {
                        s.destroy();
                        r(o);
                      }
                    }
                  });
                  s.on("end", () => r(o));
                  s.on("error", i);
                });
              }(n, t, {
                cwd: r,
                onlyFiles: false,
                onlyDirectories: false,
                absolute: true,
                dot: true,
                ignore: ["node_modules"]
              });
              return l.map(e => g.statSync(e).isDirectory() ? {
                type: "folder",
                name: e,
                content: y.dirname(e),
                displayName: y.join(y.basename(r), y.relative(r, e)),
                id: e,
                identifier: e
              } : {
                uri: e.toString(),
                name: y.basename(e),
                relativePath: (0, S.normalizePath)(d.workspace.asRelativePath(e)),
                path: N.ProcessUtils.isWindowsOS() ? e.replace(/^\/+/, "") : e,
                fileType: (0, M.getLanguageByFileName)(y.basename(e)),
                ext: y.extname(e),
                type: "file"
              });
            }
          }(e, i);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_FIND_FILES_RESULT, {
            message: s,
            page: n,
            isMore: false
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_DEFAULT_FILES:
        {
          const e = 20;
          let n = [];
          const r = J(t.query);
          if (r.length < e) {
            n = (await d.workspace.findFiles(`**/*.{${z()}}`, "**/node_modules/**", e)).filter(e => ["file"].includes(e.scheme)).filter(e => !r.some(t => t.path === e.path || t.path === e.fsPath)).map(e => ({
              uri: e.toString(),
              name: y.basename(e.path),
              path: N.ProcessUtils.isWindowsOS() ? e.fsPath.replace(/^\/+/, "") : e.path,
              relativePath: (0, S.normalizePath)(d.workspace.asRelativePath(e)),
              fileType: (0, M.getLanguageByFileName)(y.basename(e.path)),
              ext: y.extname(e.path),
              type: "file"
            }));
          }
          const i = (0, F.uniqBy)([...r, ...n], "uri");
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_FIND_FILES_RESULT, {
            message: i.slice(0, e),
            page: 1,
            isMore: false
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_FIND_FOLDERS:
        {
          const {
            query: e,
            page: n = 1,
            pageSize: r = 30
          } = t;
          let i = [];
          i = e ? await K(null, e) : await K();
          const s = d.workspace.workspaceFolders;
          if (s && s.length > 0) {
            const e = s[0].uri.fsPath;
            const t = (n - 1) * r;
            const o = t + r;
            const a = i.slice(t, o).map(t => ({
              type: "folder",
              name: t,
              content: y.dirname(t),
              displayName: y.join(y.basename(e), y.relative(e, t)),
              id: t,
              identifier: t
            }));
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_FIND_FOLDERS_RESULT, {
              message: a,
              page: n,
              isMore: a.length >= r
            });
          } else {
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_FIND_FOLDERS_RESULT, {
              message: [],
              page: 1,
              isMore: false
            });
          }
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_UPLOAD_IMAGE:
        const r = T.CosyUtils.generateUUID();
        const {
          imageInfo: i,
          imageProvider: s,
          triggerDropdownType: o,
          imageName: a,
          isPastedImage: v,
          context: L
        } = t;
        const R = (e, t, n, r, i, s, o) => {
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_UPLOAD_IMAGE_RESULT, {
            message: {
              ...t,
              type: "image",
              id: e,
              selectedItem: {
                name: n,
                identifier: i,
                extra: {
                  fileType: "image",
                  status: "error",
                  errorMsg: r
                }
              },
              context: o,
              triggerDropdownType: s
            }
          });
        };
        const Z = (e, t, n, r, i, s, o = false, a) => {
          c.Global.languageClient.uploadImage({
            imageUri: r,
            requestId: e
          }).then(t => {
            if (t?.errorCode === "not_support_image_type") {
              c.Global.updateUploadTimeoutImages(e);
              c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_UPDATE_UPLOAD_IMAGE_STATUS, {
                message: {
                  imageUrl: "",
                  requestId: e,
                  status: "error",
                  errorType: "not_support_image_type"
                }
              });
            }
          });
          l.CosyLogger.info(`upload image: ${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_UPLOAD_IMAGE_RESULT, {
            message: {
              ...t,
              type: "image",
              id: e,
              selectedItem: {
                name: n,
                identifier: i,
                extra: {
                  fileType: "image",
                  status: "uploading"
                }
              },
              context: a,
              triggerDropdownType: s,
              isPastedImage: o
            }
          });
          setTimeout(() => {
            if (![...(c.Global.uploadSuccessImages || []), ...(c.Global.uploadTimeoutImages || [])].includes(e)) {
              l.CosyLogger.error(`upload image timeout: ${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`);
              c.Global.updateUploadTimeoutImages(e);
              c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_UPDATE_UPLOAD_IMAGE_STATUS, {
                message: {
                  imageUrl: "",
                  requestId: e,
                  status: "error"
                }
              });
            }
          }, 10000);
        };
        if (v) {
          const e = y.resolve(b.tmpdir(), a);
          const t = g.createWriteStream(e);
          t.write(Buffer.from(i));
          t.end();
          t.on("finish", () => {
            Z(r, s, a, e, e, o, v);
          });
        } else {
          const e = i || (await d.window.showOpenDialog({
            canSelectMany: false,
            openLabel: "上传图片",
            filters: {
              Images: q
            }
          }));
          if (e && e.length > 0) {
            const t = y.resolve(e[0].path.replace(/^[\\/]+/, ""));
            const n = y.basename(t);
            const i = y.resolve(b.tmpdir(), n);
            l.CosyLogger.info(`default path: ${e[0].path}, copy from: ${t}, copy to: ${i}`);
            g.copyFile(t, i, e => {
              if (e) {
                l.CosyLogger.error(`copy fail: ${e}`);
                R(r, s, n, e, t, o, L);
              } else {
                Z(r, s, n, i, t, o, false, L);
              }
            });
          }
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_GET_CONTEXT_SUB_MENU_OPTIONS:
        const {
          contextProvider: ee,
          query: te,
          page: ne,
          pageSize: re
        } = t;
        if (ee.name === "gitCommit") {
          const e = await c.Global.languageClient.gitContextSubMenuOptions({
            query: te,
            page: ne,
            pageSize: re,
            identifier: ee.identifier || "",
            requestId: T.CosyUtils.generateUUID()
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_GET_CONTEXT_SUB_MENU_OPTIONS_RESULT, {
            message: {
              list: e,
              page: ne,
              isMore: (e?.length || 0) >= re
            },
            name: ee.name
          });
        } else if (ee.name === "teamDocs") {
          const e = await c.Global.languageClient.getContextSubMenuTeamDocsOptions({
            query: te,
            page: ne,
            pageSize: re,
            requestId: T.CosyUtils.generateUUID(),
            state: "enable"
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_GET_CONTEXT_SUB_MENU_OPTIONS_RESULT, {
            message: {
              list: e?.list,
              page: ne,
              isMore: (e?.list.length || 0) >= re
            },
            name: ee.name
          });
        } else if (ee.name === "rule") {
          const e = await c.Global.languageClient.gitContextSubMenuOptions({
            query: te,
            page: ne,
            pageSize: re,
            identifier: ee.identifier || "",
            requestId: T.CosyUtils.generateUUID()
          });
          const t = (e || [])?.map(e => ({
            ...e,
            id: e.identifier,
            name: e.name,
            displayName: (0, S.normalizePath)(d.workspace.asRelativePath(e.displayName)),
            identifier: e.identifier,
            type: "rule"
          }));
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_GET_CONTEXT_SUB_MENU_OPTIONS_RESULT, {
            message: {
              list: t,
              page: ne,
              isMore: (t?.length || 0) >= re
            },
            name: ee.name
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_GET_SNAPSHOT_WORKSPACE_FILE_LIST:
        const ie = await c.Global.languageClient.getSnapShotWorkSpaceFileList({
          snapshotId: t.snapshotId
        });
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_GET_SNAPSHOT_WORKSPACE_FILE_LIST_RESULT, {
          workSpaceFileList: (ie?.workingSpaceFiles || []).map(e => ({
            ...e,
            fileName: y.basename(e.fileId)
          })),
          snapshotId: t.snapshotId,
          inactiveRequestIdList: t.inactiveRequestIdList
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPERATION_WORKSPACE_SNAPSHOT:
        let se = t.workingSpaceFiles;
        const oe = se?.map(e => e.id);
        let ae;
        if (t.opType === f.SnapShotOperationEnum.SWITCH) {
          if ((0, W.isOwnIDE)()) {
            await (0, U.handleWorkSpaceSnapShot)(t);
          } else {
            await c.Global.diffController?.deleteDiffApplyViewById({
              id: t.sessionId
            });
          }
        }
        if (t.opType === f.SnapShotOperationEnum.REJECT_ALL) {
          if ((0, W.isOwnIDE)()) {
            await (0, U.rejectAllFiles)(t);
          } else {
            await c.Global.diffController?.deleteDiffApplyViewById({
              id: t.sessionId
            });
          }
        }
        let le;
        let ce;
        let ue = true;
        if (t.opType === f.SnapShotOperationEnum.ACCEPT_ALL) {
          if ((0, W.isOwnIDE)()) {
            ae = await (0, U.acceptAllFiles)(t);
          } else {
            const e = await c.Global.diffController?.getDiffApplyViewTextsTheDelete({
              id: t.sessionId,
              snapshotId: t.id,
              filesSort: oe,
              needCloseDiffViewTheOpenOriginFile: true
            });
            ae = e.texts;
            ue = e.canContinue;
          }
        }
        if (t.opType === f.SnapShotOperationEnum.UPDATE_CHAT_RECORD) {
          if ((0, W.isOwnIDE)()) {
            ae = await (0, U.handleWorkSpaceSnapShot)(t);
          } else {
            const e = await c.Global.diffController?.getDiffApplyViewTextsTheDelete({
              id: t.sessionId,
              snapshotId: t.id,
              filesSort: oe,
              needCloseDiffViewTheOpenOriginFile: false
            });
            ae = e.texts;
          }
        }
        if (!ue) {
          return;
        }
        if (se?.length) {
          se = ae ? se.map(e => {
            if (ae[e.fileId] && e.status !== f.fileStatusEnum.APPLYING_CANCELLED && e.status !== f.fileStatusEnum.GENERATING_CANCELLED) {
              e.content = ae[e.fileId];
            } else {
              e.content = "";
            }
            return e;
          }) : se.map(e => {
            e.content = "";
            return e;
          });
        }
        try {
          le = await c.Global.languageClient.updateWorkSpaceSnapShotStatus({
            id: t.id,
            opType: t.opType,
            workingSpaceFiles: se,
            params: t.params
          });
        } catch (e) {
          ce = e;
        }
        if (ce || le?.errorCode) {
          if ([f.SnapShotOperationEnum.ACCEPT_ALL, f.SnapShotOperationEnum.REJECT_ALL].includes(t.opType)) {
            d.window.showErrorMessage("Operation Failed");
            l.CosyLogger.error(`Operation Failed, ${ce ? ce.toString() : JSON.stringify(le)}`);
            return;
          }
        } else if (t.opType === f.SnapShotOperationEnum.ACCEPT_ALL) {
          const e = c.Global.extensionContext.workspaceState.get(h.Constants.TEXT_CHANGE_DETAILS) || [];
          se.forEach(t => {
            const n = t.diffInfo.add;
            const r = t.diffInfo.addChars;
            if (t.status === f.fileStatusEnum.APPLIED) {
              e.push({
                acceptNewLineCount: n,
                acceptCharLength: r,
                totalNewLineCount: n,
                totalCharLength: r,
                nonLingmaPastedCharLength: 0,
                nonLingmaPastedNewLineCount: 0,
                acceptDeveloperNewLineCount: 0,
                acceptDeveloperCharLength: 0,
                acceptAssistantNewLineCount: n,
                acceptAssistantCharLength: r,
                acceptInlineEditNewLineCount: 0,
                acceptInlineEditCharLength: 0,
                language: (0, M.getLanguageByFileName)(y.basename(t.fileName)),
                source: "assistant",
                uri: t.fileId,
                startTimestamp: Date.now(),
                endTimestamp: Date.now(),
                editorTypingCount: 0
              });
            }
          });
          c.Global.extensionContext.workspaceState.update(h.Constants.TEXT_CHANGE_DETAILS, e);
          new Y.FileChangeEventSupporter().reportTextChangeEvent();
        } else if (t.opType === f.SnapShotOperationEnum.REJECT_ALL && (0, W.isOwnIDE)()) {
          await (0, U.handleWorkSpaceSnapShotRejectAllSuccess)(t);
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPERATION_WORKSPACE_FILE:
        if ((0, W.isOwnIDE)()) {
          (0, U.handleWorkSpaceFile)(t);
        } else {
          await c.Global.diffController?.showOrCreateDiffApplyViewAndDoOpt({
            activeFile: t.file,
            opType: t.opType,
            id: t.sessionId,
            snapshotId: t.snapshotId,
            filesSort: t.filesSort
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPERATION_WORKSPACE_FILE_IDE:
        (0, U.handleWorkSpaceFileIDE)(t);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_DELETE_DIFF_APPLY_VIEW:
        await c.Global.diffController?.deleteDiffApplyViewById({
          id: t.sessionId
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_STOP_SESSION:
        if (t.sessionId) {
          await c.Global.languageClient.stopSession(t.sessionId);
          await c.Global.languageClient.stopChat({
            sessionId: t.sessionId,
            requestId: t.requestId
          });
          await c.Global.diffController?.deleteDiffApplyViewById({
            id: t.sessionId
          });
          (0, G.showCosyDefaultStatus)();
          c.Global.currentIdeChatSessionId = undefined;
          c.Global.ideDiffApplyFileMap.clear();
          c.Global.clearIdeDiffApplyFileMapPersistence();
          c.Global.workSpaceFileMap.clear();
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_GET_CURRENT_SESSION:
        {
          const e = await c.Global.languageClient.getCurrentActiveSession();
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_RETURN_CURRENT_SESSION, {
            hasActiveSession: (e?.currentSessionIds || []).length > 0,
            activeChatTab: t.activeChatTab,
            activeChat: t.activeChat,
            fromType: t.fromType
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_SHOW_INPUT_LENGTH_LIMIT:
        if (c.Global.mainCosyView && c.Global.mainCosyView.webview) {
          (0, j.showSelectCodeTooLongNotification)();
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_TOOL_CALL_APPROVE:
        c.Global.languageClient.approveToolCall(t);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_GET_TERMINAL_RUN_MODE:
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_RETURN_TERMINAL_RUN_MODE, {
          mode: d.workspace.getConfiguration(B.Settings.CONFIG_KEY).get(B.SettingKey.TerminalRunMode)
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_HIDDEN_TERMINAL:
        c.Global.terminalTool.showTerminal(t.terminalId);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_RUNNING_TERMINAL_BACKGROUND:
        c.Global.terminalTool.setRunningTerminalToBackground(t.terminalId, t.toolCallId);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_RUNNING_TERMINAL_CANCEL:
        c.Global.terminalTool.cancelRunningTerminal(t.terminalId, t.toolCallId);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_CHANGE_TERMINAL_RUN_MODE:
        c.Global.languageClient.changeTerminalRunMode({
          terminalRunMode: t.runMode
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_EXPERIENCE_MCP_CASE:
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_EXPERIENCE_MCP_CASE, t);
        return;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_MCP_CONFIG:
        {
          const {
            filePath: e
          } = t;
          if (e) {
            try {
              const t = await d.workspace.openTextDocument(e);
              await d.window.showTextDocument(t);
            } catch (t) {
              l.CosyLogger.error(`Failed to open MCP config file: ${JSON.stringify(t)}`);
              d.window.showErrorMessage(`无法打开文件: ${e}`);
            }
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_MCP_SETTINGS:
        d.commands.executeCommand(_.Commands.COSY_OPEN_AI_SETTINGS, "app.config.mcp");
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_WEBVIEW_URL:
        {
          const {
            url: e
          } = t;
          await c.Global.profileClient.webviewOpenUrl(e);
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_UPDATE_DATAPOLICY:
        {
          const {
            agree: e
          } = t;
          await c.Global.profileClient.webviewProfileUpdateDataPolicy(e);
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_UPDATE_COMMAND_OFFICIALORDEREND:
        {
          const {
            agree: e
          } = t;
          await c.Global.profileClient.webviewProfileUpdateCommandOfficialOrderEnd(e);
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MEMORY_COUNT:
        {
          const {
            userId: e
          } = t;
          const n = await c.Global.profileClient.webviewMemoryCount(e);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MEMORY_COUNT, {
            ...n
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MEMORY_LIST:
        {
          const e = d.workspace.workspaceFolders?.[0]?.uri;
          const n = e?.fsPath || "";
          const r = c.Global.authStatus.id;
          const i = await c.Global.profileClient.webviewMemoryList({
            UserId: r,
            page: t.page,
            pageSize: t.pageSize,
            workspacePath: n
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MEMORY_LIST, {
            ...i
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MEMORY_DELETE:
        {
          const e = await c.Global.profileClient.webviewMemoryDelete(t.ids);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MEMORY_DELETE, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPSETTING_LISTSERVERS:
        {
          const e = await c.Global.profileClient.webviewMcpSettingListServers({
            page: t.page,
            pageSize: t.pageSize
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPSETTING_LISTSERVERS, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPSETTING_OVERVIEW:
        {
          const e = await c.Global.profileClient.webviewMcpSettingOverview();
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPSETTING_LISTSERVERS, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPMARKET_LISTRECOMMENDED:
        {
          const e = await c.Global.profileClient.webviewMcpMarketListRecommended();
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPMARKET_LISTRECOMMENDED, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPMARKET_SEARCHMARKET:
        {
          const e = await c.Global.profileClient.webviewMcpMarketSearchMarket({
            page: t.page,
            pageSize: t.pageSize,
            query: t.query,
            categories: t.categories
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPMARKET_SEARCHMARKET, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPMARKET_INSATLL:
        {
          const e = await c.Global.profileClient.webviewMcpMarketInstall({
            marketType: t.marketType,
            serverId: t.serverId
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPMARKET_INSATLL, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPMARKET_INSATLL_ENV:
        {
          const e = await c.Global.profileClient.webviewMcpMarketInstallWithEnv({
            marketType: t.marketType,
            serverId: t.serverId,
            env: t.env
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPMARKET_INSATLL_ENV, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPSETTING_CONFIGSERVER:
        await c.Global.profileClient.webviewMcpSettingConfigServer({
          identifier: t.identifier,
          action: t.action
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPSETTING_ADD_SERVER:
        await c.Global.profileClient.webviewMcpSettingAddServer({
          mcpServers: t.mcpServers
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPSETTING_UPDATE_SERVER:
        await c.Global.profileClient.webviewMcpSettingUpdateServer({
          mcpServers: t.mcpServers
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROFILE_MCPSETTING_VERIFY:
        {
          const e = await c.Global.profileClient.webviewMcpSettingVerify({
            name: t.name
          });
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROFILE_RETURN_MCPSETTING_VERIFY, {
            ...e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_TOOL_CALL_AUTO_RUN_MCP:
        c.Global.languageClient.updateConfigMcpAutoRun({
          mcpAutoRun: t.mcpAutoRun
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_DOCUMENT_PASTE_CREATE_TAG:
        c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_RETURN_DOCUMENT_PASTE_CREATE_TAG, t.editorSelection);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_TOOL_CALL_AUTO_RUN_WEB:
        c.Global.languageClient.updateConfigWebAutoRun({
          webToolsExecutionMode: t.webToolsExecutionMode
        });
        break;
      case u.WebViewMessageTypes.MSG_TYPE_GET_DROP_FILE_OR_FOLDER:
        {
          const e = t.uriList.split("\n").map(e => e.trim()).filter(e => e && (e.startsWith("vscode-file:") || e.startsWith("file:"))).map(e => d.Uri.parse(decodeURIComponent(e)).fsPath.replace(/\\/g, "/"));
          const n = d.workspace.workspaceFolders;
          if (n && n.length > 0) {
            const r = n[0].uri.fsPath;
            const i = await Promise.all(e.map(async e => {
              try {
                const t = await d.workspace.fs.stat(d.Uri.file(e));
                if (t.type === d.FileType.Directory) {
                  return {
                    type: "folder",
                    name: e,
                    content: y.dirname(e),
                    displayName: y.join(y.basename(r), y.relative(r, e)),
                    id: e,
                    identifier: e
                  };
                }
                if (t.type === d.FileType.File) {
                  if (z().split(",").map(e => e.trim().toLowerCase()).includes(y.extname(e).slice(1).toLowerCase())) {
                    return {
                      uri: e,
                      name: y.basename(e),
                      id: e,
                      path: e,
                      relativePath: (0, S.normalizePath)(d.workspace.asRelativePath(e)),
                      fileType: (0, M.getLanguageByFileName)(y.basename(e)),
                      ext: y.extname(e),
                      type: q.includes((0, M.getLanguageByFileName)(y.basename(e))) ? "image" : "file"
                    };
                  } else {
                    return null;
                  }
                }
              } catch (e) {
                l.CosyLogger.error(`Failed to get file stats for ${y}: ${e}`);
                return null;
              }
            }));
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_GET_DROP_FILE_OR_FOLDER_RESULT, {
              data: i.filter(Boolean),
              target: t.target
            });
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_ADD:
        try {
          if (t.rule.glob) {
            delete t.rule.description;
          }
          const e = await c.Global.profileClient?.webviewProjectRuleAdd(t.rule);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_ADD_RESULT, {
            ...e
          });
        } catch (e) {
          l.CosyLogger.error(`Project rule add failed: ${JSON.stringify(e)}`);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_ADD_RESULT, {
            success: false,
            error: {
              code: "500",
              message: "新增规则失败"
            }
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_EDIT:
        try {
          const e = await c.Global.profileClient?.webviewProjectRuleEdit(t.rule);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_EDIT_RESULT, {
            ...e
          });
        } catch (e) {
          l.CosyLogger.error(`Project rule edit failed: ${JSON.stringify(e)}`);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_EDIT_RESULT, {
            success: false,
            error: {
              code: "500",
              message: "编辑规则失败"
            }
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_DELETE:
        try {
          const e = await c.Global.profileClient?.webviewProjectRuleDelete(t);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_DELETE_RESULT, {
            ...e
          });
        } catch (e) {
          l.CosyLogger.error(`Project rule delete failed: ${JSON.stringify(e)}`);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_DELETE_RESULT, {
            success: false,
            error: {
              code: "500",
              message: "删除规则失败"
            }
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_FIND_BY_NAME:
        try {
          const e = await c.Global.profileClient?.webviewProjectRuleFindByName(t);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_FIND_BY_NAME_RESULT, {
            ...e
          });
        } catch (e) {
          l.CosyLogger.error(`Project rule find by path failed: ${JSON.stringify(e)}`);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_FIND_BY_NAME_RESULT, {
            success: false,
            data: {
              name: t.name
            },
            error: {
              code: "500",
              message: "查询规则失败"
            }
          });
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_LIST:
        {
          const {
            page: e,
            pageSize: n
          } = t;
          try {
            const t = await c.Global.profileClient?.webviewProjectRuleList({
              page: e,
              pageSize: n
            });
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_LIST_RESULT, {
              data: t
            });
          } catch (e) {
            l.CosyLogger.error(`Project rule list failed: ${JSON.stringify(e)}`);
            c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_PROJECT_RULE_LIST_RESULT, {
              data: [],
              error: {
                code: "500",
                message: "获取规则列表失败"
              }
            });
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_SIMPLE_BROWSER:
        {
          const {
            url: e
          } = t;
          if (e) {
            d.commands.executeCommand("simpleBrowser.show", e);
          }
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_UNTITLED:
        {
          const e = await d.workspace.openTextDocument({
            content: t.content,
            language: "html"
          });
          await d.window.showTextDocument(e, {
            preview: false,
            viewColumn: d.ViewColumn.Active
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_TERMINAL_SELECTION:
        {
          const {
            selectionRange: e
          } = t;
          d.window.activeTerminal?.setSelection(new d.Range(e.startLineNumber - 1, e.startColumn - 1, e.endLineNumber - 1, e.endColumn - 1));
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_SHOW_FOLDER_TOOLTIP:
        {
          const {
            position: e,
            optionId: n
          } = t;
          const r = d.workspace.asRelativePath(n);
          d.commands.executeCommand(_.Commands.COSY_SHOW_FOLDER_TOOLTIP, e, r);
          break;
        }
      case u.WebViewMessageTypes.MSG_TYPE_CLOSE_FOLDER_TOOLTIP:
        d.commands.executeCommand(_.Commands.COSY_CLOSE_FOLDER_TOOLTIP);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_TO_SETTING_MEMORY:
        d.commands.executeCommand("workbench.action.openSettings", `${B.Settings.CONFIG_KEY}.${B.SettingKey.isEnableAutoMemory}`);
        break;
      case u.WebViewMessageTypes.MSG_TYPE_OPEN_FOLDER_DIALOG:
        try {
          await d.commands.executeCommand("workbench.action.files.openFolder");
        } catch (e) {
          l.CosyLogger.error(`Failed to open folder dialog: ${JSON.stringify(e)}`);
        }
        break;
      case u.WebViewMessageTypes.MSG_TYPE_MCP_QUICK_FIX:
        {
          const {
            content: e
          } = t;
          await d.commands.executeCommand(_.Commands.SHOW_COSY_PANEL_CHAT);
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_TYPE_MCP_QUICK_FIX, {
            content: e
          });
          break;
        }
      case u.WebViewMessageTypes.MSG_GET_WORKSPACE_SESSIONS:
        try {
          const {
            deleteSessionId: e
          } = t;
          const n = await c.Global.languageClient.listAllSessions();
          const r = (d.workspace.workspaceFolders || []).map(e => e.name);
          const i = r.length > 0 ? (n || []).filter(t => r.includes(t.projectName) && t.sessionId !== e) : n || [];
          c.Global.postMessageToWebView(u.WebViewMessageTypes.MSG_GET_WORKSPACE_SESSIONS_RESULT, {
            sessions: i
          });
        } catch (e) {
          console.log(e);
        }
        break;
      case u.WebViewMessageTypes.MSG_OPEN_CHAT_SESSION:
        {
          const {
            sessionId: e,
            sessionTitle: n
          } = t;
          new V.ShowChatHistoryCmdHandler(c.Global.extensionContext).openMainCosyView(e, n);
          break;
        }
      case u.WebViewMessageTypes.MSG_VIEW_ALL_CHAT_HISTORY:
        d.commands.executeCommand(_.Commands.COSY_CHAT_HISTORY);
        break;
      default:
        l.CosyLogger.warn("unknown message type, " + e);
    }
  }
};