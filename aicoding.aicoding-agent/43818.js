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
exports.InlineEditQuickPickProvider = undefined;
const a = o(require("./89496.js"));
const l = require("./51289.js");
const c = require("./12862.js");
const u = o(require("./71017.js"));
const d = require("./77893.js");
const _ = require("./37038.js");
const h = require("./78262.js");
const f = require("./88774.js");
const p = require("./60068.js");
const m = require("./24106.js");
const g = require("./99028.js");
const y = require("./32487.js");
const b = require("./14499.js");
const w = /#[^\s]*$/;
exports.InlineEditQuickPickProvider = class {
  constructor() {
    this.disposables = [];
    this.selectedFiles = [];
    this.disposables.push(a.commands.registerCommand(l.Commands.CMD_INLINE_EDIT, () => {
      if (!(0, y.isAuthStatusRight)()) {
        a.window.showErrorMessage(c.L10nUtils.t("login2use.msg"));
        (0, b.showNotLoginNotification)();
        return;
      }
      this.showEditQuickPick();
    }));
  }
  showEditQuickPick() {
    if (d.Global.inlineEditDiffController?.getGeneratingDiffViews().length) {
      a.window.showWarningMessage(c.L10nUtils.t("inline_edit.editing.msg"));
      return;
    }
    const e = a.window.createQuickPick();
    e.matchOnDescription = false;
    e.matchOnDetail = false;
    e.title = c.L10nUtils.t("common.action.cosy.inline.edit");
    e.placeholder = c.L10nUtils.t("inline_edit.placeholder");
    e.ignoreFocusOut = true;
    const t = d.Global.models?.inline?.find(e => e.selected);
    const n = [{
      label: c.L10nUtils.t("inline_edit.submit"),
      detail: c.L10nUtils.t("inline_edit.submit.desc"),
      id: "submit",
      alwaysShow: true
    }, {
      label: "quick command",
      kind: a.QuickPickItemKind.Separator
    }, {
      label: c.L10nUtils.t("common.action.cosy.optimize.code"),
      id: "optimize"
    }, {
      label: c.L10nUtils.t("common.action.cosy.generate.code-comments"),
      id: "comments"
    }, {
      label: "options",
      kind: a.QuickPickItemKind.Separator
    }, {
      label: c.L10nUtils.t("inline_edit.model.title"),
      detail: t?.displayName || "",
      id: "model"
    }];
    e.items = n;
    e.onDidAccept(async () => {
      const t = e.activeItems[0];
      if (t.isFileContext) {
        e.items = n;
        e.value = e.value.replace(w, `#${t.label}`) + " ";
        this.selectedFiles.push({
          label: t.label,
          fsPath: t.fsPath
        });
        return;
      }
      switch (t?.id) {
        case "submit":
        case "optimize":
        case "comments":
          {
            if (t?.id === "submit" && !e.value) {
              a.window.showErrorMessage(c.L10nUtils.t("inline_edit.noinput.msg"));
              return;
            }
            const n = a.window.activeTextEditor;
            if (!n) {
              a.window.showErrorMessage(c.L10nUtils.t("inline_edit.nofile.msg"));
              return;
            }
            e.hide();
            const r = {
              submit: "INLINE_EDIT",
              optimize: m.ChatTaskEnum.OPTIMIZE_CODE,
              comments: m.ChatTaskEnum.CODE_GENERATE_COMMENT
            }[t.id];
            this.queryEdit(e.value, n, r);
          }
          break;
        case "model":
          e.hide();
          this.showModelQuickPick();
      }
    });
    e.onDidChangeValue(async () => {
      if (e.value && e.value.match(w)) {
        const t = e.value.match(w)?.[0];
        const n = t?.slice(1);
        e.busy = true;
        const r = await a.workspace.findFiles(`**/*${n}*.*`, "**/node_modules/**");
        e.items = r.map(e => ({
          label: a.workspace.asRelativePath(e),
          isFileContext: true,
          alwaysShow: true,
          fsPath: e.fsPath
        }));
        e.busy = false;
      }
    });
    e.onDidHide(() => {
      e.dispose();
    });
    e.show();
  }
  showModelQuickPick() {
    const e = a.window.createQuickPick();
    e.title = c.L10nUtils.t("common.action.cosy.inline.edit");
    e.placeholder = c.L10nUtils.t("inline_edit.model.placeholder");
    e.ignoreFocusOut = true;
    const t = d.Global.models?.inline?.map(e => ({
      label: `${e.source === "organization" ? "(org)" : ""}${e.displayName}`,
      id: e.key
    })) || [];
    e.items = t;
    const n = d.Global.models?.inline?.find(e => e.selected);
    e.activeItems = t.filter(e => e.id === n?.key);
    e.buttons = [a.QuickInputButtons.Back];
    e.onDidTriggerButton(() => {
      e.hide();
      this.showEditQuickPick();
    });
    e.onDidAccept(async () => {
      const t = e.activeItems[0];
      if (!d.Global.models?.inline) {
        return;
      }
      const n = {
        ...d.Global.models
      };
      n.inline = n.inline.map(e => {
        if (e.key === t.id) {
          e.selected = true;
        } else {
          e.selected = false;
        }
        return e;
      });
      d.Global.updateModels(n, false);
      e.hide();
      this.showEditQuickPick();
    });
    e.onDidHide(() => {
      e.dispose();
    });
    e.show();
  }
  queryEdit(e, t, n) {
    const r = t.document.uri.fsPath;
    const i = h.CosyUtils.generateUUID();
    const s = h.CosyUtils.generateUUID();
    const o = f.ChatActionContextFactory.getInstance();
    const l = {
      sessionType: _.SessionTypeEnum.INLINE,
      mode: g.ChatModeEnum.EDIT,
      chatTask: n,
      sessionId: i,
      requestId: s,
      source: 1,
      stream: true,
      isReply: false,
      codeLanguage: o.fileLanguage,
      taskDefinitionType: "system",
      questionText: e,
      chatContext: {
        ...o,
        text: e
      }
    };
    const c = d.Global.customExtension?.contextProviders?.find(e => e.name === "selectedCode");
    if (c) {
      if (d.Global.editorSelection?.selectedCode.text) {
        const e = d.Global.editorSelection;
        const t = e.selectedCode.range?.start?.line + 1;
        const n = e.selectedCode.range?.end?.line + 1;
        const r = `${e.currentFile.filePath}#L${t}-L${n}`;
        l.extra = {
          context: [{
            identifier: c?.identifier,
            name: "selectedCode",
            displayName: "selectedCode",
            componentType: "comboBox",
            selectedItem: {
              name: r,
              identifier: r,
              extra: {
                filePath: e.currentFile.filePath,
                fileName: e.currentFile.fileName,
                startLine: t,
                endLine: n
              },
              content: e.selectedCode.text
            }
          }]
        };
      } else {
        const e = t.selection.active;
        const n = t.document.lineAt(e.line);
        const i = n.text;
        const s = new a.Selection(new a.Position(e.line, 0), new a.Position(e.line, n.text.length));
        t.selection = s;
        const o = e.line + 1;
        const d = e.line + 1;
        const _ = u.basename(r);
        const h = `${r}#L${o}-L${d}`;
        l.extra = {
          context: [{
            identifier: c?.identifier,
            name: "selectedCode",
            displayName: "selectedCode",
            componentType: "comboBox",
            selectedItem: {
              name: h,
              identifier: h,
              extra: {
                filePath: r,
                fileName: _,
                startLine: o,
                endLine: d
              },
              content: i
            }
          }]
        };
      }
    }
    const m = d.Global.customExtension?.contextProviders?.find(e => e.name === "file");
    const y = e.match(/#[^\s]*/g);
    if (m && y) {
      const e = [];
      y.forEach(t => {
        const n = t.slice(1);
        const r = this.selectedFiles.find(e => e.label === n);
        if (r) {
          e.push({
            ...m,
            isSelection: true,
            type: "file",
            id: r.fsPath,
            selectedItem: {
              name: r.fsPath.replace(/^.*[\\\/]/, ""),
              identifier: r.fsPath
            }
          });
        }
      });
      if (l.extra?.context) {
        l.extra.context = [...l.extra.context, ...e];
      } else {
        l.extra = {
          context: e
        };
      }
    }
    const b = t.document.getText();
    d.Global.inlineEditDiffController?.createDiffView({
      id: r,
      chatAskParam: l,
      content: b,
      status: p.fileStatusEnum.GENERATING
    });
    d.Global.languageClient.chatAsk(l);
  }
  dispose() {
    for (const e of [...this.disposables]) {
      e.dispose();
    }
    this.disposables = [];
  }
};