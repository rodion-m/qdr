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
exports.CosyIdeDiffApplyProvider = undefined;
exports.handleWorkSpaceFile = async function (e) {
  const {
    file: t,
    opType: n
  } = e;
  E({
    filePath: t.fileId,
    opType: n,
    needExecuteCmd: true
  });
};
exports.handleWorkSpaceFileIDE = async function (e) {
  const {
    file: t,
    opType: n
  } = e;
  const r = t.fileId;
  const i = h.Global.ideDiffApplyFileMap.get(r);
  if (!i) {
    return;
  }
  const s = i.ideChatSessionId;
  const o = (0, p.createFileUri)(r);
  if (n === _.FileOperationEnum.ACCEPT) {
    l.commands.executeCommand("chatEditing.acceptFile", {
      sessionId: s,
      noChatWidget: true
    }, o);
    T(i);
  }
  if (n === _.FileOperationEnum.REJECT) {
    l.commands.executeCommand("chatEditing.discardFile", {
      sessionId: s,
      noChatWidget: true
    }, o);
  }
};
exports.handleWorkSpaceFileByFilePath = E;
exports.acceptAllFiles = async function (e) {
  const {
    opType: t,
    workingSpaceFiles: n
  } = e;
  if (t === _.SnapShotOperationEnum.ACCEPT_ALL) {
    l.commands.executeCommand("chatEditing.acceptAllFiles", {
      sessionId: h.Global.currentIdeChatSessionId,
      noChatWidget: true
    });
    const e = {};
    for (const t of n) {
      const n = t.fileId;
      const r = (0, p.createFileUri)(n);
      let i;
      try {
        i = await l.workspace.openTextDocument(r);
      } catch {}
      if (!i) {
        continue;
      }
      const s = i.getText();
      e[n] = s;
    }
    return e;
  }
  return {};
};
exports.rejectAllFiles = async function (e) {
  const {
    opType: t
  } = e;
  if (t === _.SnapShotOperationEnum.REJECT_ALL) {
    l.commands.executeCommand("chatEditing.discardAllFiles", {
      sessionId: h.Global.currentIdeChatSessionId,
      noChatWidget: true
    });
  }
};
exports.handleWorkSpaceSnapShot = async function (e) {
  const {
    opType: t,
    workingSpaceFiles: n
  } = e;
  if (t === _.SnapShotOperationEnum.ACCEPT_ALL) {
    l.commands.executeCommand("chatEditing.acceptAllFiles", {
      sessionId: h.Global.currentIdeChatSessionId,
      noChatWidget: true
    });
    h.Global.currentIdeChatSessionId = undefined;
    h.Global.ideDiffApplyFileMap.clear();
    h.Global.clearIdeDiffApplyFileMapPersistence();
    const e = {};
    for (const t of n) {
      const n = t.fileId;
      const r = (0, p.createFileUri)(n);
      let i;
      try {
        i = await l.workspace.openTextDocument(r);
      } catch {}
      if (!i) {
        continue;
      }
      const s = i.getText();
      e[n] = s;
    }
    return e;
  }
  if (t === _.SnapShotOperationEnum.REJECT_ALL) {
    l.commands.executeCommand("chatEditing.discardAllFiles", {
      sessionId: h.Global.currentIdeChatSessionId,
      noChatWidget: true
    });
    h.Global.currentIdeChatSessionId = undefined;
    h.Global.ideDiffApplyFileMap.clear();
    h.Global.clearIdeDiffApplyFileMapPersistence();
  }
  if (t !== _.SnapShotOperationEnum.SWITCH) {
    _.SnapShotOperationEnum.UPDATE_CHAT_RECORD;
  }
};
exports.handleWorkSpaceSnapShotRejectAllSuccess = async function (e) {
  const {
    workingSpaceFiles: t
  } = e;
  if (t?.length) {
    for (const e of t) {
      const t = e.fileId;
      await M(t);
    }
  }
};
exports.handleOpenWorkSpaceFile = v;
exports.handleOpenWorkSpaceDiff = async function (e) {
  if (h.Global.currentIdeChatSessionId) {
    e.files.forEach(e => {
      v({
        file: e
      });
    });
  }
};
exports.handleNewEditSubmit = async function () {
  if (h.Global.isQuestSessionRunning()) {
    await async function () {
      if (h.Global.ideDiffApplyStreamIterator) {
        try {
          await h.Global.ideDiffApplyStreamIterator.return();
        } catch (e) {
          console.error("停止Quest StreamIterator失败:", e);
        }
        h.Global.ideDiffApplyStreamIterator = null;
      }
      h.Global.stopQuestSession();
    }();
  }
  if (h.Global.currentIdeChatSessionId) {
    l.commands.executeCommand("workbench.action.edits.submit", {
      inputValue: "Qoder diff apply",
      noChatWidget: true,
      sessionId: h.Global.currentIdeChatSessionId
    });
  } else {
    l.commands.executeCommand("workbench.action.edits.submit", {
      inputValue: "Qoder diff apply",
      noChatWidget: true
    }).then(e => {
      const t = e?.sessionId;
      if (t) {
        h.Global.currentIdeChatSessionId = t;
      }
    });
  }
};
const l = o(require("./89496.js"));
const c = a(require("./86255.js"));
const u = require("./12862.js");
const d = require("./7137.js");
const _ = require("./60068.js");
const h = require("./77893.js");
const f = require("./10460.js");
const p = require("./5712.js");
const m = o(require("./57147.js"));
const g = o(require("./71017.js"));
const y = require("./27116.js");
const b = require("./60863.js");
const w = require("./84210.js");
function T(e) {
  const t = h.Global.extensionContext.workspaceState.get(y.Constants.TEXT_CHANGE_DETAILS) || [];
  const n = e.workingSpaceFile.diffInfo.add;
  const r = e.workingSpaceFile.diffInfo.addChars;
  t.push({
    acceptNewLineCount: n,
    acceptCharLength: r,
    totalNewLineCount: 0,
    totalCharLength: 0,
    nonLingmaPastedCharLength: 0,
    nonLingmaPastedNewLineCount: 0,
    acceptDeveloperNewLineCount: 0,
    acceptDeveloperCharLength: 0,
    acceptAssistantNewLineCount: n,
    acceptAssistantCharLength: r,
    acceptInlineEditNewLineCount: 0,
    acceptInlineEditCharLength: 0,
    language: (0, w.getLanguageByFileName)(g.basename(e.workingSpaceFile.fileId)),
    source: "assistant",
    uri: e.workingSpaceFile.fileId,
    startTimestamp: Date.now(),
    endTimestamp: Date.now(),
    editorTypingCount: 0
  });
  h.Global.extensionContext.workspaceState.update(y.Constants.TEXT_CHANGE_DETAILS, t);
  new b.FileChangeEventSupporter().reportTextChangeEvent();
}
async function E({
  filePath: e,
  opType: t,
  needExecuteCmd: n
}) {
  if (t === _.FileOperationEnum.COMPLETE_APPLIED) {
    try {
      const t = l.Uri.parse(e);
      const n = h.Global.ideDiffApplyFileMap.get(t.fsPath);
      await h.Global.languageClient.updateWorkSpaceFileStatus({
        id: n?.workingSpaceFile.id,
        opType: _.FileOperationEnum.COMPLETE_APPLIED
      });
    } catch (e) {
      d.CosyLogger.error(`Send Complete applied Failed, ${e ? e.toString() : ""}`);
    }
  }
  if (t === _.FileOperationEnum.START_APPLIED) {
    try {
      const t = l.Uri.parse(e);
      const n = h.Global.ideDiffApplyFileMap.get(t.fsPath);
      await h.Global.languageClient.updateWorkSpaceFileStatus({
        id: n?.workingSpaceFile.id,
        opType: _.FileOperationEnum.START_APPLIED
      });
    } catch (e) {
      d.CosyLogger.error(`Send Complete applied Failed, ${e ? e.toString() : ""}`);
    }
  }
  const r = h.Global.ideDiffApplyFileMap.get(e);
  if (!r) {
    return;
  }
  const i = r.ideChatSessionId;
  const s = r.workingSpaceFile.id;
  const o = (0, p.createFileUri)(e);
  let a;
  if (t === _.FileOperationEnum.ACCEPT) {
    if (n) {
      l.commands.executeCommand("chatEditing.acceptFile", {
        sessionId: i,
        noChatWidget: true
      }, o);
    }
    try {
      a = await l.workspace.openTextDocument(o);
    } catch {}
    if (!a) {
      return;
    }
    const t = a.getText();
    let c;
    let u;
    h.Global.ideDiffApplyFileMap.delete(e);
    h.Global.saveIdeDiffApplyFileMap();
    try {
      c = await h.Global.languageClient.updateWorkSpaceFileStatus({
        id: s,
        opType: _.FileOperationEnum.ACCEPT,
        content: t
      });
    } catch (e) {
      u = e;
    }
    if (!c || c.errorCode) {
      l.window.showErrorMessage("Accept Failed: " + (c?.errorMessage || "") + (c?.errorCode || ""));
      d.CosyLogger.error(`Accept Failed, ${u ? u.toString() : JSON.stringify(c)}`);
      return;
    }
    T(r);
  } else if (t === _.FileOperationEnum.REJECT) {
    let t;
    let r;
    if (n) {
      l.commands.executeCommand("chatEditing.discardFile", {
        sessionId: i,
        noChatWidget: true
      }, o);
    }
    h.Global.ideDiffApplyFileMap.delete(e);
    h.Global.saveIdeDiffApplyFileMap();
    try {
      t = await h.Global.languageClient.updateWorkSpaceFileStatus({
        id: s,
        opType: _.FileOperationEnum.REJECT
      });
    } catch (e) {
      r = e;
    }
    if (!t || t.errorCode) {
      l.window.showErrorMessage("Reject Failed");
      d.CosyLogger.error(`Reject Failed, ${r ? r.toString() : JSON.stringify(t)}`);
      return;
    }
    M(e);
  }
}
async function M(e) {
  try {
    const t = (0, p.createFileUri)(e);
    const n = await l.workspace.openTextDocument(t);
    let r;
    try {
      r = m.readFileSync(e, "utf-8");
    } catch (e) {
      d.CosyLogger.error(`Reject Failed to read disk file content: ${e}`);
      return;
    }
    if (n && (r !== n.getText() || n.isDirty)) {
      const i = await l.window.showTextDocument(n, {
        preview: false,
        preserveFocus: true,
        inactive: true
      });
      if (await i.edit(e => {
        const t = new l.Range(0, 0, n.lineCount, 0);
        e.replace(t, r);
      }, {
        undoStopBefore: true,
        undoStopAfter: true
      })) {
        try {
          await n.save();
          d.CosyLogger.info(`Reject Successfully reverted and saved file: ${e}`);
        } catch (n) {
          d.CosyLogger.warn(`Reject Normal save failed, attempting force save: ${n}`);
          try {
            await l.commands.executeCommand("workbench.action.files.save", t);
            d.CosyLogger.info(`Reject Force save succeeded for: ${e}`);
          } catch (e) {
            d.CosyLogger.error(`Reject Force save also failed: ${e}`);
          }
        }
      } else {
        d.CosyLogger.error(`Reject Failed to edit document content for: ${e}`);
      }
    }
  } catch (e) {
    d.CosyLogger.error(`Reject save file operation failed: ${e ? e.toString() : "Unknown error"}`);
  }
}
async function v(e) {
  const {
    file: t,
    inactive: n = false
  } = e;
  const r = t?.fileId;
  const i = (0, p.createFileUri)(r);
  if ((0, f.isFileExist)(i)) {
    const e = await l.workspace.openTextDocument(i);
    await l.window.showTextDocument(e, {
      preview: false,
      preserveFocus: true,
      inactive: n
    });
  } else {
    console.log(u.L10nUtils.t("unable.open.file"), r);
  }
}
exports.CosyIdeDiffApplyProvider = class {
  constructor() {
    this.disposables = [];
    this.modelProviderDisposables = [];
    this.registerChatParticipant();
    this.registerChatModels();
  }
  async registerChatParticipant() {
    const e = l.chat.createChatParticipant("qoder.editingSession.participant", async (e, t, n, r) => {
      let i = e.prompt;
      const s = e.model;
      if (s) {
        const e = [l.LanguageModelChatMessage.User(i)];
        const t = await s.sendRequest(e, {}, new l.CancellationTokenSource().token);
        const r = new Map();
        const o = new Set();
        const a = new Map();
        const c = new Map();
        for await (const e of t.stream) {
          if (e instanceof l.LanguageModelTextPart) {
            try {
              const {
                filePath: t,
                content: i,
                type: s,
                isLastLine: u
              } = JSON.parse(e.value);
              switch (s) {
                case "file_full_content":
                  {
                    const e = (0, p.createFileUri)(t);
                    let r;
                    try {
                      r = await l.workspace.openTextDocument(e);
                    } catch {}
                    let s = [];
                    if (r) {
                      const e = new l.Range(new l.Position(0, 0), new l.Position(r.lineCount, 0));
                      s.push(l.TextEdit.replace(e, i));
                    } else {
                      s.push(l.TextEdit.insert(new l.Position(0, 0), i));
                    }
                    console.log("[CosyIdeDiffApplyProvider] push fullRange content", s);
                    n.push(new l.ChatResponseTextEditPart(e, s));
                    o.add(t);
                    break;
                  }
                case "file_line":
                  {
                    const e = (0, p.createFileUri)(t);
                    let s;
                    try {
                      s = await l.workspace.openTextDocument(e);
                    } catch {}
                    let d = r.get(t);
                    if (!d) {
                      d = new l.Position(0, 0);
                      r.set(t, d);
                      if (s) {
                        a.set(t, s.lineCount);
                      } else {
                        a.set(t, 0);
                      }
                      c.set(t, 0);
                    }
                    const _ = r.get(t) || new l.Position(0, 0);
                    const h = c.get(t) || 0;
                    const f = a.get(t) || 0;
                    let m = [];
                    if (s && h < f) {
                      const e = s.lineAt(h);
                      let t;
                      t = h === s.lineCount - 1 && u ? i : i + "\n";
                      const n = e.rangeIncludingLineBreak;
                      m.push(l.TextEdit.replace(n, t));
                    } else {
                      const e = u ? i : i + "\n";
                      m.push(l.TextEdit.insert(_, e));
                    }
                    n.push(new l.ChatResponseTextEditPart(e, m));
                    const g = h + 1;
                    const y = new l.Position(g, 0);
                    r.set(t, y);
                    c.set(t, g);
                    o.add(t);
                    continue;
                  }
                case "file_stream_end":
                  {
                    const e = a.get(t) || 0;
                    const r = c.get(t) || 0;
                    if (r < e) {
                      const e = (0, p.createFileUri)(t);
                      try {
                        const t = await l.workspace.openTextDocument(e);
                        if (r < t.lineCount) {
                          const i = new l.Position(r - 1, Number.MAX_SAFE_INTEGER);
                          const s = t.positionAt(t.getText().length);
                          const o = new l.Range(i, s);
                          const a = l.TextEdit.replace(o, "");
                          n.push(new l.ChatResponseTextEditPart(e, [a]));
                        }
                      } catch (e) {
                        console.error("Failed to create delete range for file:", t, e);
                      }
                    }
                    const i = (0, p.createFileUri)(t);
                    n.push(new l.ChatResponseTextEditPart(i, true));
                    continue;
                  }
                case "file_stream_reset":
                  r.delete(t);
                  c.set(t, 0);
                  continue;
                default:
                  console.error("Unknown inline diff stream type:", e.value);
              }
            } catch (t) {
              console.error("Failed to parse diff stream chunk:", e.value, t);
            }
          }
        }
      }
    });
    e.iconPath = new l.ThemeIcon("code");
    this.disposables.push(e);
  }
  registerChatModels() {
    const e = {
      vendor: "qoder-edit-lm-vendor",
      name: "qoder-diff-apply-edit-lm",
      family: "qoder",
      description: "Qoder Diff Apply Model",
      category: {
        label: "Qoder Diff Apply",
        order: 0
      },
      version: "1.0.0",
      isDefault: true,
      isUserSelectable: false,
      maxInputTokens: 8000,
      maxOutputTokens: 8000,
      extensions: ["aicoding.aicoding-agent"]
    };
    const t = new c.default();
    const n = l.lm.registerChatModelProvider(e.name, t, e);
    this.modelProviderDisposables.push(n);
  }
  dispose() {
    this.disposables.forEach(e => e.dispose());
    this.modelProviderDisposables.forEach(e => e.dispose());
  }
};