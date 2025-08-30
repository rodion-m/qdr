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
exports.NextEditMessageHandler = undefined;
const a = o(require("./89496.js"));
const l = require("./86564.js");
const c = require("./7137.js");
const u = require("./77893.js");
const d = require("./27116.js");
const _ = require("./52120.js");
class h {
  constructor() {
    this.inlineEditProvider = null;
  }
  static getInstance() {
    h.instance ||= new h();
    return h.instance;
  }
  setInlineEditProvider(e) {
    this.inlineEditProvider = e;
  }
  async handle(e) {
    if (!this.inlineEditProvider) {
      console.warn("InlineEditProvider not set");
      return;
    }
    if (!a.window.activeTextEditor) {
      return;
    }
    if (u.Global.extensionContext.workspaceState.get(d.Constants.SELECTED_COMPLETION_INFO) === true) {
      return;
    }
    if (u.Global.extensionContext.workspaceState.get(d.Constants.INLINE_COMPLETION_DISPLAYING) === true) {
      return;
    }
    const t = _.inlineEditTriggerCenter.getLastTriggerContext();
    if (e.requestId === t.requestId) {
      c.CosyLogger.trace(`[NES] nextEdit message = ${JSON.stringify(e)}`);
      try {
        if (this.isNextEditLocationResponse(e)) {
          await this.handleNextEditLocation(e);
        } else if (this.isRewriteCodeResponse(e)) {
          await this.handleRewriteCode(e);
        } else if (this.isNextEditResponse(e)) {
          await this.handleNextEdit(e);
        } else if (this.isTriggerEditResponse(e)) {
          await this.handleTriggerEdit(e);
        } else {
          c.CosyLogger.warn("Unknown action type:", e);
        }
      } catch (e) {
        console.error("Failed to handle nextEdit message:", e);
      }
    }
  }
  isNextEditLocationResponse(e) {
    return e.action === l.NextEditAction.NextEditLocation;
  }
  isRewriteCodeResponse(e) {
    return e.action === l.NextEditAction.RewriteCode;
  }
  isNextEditResponse(e) {
    return e.action === l.NextEditAction.NextEdit;
  }
  isTriggerEditResponse(e) {
    return e.action === l.NextEditAction.TriggerEdit;
  }
  async handleNextEditLocation(e) {
    if (!this.inlineEditProvider) {
      return;
    }
    if (!e.success) {
      console.warn("NextEditLocation failed:", e.message);
      return;
    }
    const t = a.window.activeTextEditor;
    if (!t || e.filePath && t.document.uri.fsPath !== e.filePath) {
      return;
    }
    const n = new a.Position(e.data.nextLineNumber, 0);
    await this.inlineEditProvider.handleNextEditLocationAction({
      uri: e.filePath,
      position: n
    }, e.data.hasRewriteCode, e.sessionId);
  }
  async handleRewriteCode(e) {
    if (!this.inlineEditProvider) {
      return;
    }
    if (!e.success) {
      c.CosyLogger.warn(`RewriteCode failed:, ${e.message}`);
      return;
    }
    const t = this.inlineEditProvider.getCurrentSession();
    if (t) {
      t.setLastEditResult(e);
    }
    if (this.inlineEditProvider) {
      this.inlineEditProvider.handleEditResponse(e);
    }
  }
  async handleNextEdit(e) {
    if (!this.inlineEditProvider) {
      return;
    }
    if (!e.success) {
      c.CosyLogger.warn(`NextEdit failed:, ${e.message}`);
      return;
    }
    const t = this.inlineEditProvider.getNextEditSuggestionActionInstance();
    if (t) {
      t.addNextEditAction(e);
    }
    if (t?.getNextEditActions()?.length === 1) {
      await a.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit", {
        position: {
          lineNumber: e.data.editRange.start.line,
          column: 0
        }
      });
    }
  }
  async handleTriggerEdit(e) {
    if (!this.inlineEditProvider) {
      return;
    }
    if (!e.success) {
      c.CosyLogger.warn(`NextEdit failed:, ${e.message}`);
      return;
    }
    const t = this.inlineEditProvider.getNextEditSuggestionActionInstance();
    if (t) {
      t.addNextEditAction(e);
    }
    if (t?.getNextEditActions()?.length === 1) {
      if (e.data.type === "specify_caret") {
        await a.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit", {
          position: {
            lineNumber: e.data.row,
            column: e.data.column || 0
          }
        });
      } else {
        await a.commands.executeCommand("editor.action.inlineSuggest.triggerInlineEdit");
      }
    }
  }
}
exports.NextEditMessageHandler = h;