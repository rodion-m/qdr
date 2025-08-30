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
exports.FileChangeEventSupporter = undefined;
const a = require("./4755.js");
const l = o(require("./89496.js"));
const c = require("./77893.js");
const u = require("./27116.js");
const d = require("./96486.js");
const _ = require("./27734.js");
const h = require("./22315.js");
const f = require("./47196.js");
const p = require("./5712.js");
const m = require("./84210.js");
const g = require("./10460.js");
const y = require("./49096.js");
const b = o(require("./71017.js"));
const w = require("./71620.js");
function T(e, t) {
  e.forEach((n, r) => {
    let i;
    if (r > 0) {
      i = e[r - 1];
    }
    if (!i || i.totalNewLineCount !== 1 && i.acceptNewLineCount !== 1 || n.uri !== i.uri || n.lineNumber === undefined || n.lineNumber !== i.lineNumber) {
      t.push(n);
    } else {
      t[t.length - 1].totalCharLength += n.totalCharLength;
      t[t.length - 1].acceptCharLength += n.acceptCharLength;
      t[t.length - 1].editorTypingCount += n.editorTypingCount;
      t[t.length - 1].totalNewLineCount = n.totalNewLineCount > 0 ? Math.max(n.totalNewLineCount, t[t.length - 1].totalNewLineCount) : t[t.length - 1].totalNewLineCount;
      t[t.length - 1].acceptNewLineCount = n.acceptNewLineCount > 0 ? Math.max(n.acceptNewLineCount, t[t.length - 1].acceptNewLineCount) : t[t.length - 1].acceptNewLineCount;
      t[t.length - 1].startTimestamp = t[t.length - 1].startTimestamp < n.startTimestamp ? t[t.length - 1].startTimestamp : n.startTimestamp;
      t[t.length - 1].endTimestamp = t[t.length - 1].endTimestamp > n.endTimestamp ? t[t.length - 1].endTimestamp : n.endTimestamp;
    }
  });
}
exports.FileChangeEventSupporter = class {
  constructor() {
    this.fileChangeEventMap = new Map();
    this.causedByPasteEvent = false;
    this.reportTextchangeEventStrategy = "fixed";
    this.reportTextchangeEventFixedTime = 60000;
    this.reportTextchangeEventDelayTime = 15000;
    this.lastTextChange = "";
    this.reportTextChangeEventWithDebounce = (0, d.debounce)(this.reportTextChangeEvent, this.reportTextchangeEventFixedTime, {
      maxWait: this.reportTextchangeEventFixedTime,
      trailing: true
    });
  }
  getFileChangeEvents() {
    return Array.from(this.fileChangeEventMap.values());
  }
  registerFileChangeListener(e) {
    this.fileChangeListenerDisposer = l.default.workspace.onDidChangeTextDocument(async e => {
      const t = c.Global.experimentalFeatures?.["report.text.change.strategy"];
      const n = c.Global.experimentalFeatures?.["report.text.change.delay.time"];
      const r = c.Global.experimentalFeatures?.["report.text.change.fixed.time"];
      if (t) {
        if (t === "delay" && n) {
          const e = Number(n) * 1000;
          if (e !== this.reportTextchangeEventDelayTime || t !== this.reportTextchangeEventStrategy) {
            this.reportTextchangeEventDelayTime = e;
            this.reportTextchangeEventStrategy = t;
            this.reportTextChangeEventWithDebounce.cancel();
            this.reportTextChangeEventWithDebounce = (0, d.debounce)(this.reportTextChangeEvent, this.reportTextchangeEventDelayTime);
          }
        }
        if (t === "fixed" && r) {
          const e = Number(r) * 1000;
          if (e !== this.reportTextchangeEventDelayTime || t !== this.reportTextchangeEventStrategy) {
            this.reportTextchangeEventDelayTime = e;
            this.reportTextchangeEventStrategy = t;
            this.reportTextChangeEventWithDebounce.cancel();
            this.reportTextChangeEventWithDebounce = (0, d.debounce)(this.reportTextChangeEvent, this.reportTextchangeEventFixedTime, {
              maxWait: this.reportTextchangeEventFixedTime,
              trailing: true
            });
          }
        }
      }
      await this.consumeFileChangeEvent(e);
    });
    e.subscriptions.push(this.fileChangeListenerDisposer);
  }
  unRegisterFileChangeListener() {
    this.fileChangeListenerDisposer?.dispose();
  }
  async consumeFileChangeEvent(e) {
    this.causedByPasteEvent = false;
    try {
      const t = e.document.uri.fsPath;
      if ((e.document.uri.scheme !== "file" || t.endsWith(".log")) && e.document.uri.scheme !== "untitled") {
        return;
      }
      if ((0, y.inExcludedFile)(e.document)) {
        return;
      }
      if (l.default.window.activeTextEditor?.document.uri.fsPath !== t) {
        return;
      }
      const n = e.document.getText();
      const r = await (0, g.getSavedFileContent)(e.document.uri);
      if ((0, g.isTextInGitConflict)(n) || (0, g.isTextInGitConflict)(r)) {
        return;
      }
      let i = e.contentChanges.length > 0 ? e.contentChanges[e.contentChanges.length - 1] : undefined;
      if (i) {
        let n = new a.FileEvent();
        n.uri = t;
        n.newText = i.text;
        n.oldText = e.document.getText(new l.Range(i.range.start.line, i.range.start.character, i.range.end.line, i.range.end.character));
        n.range = {
          start: {
            line: i.range.start.line,
            character: i.range.start.character
          },
          end: {
            line: i.range.end.line,
            character: i.range.end.character
          }
        };
        if (i.text === "") {
          if (this.isNewLineEvent(i, e.document)) {
            n.event = "newline";
          } else if (e.contentChanges.length === 1 && i.rangeLength >= 1) {
            n.event = "delete";
          }
        } else if (i.text && i.text.length >= 2 && i.rangeLength === 0) {
          n.event = "insert";
        } else {
          n.event = "other";
        }
        if (n.event) {
          this.fileChangeEventMap.set(n.uri, n);
        }
        await this.isPasteEvent(e);
      }
      for (let t of e.contentChanges) {
        this.lastTextChange = t.text;
      }
      if (this.needReportNewCodeCount && e.document.isDirty && e.reason !== l.TextDocumentChangeReason.Redo && e.reason !== l.TextDocumentChangeReason.Undo) {
        this.cacheNewCodeCountForTextChange(e);
        this.reportTextChangeEventWithDebounce();
      }
    } catch (e) {}
  }
  async isPasteEvent(e) {
    const t = await l.env.clipboard.readText();
    if (t && t.length > 0 && e.contentChanges.length > 0) {
      const n = e.contentChanges[e.contentChanges.length - 1].text;
      if ((0, g.matchCodeSnippets)(n, t)) {
        this.causedByPasteEvent = true;
        return;
      }
    }
    this.causedByPasteEvent = false;
  }
  isNewLineEvent(e, t) {
    if (e.text === "") {
      let n = e.range.start;
      let r = e.range.end;
      let i = e.rangeLength;
      if (n.line === r.line && n.character === 0 && r.character === i && t.lineAt(n.line).text === "") {
        return false;
      }
    }
    return false;
  }
  get needReportNewCodeCount() {
    if (!c.Global.settings.cloudModel.enable) {
      return false;
    }
    if (!c.Global.languageClient || !c.Global.languageClient.isWsOpen()) {
      return false;
    }
    let e = c.Global.authStatus;
    return !!e && e.status === _.AuthStatusStatusEnum.LOGIN && e.whitelist === _.AuthStatusWhitelistEnum.PASS;
  }
  getPureCodeText(e) {
    if (e) {
      return e.replace(/\r\n/g, "\n").replace(/\s/g, "");
    } else {
      return "";
    }
  }
  cacheNewCodeCountForTextChange(e) {
    if (!e?.contentChanges?.length) {
      return;
    }
    const t = c.Global.lastInlineEditProvider;
    const n = t?.lastEditResult;
    if (n) {
      const r = e.contentChanges.every(e => e.range.start.line >= n.range.start.line && e.range.end.line <= n.range.end.line);
      t.lastEditResult = undefined;
      if (r) {
        return;
      }
    }
    for (let t of e.contentChanges) {
      const n = c.Global.extensionContext.workspaceState.get(u.Constants.TEXT_CHANGE_DETAILS) || [];
      let r = (0, g.getTextWithLineTirm)(t.text);
      const i = r.split("\n").length;
      const s = r.length;
      if (s > 0) {
        const r = c.Global.extensionContext.workspaceState.get(u.Constants.WATI_FOR_ACCEPT_CODE_FROM_CHAT);
        let o = "";
        let a = "";
        if ((0, d.isString)(r)) {
          o = r;
        } else {
          o = r?.codeText;
          a = r?.chatTask;
        }
        if (this.getPureCodeText(t.text) && this.getPureCodeText(o) === this.getPureCodeText(t.text)) {
          n.push({
            acceptNewLineCount: i,
            acceptCharLength: s,
            totalNewLineCount: i,
            totalCharLength: s,
            nonLingmaPastedCharLength: 0,
            nonLingmaPastedNewLineCount: 0,
            acceptDeveloperNewLineCount: 0,
            acceptDeveloperCharLength: 0,
            acceptAssistantNewLineCount: 0,
            acceptAssistantCharLength: 0,
            acceptInlineEditNewLineCount: 0,
            acceptInlineEditCharLength: 0,
            language: (0, m.getLanguageByFileName)(b.basename(e.document.fileName)),
            source: w.TextChangeDetailSource.CHAT,
            chatTask: a,
            uri: e.document.uri.fsPath,
            lineNumber: t.range.start.line,
            startTimestamp: Date.now(),
            endTimestamp: Date.now(),
            editorTypingCount: 0
          });
        } else {
          n.push({
            acceptNewLineCount: 0,
            acceptCharLength: 0,
            totalNewLineCount: this.causedByPasteEvent ? 0 : i,
            totalCharLength: this.causedByPasteEvent ? 0 : s,
            nonLingmaPastedCharLength: this.causedByPasteEvent ? s : 0,
            nonLingmaPastedNewLineCount: this.causedByPasteEvent ? i : 0,
            acceptDeveloperNewLineCount: 0,
            acceptDeveloperCharLength: 0,
            acceptAssistantNewLineCount: 0,
            acceptAssistantCharLength: 0,
            acceptInlineEditNewLineCount: 0,
            acceptInlineEditCharLength: 0,
            language: (0, m.getLanguageByFileName)(b.basename(e.document.fileName)),
            source: w.TextChangeDetailSource.COMPLETION,
            uri: e.document.uri.fsPath,
            lineNumber: t.range.start.line,
            startTimestamp: Date.now(),
            endTimestamp: Date.now(),
            editorTypingCount: 1
          });
        }
        c.Global.extensionContext.workspaceState.update(u.Constants.TEXT_CHANGE_DETAILS, n);
      }
    }
  }
  reportTextChangeEvent() {
    const e = c.Global.extensionContext.workspaceState.get(u.Constants.TEXT_CHANGE_DETAILS) || [];
    const t = c.Global.extensionContext.workspaceState.get(u.Constants.TEXT_CHANGE_DETAILS_ACCEPT) || [];
    if (!e.length) {
      return;
    }
    let n = [];
    T(e, n);
    T(t, n);
    const r = [];
    let i = 0;
    let s = 0;
    let o = 0;
    let a = 0;
    let l = 0;
    let d = 0;
    let _ = 0;
    let m = 0;
    let y = 0;
    let b = 0;
    let w = 0;
    let E = 0;
    let M = 0;
    let v = 0;
    let S = 0;
    let C = 0;
    let L = 0;
    let P = 0;
    let O = 0;
    let k = 0;
    let I = 0;
    n.forEach(e => {
      const t = r.find(t => t.uri === e.uri && t.source === e.source);
      if (t) {
        t.acceptNewLineCount += e.acceptNewLineCount;
        t.acceptCharLength += e.acceptCharLength;
        t.totalNewLineCount += e.totalNewLineCount;
        t.totalCharLength += e.totalCharLength;
        t.editorTypingCount += e.editorTypingCount;
        t.nonLingmaPastedCharLength += e.nonLingmaPastedCharLength || 0;
        t.nonLingmaPastedNewLineCount += e.nonLingmaPastedNewLineCount || 0;
        t.acceptDeveloperNewLineCount += e.acceptDeveloperNewLineCount || 0;
        t.acceptDeveloperCharLength += e.acceptDeveloperCharLength || 0;
        t.acceptAssistantNewLineCount += e.acceptAssistantNewLineCount || 0;
        t.acceptAssistantCharLength += e.acceptAssistantCharLength || 0;
        t.acceptInlineEditNewLineCount += e.acceptInlineEditNewLineCount || 0;
        t.acceptInlineEditCharLength += e.acceptInlineEditCharLength || 0;
        t.startTimestamp = t.startTimestamp < e.startTimestamp ? t.startTimestamp : e.startTimestamp;
        t.endTimestamp = t.endTimestamp > e.endTimestamp ? t.endTimestamp : e.endTimestamp;
      } else {
        r.push(e);
      }
    });
    r.forEach(e => {
      if (e.acceptNewLineCount > e.totalNewLineCount) {
        e.totalNewLineCount = e.acceptNewLineCount;
      }
      if (e.acceptCharLength > e.totalCharLength) {
        e.totalCharLength = e.acceptCharLength;
      }
      i += e.acceptNewLineCount;
      s += e.acceptCharLength;
      o += e.totalNewLineCount;
      a += e.totalCharLength;
      l += e.editorTypingCount;
      E += e.nonLingmaPastedNewLineCount;
      M += e.nonLingmaPastedCharLength;
      if (d) {
        d = d < e.startTimestamp ? d : e.startTimestamp;
        _ = _ > e.endTimestamp ? _ : e.endTimestamp;
      } else {
        d = e.startTimestamp;
        _ = e.endTimestamp;
      }
      if ((0, g.isTestcaseFile)(e.uri)) {
        e.sceneType = "testcase";
      } else {
        e.sceneType = "common";
      }
      const t = {
        chat: {
          acceptCharLength: 0,
          acceptNewLineCount: 0,
          chatDetails: []
        },
        completion: {
          acceptCharLength: 0,
          acceptNewLineCount: 0
        },
        developer: {
          acceptNewLineCount: 0,
          acceptCharLength: 0
        },
        nes: {
          acceptNewLineCount: 0,
          acceptCharLength: 0
        },
        assistant: {
          acceptNewLineCount: 0,
          acceptCharLength: 0,
          mode: ""
        },
        inline_edit: {
          acceptNewLineCount: 0,
          acceptCharLength: 0
        }
      };
      if (e.source === "chat") {
        t.chat.acceptNewLineCount += e.acceptNewLineCount;
        t.chat.acceptCharLength += e.acceptCharLength;
        t.chat.chatDetails.push({
          chatTask: e.chatTask || "",
          acceptCharLength: e.acceptCharLength,
          acceptNewLineCount: e.acceptCharLength
        });
        m += e.acceptCharLength;
        y += e.acceptNewLineCount;
      }
      if (e.source === "completion") {
        t.completion.acceptCharLength += e.acceptCharLength;
        t.completion.acceptNewLineCount += e.totalNewLineCount;
        b += e.acceptCharLength;
        w += e.totalNewLineCount;
      }
      if (e.source === "developer") {
        t.developer.acceptNewLineCount += e.acceptNewLineCount;
        t.developer.acceptCharLength += e.acceptCharLength;
        v += e.acceptNewLineCount;
        S += e.acceptCharLength;
      }
      if (e.source === "assistant") {
        t.assistant.acceptNewLineCount += e.acceptNewLineCount;
        t.assistant.acceptCharLength += e.acceptCharLength;
        t.assistant.mode = c.Global.selectedChatMode;
        C += e.acceptNewLineCount;
        L += e.acceptCharLength;
      }
      if (e.source === "nes") {
        t.nes.acceptCharLength += e.acceptCharLength;
        t.nes.acceptNewLineCount += e.acceptNewLineCount;
        k += e.acceptCharLength;
        I += e.acceptNewLineCount;
      }
      if (e.source === "inline_edit") {
        t.inline_edit.acceptNewLineCount += e.acceptNewLineCount;
        t.inline_edit.acceptCharLength += e.acceptCharLength;
        P += e.acceptNewLineCount;
        O += e.acceptCharLength;
      }
      e.sourceDetail = JSON.stringify(t, (e, t) => typeof t == "number" ? t.toString() : t);
      Object.keys(e).forEach(t => {
        e[t] = String(e[t]);
      });
      delete e.lineNumber;
      delete e.uri;
    });
    (0, h.asyncSendStatistics)("", f.StatEventType.TEXT_CHANGE_EVENT_TYPE, {
      acceptNewLineCount: String(i),
      acceptCharLength: String(s),
      totalNewLineCount: String(o),
      totalCharLength: String(a),
      acceptChatCharLength: String(m),
      acceptChatNewLineCount: String(y),
      acceptCompletionCharLength: String(b),
      acceptCompletionNewLineCount: String(w),
      acceptNesCharLength: String(k),
      acceptNesNewLineCount: String(I),
      nonLingmaPastedCharLength: String(M),
      nonLingmaPastedNewLineCount: String(E),
      acceptDeveloperNewLineCount: String(v),
      acceptDeveloperCharLength: String(S),
      acceptAssistantNewLineCount: String(C),
      acceptAssistantCharLength: String(L),
      acceptInlineEditNewLineCount: String(P),
      acceptInlineEditCharLength: String(O),
      editorTypingCount: String(l),
      startTimestamp: String(d),
      endTimestamp: String(_),
      isStream: (0, p.isStreamEnabled)() ? "true" : "false",
      details: JSON.stringify(r)
    });
    c.Global.extensionContext.workspaceState.update(u.Constants.TEXT_CHANGE_DETAILS, undefined);
    c.Global.extensionContext.workspaceState.update(u.Constants.TEXT_CHANGE_DETAILS_ACCEPT, undefined);
  }
};