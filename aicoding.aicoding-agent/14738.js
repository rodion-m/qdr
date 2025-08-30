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
exports.CosyInlineEditProvider = undefined;
const l = o(require("./89496.js"));
const c = require("./77893.js");
const u = require("./62353.js");
const d = require("./86564.js");
const _ = require("./22314.js");
const h = require("./78262.js");
const f = require("./51289.js");
const p = require("./31810.js");
const m = require("./80616.js");
const g = require("./98459.js");
const y = require("./15201.js");
const b = require("./65002.js");
const w = require("./21363.js");
const T = require("./7137.js");
const E = require("./32487.js");
const M = a(require("./85276.js"));
const v = require("./4033.js");
const S = require("./90657.js");
const C = require("./27116.js");
const L = require("./32059.js");
const P = require("./52120.js");
exports.CosyInlineEditProvider = class {
  constructor(e) {
    this.context = e;
    this.currentSession = null;
    this.nextEditSuggestionActionInstance = null;
    this.responseResolvers = new Map();
    this.debounceTimer = null;
    this.isFirstExploration = true;
    this.disposables = [];
    this.context = e;
    _.NextEditMessageHandler.getInstance().setInlineEditProvider(this);
    this.nextEditSuggestionActionInstance = new S.NextEditSuggestionAction();
    this.documentTracker = new v.DocumentChangeTracker();
    this.typingSpeed = new M.default();
    this.onDidChangeTextEditorSelectionDisposer = l.window.onDidChangeTextEditorSelection(e => {
      if ((0, E.isAuthStatusRight)() && c.Global.settings?.cloudModel?.enable) {
        if (e.kind === l.TextEditorSelectionChangeKind.Keyboard) {
          this.typingSpeed.updateSpeed();
          const e = p.NextEditTriggerManager.getInstance(m.triggerCenter, c.Global.lastInlineProvider, this);
          if (e) {
            e.clearCurrentSession();
          }
        } else if (e.kind === l.TextEditorSelectionChangeKind.Mouse) {
          const e = p.NextEditTriggerManager.getInstance(m.triggerCenter, c.Global.lastInlineProvider, this);
          if (e) {
            e.setCurrentSession(undefined, d.InlineEditTriggerType.CURSOR);
          }
          if (l.workspace.getConfiguration(w.Settings.CONFIG_KEY).get(w.SettingKey.NESEnable)) {
            l.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit");
          }
        } else {
          const e = p.NextEditTriggerManager.getInstance(m.triggerCenter, c.Global.lastInlineProvider, this);
          if (e) {
            e.clearCurrentSession();
          }
        }
      }
    });
    this.disposables.push(this.onDidChangeTextEditorSelectionDisposer);
    this.disposables.push(this.documentTracker);
  }
  getDebounceTime(e) {
    if (e.fileEvent?.event === "delete") {
      return 250;
    } else {
      return 125;
    }
  }
  async debounce(e, t) {
    const n = this.getDebounceTime(t);
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    return new Promise(t => {
      this.debounceTimer = setTimeout(() => {
        this.debounceTimer = null;
        if (c.Global.latestInlineEditRequestId !== e) {
          T.CosyLogger.trace(`[NES] InlineEdit debounce canceled. RequestId changed from ${e} to ${c.Global.latestInlineEditRequestId}`);
          t(true);
          return;
        }
        T.CosyLogger.trace(`[NES] InlineEdit debounce completed for requestId: ${e}, debounce time: ${n}ms`);
        t(false);
      }, n);
    });
  }
  handleEditResponse(e) {
    const t = e.requestId;
    const n = this.responseResolvers.get(t);
    if (n) {
      n(e);
      this.responseResolvers.delete(t);
    }
  }
  validateLineNumber(e, t) {
    return typeof e == "number" && !(e < 0) && !(e >= t.lineCount);
  }
  getInlineEdit(e, t, n, r) {
    let i = e.data.editRange.start.line;
    let s = e.data.editRange.end.line;
    const o = !this.validateLineNumber(i, t);
    const a = !this.validateLineNumber(s, t);
    if (o || a) {
      return null;
    }
    let c;
    let u;
    let _ = 0;
    let h = e.data.content;
    if (r === d.NextEditAction.NextEdit) {
      if (s > i) {
        s -= 1;
        _ = t.lineAt(s).text.length;
      } else if (s === i) {
        s = i;
        _ = 0;
        const e = (t.lineAt(s).text || "").length === 0;
        if (!h.endsWith("\n") && !e) {
          h += "\n";
        }
      }
    }
    try {
      c = new l.Range(i, 0, s, _);
      u = t.getText(c);
    } catch (e) {
      T.CosyLogger.error(`[NES] getInlineEdit: Failed to create range or get text: ${i}, ${s}, ${_}`);
      return null;
    }
    const p = (0, y.calculateDiffLines)(u, h);
    n.diffResult = p;
    n.snippetText = h;
    n.snippetTextLineCount = h.length;
    n.cacheId = e.cacheId || "";
    n.acceptResult = {
      requestId: e.requestId,
      batchId: e.requestId,
      cacheId: e.cacheId || "",
      snippetText: h,
      snippetTextLineCount: p.diffInsertLines + p.diffModifyInsertLines,
      acceptText: h,
      acceptLineCount: p.diffInsertLines + p.diffModifyInsertLines,
      resultIndex: 0
    };
    n.acceptPosition = new l.Position(s, _);
    const m = {
      title: "Accept",
      command: f.Commands.COSY_ACCEPT_INLINE_EDIT,
      arguments: [n, e]
    };
    const g = {
      title: "Reject",
      command: f.Commands.COSY_DISPOSE_INLINE_EDIT,
      arguments: [n, e]
    };
    let b;
    try {
      const e = new l.Range(new l.Position(i, 0), new l.Position(s, _));
      b = new l.InlineEdit(h, e);
    } catch (e) {
      T.CosyLogger.error(`[NES] getInlineEdit: Failed to create InlineEdit: ${i}, ${s}, ${_}, ${e}`);
      return null;
    }
    this.lastEditResult = b;
    b.accepted = m;
    b.rejected = g;
    n.displayTimestamp = Date.now();
    n.rendered = true;
    n.requested = true;
    T.CosyLogger.trace(`[NES] getInlineEdit = ${JSON.stringify(b)}`);
    return b;
  }
  async provideInlineEdit(e, t, n) {
    T.CosyLogger.trace("[NES] provideInlineEdit");
    const r = l.window.activeTextEditor;
    if (!r || r.document.uri.toString() !== e.uri.toString()) {
      this.nextEditSuggestionActionInstance?.clearActions();
      return null;
    }
    if (!l.workspace.getConfiguration(w.Settings.CONFIG_KEY).get(w.SettingKey.NESEnable)) {
      T.CosyLogger.trace("[NES] provideInlineEdit: NES is disabled");
      this.nextEditSuggestionActionInstance?.clearActions();
      return null;
    }
    if (!c.Global.lastInlineProvider) {
      T.CosyLogger.trace("[NES] provideInlineEdit: No inline provider");
      this.nextEditSuggestionActionInstance?.clearActions();
      return null;
    }
    if (c.Global.extensionContext.workspaceState.get(C.Constants.SELECTED_COMPLETION_INFO) === true) {
      T.CosyLogger.trace("[NES] provideInlineEdit: IDE completion is displaying");
      this.nextEditSuggestionActionInstance?.clearActions();
      return null;
    }
    const i = P.inlineEditTriggerCenter.getLastTriggerContext();
    const s = this.nextEditSuggestionActionInstance?.getCurrentNextEditAction();
    const o = s?.action === d.NextEditAction.NextEdit ? i.requestId : h.CosyUtils.generateUUID();
    const a = (0, g.buildTriggerContext)(o, e, r.selection.active, t, c.Global.lastInlineProvider.fileChangeEventSupporter);
    if (i && i?.requested && i?.rendered && !i?.accepted) {
      T.CosyLogger.trace("[NES] lastTriggerContext dispose");
      (0, b.reportInlineEditDisposeEvent)(i);
      l.commands.executeCommand("editor.action.inlineSuggest.hide");
      this.nextEditSuggestionActionInstance?.clearActions();
      P.inlineEditTriggerCenter.updateTriggerContext(a);
      return null;
    }
    const _ = this.nextEditSuggestionActionInstance?.getCurrentActionIndex();
    a.actionIndex = _;
    const f = p.NextEditTriggerManager.getInstance(P.inlineEditTriggerCenter, c.Global.lastInlineProvider, this);
    T.CosyLogger.trace(`[NES] currentNextEditAction = ${JSON.stringify(this.nextEditSuggestionActionInstance?.getNextEditActions())}`);
    const m = s || (await f.shouldTriggerInlineEdit(a));
    T.CosyLogger.trace(`[NES] shouldTriggerInlineEdit = ${m}`);
    if (!m) {
      T.CosyLogger.trace(`[NES] trigger judge not passed. requestId=${a.requestId}`);
      this.nextEditSuggestionActionInstance?.clearActions();
      P.inlineEditTriggerCenter.updateTriggerContext(a);
      return null;
    }
    if (s?.action === d.NextEditAction.NextEdit && c.Global.latestInlineEditRequestId === s?.requestId) {
      const t = this.getInlineEdit(s, e, a, d.NextEditAction.NextEdit);
      P.inlineEditTriggerCenter.updateTriggerContext(a);
      return t;
    }
    c.Global.latestInlineEditRequestId = a.requestId;
    this.nextEditSuggestionActionInstance?.clearActions();
    if (await this.debounce(a.requestId, a)) {
      T.CosyLogger.trace(`[NES] trigger cancelled by debounce. requestId=${a.requestId}`);
      return null;
    }
    if (this.currentSession) {
      this.currentSession.clearCache();
    }
    const {
      triggerType: y,
      sessionId: E
    } = f.getCurrentSession();
    if (t.triggerKind === l.InlineEditTriggerKind.Automatic) {
      if (this.currentSession) {
        this.currentSession.incrementRequestCount();
      } else {
        this.currentSession = new u.NextEditSession();
      }
    } else if (this.currentSession && E === this.currentSession.getId()) {
      this.currentSession.incrementRequestCount();
    } else {
      this.currentSession = new u.NextEditSession(E);
    }
    const M = this.collectDiagnostics(e);
    try {
      const n = {
        requestId: a.requestId,
        sessionId: this.currentSession.getId(),
        fileContent: e.getText(),
        diagnostics: M.filter(e => e.severity === "error"),
        position: r.selection.active,
        textDocument: {
          uri: e.uri.fsPath
        },
        trigger: t.triggerKind === l.InlineEditTriggerKind.Invoke ? d.InlineEditTriggerType.TYPING : y || d.InlineEditTriggerType.TYPING,
        tabWidth: r.options.tabSize,
        tabChar: r.options.insertSpaces ? " " : "\t",
        version: "2"
      };
      a.triggerMode = n.trigger;
      T.CosyLogger.trace(`[NES] request sent for requestId: ${n.requestId}`);
      T.CosyLogger.trace(`[NES] request params = ${JSON.stringify(n)}`);
      c.Global.languageClient.inlineEdit(n);
      a.requested = true;
      (0, b.reportInlineEditTriggerEvent)(a);
      f.clearCurrentSession();
      if (s?.action === d.NextEditAction.TriggerEdit) {
        return null;
      } else {
        return new Promise(t => {
          this.responseResolvers.set(n.requestId, r => {
            T.CosyLogger.debug(`[NES] response received for requestId: ${n.requestId}, result: ${JSON.stringify(r)}`);
            if (r.success && r.action === d.NextEditAction.RewriteCode) {
              const n = this.getInlineEdit(r, e, a, d.NextEditAction.RewriteCode);
              t(n);
            } else {
              t(null);
            }
          });
        });
      }
    } catch (e) {
      T.CosyLogger.error(`[NES] Error in provideInlineEdit: ${e}`);
      (0, b.reportInlineEditDisposeEvent)(a);
      this.nextEditSuggestionActionInstance?.clearActions();
      return null;
    } finally {
      P.inlineEditTriggerCenter.updateTriggerContext(a);
    }
  }
  async handleNextEditLocationAction(e, t, n) {
    if (this.currentSession && this.currentSession.getId() === n) {
      if (t) {
        this.currentSession.setCachedNextLocation(e);
      } else if (this.currentSession.getRequestCount() < 3 && l.window.activeTextEditor) {
        const t = {
          lineNumber: e.position.line,
          column: e.position.character
        };
        const r = p.NextEditTriggerManager.getInstance(P.inlineEditTriggerCenter, c.Global.lastInlineProvider, this);
        if (r) {
          r.setCurrentSession(n, d.InlineEditTriggerType.AUTO_EDIT);
        }
        await l.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit", {
          position: t
        });
      }
    }
  }
  async handleEditAccepted() {
    if (!this.currentSession) {
      return;
    }
    const e = p.NextEditTriggerManager.getInstance(m.triggerCenter, c.Global.lastInlineProvider, this);
    e.recordAccept(p.LastAcceptType.INLINE_EDIT, l.window.activeTextEditor?.selection.active || new l.Position(0, 0));
    const t = this.currentSession.getCachedNextLocation();
    if (t) {
      if (l.window.activeTextEditor) {
        const n = {
          lineNumber: t.position.line,
          column: t.position.character
        };
        e.setCurrentSession(this.currentSession.getId(), d.InlineEditTriggerType.AUTO_EDIT);
        await l.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit", {
          position: n
        });
      }
    } else {
      e.setCurrentSession(this.currentSession.getId(), d.InlineEditTriggerType.AUTO_EDIT);
      const t = l.window.activeTextEditor;
      const n = t?.selection.active.line;
      const r = this.nextEditSuggestionActionInstance?.getCurrentNextEditAction();
      if (r?.action === d.NextEditAction.NextEdit) {
        const e = r?.data.content.split("\n").length;
        const n = r?.data.content.length;
        if (t?.document) {
          (0, L.reportNesAcceptCode)(e, n, t.document);
        }
      }
      const i = this.nextEditSuggestionActionInstance?.updateNextEditPosition(n);
      if (i) {
        await l.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit", {
          position: i
        });
      } else {
        await l.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit");
      }
    }
  }
  async handleEditRejected(e) {
    if (this.currentSession) {
      this.nextEditSuggestionActionInstance?.clearActions();
      p.NextEditTriggerManager.getInstance(P.inlineEditTriggerCenter, c.Global.lastInlineProvider, this).clearCurrentSession();
      e.rendered = false;
      P.inlineEditTriggerCenter.updateTriggerContext(e);
    }
  }
  collectDiagnostics(e) {
    const t = {
      [l.DiagnosticSeverity.Error]: "error",
      [l.DiagnosticSeverity.Warning]: "warning",
      [l.DiagnosticSeverity.Information]: "information",
      [l.DiagnosticSeverity.Hint]: "hint"
    };
    return l.languages.getDiagnostics(e.uri).map(n => {
      const r = e.lineAt(n.range.end.line).text;
      const i = new l.Range(new l.Position(n.range.start.line, 0), new l.Position(n.range.end.line, r.length));
      return {
        message: n.message,
        content: e.getText(i),
        filePath: e.uri.fsPath,
        severity: t[n.severity],
        range: {
          start: {
            line: i.start.line,
            character: i.start.character
          },
          end: {
            line: i.end.line,
            character: i.end.character
          }
        }
      };
    });
  }
  getCurrentSession() {
    return this.currentSession;
  }
  getNextEditSuggestionActionInstance() {
    return this.nextEditSuggestionActionInstance;
  }
  dispose() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.disposables.forEach(e => e.dispose());
  }
};