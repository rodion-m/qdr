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
exports.DiffController = undefined;
const a = o(require("./89496.js"));
const l = o(require("./71017.js"));
const c = require("./62125.js");
const u = require("./7137.js");
const d = require("./51289.js");
const _ = require("./6474.js");
const h = require("./18212.js");
const f = require("./82763.js");
const p = require("./60068.js");
const m = require("./96486.js");
const g = require("./77893.js");
const y = require("./12862.js");
const b = require("./27116.js");
const w = require("./84210.js");
const T = require("./10460.js");
const E = require("./60863.js");
const M = [p.fileStatusEnum.GENERATING, p.fileStatusEnum.APPLYING, p.fileStatusEnum.APPLIED];
const v = "qoder-diff-source";
exports.DiffController = class {
  constructor() {
    this.disposables = [];
    this.disposables.push(a.commands.registerCommand(d.Commands.CMD_DIFF_APPLY_FOR_FILE_ACCEPT, e => {
      this.acceptActiveDiffApply(e);
    }), a.commands.registerCommand(d.Commands.CMD_DIFF_APPLY_FOR_FILE_REJECT, e => {
      this.rejectActiveDiffApply(e);
    }), a.commands.registerCommand(d.Commands.CMD_DIFF_APPLY_PREVIOUS_FILE, async e => {
      this.showPreviousDiffApply(e);
    }), a.commands.registerCommand(d.Commands.CMD_DIFF_APPLY_NEXT_FILE, async e => {
      this.showNextDiffApply(e);
    }));
    this.disposables.push(a.window.onDidChangeActiveTextEditor(e => {
      this.updateEditorOpts(e);
    }));
    this.disposables.push(a.window.onDidChangeVisibleTextEditors(() => {
      if (!this.isOpeningDiffApplyView) {
        if (this.diffApplyView) {
          if (!this.diffApplyView.diffApplys.find(e => this.getDiffTab(e))) {
            this.deleteDiffApplyView(this.diffApplyView);
          }
        }
      }
    }));
    const e = g.Global.extensionContext.workspaceState.get("spTmpDir");
    if (e) {
      (0, c.deleteFolderRecursive)(e);
    }
    const t = new class {
      provideTextDocumentContent(e) {
        return Buffer.from(e.query, "base64").toString("utf-8");
      }
    }();
    g.Global.extensionContext.subscriptions.push(a.workspace.registerTextDocumentContentProvider(v, t));
  }
  async updateDiffApplyView({
    syncWorkSpaceFileMsg: e
  }) {
    const t = e?.workingSpaceFile;
    if (!t) {
      return;
    }
    const n = (0, T.getAgentChatType)();
    if (!g.Global.activeSession?.[n]?.sessionId || g.Global.activeSession?.[n].sessionId !== t.sessionId) {
      return;
    }
    if ((t.status === p.fileStatusEnum.GENERATING_CANCELLED || t.status === p.fileStatusEnum.APPLYING_CANCELLED) && this.diffApplyView) {
      const e = this.diffApplyView.diffApplys.find(e => e.id === t.fileId);
      if (e) {
        this.deleteDiffApply(e, p.FileOperationEnum.REJECT);
        return;
      }
    }
    if (!M.includes(t.status)) {
      return;
    }
    if (!this.diffApplyView) {
      const e = t.version && t.versionCount && Number(t.version) === Number(t.versionCount);
      if (t.status === p.fileStatusEnum.APPLIED && e) {
        await this.showOrCreateDiffApplyView({
          id: t.sessionId,
          snapshotId: t.snapshotId,
          activeFile: t
        });
      }
      return;
    }
    let r;
    const i = this.diffApplyView;
    const s = (0, m.cloneDeep)(i);
    const o = i.diffApplys.findIndex(e => e.id === t.fileId);
    if (o !== -1) {
      const n = await this.buildDiffApply(e, s.diffApplys[o]);
      if (!n) {
        return;
      }
      s.diffApplys[o] = n;
      const a = i.diffApplys[o];
      if ((t.status === p.fileStatusEnum.APPLIED && a.status !== p.fileStatusEnum.APPLIED || t.status !== p.fileStatusEnum.APPLIED && a.status === p.fileStatusEnum.APPLIED) && this.judgeActiveTabIsDiffApplyViewEditor(a)) {
        r = {
          id: i.id,
          activeFile: t,
          needCloseBeforeOpen: true
        };
      }
    } else {
      const t = await this.buildDiffApply(e);
      if (!t) {
        return;
      }
      s.diffApplys.push(t);
    }
    this.diffApplyView = s;
    if (r) {
      this.showDiffApplyView(r);
    }
  }
  async buildDiffApplyView({
    id: e,
    snapshotId: t,
    filesSort: n
  }) {
    const r = await g.Global.languageClient.getSnapShotWorkSpaceFileList({
      snapshotId: t
    });
    const i = r?.workingSpaceFiles;
    if (!i) {
      return;
    }
    let s = i.filter(e => M.includes(e.status));
    if (n) {
      const e = new Map();
      s.forEach(t => {
        e.set(t.id, t);
      });
      s = n.map(t => e.get(t));
    }
    return {
      id: e,
      snapshotId: t,
      diffApplys: (await Promise.all(s.map(async e => await this.buildDiffApply({
        workingSpaceFile: e,
        type: e?.mode,
        isStream: false
      })))).filter(Boolean)
    };
  }
  async buildDiffApply(e, t) {
    const {
      workingSpaceFile: n,
      isStream: r,
      type: i
    } = e;
    if (!n) {
      return;
    }
    let s;
    if (n.status !== p.fileStatusEnum.GENERATING && n.status !== p.fileStatusEnum.APPLYING || !r || t?.status !== n.status) {
      if (n.status === p.fileStatusEnum.APPLIED && t?.status === p.fileStatusEnum.APPLIED) {
        s = t.lastStableContent;
      } else {
        const e = {
          id: n.id,
          sessionId: n.sessionId,
          fileId: n.fileId,
          version: n.version
        };
        const [t, r] = await Promise.all([g.Global.languageClient.getWorkingSpaceFileLastStableContent(e), g.Global.languageClient.getWorkingSpaceFileFullContent(e)]);
        s = t?.content;
      }
    } else {
      s = t.lastStableContent;
    }
    const o = a.Uri.file(n.fileId);
    const c = l.basename(n.fileId);
    const u = n.mode === "ADD";
    const d = await a.workspace.openTextDocument(o);
    return {
      id: n.fileId,
      fileName: c,
      fileUri: o,
      fileDocument: d,
      status: n.status,
      workingSpaceFile: n,
      isAddFile: u,
      lastStableContent: s
    };
  }
  async showDiffApplyView({
    id: e,
    activeFile: t,
    needCloseBeforeOpen: n,
    open: r = true
  }) {
    const i = this.diffApplyView;
    if (!i) {
      return;
    }
    const s = t ? i.diffApplys.findIndex(e => e.id === t.fileId) : 0;
    const o = i.diffApplys[s];
    if (!o) {
      return;
    }
    for (let e = 0; e < i.diffApplys.length; e++) {
      const t = i.diffApplys[e];
      if (t.fileDocument.isDirty) {
        await t.fileDocument.save();
      }
    }
    let a;
    let l;
    i.diffApplys.forEach(e => {
      if (this.getDiffTab(e)) {
        a = this.getDiffTab(e);
        l = e;
      }
    });
    if (l) {
      if (r) {
        await this.executeVSCodeDiff(l);
      }
      this.isOpeningDiffApplyView = false;
      if (a && !a.isPreview || n) {
        if (l.fileDocument.isDirty) {
          await l.fileDocument.save();
        }
        this.isOpeningDiffApplyView = true;
        await this.closeActiveDiffEditor();
      }
    }
    if (r) {
      await this.executeVSCodeDiff(o);
    }
    this.isOpeningDiffApplyView = false;
    return {
      diffApplyView: i,
      diffApply: o
    };
  }
  async showOrCreateDiffApplyView({
    id: e,
    snapshotId: t,
    activeFile: n,
    filesSort: r
  }) {
    if (!e || !t) {
      return;
    }
    if (n && !M.includes(n.status)) {
      const e = a.Uri.file(n.fileId);
      if ((0, T.isFileExist)(e)) {
        const t = await a.workspace.openTextDocument(e);
        await a.window.showTextDocument(t);
      } else {
        a.window.showErrorMessage(y.L10nUtils.t("unable.open.file"));
      }
      return;
    }
    if (this.diffApplyView) {
      return await this.showDiffApplyView({
        id: e,
        activeFile: n
      });
    }
    const i = await this.buildDiffApplyView({
      id: e,
      snapshotId: t,
      filesSort: r
    });
    if (i) {
      this.diffApplyView = i;
      return await this.showDiffApplyView({
        id: e,
        activeFile: n
      });
    } else {
      return undefined;
    }
  }
  async executeVSCodeDiff(e) {
    const t = e.fileUri;
    const n = e.status === p.fileStatusEnum.GENERATING || e.isAddFile ? "" : e.lastStableContent;
    const r = a.Uri.parse(`${v}:${e.fileName}`).with({
      query: Buffer.from(n ?? "").toString("base64")
    });
    await a.commands.executeCommand("vscode.diff", r, t, `${e.fileName} - Qoder Diff`);
  }
  getDiffApplyView() {
    return this.diffApplyView;
  }
  getDiffApplyByUri(e) {
    let t = this.getDiffApplyView();
    if (t) {
      return t.diffApplys.find(t => t.fileUri.toString() === e.toString());
    }
  }
  async judgeLoaclConflict(e) {
    return {
      conflict: false,
      confirmed: false
    };
  }
  async deleteDiffApplyView(e) {
    this.diffApplyView = undefined;
    try {
      const t = l.join(_.CosyConfig.getCosyTmpDirPath(), `sp/${e.id}`);
      (0, c.deleteFolderRecursive)(t);
      g.Global.extensionContext.workspaceState.update("spTmpDir", undefined);
    } catch (e) {
      console.error("deleteDiffApplyView tmp error", e);
    }
  }
  async deleteDiffApply(e, t) {
    const n = this.getDiffApplyView();
    if (!n) {
      return;
    }
    let r;
    const i = n.diffApplys.findIndex(t => t.id === e.id);
    if (n.diffApplys.length !== 1) {
      r = i < n.diffApplys.length - 1 ? n.diffApplys[i + 1] : n.diffApplys[i - 1];
    }
    if (r) {
      await this.showDiffApplyView({
        id: n.id,
        activeFile: r?.workingSpaceFile
      });
    } else {
      await this.closeActiveDiffEditor();
      await this.deleteDiffApplyView(n);
      if (t === p.FileOperationEnum.ACCEPT) {
        const t = await a.workspace.openTextDocument(e.fileUri);
        await a.window.showTextDocument(t);
      }
    }
    n.diffApplys = n.diffApplys.filter(t => t.id !== e.id);
    this.diffApplyView = n;
  }
  async acceptActiveDiffApply(e) {
    const t = this.getDiffApplyByUri(e);
    if (!t) {
      return;
    }
    const n = await this.judgeLoaclConflict(t);
    if (n.conflict && !n.confirmed) {
      return;
    }
    const r = t.fileDocument.getText();
    let i;
    let s;
    this.deleteDiffApply(t, p.FileOperationEnum.ACCEPT);
    try {
      i = await g.Global.languageClient.updateWorkSpaceFileStatus({
        id: t.workingSpaceFile.id,
        opType: p.FileOperationEnum.ACCEPT,
        content: r
      });
    } catch (e) {
      s = e;
    }
    if (!i || i.errorCode) {
      a.window.showErrorMessage("Accept Failed: " + (i?.errorMessage || "") + (i?.errorCode || ""));
      u.CosyLogger.error(`Accept Failed, ${s ? s.toString() : JSON.stringify(i)}`);
      return;
    }
    {
      const e = g.Global.extensionContext.workspaceState.get(b.Constants.TEXT_CHANGE_DETAILS) || [];
      const n = t.workingSpaceFile.diffInfo.add;
      const r = t.workingSpaceFile.diffInfo.addChars;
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
        language: (0, w.getLanguageByFileName)(l.basename(t.fileName)),
        source: "assistant",
        uri: t.id,
        startTimestamp: Date.now(),
        endTimestamp: Date.now(),
        editorTypingCount: 0
      });
      g.Global.extensionContext.workspaceState.update(b.Constants.TEXT_CHANGE_DETAILS, e);
      new E.FileChangeEventSupporter().reportTextChangeEvent();
    }
  }
  async rejectActiveDiffApply(e) {
    const t = this.getDiffApplyByUri(e);
    if (!t) {
      return;
    }
    let n;
    let r;
    try {
      n = await g.Global.languageClient.updateWorkSpaceFileStatus({
        id: t.workingSpaceFile.id,
        opType: p.FileOperationEnum.REJECT
      });
    } catch (e) {
      r = e;
    }
    if (!n || n.errorCode) {
      a.window.showErrorMessage("Reject Failed");
      u.CosyLogger.error(`Reject Failed, ${r ? r.toString() : JSON.stringify(n)}`);
      return;
    }
    this.deleteDiffApply(t, p.FileOperationEnum.REJECT);
  }
  async showPreviousDiffApply(e) {
    if (!this.getDiffApplyByUri(e)) {
      return;
    }
    let t = this.getDiffApplyView();
    const n = t.diffApplys.findIndex(t => t.fileUri.toString() === e.toString());
    const r = t.diffApplys[n - 1];
    if (!r) {
      const e = a.window.showInformationMessage("No Previous File");
      setTimeout(() => {
        e.then(() => {});
      }, 5000);
      return;
    }
    await this.showOrCreateDiffApplyView({
      id: t.id,
      snapshotId: t.snapshotId,
      activeFile: r.workingSpaceFile
    });
  }
  async showNextDiffApply(e) {
    if (!this.getDiffApplyByUri(e)) {
      return;
    }
    let t = this.getDiffApplyView();
    const n = t.diffApplys.findIndex(t => t.fileUri.toString() === e.toString());
    const r = t.diffApplys[n + 1];
    if (!r) {
      const e = a.window.showInformationMessage("No Next File");
      setTimeout(() => {
        e.then(() => {});
      }, 5000);
      return;
    }
    await this.showOrCreateDiffApplyView({
      id: t.id,
      snapshotId: t.snapshotId,
      activeFile: r.workingSpaceFile
    });
  }
  async updateEditorOpts(e) {
    let t;
    let n;
    let r = false;
    if (e) {
      t = e.document.uri;
      n = this.getDiffApplyByUri(t);
      r = this.judgeActiveTabIsDiffApplyViewEditor(n);
    }
    if (!r) {
      a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.IN_LINGMA_DIFFAPPLY_VIEW, false);
      a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.LINGMA_DIFFAPPLY_VIEW_PREVIOUS, false);
      a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.LINGMA_DIFFAPPLY_VIEW_NEXT, false);
      g.Global.postMessageToWebView(f.WebViewMessageTypes.MSG_TYPE_ACTIVE_DIFFAPPLY_FILE, {
        fileId: undefined,
        sessionId: undefined
      });
      return;
    }
    a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.IN_LINGMA_DIFFAPPLY_VIEW, true);
    a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.LINGMA_DIFFAPPLY_VIEW_PREVIOUS, true);
    a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.LINGMA_DIFFAPPLY_VIEW_NEXT, true);
    if (n?.status === p.fileStatusEnum.APPLIED) {
      a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.LINGMA_DIFFAPPLY_VIEW_WRITEABLE, true);
    } else {
      a.commands.executeCommand("setContext", h.VSCodeContextKeyEnum.LINGMA_DIFFAPPLY_VIEW_WRITEABLE, false);
    }
    let i = this.getDiffApplyView();
    if (n?.workingSpaceFile) {
      g.Global.postMessageToWebView(f.WebViewMessageTypes.MSG_TYPE_ACTIVE_DIFFAPPLY_FILE, {
        fileId: n?.workingSpaceFile.id,
        sessionId: i.id
      });
    }
  }
  async showOrCreateDiffApplyViewAndDoOpt({
    id: e,
    snapshotId: t,
    activeFile: n,
    filesSort: r,
    opType: i
  }) {
    const s = await this.showOrCreateDiffApplyView({
      id: e,
      activeFile: n,
      snapshotId: t,
      filesSort: r
    });
    if (s?.diffApplyView && s?.diffApply) {
      if (i === p.FileOperationEnum.ACCEPT) {
        this.acceptActiveDiffApply(s?.diffApply.fileUri);
      } else if (i === p.FileOperationEnum.REJECT) {
        this.rejectActiveDiffApply(s?.diffApply.fileUri);
      }
    }
  }
  async getDiffApplyViewTextsTheDelete({
    id: e,
    snapshotId: t,
    filesSort: n,
    needCloseDiffViewTheOpenOriginFile: r = true
  }) {
    const i = this.diffApplyView;
    let s;
    if (i) {
      const t = await this.showDiffApplyView({
        id: e,
        open: r
      });
      if (!t?.diffApplyView) {
        return {
          texts: undefined,
          canContinue: true
        };
      }
      s = t.diffApplyView;
    } else {
      s = await this.buildDiffApplyView({
        id: e,
        snapshotId: t,
        filesSort: n
      });
      if (!s) {
        return {
          texts: undefined,
          canContinue: true
        };
      }
    }
    for (let e = 0; e < s.diffApplys.length; e++) {
      const t = s.diffApplys[e];
      const n = await this.judgeLoaclConflict(t);
      if (n.conflict) {
        if (n.confirmed) {
          break;
        }
        if (!i) {
          const e = await this.showOrCreateDiffApplyView({
            id: s.id,
            snapshotId: s.snapshotId,
            activeFile: t.workingSpaceFile
          });
          s = e?.diffApplyView;
        }
        return {
          texts: undefined,
          canContinue: false
        };
      }
    }
    const o = {};
    s.diffApplys.forEach(e => {
      let t = e.fileDocument.getText();
      o[e.id] = t;
    });
    if (r) {
      await this.closeActiveDiffEditor();
      this.deleteDiffApplyView(s);
      s.diffApplys.forEach(async e => {
        const t = await a.workspace.openTextDocument(e.fileUri);
        await a.window.showTextDocument(t, {
          preview: false
        });
      });
    }
    return {
      texts: o,
      canContinue: true
    };
  }
  async deleteDiffApplyViewById({
    id: e
  }) {
    const t = await this.showDiffApplyView({
      id: e
    });
    if (!t) {
      return;
    }
    const {
      diffApplyView: n
    } = t;
    if (n) {
      await this.closeActiveDiffEditor();
      this.deleteDiffApplyView(n);
    }
  }
  async closeActiveDiffEditor() {
    if (!this.diffApplyView) {
      return;
    }
    let e = false;
    this.diffApplyView.diffApplys.forEach(t => {
      if (this.judgeActiveTabIsDiffApplyViewEditor(t)) {
        e = true;
      }
    });
    if (e) {
      await a.commands.executeCommand("workbench.action.revertAndCloseActiveEditor");
    }
  }
  judgeActiveTabIsDiffApplyViewEditor(e) {
    let t = false;
    const n = a.window.tabGroups.activeTabGroup.activeTab;
    if (e && n) {
      const r = n.input;
      if (r instanceof a.TabInputTextDiff && r?.original?.scheme === v && r.modified.toString() === e.fileUri.toString()) {
        t = true;
      }
    }
    return t;
  }
  getDiffTab(e) {
    if (e) {
      return a.window.tabGroups.all.flatMap(e => e.tabs).find(t => t.input instanceof a.TabInputTextDiff && t.input?.original?.scheme === v && t.input.modified.toString() === e?.fileUri.toString());
    }
  }
  dispose() {
    for (const e of [...this.disposables]) {
      e.dispose();
    }
    this.disposables = [];
  }
};