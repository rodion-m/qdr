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
exports.CosyInlineCompletionProvider = exports.triggerCenter = undefined;
exports.isDebounceOrCancelInlineComplete = N;
exports.preCompletionWhenCursorChange = R;
exports.diffPatternMatches = Y;
const l = o(require("./89496.js"));
const c = require("./86564.js");
const u = require("./78262.js");
const d = require("./15075.js");
const _ = require("./77893.js");
const h = require("./27116.js");
const f = require("./10460.js");
const p = require("./32487.js");
const m = require("./51289.js");
const g = require("./88061.js");
const y = require("./12576.js");
const b = require("./7137.js");
const w = require("./62481.js");
const T = require("./98459.js");
const E = require("./37902.js");
const M = require("./5535.js");
var v = u.CosyUtils.generateUUID;
const S = require("./60863.js");
const C = require("./65002.js");
const L = require("./17005.js");
const P = require("./80276.js");
const O = require("./47196.js");
const k = a(require("./85276.js"));
const I = require("./84210.js");
const D = require("./64315.js");
const x = require("./31810.js");
const A = require("./89479.js");
async function N(e, t, n = 0, r = false) {
  const i = _.Global.experimentalFeatures?.["completion.auto.delay"] ? Number(_.Global.experimentalFeatures?.["completion.auto.delay"]) : h.Constants.INLINE_COMPLETION_DELAY_TIME;
  let s = i;
  const o = _.Global.experimentalFeatures?.["completion.auto.dynamic.delay"] ? _.Global.experimentalFeatures?.["completion.auto.dynamic.delay"] === "true" : h.Constants.INLINE_COMPLETION_DEBOUNCE_DELAY;
  if (e.triggerInComments) {
    s = h.Constants.INLINE_COMPLETION_IN_COMMENTS_DELAY_TIME;
  } else if (o) {
    const o = _.Global.experimentalFeatures?.["completion.auto.min.type.speed"] ? Number(_.Global.experimentalFeatures?.["completion.auto.min.type.speed"]) : h.Constants.INLINE_COMPLETION_MIN_SPEED;
    const a = _.Global.experimentalFeatures?.["completion.auto.max.type.speed"] ? Number(_.Global.experimentalFeatures?.["completion.auto.max.type.speed"]) : h.Constants.INLINE_COMPLETION_MAX_SPEED;
    const l = _.Global.experimentalFeatures?.["completion.auto.type.speed.ext.delay"] ? Number("completion.auto.type.speed.ext.delay") : h.Constants.INLINE_COMPLETION_TYING_DELAY;
    if (n >= o && n <= a) {
      s = n + l;
    }
    const c = _.Global.experimentalFeatures?.["completion.auto.empty.line.delay"] ? Number(_.Global.experimentalFeatures?.["completion.auto.empty.line.delay"]) : h.Constants.INLINE_COMPLETION_EMPTY_LINE_DELAY;
    const u = e.triggerInNewLine ? c : 0;
    const d = _.Global.experimentalFeatures?.["completion.auto.accept.delay"] ? Number(_.Global.experimentalFeatures?.["completion.auto.accept.delay"]) : h.Constants.INLINE_COMPLETION_ACCEPT_DELAY;
    const f = t ? -d : 0;
    s = Math.floor(s - u + f) - 50;
    const p = _.Global.experimentalFeatures?.["completion.min.debounce"] ? Number(_.Global.experimentalFeatures?.["completion.min.debounce"]) : h.Constants.INLINE_COMPLETION_MIN_DEBOUNCE;
    if (s <= 0) {
      s = i;
    } else if (s > 0 && s <= p) {
      s = p;
    }
    if (r && s > 100) {
      s -= 100;
    }
  }
  let a = 0;
  const l = Number(_.Global.experimentalFeatures?.["precompletion.delay.factor"] || 0.5);
  const c = Number(_.Global.experimentalFeatures?.["precompletion.delay.min"] || 70);
  if (s > c / l) {
    a = Math.floor(s * l);
  } else if (s > c) {
    a = c;
  }
  await new Promise(e => setTimeout(e, a));
  if (_.Global.latestInlineCompleteRequestId !== e.requestId) {
    return true;
  }
  if ((0, L.judgeCanTriggerPreCompletion)(e.document)) {
    _.Global.languageClient.preCompletion({
      requestId: e.requestId,
      textDocument: {
        uri: e.uri
      },
      position: {
        line: e.triggerPosition.line,
        character: e.triggerPosition.character
      },
      fileContent: e.document.getText()
    });
  }
  const u = s - a;
  await new Promise(e => setTimeout(e, u > 0 ? u : 0));
  _.Global.debounceTime = s;
  b.CosyLogger.trace(`Cosy InlineCompletion debounce. time=${s}ms ts ${n}ms latestRequestId=${_.Global.latestInlineCompleteRequestId} requestId=${e.requestId}`);
  return _.Global.latestInlineCompleteRequestId !== e.requestId;
}
async function R(e, t, n) {
  const r = Number(_.Global.experimentalFeatures?.["precompletion.cursor.move.delay"] || 1000);
  await new Promise(e => setTimeout(e, r));
  if (_.Global.latestPreCompletionWhenCursorChangeRequestId !== e || !(0, L.judgeCanTriggerPreCompletion)(t.document)) {
    return;
  }
  const i = t.selection.active;
  _.Global.languageClient.preCompletion({
    requestId: e,
    textDocument: {
      uri: t.document.uri.fsPath
    },
    position: {
      line: i.line,
      character: i.character
    },
    fileContent: t.document.getText(),
    triggerMode: n
  });
}
function Y(e, t) {
  const n = Math.min(e.length, t.length);
  for (let r = 0; r < n; r++) {
    const n = e[r];
    if ((n.added || n.removed ? n.added ? "+" : "-" : "=") !== t[r]) {
      return false;
    }
  }
  return true;
}
exports.triggerCenter = new E.TriggerCenter();
exports.CosyInlineCompletionProvider = class {
  constructor(e) {
    this.context = e;
    this.fileChangeEventSupporter = new S.FileChangeEventSupporter();
    this.lastPosition = undefined;
    this.lastDocument = undefined;
    this.lastCompletionResult = undefined;
    this.fileChangeEventSupporter.registerFileChangeListener(e);
    this.typingSpeed = new k.default();
    this.onDidChangeTextEditorSelectionDisposer = l.default.window.onDidChangeTextEditorSelection(e => {
      if ((0, p.isAuthStatusRight)() && _.Global.settings?.cloudModel?.enable && _.Global.settings?.cloudModel?.autoTrigger?.enable) {
        if (e.kind === l.default.TextEditorSelectionChangeKind.Keyboard) {
          this.typingSpeed.updateSpeed();
        }
        _.Global.latestPreCompletionWhenCursorChangeRequestId = u.CosyUtils.generateUUID();
        R(_.Global.latestPreCompletionWhenCursorChangeRequestId, e.textEditor, y.PreCompletionTriggerModeEnum.CURSOR);
      }
    });
    e.subscriptions.push(this.onDidChangeTextEditorSelectionDisposer);
  }
  async provideInlineCompletionItems(e, n, r, i) {
    b.CosyLogger.trace(`Cosy InlineCompletion start. line:${n.line}, character:${n.character}, lineText="${e.lineAt(n.line).text}", lastTextChange="${this.fileChangeEventSupporter.lastTextChange}"`, r.selectedCompletionInfo);
    if (r.selectedCompletionInfo) {
      _.Global.extensionContext.workspaceState.update(h.Constants.SELECTED_COMPLETION_INFO, true);
      return [];
    }
    _.Global.extensionContext.workspaceState.update(h.Constants.SELECTED_COMPLETION_INFO, false);
    _.Global.extensionContext.workspaceState.update(h.Constants.INLINE_COMPLETION_DISPLAYING, false);
    if (!_.Global.languageClient || !_.Global.languageClient.isWsOpen()) {
      (0, w.checkStartCosyAsync)();
      b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} WsClosed`);
      return [];
    }
    if (!(0, p.isAuthStatusRight)()) {
      b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} authstatus`);
      return [];
    }
    if (_.Global.lastInlineEditProvider && x.NextEditTriggerManager.getInstance(exports.triggerCenter, this, _.Global.lastInlineEditProvider).getCurrentSession().triggerType === c.InlineEditTriggerType.CURSOR) {
      b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} inline edit trigger`);
      return [];
    }
    if (this.lastDocument?.uri.fsPath !== e.uri.fsPath) {
      this.lastCompletionResult = undefined;
      this.lastDocument = e;
    }
    const s = exports.triggerCenter.getLastTriggerContext();
    const o = this.lastPosition && this.lastPosition.isEqual(n) && r.triggerKind === l.InlineCompletionTriggerKind.Invoke;
    const a = this.lastPosition && this.lastPosition.isEqual(n) && r.triggerKind === l.InlineCompletionTriggerKind.Automatic && s.candidateText && r.selectedCompletionInfo && r.selectedCompletionInfo?.text !== s.candidateText;
    this.lastPosition = n;
    if (r.triggerKind === l.InlineCompletionTriggerKind.Automatic) {
      const i = exports.triggerCenter.getCachedCompletionResults(n, e, this.fileChangeEventSupporter, r.selectedCompletionInfo, o);
      const s = i?.completionItems || [];
      if (!o && s?.length) {
        let t = false;
        let r = s[0].insertText;
        const o = e.lineAt(n.line).text.substring(0, n.character);
        const a = e.lineAt(n.line).text.substring(n.character);
        const c = _.Global.experimentalFeatures?.["cache.clip.enabled"] ? _.Global.experimentalFeatures["cache.clip.enabled"] === "true" : h.Constants.CACHE_CLIP_ENABLE;
        if (a.trim() !== i?.lineSuffix.trim() && c) {
          if (i?.linePrefix && r.startsWith(i?.linePrefix.trim())) {
            r = r.substring(i?.linePrefix.trim().length);
          }
          if (a.trim().length > 1) {
            r = r.split("\n")[0];
          }
          const e = (0, D.findMaxOverlapSuffixPrefix)(i?.linePrefix || "", r);
          const c = i?.linePrefix + r.substring(e.length);
          r = (0, D.normalizeCharPairs)(c.trimStart().replace(o.trimStart(), "").split(""));
          const u = r + i?.lineSuffix;
          const d = A.diffWords(o + a, u, {
            ignoreWhitespace: false
          });
          if (d.length === 1 && Y(d, ["+"])) {
            const e = d[0].value.length;
            const t = (o + c).substring(0, e);
            const r = (0, f.parseCursorLocation)(n, t + a);
            const u = {
              title: "qoder inline accepted",
              command: m.Commands.COSY_ACCEPT_INLINE_COMPLETION,
              arguments: [{
                cursorPosition: r,
                batchId: i?.batchId,
                cacheId: i?.cacheId,
                requestId: s[0]?.command?.arguments?.[0]?.requestId || "",
                snippetText: i?.snippetText,
                resultIndex: 0,
                snippetTextLineCount: i?.snippetTextLineCount
              }]
            };
            const p = new l.InlineCompletionItem(t, new l.default.Range(n, n), u);
            b.CosyLogger.trace("Cosy InlineCompletion use cache.", p);
            _.Global.extensionContext.workspaceState.update(h.Constants.INLINE_COMPLETION_DISPLAYING, true);
            return [p];
          }
          if (Y(d, ["=", "+", "="]) || d.length === 2 && Y(d, ["=", "+"])) {
            const e = d[0].value.length;
            const t = d[0].value.length + d[1].value.length;
            const r = c.substring(e, t);
            const o = new l.default.Position(n.line, e);
            const u = (0, f.parseCursorLocation)(n, r + a);
            const p = {
              title: "qoder inline accepted",
              command: m.Commands.COSY_ACCEPT_INLINE_COMPLETION,
              arguments: [{
                cursorPosition: u,
                batchId: i?.batchId,
                cacheId: i?.cacheId,
                requestId: s[0]?.command?.arguments?.[0]?.requestId || "",
                snippetText: i?.snippetText,
                resultIndex: 0,
                snippetTextLineCount: i?.snippetTextLineCount
              }]
            };
            const g = new l.InlineCompletionItem(r, new l.default.Range(o, o), p);
            b.CosyLogger.trace("Cosy InlineCompletion use cache.", g);
            _.Global.extensionContext.workspaceState.update(h.Constants.INLINE_COMPLETION_DISPLAYING, true);
            return [g];
          }
          t = true;
        } else if (c && i?.triggerPosition.line === n.line - 1 && s[0].insertText.trim().endsWith(e.lineAt(n.line + 1).text.trim())) {
          const t = s[0].insertText.substring(0, s[0].insertText.length - e.lineAt(n.line + 1).text.length);
          const r = (0, f.parseCursorLocation)(n, t);
          const o = {
            title: "qoder inline accepted",
            command: m.Commands.COSY_ACCEPT_INLINE_COMPLETION,
            arguments: [{
              cursorPosition: s[0]?.command?.arguments?.[0]?.cursorPosition || r,
              batchId: i?.batchId,
              cacheId: i?.cacheId,
              requestId: s[0]?.command?.arguments?.[0]?.requestId || "",
              snippetText: i?.snippetText,
              resultIndex: 0,
              snippetTextLineCount: i?.snippetTextLineCount
            }]
          };
          const a = new l.InlineCompletionItem(t, s[0].range, o);
          b.CosyLogger.trace("Cosy InlineCompletion use cache.", a);
          _.Global.extensionContext.workspaceState.update(h.Constants.INLINE_COMPLETION_DISPLAYING, true);
          return [a];
        }
        if (!t) {
          b.CosyLogger.trace("Cosy InlineCompletion use cache.", s);
          _.Global.extensionContext.workspaceState.update(h.Constants.INLINE_COMPLETION_DISPLAYING, true);
          return s;
        }
      }
    }
    if (a) {
      b.CosyLogger.debug(`${P.TRIGGER_CANCELED_LOG_PREFIX} cannot trigger by Candidate change`);
      return [];
    }
    (0, C.recordInlineCompletionFinishEvent)(s, o);
    const E = u.CosyUtils.generateUUID();
    _.Global.latestInlineCompleteRequestId = E;
    const S = Date.now();
    const k = (0, T.buildTriggerContext)(E, e, n, r, this.fileChangeEventSupporter);
    i.onCancellationRequested(e => {
      if (_.Global.latestInlineCompleteRequestId === E && !_.Global.isInlineEditDisposed) {
        _.Global.latestInlineCompleteRequestId = null;
      }
    });
    b.CosyLogger.trace(`Cosy InlineCompletion try to trigger. requestId=${E}`);
    try {
      if (await N(k, s?.accepted, this.typingSpeed.getSpeed())) {
        b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} by debounce. requestId=${E}, time: ${Date.now() - S}`);
        return [];
      }
      if (i.isCancellationRequested && !_.Global.isInlineEditDisposed) {
        b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} token.isCancellationRequested1. requestId=${E}, time: ${Date.now() - S}`);
        return [];
      }
      if (!(0, L.judgeCanTrigger)(k, s, r, this.fileChangeEventSupporter)) {
        b.CosyLogger.trace(`Cosy InlineCompletion trigger judge not passed. requestId=${E}, time: ${Date.now() - S}`);
        return [];
      }
      if (r.triggerKind === l.InlineCompletionTriggerKind.Invoke && l.default.window.activeTextEditor) {
        _.Global.latestPreCompletionWhenCursorChangeRequestId = u.CosyUtils.generateUUID();
        R(_.Global.latestPreCompletionWhenCursorChangeRequestId, l.default.window.activeTextEditor, y.PreCompletionTriggerModeEnum.MANUAL);
      }
      b.CosyLogger.trace(`Cosy InlineCompletion trigger judge passed. requestId=${E}, time: ${Date.now() - S}`);
      const t = new c.CompletionParams(e.getText(), {
        uri: (0, I.getDocumentUriForCompletionParams)(e)
      }, new l.Position(n.line, n.character));
      t.setUseLocalModel(false);
      t.setUseRemoteModel(true);
      if (r.triggerKind === l.InlineCompletionTriggerKind.Invoke) {
        t.forceTrigger = true;
      }
      const a = r.triggerKind === l.InlineCompletionTriggerKind.Automatic ? y.CompletionTriggerModeEnum.AUTO : y.CompletionTriggerModeEnum.MANUAL;
      const p = new d.RemoteModelParams(a, false);
      p.timeout = 15000;
      const w = r.triggerKind === l.InlineCompletionTriggerKind.Automatic ? _.Global.settings.cloudModel.autoTrigger.generateLength : _.Global.settings.cloudModel.manualTrigger.generateLength;
      p.generateLength = (0, y.getModelGenerateLengthValue)(w);
      if (k.triggerInMiddleOfLine || k.triggerInComments) {
        p.generateLength = (0, y.getModelGenerateLengthValue)(y.ModelGenerateLengthLabelEnum.Line);
      }
      p.modelLevel = y.ModelLevelEnum.LARGE;
      t.remoteModelParams = p;
      t.setPosition(new l.Position(n.line, n.character));
      t.setRequestId(E);
      if (i.isCancellationRequested && !_.Global.isInlineEditDisposed) {
        b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} token.isCancellationRequested2. requestId=${E}`);
        return [];
      }
      let T;
      (0, g.showCosyThinkingStatus)();
      let D = new Set();
      if (o) {
        T = 2;
        t.remoteModelParams.setTemperature(0.3);
        k.multiTriggerMode = true;
        k.triggerMode = M.StatCompletionTriggerModeEnum.TOGGLE;
        k.batchId = s.batchId;
        if (this.lastCompletionResult) {
          for (let e = 0; e < this.lastCompletionResult.length; e++) {
            let t = this.lastCompletionResult[e].insertText;
            if (typeof t == "string") {
              D.add(t);
            }
          }
        }
      } else {
        T = 1;
      }
      const x = [];
      const A = [];
      for (let e = 0; e < T; e++) {
        if (e > 0) {
          t.requestId = v();
        }
        if (T > 1) {
          const e = Math.floor(Math.random() * 1001);
          t.remoteModelParams.seed = e;
        }
        A.push(t);
        x.push(_.Global.languageClient.completion(t));
      }
      k.completionParams = A;
      const Y = [];
      const j = await Promise.all(x);
      b.CosyLogger.debug(`Cosy InlineCompletion textDocument/completion.response requestId=${E}`, j);
      k.requested = true;
      (0, C.recordInlineCompletionTriggerEvent)(k);
      for (let t = 0; t < j.length; t++) {
        const r = j[t];
        if (!r || !r.items || r.items.length <= 0) {
          continue;
        }
        let i = r.items[0];
        if (!i?.insertText) {
          continue;
        }
        k.cacheId = i?.data?.CacheId;
        let s = "";
        s = typeof i.insertText == "string" ? (0, f.replaceCursorLocation)(i.insertText) : (0, f.replaceCursorLocation)(i.insertText.value || "");
        if (D.has(s)) {
          continue;
        }
        D.add(s);
        const o = e.lineAt(n);
        const a = o.range.start;
        const c = o.range.end;
        let u = i.textEdit?.range.start || a;
        let d = i.textEdit?.range.end || c;
        let _ = (0, f.parseCursorLocation)(n, s);
        k.acceptPosition = _;
        k.snippetText = s;
        k.snippetTextLineCount = (0, f.getLinesCountOfText)(s);
        const h = {
          title: "qoder inline accepted",
          command: m.Commands.COSY_ACCEPT_INLINE_COMPLETION,
          arguments: [{
            cursorPosition: _,
            batchId: k.batchId,
            cacheId: k.cacheId,
            requestId: A[t].requestId || "",
            snippetText: k.snippetText,
            resultIndex: t,
            snippetTextLineCount: k.snippetTextLineCount
          }]
        };
        s = (0, f.replaceCursorLocation)(s);
        s = s.replace("$0", "");
        if (o.text.substr(0, n.character).endsWith(".") && !s.startsWith(".")) {
          s = "." + s;
        }
        const p = new l.InlineCompletionItem(s, new l.Range(u, d), h);
        Y.push(p);
      }
      if (o && this.lastCompletionResult) {
        Y.unshift(...this.lastCompletionResult);
      }
      this.lastCompletionResult = Y;
      k.completionItems = Y;
      if (i.isCancellationRequested && !_.Global.isInlineEditDisposed) {
        b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} token.isCancellationRequested3. requestId=${E}`);
        (0, C.recordInlineCompletionDisposeEvent)(k, O.CompletionDisposeType.CancellationRequested, false);
        k.statHandled = false;
        return [];
      } else if (Y.length <= 0) {
        b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} EmptyResult. requestId=${E}`);
        (0, C.recordInlineCompletionDisposeEvent)(k, O.CompletionDisposeType.EmptyResult, false);
        return [];
      } else if (E === _.Global.latestInlineCompleteRequestId || _.Global.isInlineEditDisposed) {
        k.rendered = true;
        b.CosyLogger.trace(`Cosy InlineCompletion finish. requestId=${E} batchId=${k.batchId} cacheId=${k.cacheId}, result=${JSON.stringify(Y)}, time: ${Date.now() - S}`);
        _.Global.extensionContext.workspaceState.update(h.Constants.INLINE_COMPLETION_DISPLAYING, true);
        if (_.Global.isInlineEditDisposed) {
          l.default.commands.executeCommand("editor.action.inlineSuggest.trigger");
        }
        return Y;
      } else {
        b.CosyLogger.trace(`${P.TRIGGER_CANCELED_LOG_PREFIX} currentRequestId changed. currentRequestId=${E}, latestRequestId=${_.Global.latestInlineCompleteRequestId}`);
        (0, C.recordInlineCompletionDisposeEvent)(k, O.CompletionDisposeType.RequestIdChanged, false);
        return [];
      }
    } catch (e) {
      b.CosyLogger.error("Cosy InlineCompletion error. ", e?.stack, e?.message);
    } finally {
      exports.triggerCenter.updateTriggerContext(k);
      (0, g.showCosyDefaultStatus)();
    }
  }
  clearSideEffects() {
    this.fileChangeEventSupporter.unRegisterFileChangeListener();
    this.onDidChangeTextEditorSelectionDisposer?.dispose();
  }
};