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
exports.NextEditTriggerManager = exports.LastAcceptType = undefined;
const a = o(require("./89496.js"));
const l = require("./17005.js");
const c = require("./86564.js");
const u = require("./7137.js");
const d = require("./10460.js");
var _;
(function (e) {
  e.NONE = "none";
  e.INLINE_COMPLETION = "inlineCompletion";
  e.INLINE_EDIT = "inlineEdit";
})(_ || (exports.LastAcceptType = _ = {}));
class h {
  constructor(e, t, n) {
    this.lastCancelTime = new Map();
    this.lastClickTime = new Map();
    this.lastAcceptType = _.NONE;
    this.lastAcceptPosition = null;
    this.currentSessionId = undefined;
    this.currentTriggerType = null;
    this.isInlineEditTrigger = false;
    this.inlineCompletionTriggerCenter = e;
    this.inlineCompletionProvider = t;
    this.inlineEditProvider = n;
  }
  static getInstance(e, t, n) {
    h.instance ||= new h(e, t, n);
    return h.instance;
  }
  shouldTriggerInlineCompletion(e) {
    return !this.isInlineEditTrigger && (this.getCurrentSession().triggerType === c.InlineEditTriggerType.CURSOR ? (u.CosyLogger.debug("shouldTriggerInlineCompletion: triggerType is CURSOR, return false"), false) : this.checkInlineCompletionConditions(e));
  }
  async shouldTriggerInlineEdit(e) {
    if (this.shouldTriggerInlineCompletion(e) && !this.isSymbolNameChange(e)) {
      u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 触发行内补全");
      return false;
    } else {
      return !!this.checkBasicConditions(e) && (await this.checkInlineEditConditions(e));
    }
  }
  checkBasicConditions(e) {
    return !a.window.activeTextEditor || !!a.window.activeTextEditor.selection.isEmpty || !(u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 存在选区"), 1);
  }
  checkInlineCompletionConditions(e) {
    return !this.lastAcceptPosition?.isEqual(e.triggerPosition) && (0, l.judgeCanTrigger)(e, this.inlineCompletionTriggerCenter.getLastTriggerContext(), e.context, this.inlineCompletionProvider.fileChangeEventSupporter);
  }
  async checkInlineEditConditions(e) {
    return !!a.window.activeTextEditor && (this.lastAcceptType === _.INLINE_COMPLETION ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 补全采纳后触发"), true) : this.lastAcceptType === _.INLINE_EDIT ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: nes采纳后触发"), true) : this.isBackspaceDelete(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 退格删除"), true) : this.currentTriggerType === c.InlineEditTriggerType.CURSOR ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 光标点击触发"), this.isClickTrigger(e)) : (await this.isPasteCode(e)) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 粘贴代码"), true) : this.isInString(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 在字符串中"), true) : this.isInMiddleOfWord(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 在单词中间"), true) : this.isSymbolNameChange(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 符号名称变更"), true) : this.isInMiddleOfLine(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 在行中间触发"), true) : this.isCodeTemplate(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 代码模版补全"), true) : this.isImportStatement(e) ? (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: import导入语句"), true) : !!this.isSpaceBetweenDifferentChars(e) && (u.CosyLogger.trace("[NES] shouldTriggerInlineEdit: 在非英语字符与英语字符间输入空格"), true));
  }
  isBackspaceDelete(e) {
    return e.fileEvent?.event === "delete" || false;
  }
  async isPasteCode(e) {
    const t = await a.env.clipboard.readText();
    if ((0, d.matchCodeSnippets)(e.fileEvent?.newText || "", t)) {
      u.CosyLogger.trace("[NES] isPasteCode: return true");
      return true;
    } else {
      u.CosyLogger.trace("[NES] shouldTriggerInlineEdit isPasteCode: return false");
      return false;
    }
  }
  isInString(e) {
    const t = e.syntaxNode;
    return !!t && (t.type.includes("string") || t.type.includes("String"));
  }
  isInMiddleOfWord(e) {
    const t = e.triggerPosition;
    const n = e.document.lineAt(t.line).text;
    const r = n[t.character - 1];
    const i = n[t.character];
    return /\w/.test(r || "") && /\w/.test(i || "");
  }
  isSymbolNameChange(e) {
    if (!a.window.activeTextEditor) {
      return false;
    }
    const t = e.triggerPosition;
    const n = e.document;
    n.lineAt(t.line).text;
    const r = n.getWordRangeAtPosition(t);
    if (!r) {
      return false;
    }
    if (t.character > r.start.character && t.character < r.end.character) {
      return true;
    }
    if (t.character === r.start.character) {
      return true;
    }
    if (t.character === r.end.character) {
      const e = this.getSymbolRange(n, t);
      if (!e) {
        return false;
      }
      n.getText(e);
      const r = this.getSymbolContext(n, e);
      if (r === "declaration" || r === "reference") {
        u.CosyLogger.trace("[NES] isSymbolNameChange: return true");
        return true;
      }
    }
    return false;
  }
  getSymbolRange(e, t) {
    const n = e.getWordRangeAtPosition(t);
    if (!n) {
      return null;
    }
    const r = e.lineAt(t.line).text;
    const i = r.match(/(const|let|var|function|class|interface|type|enum)\s+(\w+)/);
    if (i) {
      const e = new a.Position(t.line, r.indexOf(i[2]));
      const n = new a.Position(t.line, e.character + i[2].length);
      return new a.Range(e, n);
    }
    return n;
  }
  getSymbolContext(e, t) {
    const n = e.lineAt(t.start.line).text;
    if (/(const|let|var|function|class|interface|type|enum)\s+(\w+)/.test(n)) {
      return "declaration";
    } else if (/(\w+)\s*[=:;]|\b(\w+)\s*\(/.test(n)) {
      return "reference";
    } else {
      return "other";
    }
  }
  isInMiddleOfLine(e) {
    const t = e.triggerPosition;
    const n = e.document.lineAt(t.line).text;
    return t.character > 0 && t.character < n.length;
  }
  isCodeTemplate(e) {
    if (e.context && "selectedCompletionInfo" in e.context) {
      const t = e.context.selectedCompletionInfo;
      if (t && t.text) {
        return t.text.includes("$") || t.text.includes("${");
      }
    }
    return false;
  }
  isImportStatement(e) {
    const t = e.lineText.trim();
    return t.startsWith("import") || t.startsWith("from");
  }
  isSpaceBetweenDifferentChars(e) {
    const t = e.triggerPosition;
    const n = e.document.lineAt(t.line).text;
    if (t.character < 2) {
      return false;
    }
    const r = n[t.character - 2];
    const i = n[t.character];
    return n[t.character - 1] === " " && this.isNonEnglishChar(r || "") && this.isEnglishChar(i || "");
  }
  isBelowComment(e) {
    if (e.triggerPosition.line === 0) {
      return false;
    }
    const t = e.document.lineAt(e.triggerPosition.line - 1).text.trim();
    return t.startsWith("//") || t.startsWith("/*") || t.endsWith("*/");
  }
  isClickTrigger(e) {
    if (!a.languages.getDiagnostics(e.document.uri).some(e => e.severity === a.DiagnosticSeverity.Error)) {
      u.CosyLogger.trace("[NES] isClickTrigger: trigger judge not passed no error");
      return false;
    }
    const t = e.triggerPosition.line;
    const n = Date.now();
    const r = this.lastClickTime.get(t);
    this.lastClickTime.set(t, n);
    if (r && n - r < 10000) {
      u.CosyLogger.trace("[NES] isClickTrigger: trigger judge not passed in 10s");
      return false;
    }
    const i = a.window.activeTextEditor;
    if (this.inlineEditProvider.getCurrentSession() && i) {
      const e = this.inlineEditProvider.getCurrentSession()?.getLastEditResult()?.data?.editRange.start.line;
      const t = this.inlineEditProvider.getCurrentSession()?.getLastEditResult()?.data.editRange.end.line;
      if (e && t && e <= i.selection.active.line && i.selection.active.line <= t) {
        u.CosyLogger.trace("[NES] isClickTrigger: trigger judge not passed in click trigger line");
        return false;
      }
      if (e && t) {
        u.CosyLogger.trace("[NES] isClickTrigger: trigger judge passed in click trigger line");
        return true;
      }
    }
    const s = this.getRegionKey(e.document, e.triggerPosition);
    const o = this.lastCancelTime.get(s);
    return !o || !(n - o < 300000) || this.getRegionCode(e.document, e.triggerPosition) !== this.getRegionCode(e.document, this.lastAcceptPosition || e.triggerPosition) || (u.CosyLogger.trace("[NES] isClickTrigger: trigger judge not passed in 5m and code not changed"), false);
  }
  getRegionCode(e, t) {
    const n = Math.max(0, t.line - 3);
    const r = Math.min(e.lineCount - 1, t.line + 3);
    return e.getText(new a.Range(new a.Position(n, 0), new a.Position(r, e.lineAt(r).text.length)));
  }
  getRegionKey(e, t) {
    const n = Math.max(0, t.line - 3);
    const r = Math.min(e.lineCount - 1, t.line + 3);
    return `${e.uri.toString()}_${n}_${r}`;
  }
  isNonEnglishChar(e) {
    return Boolean(e && /[^\x00-\xff]/.test(e));
  }
  isEnglishChar(e) {
    return Boolean(e && /[a-zA-Z]/.test(e));
  }
  recordCancel(e, t) {
    const n = this.getRegionKey(e, t);
    u.CosyLogger.trace("[NES] NextEditTriggerManager: recordCancel");
    this.lastCancelTime.set(n, Date.now());
  }
  recordAccept(e, t) {
    this.lastAcceptType = e;
    this.lastAcceptPosition = t;
  }
  getLastAcceptType() {
    return this.lastAcceptType;
  }
  getLastAcceptPosition() {
    return this.lastAcceptPosition;
  }
  clearAcceptRecord() {
    this.lastAcceptType = _.NONE;
    this.lastAcceptPosition = null;
  }
  setCurrentSession(e, t) {
    this.currentSessionId = e;
    this.currentTriggerType = t;
    this.isInlineEditTrigger = true;
  }
  getCurrentSession() {
    return {
      sessionId: this.currentSessionId,
      triggerType: this.currentTriggerType
    };
  }
  clearCurrentSession() {
    this.currentSessionId = undefined;
    this.currentTriggerType = null;
    this.isInlineEditTrigger = false;
    this.lastAcceptType = _.NONE;
    this.lastAcceptPosition = null;
  }
}
exports.NextEditTriggerManager = h;