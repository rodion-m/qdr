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
const a = o(require("./89496.js"));
const l = require("./7137.js");
const c = require("./77893.js");
const u = require("./99289.js");
const d = require("./88061.js");
const _ = require("./10460.js");
const h = require("./51289.js");
const f = require("./23530.js");
const p = require("./65002.js");
const m = require("./10460.js");
const g = require("./29250.js");
const y = require("./47196.js");
class b {
  constructor() {
    this.activeStreams = {};
  }
  async provideInlineCompletionItems(e, t, n, r, i) {
    if (!c.Global.languageClient) {
      l.CosyLogger.error("Cosy language client is undefined");
      return [];
    }
    const s = this.getStreamAt(e, t);
    if (s && !s.done) {
      return this.provideStreamingInlineCompletionItems(e, t, s, i);
    }
    try {
      (0, d.showCosyThinkingStatus)();
      this.cancelAllStreams();
      if (r.completionParam?.requestId) {
        await this.listenToIncomingStream(e, t, r);
      }
      return [];
    } catch (e) {
      (0, d.showCosyDefaultStatus)();
      l.CosyLogger.error(e?.toString());
      return [];
    }
  }
  async listenToIncomingStream(e, t, n) {
    const r = new u.CompletionStream({
      connection: c.Global.languageClient.connection,
      requestId: n?.completionParam?.requestId,
      triggerContext: n?.triggerContext,
      onCancelDetached: () => {
        (0, d.showCosyDefaultStatus)();
      }
    }, "textDocument/collectCompletionResult");
    this.saveStreamAt(e, t, r);
    b.forceTriggerInlineCompletion().catch(e => l.CosyLogger.error(e));
  }
  async provideStreamingInlineCompletionItems(e, t, n, r) {
    if (!c.Global.languageClient) {
      l.CosyLogger.error("Cosy language client is undefined");
      return [];
    }
    if (r?.isCancellationRequested) {
      n.cancel();
    }
    r?.onCancellationRequested(() => {
      n?.cancel();
    });
    const i = await n.iterator.next();
    const {
      completion: s
    } = i.value;
    const {
      insertText: o
    } = s;
    let u = "";
    n.triggerContext.cacheId = s?.data?.CacheId;
    u = typeof o == "string" ? (0, _.replaceCursorLocation)(o) : (0, _.replaceCursorLocation)(o?.value || "");
    let p = (0, _.parseCursorLocation)(t, u);
    n.triggerContext.acceptPosition = p;
    const y = {
      title: "Code Suggestion Stream Accepted",
      command: h.Commands.COSY_ACCEPT_INLINE_STREAM_COMPLETION,
      arguments: [{
        cursorPosition: p,
        batchId: n.triggerContext?.batchId,
        cacheId: n.triggerContext?.cacheId,
        requestId: n.triggerContext?.requestId,
        snippetText: u,
        snippetTextLineCount: (0, m.getLinesCountOfText)(u)
      }]
    };
    u = u.replace("$0", "");
    if (i.done) {
      if (i?.value?.canceled) {
        await (0, f.waitFnTime)(150);
      }
      (0, d.showCosyDefaultStatus)();
      this.deleteStreamAt(e, t);
    } else {
      setTimeout(() => {
        b.forceTriggerInlineCompletion().catch(e => l.CosyLogger.error(e));
      }, 0);
    }
    const w = [new a.InlineCompletionItem(u, new a.default.Range(t, t), y)];
    const T = c.Global.experimentalFeatures?.["stream.multiple.enable"] === "true";
    if (T) {
      if (n.triggerContext.completionItems?.length > 0) {
        for (let e = 0; e < n.triggerContext.completionParams.length; e++) {
          if (n.triggerContext.completionParams[e].requestId === n.triggerContext.requestId) {
            n.triggerContext.completionItems[e] = w[0];
          }
        }
      } else {
        n.triggerContext.completionItems = [...w];
      }
    } else {
      n.triggerContext.completionItems = w;
    }
    if (T) {
      const e = g.streamTriggerCenter.getTriggerContextQueue();
      for (let t of e) {
        if (t?.batchId === n.triggerContext?.batchId && t.requestId !== n.triggerContext.requestId && n.triggerContext.multiTriggerMode) {
          for (let e = 0; e < t.completionParams.length; e++) {
            const r = n.triggerContext.completionParams.findIndex(n => n.requestId === t.completionParams[e].requestId);
            const i = new a.default.InlineCompletionItem(t.completionItems[e].insertText, t.completionItems[e].range, t.completionItems[e].command);
            if (r !== -1) {
              n.triggerContext.completionParams[r] = t.completionParams[e];
              n.triggerContext.completionItems[r] = i;
            } else {
              n.triggerContext.completionParams.unshift(t.completionParams[e]);
              n.triggerContext.completionItems.unshift(i);
            }
          }
        }
      }
    }
    if (!n.triggerContext?.rendered) {
      n.triggerContext.rendered = true;
      if (n.done) {
        g.streamTriggerCenter.updateOrAddTriggerContext(n.triggerContext);
      }
    }
    return w;
  }
  getStreamAt(e, t) {
    const n = (0, u.getStreamContextId)(e, t);
    return this.activeStreams[n];
  }
  saveStreamAt(e, t, n) {
    this.activeStreams[(0, u.getStreamContextId)(e, t)] = n;
  }
  deleteStreamAt(e, t) {
    this.activeStreams[(0, u.getStreamContextId)(e, t)].cancel();
    this.activeStreams[(0, u.getStreamContextId)(e, t)].done = true;
  }
  cancelAllStreams() {
    Object.entries(this.activeStreams).forEach(([e, t]) => {
      if (!t.triggerContext.accepted && !t.triggerContext.statHandled) {
        if (t.done) {
          if (!t.triggerContext.completionItems || t.triggerContext.completionItems?.length <= 0) {
            (0, p.recordInlineCompletionDisposeEvent)(t.triggerContext, y.CompletionDisposeType.EmptyResult, t.triggerContext.rendered);
          } else {
            l.CosyLogger.debug(`report in dispose event1 ${t?.requestId}`);
            (0, p.recordInlineCompletionDisposeEvent)(t.triggerContext, y.CompletionDisposeType.CancellationRequested, t.triggerContext.rendered);
          }
        } else {
          l.CosyLogger.debug(`report in dispose event2 ${t?.requestId}`);
          (0, p.recordInlineCompletionDisposeEvent)(t.triggerContext, y.CompletionDisposeType.CancellationRequested, t.triggerContext.rendered);
        }
      }
      t.cancel();
      delete this.activeStreams[e];
    });
  }
  static async forceTriggerInlineCompletion() {
    const e = a.default.window.activeTextEditor;
    if (!e) {
      return;
    }
    const {
      document: t
    } = e;
    const n = e.selection.active;
    const r = t.offsetAt(n);
    if (r === 0) {
      return;
    }
    const i = t.positionAt(r - 1);
    const s = new a.default.Range(i, n);
    const o = t.getText(s);
    await e.edit(e => e.replace(s, o), {
      undoStopAfter: false,
      undoStopBefore: false
    });
  }
}
exports.default = b;