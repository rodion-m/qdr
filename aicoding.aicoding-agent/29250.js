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
exports.CosyStreamInlineCompletionProvider = exports.streamTriggerCenter = undefined;
const l = o(require("./89496.js"));
const c = require("./77893.js");
const u = require("./15075.js");
const d = require("./12576.js");
const _ = require("./86564.js");
const h = require("./78262.js");
const f = require("./32487.js");
const p = require("./7137.js");
const m = require("./98459.js");
const g = require("./60863.js");
const y = require("./17005.js");
const b = require("./37902.js");
const w = require("./65002.js");
const T = a(require("./85276.js"));
const E = require("./80616.js");
const M = require("./80276.js");
const v = require("./88061.js");
const S = require("./5535.js");
const C = require("./10460.js");
const L = require("./51289.js");
const P = require("./47196.js");
const O = require("./62481.js");
const k = require("./84210.js");
exports.streamTriggerCenter = new b.TriggerCenter();
exports.CosyStreamInlineCompletionProvider = class {
  constructor(e, t) {
    this.streamRequestTimes = 2;
    this.fileChangeEventSupporter = new g.FileChangeEventSupporter();
    this.abortController = new AbortController();
    this.middleware = e;
    this.fileChangeEventSupporter.registerFileChangeListener(t);
    this.typingSpeed = new T.default();
    this.onDidChangeTextEditorSelectionDisposer = l.default.window.onDidChangeTextEditorSelection(e => {
      if ((0, f.isAuthStatusRight)() && c.Global.settings?.cloudModel?.enable && c.Global.settings?.cloudModel?.autoTrigger?.enable) {
        this.typingSpeed.updateSpeed();
        c.Global.latestPreCompletionWhenCursorChangeRequestId = h.CosyUtils.generateUUID();
        (0, E.preCompletionWhenCursorChange)(c.Global.latestPreCompletionWhenCursorChangeRequestId, e.textEditor, d.PreCompletionTriggerModeEnum.CURSOR);
      }
    });
    t.subscriptions.push(this.onDidChangeTextEditorSelectionDisposer);
  }
  buildCompletionParams(e, t, n, r) {
    const i = new _.CompletionParams(t.getText(), {
      uri: (0, k.getDocumentUriForCompletionParams)(t)
    }, new l.Position(n.line, n.character));
    i.setUseLocalModel(false);
    i.setUseRemoteModel(true);
    if (r.triggerKind === l.InlineCompletionTriggerKind.Invoke) {
      i.forceTrigger = true;
    }
    const s = r.triggerKind === l.InlineCompletionTriggerKind.Automatic ? d.CompletionTriggerModeEnum.AUTO : d.CompletionTriggerModeEnum.MANUAL;
    const o = new u.RemoteModelParams(s, !r.selectedCompletionInfo);
    o.timeout = 15000;
    const a = r.triggerKind === l.InlineCompletionTriggerKind.Automatic ? c.Global.settings.cloudModel.autoTrigger.generateLength : c.Global.settings.cloudModel.manualTrigger.generateLength;
    let h = false;
    const f = (c.Global.experimentalFeatures?.["stream.generate.length.list"] || "").split(",");
    if (f?.length && f[0] === "all" && !r.selectedCompletionInfo) {
      h = true;
    } else if (f?.length) {
      const e = t.languageId.toLowerCase();
      if (f.includes(e) && !r.selectedCompletionInfo) {
        h = true;
      }
    }
    o.generateLength = (0, d.getModelGenerateLengthValue)(a, h);
    o.modelLevel = d.ModelLevelEnum.LARGE;
    i.remoteModelParams = o;
    i.setPosition(new l.Position(n.line, n.character));
    i.setRequestId(e);
    i.withPrevToken = false;
    if (r.selectedCompletionInfo) {
      i.withPrevToken = true;
    }
    return i;
  }
  async buildContextAndParams(e, n, r, i) {
    if (!(0, f.isAuthStatusRight)()) {
      return;
    }
    const s = h.CosyUtils.generateUUID();
    c.Global.latestInlineCompleteRequestId = s;
    const o = Date.now();
    const a = (0, m.buildTriggerContext)(s, e, n, r, this.fileChangeEventSupporter);
    const u = exports.streamTriggerCenter.getLastTriggerContext();
    if (await (0, E.isDebounceOrCancelInlineComplete)(a, u?.accepted, this.typingSpeed.getSpeed(), true)) {
      p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} by debounce. requestId=${s}`);
      return;
    }
    if (c.Global.experimentalFeatures?.["stream.candidate.enable.v2"] === "true") {
      i?.onCancellationRequested(e => {
        if (c.Global.latestInlineCompleteRequestId === s) {
          c.Global.latestInlineCompleteRequestId = null;
        }
      });
      p.CosyLogger.debug(`report in finsh event ${u?.requestId}`);
      (0, w.recordInlineCompletionFinishEvent)(u);
    }
    if (!(0, y.judgeCanTrigger)(a, u, r, this.fileChangeEventSupporter)) {
      p.CosyLogger.trace(`Cosy Stream InlineCompletion trigger judge not passed. requestId=${s}, time: ${Date.now() - o}`);
      return;
    }
    this.lastPosition = n;
    const _ = this.middleware.getStreamAt(e, n);
    if (_ && !_.done && r.triggerKind === l.InlineCompletionTriggerKind.Automatic) {
      p.CosyLogger.debug(`${M.TRIGGER_CANCELED_LOG_PREFIX} by active stream. requestId=${_.requestId}`);
      return;
    }
    const g = this.buildCompletionParams(s, e, n, r);
    if (a.triggerInMiddleOfLine || a.triggerInComments) {
      g.remoteModelParams.generateLength = (0, d.getModelGenerateLengthValue)(d.ModelGenerateLengthLabelEnum.Line);
    }
    if (h.CosyUtils.isNotNullOrUndefined(r.selectedCompletionInfo)) {
      g.candidate = r.selectedCompletionInfo?.text || "";
    }
    p.CosyLogger.debug(`try to report trigger, stream requestId=${s}, line:${n.line}, character:${n.character}, lineText="${e.lineAt(n.line).text}", selectedInfo="${r.selectedCompletionInfo?.text}"`);
    return {
      completionParam: g,
      triggerContext: a
    };
  }
  async stopStreamsAndStartNew(e, n, r, i) {
    this.middleware.cancelAllStreams();
    (0, v.showCosyDefaultStatus)();
    const s = this.lastPosition && this.lastPosition.isEqual(n) && r.triggerKind === l.InlineCompletionTriggerKind.Invoke;
    if (this.lastPosition?.isEqual(n)) {
      this.streamRequestTimes -= 1;
    } else {
      this.streamRequestTimes = 2;
    }
    const o = exports.streamTriggerCenter.getLastTriggerContext();
    const a = exports.streamTriggerCenter.getCachedCompletionResults(n, e, this.fileChangeEventSupporter, r.selectedCompletionInfo);
    const u = a?.completionItems || [];
    const d = c.Global.experimentalFeatures?.["stream.multiple.enable"] === "true";
    if (!s && u?.length || (d ? this.streamRequestTimes < 0 : this.streamRequestTimes <= 0)) {
      p.CosyLogger.trace("Cosy Stream InlineCompletion use cache.", u);
      return u;
    }
    if (r.selectedCompletionInfo) {
      p.CosyLogger.debug("cannot start a stream with selectedCompletionInfo");
      return [];
    }
    let _ = await this.buildContextAndParams(e, n, r, undefined);
    if (_) {
      const {
        completionParam: a,
        triggerContext: l
      } = _;
      if (s) {
        a.remoteModelParams.setTemperature(0.3);
        l.multiTriggerMode = true;
        l.triggerMode = S.StatCompletionTriggerModeEnum.TOGGLE;
        l.batchId = o?.batchId;
      }
      l.completionParams = [a];
      c.Global.languageClient.completion(a);
      l.requested = true;
      (0, w.recordInlineCompletionTriggerEvent)(l);
      exports.streamTriggerCenter.updateTriggerContext(l);
      return this.middleware.provideInlineCompletionItems(e, n, r, _, i);
    }
    return [];
  }
  async getBatchCompletionItems(e, n, r, i) {
    if (!c.Global.languageClient || !c.Global.languageClient.isWsOpen()) {
      (0, O.checkStartCosyAsync)();
      p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} WsClosed`);
      return [];
    }
    if (!(0, f.isAuthStatusRight)()) {
      p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} authstatus`);
      return [];
    }
    const s = exports.streamTriggerCenter.getLastTriggerContext();
    const o = this.lastPosition && this.lastPosition.isEqual(n) && r.triggerKind === l.InlineCompletionTriggerKind.Invoke;
    const a = this.lastPosition && this.lastPosition.isEqual(n) && r.triggerKind === l.InlineCompletionTriggerKind.Automatic && s.candidateText && r.selectedCompletionInfo && r.selectedCompletionInfo?.text !== s.candidateText;
    const u = exports.streamTriggerCenter.getCachedCompletionResults(n, e, this.fileChangeEventSupporter, r.selectedCompletionInfo);
    const d = u?.completionItems || [];
    if (!o && d?.length) {
      p.CosyLogger.trace("Cosy InlineCompletion use cache.", d);
      return d;
    }
    if (a) {
      p.CosyLogger.debug(`${M.TRIGGER_CANCELED_LOG_PREFIX} cannot trigger by Candidate change`);
      return [];
    }
    let _ = await this.buildContextAndParams(e, n, r, undefined);
    if (!_) {
      return [];
    }
    const {
      triggerContext: m,
      completionParam: g
    } = _;
    const y = g.requestId;
    if (i.isCancellationRequested) {
      p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} token.isCancellationRequested2. requestId=${y}`);
      return [];
    }
    try {
      let t;
      (0, v.showCosyThinkingStatus)();
      let r = new Set();
      if (o) {
        t = 2;
        g.remoteModelParams.setTemperature(0.3);
        m.multiTriggerMode = true;
        m.triggerMode = S.StatCompletionTriggerModeEnum.TOGGLE;
        m.batchId = s.batchId;
        if (this.lastCompletionResult) {
          for (let e = 0; e < this.lastCompletionResult.length; e++) {
            let t = this.lastCompletionResult[e].insertText;
            if (typeof t == "string") {
              r.add(t);
            }
          }
        }
      } else {
        t = 1;
      }
      const a = [];
      const u = [];
      for (let e = 0; e < t; e++) {
        if (e > 0) {
          g.requestId = h.CosyUtils.generateUUID();
        }
        if (t > 1) {
          const e = Math.floor(Math.random() * 1001);
          g.remoteModelParams.seed = e;
        }
        u.push(g);
        a.push(c.Global.languageClient.completion(g));
      }
      m.completionParams = u;
      const d = [];
      const _ = await Promise.all(a);
      p.CosyLogger.debug(`Cosy Stream InlineCompletion textDocument/completion.response requestId=${y}`, _);
      m.requested = true;
      (0, w.recordInlineCompletionTriggerEvent)(m);
      for (let t = 0; t < _.length; t++) {
        const i = _[t];
        if (!i || !i.items || i.items.length <= 0) {
          continue;
        }
        let s = i.items[0];
        if (!s?.insertText) {
          continue;
        }
        m.cacheId = s?.data?.CacheId;
        let o = "";
        o = typeof s.insertText == "string" ? (0, C.replaceCursorLocation)(s.insertText) : (0, C.replaceCursorLocation)(s.insertText.value || "");
        if (r.has(o)) {
          continue;
        }
        r.add(o);
        const a = e.lineAt(n);
        const c = a.range.start;
        const h = a.range.end;
        let f = s.textEdit?.range.start || c;
        let p = s.textEdit?.range.end || h;
        let g = (0, C.parseCursorLocation)(n, o);
        m.acceptPosition = g;
        m.snippetText = o;
        m.snippetTextLineCount = (0, C.getLinesCountOfText)(o);
        const y = {
          title: "Code Suggestion Stream Accepted",
          command: L.Commands.COSY_ACCEPT_INLINE_STREAM_COMPLETION,
          arguments: [{
            cursorPosition: g,
            batchId: m.batchId,
            cacheId: m.cacheId,
            requestId: u[t].requestId || "",
            snippetText: m.snippetText,
            resultIndex: t,
            snippetTextLineCount: m.snippetTextLineCount
          }]
        };
        o = (0, C.replaceCursorLocation)(o);
        o = o.replace("$0", "");
        if (a.text.substr(0, n.character).endsWith(".") && !o.startsWith(".")) {
          o = "." + o;
        }
        const b = new l.InlineCompletionItem(o, new l.Range(f, p), y);
        d.push(b);
      }
      if (o && this.lastCompletionResult) {
        d.unshift(...this.lastCompletionResult);
      }
      this.lastCompletionResult = d;
      if (i.isCancellationRequested) {
        p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} token.isCancellationRequested3. requestId=${y}`);
        (0, w.recordInlineCompletionDisposeEvent)(m, P.CompletionDisposeType.CancellationRequested, false);
        return [];
      } else if (d.length <= 0) {
        p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} EmptyResult. requestId=${y}`);
        (0, w.recordInlineCompletionDisposeEvent)(m, P.CompletionDisposeType.EmptyResult, false);
        return [];
      } else if (y !== c.Global.latestInlineCompleteRequestId) {
        p.CosyLogger.trace(`${M.TRIGGER_CANCELED_LOG_PREFIX} currentRequestId changed. currentRequestId=${y}, latestRequestId=${c.Global.latestInlineCompleteRequestId}`);
        (0, w.recordInlineCompletionDisposeEvent)(m, P.CompletionDisposeType.RequestIdChanged, false);
        return [];
      } else {
        m.completionItems = d;
        m.rendered = true;
        return d;
      }
    } catch (e) {
      p.CosyLogger.error("Cosy Stream InlineCompletion error in batch. ", e?.stack, e?.message);
    } finally {
      exports.streamTriggerCenter.updateTriggerContext(m);
      (0, v.showCosyDefaultStatus)();
    }
  }
  async provideInlineCompletionItems(e, t, n, r) {
    if (n.selectedCompletionInfo) {
      p.CosyLogger.debug(`try to cancel all streams when selectedCompletionInfo exists, selectedCompletionInfo=${n.selectedCompletionInfo?.text}`);
      this.middleware.cancelAllStreams();
      (0, v.showCosyDefaultStatus)();
      if (c.Global.experimentalFeatures?.["stream.candidate.enable.v2"] === "true") {
        return await this.getBatchCompletionItems(e, t, n, r);
      } else {
        return [];
      }
    }
    const i = c.Global.lastManualCompletionTimestamp && c.Global.lastManualCompletionTimestamp > Date.now() - 500;
    if (n.triggerKind === l.InlineCompletionTriggerKind.Invoke && !i) {
      const n = this.middleware.getStreamAt(e, t);
      if (n) {
        return this.middleware.provideStreamingInlineCompletionItems(e, t, n, undefined);
      }
    }
    const s = this.middleware.getStreamAt(e, t);
    if (s && !s.done) {
      return this.middleware.provideStreamingInlineCompletionItems(e, t, s, r);
    } else {
      return this.stopStreamsAndStartNew(e, t, n, r);
    }
  }
  clearSideEffects() {
    this.fileChangeEventSupporter.unRegisterFileChangeListener();
    this.onDidChangeTextEditorSelectionDisposer?.dispose();
  }
};