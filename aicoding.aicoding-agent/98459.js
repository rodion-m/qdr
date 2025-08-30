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
exports.TriggerContext = undefined;
exports.buildTriggerContext = function (e, t, n, r, i) {
  const s = new h();
  let o;
  s.requestId = e;
  s.batchId = e;
  s.document = t;
  s.lineText = t.lineAt(n.line).text;
  s.lineLength = t.lineAt(n.line).range.end.character;
  s.uri = t.uri.fsPath;
  s.triggerPosition = n;
  s.language = t.languageId;
  s.triggerKind = r?.triggerKind === l.InlineCompletionTriggerKind.Invoke ? 0 : 1;
  s.triggerMode = r?.triggerKind === l.InlineCompletionTriggerKind.Invoke ? c.StatCompletionTriggerModeEnum.MANUAL : c.StatCompletionTriggerModeEnum.AUTO;
  s.linePrefix = t.getText(new a.Range(new l.Position(n.line, 0), n));
  s.lineSuffix = t.getText(new a.Range(n, t.lineAt(n.line).range.end)).trim();
  s.suffix = (0, _.getSuffix)(t, n);
  if (a.window.activeTextEditor) {
    s.cursorPosition = a.window.activeTextEditor.selection.active;
  }
  if (r && "selectedCompletionInfo" in r && r.selectedCompletionInfo) {
    s.candidateText = r.selectedCompletionInfo.text;
    s.candidateRange = r.selectedCompletionInfo.range;
  }
  s.triggerInMiddleOfLine = (0, u.isMiddleOfTheLine)(s);
  s.triggerInComments = (0, u.isTriggerInLanguageComments)(s);
  s.triggerInNewLine = (0, u.isNewLine)(s.document, s.triggerPosition);
  if (i) {
    s.fileEvent = i.fileChangeEventMap.get(s.uri);
  }
  try {
    o = (0, d.getSyntaxNodeByTriggerContext)(s);
  } catch (e) {}
  if (o) {
    s.syntaxNode = o;
  }
  s.context = r;
  return s;
};
const a = o(require("./89496.js"));
const l = require("./89496.js");
const c = require("./5535.js");
const u = require("./80276.js");
const d = require("./93770.js");
const _ = require("./64315.js");
class h {
  constructor() {
    this.requested = false;
    this.rendered = false;
    this.accepted = false;
    this.statHandled = false;
    this.gmtCreate = Date.now();
    this.triggerInComments = false;
    this.multiTriggerMode = false;
    this.snippetTextLineCount = 0;
    this.completionCacheShowCnt = 0;
    this.acceptByLine = false;
    this.useCache = false;
    this.isPreCompletion = false;
    this.startTimestamp = Date.now();
    this.displayTimestamp = 0;
  }
}
exports.TriggerContext = h;