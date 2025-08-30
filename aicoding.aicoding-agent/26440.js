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
exports.InlineEditDiffController = undefined;
const a = o(require("./89496.js"));
const l = o(require("./71017.js"));
const c = require("./51289.js");
const u = require("./18212.js");
const d = require("./60068.js");
const _ = require("./77893.js");
const h = require("./27116.js");
const f = require("./84210.js");
const p = require("./60863.js");
const m = "qoder-inline-edit-source";
exports.InlineEditDiffController = class {
  constructor() {
    this.disposables = [];
    this.diffViews = [];
    this.disposables.push(a.commands.registerCommand(c.Commands.CMD_INLINE_EDIT_ACCEPT, e => {
      this.acceptActiveDiffView(e);
    }), a.commands.registerCommand(c.Commands.CMD_INLINE_EDIT_REJECT, e => {
      this.rejectActiveDiffView(e);
    }), a.commands.registerCommand(c.Commands.CMD_INLINE_EDIT_GENERATING, () => {}));
    this.disposables.push(a.window.onDidChangeActiveTextEditor(e => {
      this.updateEditorOpts(e);
    }));
    this.disposables.push(a.window.onDidChangeVisibleTextEditors(() => {
      if (this.isOpeningDiffView) {
        return;
      }
      if (!this.diffViews?.length) {
        return;
      }
      const e = this.diffViews.filter(e => !this.getDiffTab(e));
      if (e.length) {
        e.forEach(e => {
          if (e.status !== d.fileStatusEnum.APPLIED || e.fileDocument.isDirty && e.afterContent === e.fileDocument.getText()) {
            this.rejectActiveDiffView(e.fileUri);
          }
          this.deleteDiffView(e);
        });
      }
    }));
    const e = new class {
      provideTextDocumentContent(e) {
        return Buffer.from(e.query, "base64").toString("utf-8");
      }
    }();
    _.Global.extensionContext.subscriptions.push(a.workspace.registerTextDocumentContentProvider(m, e));
  }
  async createDiffView({
    id: e,
    chatAskParam: t,
    content: n,
    status: r
  }) {
    if (!e || !t) {
      return;
    }
    const i = await this.buildDiffView({
      id: e,
      chatAskParam: t,
      content: n,
      status: r
    });
    if (!i) {
      return;
    }
    const s = this.diffViews.findIndex(t => t.id === e);
    if (s === -1) {
      this.diffViews.push(i);
    } else {
      this.diffViews.splice(s, 1, i);
    }
    return await this.showDiffView({
      id: e
    });
  }
  async updateDiffView({
    requestId: e,
    streamContent: t,
    status: n
  }) {
    if (!e) {
      return;
    }
    const r = this.diffViews.find(t => t.lastChatAskParam.requestId === e);
    if (!r) {
      return;
    }
    let i = r.afterContent;
    const s = r.beforeContent;
    const o = r.modifiedContent + t;
    const l = r.lastChatAskParam.extra.context?.[0]?.selectedItem?.extra;
    const c = l?.startLine ? l?.startLine - 1 : 0;
    const u = l?.endLine ? l?.endLine - 1 : r.fileDocument.lineCount;
    const _ = r.status;
    const h = _ === d.fileStatusEnum.APPLIED ? _ : n;
    if (n === d.fileStatusEnum.APPLYING && o) {
      const e = o.split("\n");
      const t = u - c + 1;
      const n = s.split("\n");
      n.splice(c, t, ...e);
      i = n.join("\n");
    }
    this.diffViews = this.diffViews.map(t => t.lastChatAskParam.requestId === e ? {
      ...t,
      status: h,
      afterContent: i,
      modifiedContent: o
    } : t);
    const f = new a.WorkspaceEdit();
    f.replace(r.fileDocument.uri, new a.Range(0, 0, r.fileDocument.lineCount, 0), i);
    await a.workspace.applyEdit(f);
    if (_ !== h) {
      this.updateEditorOpts(a.window.activeTextEditor);
    }
  }
  async buildDiffView({
    id: e,
    chatAskParam: t,
    content: n,
    status: r
  }) {
    if (!e) {
      return;
    }
    const i = a.Uri.file(e);
    const s = l.basename(e);
    const o = await a.workspace.openTextDocument(i);
    const c = o.getText();
    return {
      id: e,
      lastChatAskParam: t,
      fileName: s,
      fileUri: i,
      fileDocument: o,
      status: r || d.fileStatusEnum.GENERATING,
      beforeContent: c,
      afterContent: n,
      modifiedContent: ""
    };
  }
  async showDiffView({
    id: e,
    needCloseBeforeOpen: t,
    open: n = true
  }) {
    const r = this.diffViews.find(t => t.id === e);
    if (!r) {
      return;
    }
    let i;
    let s;
    if (this.getDiffTab(r)) {
      i = this.getDiffTab(r);
      s = r;
    }
    if (s) {
      if (n) {
        await this.executeVSCodeDiff(s);
      }
      this.isOpeningDiffView = false;
      if (i && !i.isPreview || t) {
        if (s.fileDocument.isDirty) {
          await s.fileDocument.save();
        }
        this.isOpeningDiffView = true;
        await this.closeActiveDiffEditor();
      }
    }
    if (n) {
      await this.executeVSCodeDiff(r);
    }
    this.isOpeningDiffView = false;
    return r;
  }
  async executeVSCodeDiff(e) {
    const t = e.fileUri;
    const n = e.beforeContent;
    const r = a.Uri.parse(`${m}:${e.fileName}`).with({
      query: Buffer.from(n ?? "").toString("base64")
    });
    await a.commands.executeCommand("vscode.diff", r, t, `${e.fileName} - Qoder Inline Edit`);
  }
  getDiffViewByUri(e) {
    if (e) {
      return this.diffViews.find(t => t.fileUri.fsPath === e.fsPath);
    }
  }
  async deleteDiffView(e) {
    if (e) {
      await this.closeActiveDiffEditor();
      this.diffViews = this.diffViews.filter(t => t.id !== e.id);
    }
  }
  async acceptActiveDiffView(e) {
    const t = this.getDiffViewByUri(e);
    if (!t) {
      return;
    }
    if (t.status !== d.fileStatusEnum.APPLIED) {
      a.window.showErrorMessage("File editing, please wait for edit end...");
      return;
    }
    if (t.fileDocument.isDirty) {
      await t.fileDocument.save();
    }
    this.deleteDiffView(t);
    const n = _.Global.extensionContext.workspaceState.get(h.Constants.TEXT_CHANGE_DETAILS) || [];
    const r = t.afterContent.split("\n").length - t.beforeContent.split("\n").length;
    const i = t.afterContent.length - t.beforeContent.length;
    n.push({
      acceptNewLineCount: r,
      acceptCharLength: i,
      totalNewLineCount: 0,
      totalCharLength: 0,
      nonLingmaPastedCharLength: 0,
      nonLingmaPastedNewLineCount: 0,
      acceptDeveloperNewLineCount: 0,
      acceptDeveloperCharLength: 0,
      acceptAssistantNewLineCount: 0,
      acceptAssistantCharLength: 0,
      acceptInlineEditNewLineCount: r,
      acceptInlineEditCharLength: i,
      language: (0, f.getLanguageByFileName)(l.basename(t.fileName)),
      source: "inline_edit",
      uri: t.id,
      startTimestamp: Date.now(),
      endTimestamp: Date.now(),
      editorTypingCount: 0
    });
    _.Global.extensionContext.workspaceState.update(h.Constants.TEXT_CHANGE_DETAILS, n);
    new p.FileChangeEventSupporter().reportTextChangeEvent();
  }
  async rejectActiveDiffView(e) {
    const t = this.getDiffViewByUri(e);
    if (!t) {
      return;
    }
    this.deleteDiffView(t);
    const n = await a.window.showTextDocument(t.fileDocument);
    if (n) {
      await n.edit(e => {
        e.replace(new a.Range(0, 0, n.document.lineCount, 0), t.beforeContent);
      });
      await t.fileDocument.save();
    }
  }
  async updateEditorOpts(e) {
    let t;
    let n;
    let r = false;
    if (e) {
      const i = this.judgeActiveTabIsDiffViewEditor();
      r = i.isDiffViewEditor;
      n = i.diffView;
      t = e.document.uri;
    }
    if (r && n) {
      a.commands.executeCommand("setContext", u.VSCodeContextKeyEnum.IN_LINGMA_INLINE_DIFF_VIEW, true);
      if (n?.status === d.fileStatusEnum.APPLIED) {
        a.commands.executeCommand("setContext", u.VSCodeContextKeyEnum.LINGMA_INLINE_DIFF_VIEW_GENERATING, false);
      } else {
        a.commands.executeCommand("setContext", u.VSCodeContextKeyEnum.LINGMA_INLINE_DIFF_VIEW_GENERATING, true);
      }
    } else {
      a.commands.executeCommand("setContext", u.VSCodeContextKeyEnum.IN_LINGMA_INLINE_DIFF_VIEW, false);
    }
  }
  async closeActiveDiffEditor() {
    if (!this.diffViews.length) {
      return;
    }
    const {
      isDiffViewEditor: e
    } = this.judgeActiveTabIsDiffViewEditor();
    if (e) {
      await a.commands.executeCommand("workbench.action.revertAndCloseActiveEditor");
    }
  }
  judgeActiveTabIsDiffViewEditor() {
    let e;
    let t = false;
    const n = a.window.tabGroups.activeTabGroup.activeTab;
    this.diffViews.forEach(r => {
      if (r && n) {
        const i = n.input;
        if (i instanceof a.TabInputTextDiff && i?.original?.scheme === m && i.modified.toString() === r.fileUri.toString()) {
          t = true;
          e = r;
        }
      }
    });
    return {
      isDiffViewEditor: t,
      diffView: e
    };
  }
  getDiffTab(e) {
    if (e) {
      return a.window.tabGroups.all.flatMap(e => e.tabs).find(t => t.input instanceof a.TabInputTextDiff && t.input?.original?.scheme === m && t.input.modified.toString() === e?.fileUri.toString());
    }
  }
  getGeneratingDiffViews() {
    return this.diffViews.filter(e => e.status !== d.fileStatusEnum.APPLIED);
  }
  dispose() {
    for (const e of [...this.disposables]) {
      e.dispose();
    }
    this.disposables = [];
  }
};