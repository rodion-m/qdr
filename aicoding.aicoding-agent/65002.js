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
exports.reportInlineEditDisposeEvent = exports.reportInlineEditAcceptEvent = exports.reportInlineEditTriggerEvent = undefined;
exports.recordInlineCompletionAcceptedEvent = y;
exports.recordInlineCompletionFinishEvent = function (e, t) {
  if (!e || !e.requested || e.statHandled) {
    return;
  }
  if (e.accepted) {
    y(e);
    return;
  }
  e.statHandled = true;
  let n = {
    triggerMode: e.triggerMode,
    batchId: e?.batchId,
    cacheId: e?.cacheId,
    useLocalModel: "false",
    useRemoteModel: "true",
    rendered: e.rendered ? "true" : "false"
  };
  if (e.rendered) {
    n.disposeType = a.CompletionDisposeType.UserDispose;
  } else {
    n.disposeType = a.CompletionDisposeType.ReportInFinish;
  }
  if (t) {
    n.disposeType = a.CompletionDisposeType.ToggleCompletion;
  }
  if (e.snippetText && e.snippetTextLineCount) {
    n.totalLineCount = `${e.snippetTextLineCount}`;
    n.totalChars = `${e.snippetText?.length || 0}`;
  }
  g(n, e);
  (0, l.asyncSendStatistics)(e.requestId, a.StatEventType.INLINE_COMPLETION_DISPOSE_TYPE, n);
};
exports.recordInlineCompletionDisposeEvent = function (e, t, n = true) {
  if (!e || !e.requested) {
    return;
  }
  e.statHandled = true;
  let r = {
    triggerMode: e.triggerMode,
    batchId: e?.batchId,
    cacheId: e?.cacheId,
    useLocalModel: "false",
    useRemoteModel: "true",
    rendered: n ? "true" : "false",
    disposeType: t
  };
  if (e.snippetText && e.snippetTextLineCount) {
    r.totalLineCount = `${e.snippetTextLineCount}`;
    r.totalChars = `${e.snippetText?.length || 0}`;
  }
  g(r, e);
  (0, l.asyncSendStatistics)(e?.requestId, a.StatEventType.INLINE_COMPLETION_DISPOSE_TYPE, r);
};
exports.recordInlineCompletionTriggerEvent = function (e) {
  let t = {
    batchId: e?.batchId,
    triggerMode: e.triggerMode,
    useLocalModel: "false",
    useRemoteModel: "true"
  };
  g(t, e);
  (0, l.asyncSendStatistics)(e.requestId, a.StatEventType.INLINE_COMPLETION_TRIGGER_TYPE, t);
};
const a = require("./47196.js");
const l = require("./22315.js");
const c = require("./77893.js");
const u = require("./27116.js");
const d = require("./5712.js");
const _ = require("./10460.js");
const h = require("./84210.js");
const f = o(require("./71017.js"));
const p = require("./71620.js");
const m = require("./7137.js");
function g(e, t) {
  if (c.Global.debounceTime) {
    e.debounce = String(c.Global.debounceTime);
  }
  const n = t?.completionParams?.[0]?.remoteModelParams?.generateLength;
  if (n) {
    e.generateLength = String(n);
  }
  if (t.document) {
    e.language = (0, h.getLanguageByFileName)(f.basename(t.document.fileName));
  }
  if (t.useCache) {
    e.useCache = "true";
  }
  const r = t.syntaxNode;
  if (r) {
    e.caretElement = r.type;
    if (r.parent) {
      e.caretParentElement = r.parent.type;
    }
    if (r.previousNamedSibling) {
      e.caretPrevSiblingElement = r.previousNamedSibling.type;
    }
    if (r.nextNamedSibling) {
      e.caretNextSiblingElement = r.nextNamedSibling.type;
    }
  }
  e.workspaceFolderCount = (0, d.getWorkspaceFoldersCount)();
  const i = (0, d.isStreamEnabled)();
  e.isStream = i ? "true" : "false";
}
function y(e) {
  if (!e || !e.requested || e.statHandled) {
    return;
  }
  e.statHandled = true;
  let t = {
    triggerMode: e.triggerMode,
    batchId: e?.batchId,
    cacheId: e?.cacheId,
    rendered: "true",
    useLocalModel: "false",
    useRemoteModel: "true"
  };
  if (e.acceptByLine) {
    t.acceptByLine = "true";
  }
  t.totalLineCount = `${e.acceptResult.snippetTextLineCount}`;
  t.totalChars = `${e.acceptResult.snippetText?.length || 0}`;
  t.acceptLineCount = `${e.acceptResult.acceptLineCount}`;
  t.acceptChars = `${e.acceptResult.acceptText?.length || 0}`;
  t.cacheId = `${e.acceptResult.cacheId}`;
  t.index = `${e.acceptResult.resultIndex}`;
  g(t, e);
  (0, l.asyncSendStatistics)(e.requestId, a.StatEventType.INLINE_COMPLETION_ACCEPT_TYPE, t);
  b(e, p.TextChangeDetailSource.COMPLETION);
}
function b(e, t) {
  const n = c.Global.extensionContext.workspaceState.get(u.Constants.TEXT_CHANGE_DETAILS_ACCEPT) || [];
  let r = (0, _.getLinesCountOfTextWithLineTirm)(e.acceptResult.snippetText) || 0;
  let i = (0, _.getTextWithLineTirm)(e.acceptResult.snippetText).length || 0;
  if (t === p.TextChangeDetailSource.NES) {
    r = e.acceptResult.acceptLineCount;
  }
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
    acceptInlineEditNewLineCount: 0,
    acceptInlineEditCharLength: 0,
    language: (0, h.getLanguageByFileName)(f.basename(e.document.fileName)),
    source: t,
    uri: e.uri,
    lineNumber: e.acceptPosition.line,
    startTimestamp: Date.now(),
    endTimestamp: Date.now(),
    editorTypingCount: 0
  });
  c.Global.extensionContext.workspaceState.update(u.Constants.TEXT_CHANGE_DETAILS_ACCEPT, n);
}
const w = new Set();
exports.reportInlineEditTriggerEvent = e => {
  if (!e.requestId || w.has(e.requestId)) {
    m.CosyLogger.trace(`[NES] Trigger event skipped for requestId: ${e.requestId} (already reported or invalid)`);
    return;
  }
  w.add(e.requestId);
  if (w.size > 1000) {
    Array.from(w).slice(0, 500).forEach(e => w.delete(e));
  }
  const t = {
    triggerMode: e.triggerMode,
    avgTypingSpeed: String(c.Global.lastInlineProvider?.typingSpeed?.getSpeed() || -1),
    lastTypingSpeed: String(c.Global.lastInlineProvider?.typingSpeed?.getSpeed() || -1),
    typingLength: String(c.Global.lastInlineProvider?.typingSpeed?.getDebugInfo().count || -1),
    language: e.document ? (0, h.getLanguageByFileName)(f.basename(e.document.fileName)) : "",
    triggerDelay: String(c.Global.debounceTime || ""),
    isComment: String(e.triggerInComments)
  };
  g(t, e);
  m.CosyLogger.trace(`[NES] Reporting trigger event for requestId: ${e.requestId}`);
  (0, l.asyncSendStatistics)(e.requestId, a.StatEventType.INLINE_EDIT_TRIGGER_TYPE, t);
};
exports.reportInlineEditAcceptEvent = e => {
  if (e.statHandled || !e.accepted) {
    return;
  }
  const t = e.diffResult;
  const n = {
    totalChars: String(e.snippetText?.length || 0),
    totalLineCount: String(e.snippetTextLineCount || 0),
    cacheId: e.cacheId || "",
    language: e.document ? (0, h.getLanguageByFileName)(f.basename(e.document.fileName)) : "",
    measurementTimeSinceDisplayedMillis: String(e.displayTimestamp ? Date.now() - e.displayTimestamp : 0)
  };
  if (t) {
    n.diffInsertLines = String(t.diffInsertLines);
    n.diffModifyInsertLines = String(t.diffModifyInsertLines);
    n.diffModifyDeleteLines = String(t.diffModifyDeleteLines);
    n.diffDeleteLines = String(t.diffDeleteLines);
    n.acceptLineCount = `${t.diffInsertLines + t.diffModifyInsertLines}`;
    n.acceptChars = `${e.snippetText?.length || 0}`;
  }
  if (String(e.actionIndex)) {
    n.actionIndex = String(e.actionIndex);
  }
  g(n, e);
  m.CosyLogger.trace(`[NES] Reporting accept event for requestId: ${e.requestId}`);
  (0, l.asyncSendStatistics)(e.requestId, a.StatEventType.INLINE_EDIT_ACCEPT_TYPE, n);
  b(e, p.TextChangeDetailSource.NES);
  e.statHandled = true;
};
const T = new Set();
exports.reportInlineEditDisposeEvent = e => {
  if (e.statHandled || e.accepted) {
    return;
  }
  if (!e.requestId || T.has(e.requestId)) {
    m.CosyLogger.trace(`[NES] Dispose event skipped for requestId: ${e.requestId} (already reported or invalid)`);
    return;
  }
  T.add(e.requestId);
  if (T.size > 1000) {
    Array.from(T).slice(0, 500).forEach(e => T.delete(e));
  }
  if (c.Global.lastInlineEditProvider?.lastEditResult) {
    c.Global.lastInlineEditProvider.lastEditResult = undefined;
  }
  const t = e.diffResult;
  const n = {
    totalChars: String(e.snippetText?.length || 0),
    totalLineCount: String(e.snippetTextLineCount || 0),
    cacheId: e.cacheId || "",
    rendered: "true",
    language: e.document ? (0, h.getLanguageByFileName)(f.basename(e.document.fileName)) : "",
    measurementTimeSinceDisplayedMillis: String(e.displayTimestamp ? Date.now() - e.displayTimestamp : 0)
  };
  if (t) {
    n.diffInsertLines = String(t.diffInsertLines);
    n.diffModifyInsertLines = String(t.diffModifyInsertLines);
    n.diffModifyDeleteLines = String(t.diffModifyDeleteLines);
    n.diffDeleteLines = String(t.diffDeleteLines);
  }
  if (String(e.actionIndex)) {
    n.actionIndex = String(e.actionIndex);
  }
  g(n, e);
  m.CosyLogger.trace(`[NES] Reporting dispose event for requestId: ${e.requestId}`);
  (0, l.asyncSendStatistics)(e.requestId, a.StatEventType.INLINE_EDIT_DISPOSE_TYPE, n);
  e.statHandled = true;
};