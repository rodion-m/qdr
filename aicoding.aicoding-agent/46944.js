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
exports.CosyIdeInlineChatProvider = undefined;
const l = o(require("./89496.js"));
const c = require("./51289.js");
const u = a(require("./36861.js"));
const d = require("./12862.js");
const _ = require("./77893.js");
const h = require("./32487.js");
const f = require("./14499.js");
const p = require("./24106.js");
const m = "qoder-edit-lm-vendor";
function g(e) {
  return !!e.selection;
}
exports.CosyIdeInlineChatProvider = class {
  constructor() {
    this.disposables = [];
    this.modelProviderDisposables = [];
    this.registerChatParticipant();
    this.registerChatModels();
    this.disposables.push(l.commands.registerCommand(c.Commands.CMD_IDE_INLINE_EDIT, e => {
      if (!(0, h.isAuthStatusRight)()) {
        l.window.showErrorMessage(d.L10nUtils.t("login2use.msg"));
        (0, f.showNotLoginNotification)();
        return;
      }
      l.commands.executeCommand("inlineChat.start");
    }));
  }
  async registerChatParticipant() {
    const e = l.chat.createChatParticipant("qoder.edit.participant", async (e, t, n, r) => {
      const i = l.window.activeTextEditor;
      if (!i) {
        return;
      }
      let s = e.prompt;
      const o = e.references.filter(e => e.id === "vscode.file" || e.id === "vscode.folder");
      let a = "INLINE_EDIT";
      if (e.command === "optimize") {
        a = p.ChatTaskEnum.OPTIMIZE_CODE;
      } else if (e.command === "comments") {
        a = p.ChatTaskEnum.CODE_GENERATE_COMMENT;
      }
      const c = e.model;
      if (c) {
        const t = [l.LanguageModelChatMessage.User(s)];
        let r = i.selection;
        if (g(e.location2)) {
          r = new l.Selection(new l.Position(e.location2.selection.start.line, 0), new l.Position(e.location2.selection.end.line, 0));
        }
        const u = {
          prompt: s,
          selection: r,
          editor: i,
          chatTask: a,
          references: o,
          lmModel: c,
          requestId: e.id,
          sessionId: e.toolInvocationToken.sessionId
        };
        const d = e.references.some(e => e.id === "editInFile");
        if (d) {
          u.fullFileEdit = true;
        }
        const _ = await c.sendRequest(t, {
          modelOptions: u
        }, new l.CancellationTokenSource().token);
        const h = this.getWholeRange(d, e.location2);
        if (!h) {
          return;
        }
        let f = h.start;
        for await (const e of _.stream) {
          if (e instanceof l.LanguageModelTextPart) {
            const t = e.value;
            const r = new l.Position(f.line + 1, 0);
            let s = [];
            if (f.line > h.end.line) {
              s.push(l.TextEdit.insert(f, t + "\n"));
            } else {
              const e = i.document.lineAt(f.line).range;
              s.push(l.TextEdit.replace(e, t + (r.line > i.document.lineCount - 1 ? "\n" : "")));
            }
            n.push(new l.ChatResponseTextEditPart(i.document.uri, s));
            f = r;
          }
        }
        if (f.line <= h.end.line) {
          const e = new l.Range(f, new l.Position(h.end.line + 1, 0));
          const t = l.TextEdit.delete(e);
          n.push(new l.ChatResponseTextEditPart(i.document.uri, [t]));
        }
      }
    });
    e.iconPath = new l.ThemeIcon("code");
    this.disposables.push(e);
  }
  registerChatModels() {
    const e = _.Global.models?.inline;
    if (e && e.length !== 0) {
      e.forEach((e, t) => {
        const n = {
          vendor: m,
          name: `${e.source === "organization" ? "(org)" : ""}${e.displayName}`,
          family: "qoder",
          category: {
            label: "Qoder Edit",
            order: t
          },
          version: "1.0.0",
          isDefault: e.selected,
          isUserSelectable: true,
          maxInputTokens: 8000,
          maxOutputTokens: 8000,
          extensions: ["aicoding.aicoding-agent"]
        };
        const r = new u.default();
        const i = l.lm.registerChatModelProvider(n.name, r, n);
        this.modelProviderDisposables.push(i);
      });
    } else {
      this.registerDefaultChatModel();
    }
  }
  registerDefaultChatModel() {
    const e = {
      vendor: m,
      name: "qoder-edit-lm",
      family: "qoder",
      description: "Qoder Code Edit Model",
      category: {
        label: "Qoder Edit",
        order: 0
      },
      version: "1.0.0",
      isDefault: true,
      isUserSelectable: false,
      maxInputTokens: 8000,
      maxOutputTokens: 8000,
      extensions: ["aicoding.aicoding-agent"]
    };
    const t = new u.default();
    const n = l.lm.registerChatModelProvider(e.name, t, e);
    this.modelProviderDisposables.push(n);
  }
  getWholeRange(e = false, t) {
    const n = l.window.activeTextEditor;
    if (n) {
      if (e) {
        const e = n.document.lineCount - 1;
        return new l.Selection(new l.Position(0, 0), n.document.lineAt(e).range.end);
      }
      if (t && g(t)) {
        return new l.Selection(new l.Position(t.selection.start.line, 0), new l.Position(t.selection.end.line, Number.MAX_SAFE_INTEGER));
      } else {
        return new l.Selection(new l.Position(n.selection.start.line, 0), new l.Position(n.selection.end.line, Number.MAX_SAFE_INTEGER));
      }
    }
  }
  reregisterChatModels() {
    this.clearChatModelProviders();
    this.registerChatModels();
  }
  clearChatModelProviders() {
    this.modelProviderDisposables.forEach(e => e.dispose());
    this.modelProviderDisposables = [];
  }
  dispose() {
    this.disposables.forEach(e => e.dispose());
    this.modelProviderDisposables.forEach(e => e.dispose());
  }
};