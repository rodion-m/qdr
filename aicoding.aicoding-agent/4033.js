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
exports.DocumentChangeTracker = undefined;
const a = o(require("./89496.js"));
const l = require("./77893.js");
const c = require("./7137.js");
exports.DocumentChangeTracker = class {
  constructor() {
    this.documentMap = new Map();
    this.disposables = [];
    this.lastChangeEvent = null;
    this.disposables.push(a.workspace.onDidChangeTextDocument(e => this.handleDocumentChange(e)));
    this.disposables.push(a.window.onDidChangeActiveTextEditor(e => this.handleActiveEditorChange(e)));
    this.disposables.push(a.workspace.onDidCloseTextDocument(e => this.handleDocumentClose(e)));
    a.workspace.textDocuments.forEach(e => this.handleDocumentOpen(e));
  }
  handleDocumentOpen(e) {
    const t = a.window.activeTextEditor;
    if (e.uri.scheme === "file" && t && e.uri.toString() === t.document.uri.toString()) {
      this.documentMap.set(e.uri.toString(), e.getText());
    }
  }
  handleActiveEditorChange(e) {
    if (!e) {
      return;
    }
    const t = e.document;
    if (t.uri.scheme === "file") {
      this.documentMap.set(t.uri.toString(), t.getText());
    }
  }
  handleDocumentClose(e) {
    this.documentMap.delete(e.uri.toString());
  }
  handleDocumentChange(e) {
    const t = e.document;
    if (t.uri.scheme === "file") {
      if (!t.uri.fsPath.endsWith(".log")) {
        this.lastChangeEvent = e;
        this.checkCursorPositionAndCollectChanges(e);
        this.documentMap.set(t.uri.toString(), t.getText());
      }
    }
  }
  checkCursorPositionAndCollectChanges(e) {
    const t = a.window.activeTextEditor;
    if (!t || e.document.uri.toString() !== t.document.uri.toString()) {
      return;
    }
    const n = e.contentChanges;
    if (n.length > 0) {
      const r = n[n.length - 1];
      const i = t.selection.active;
      this.collectWillChangeTextDocument(e.document, i, r);
    }
  }
  collectWillChangeTextDocument(e, t, n) {
    if (!n) {
      return null;
    }
    const r = e.uri.fsPath;
    const i = Math.max(0, t.line - 5);
    const s = Math.min(e.lineCount - 1, t.line + 5);
    const o = this.getOriginalLines(e, i, s);
    const u = [];
    const d = n.range;
    const _ = new a.Position(d.end.line, d.end.character + n.text.length);
    u.push({
      newFragment: n.text,
      oldFragment: this.getOriginalContent(e, d),
      startLine: d.start.line,
      endLine: d.end.line,
      startOffset: e.offsetAt(d.start),
      endOffset: e.offsetAt(_),
      timestamp: Date.now()
    });
    const h = {
      filePath: r,
      originalFragment: o,
      originalStartLine: i,
      originalEndLine: s,
      originalStartOffset: e.offsetAt(new a.Position(i, 0)),
      originalEndOffset: e.offsetAt(new a.Position(s, e.lineAt(s).text.length)),
      events: u
    };
    if (l.Global.languageClient && l.Global.languageClient.isWsOpen()) {
      c.CosyLogger.debug(`Cosy send text change event ${JSON.stringify(h)}`);
      l.Global.languageClient.willChangeTextDocument(h);
    }
  }
  getOriginalContent(e, t) {
    const n = this.documentMap.get(e.uri.toString());
    if (!n) {
      return e.getText(t);
    }
    const r = this.getOffsetInContent(n, t.start);
    const i = this.getOffsetInContent(n, t.end);
    return n.substring(r, i);
  }
  getOriginalLines(e, t, n) {
    const r = this.documentMap.get(e.uri.toString());
    if (r) {
      return r.split("\n").slice(t, n + 1).join("\n");
    } else {
      return e.getText(new a.Range(t, 0, n, e.lineAt(n).text.length));
    }
  }
  getOffsetInContent(e, t) {
    const n = e.split("\n");
    let r = 0;
    for (let e = 0; e < t.line; e++) {
      r += n[e].length + 1;
    }
    return r + t.character;
  }
  dispose() {
    this.disposables.forEach(e => e.dispose());
    this.documentMap.clear();
  }
};