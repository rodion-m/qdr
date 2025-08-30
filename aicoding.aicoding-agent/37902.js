var r = this && this.__importDefault || function (e) {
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
exports.TriggerCenter = undefined;
const i = r(require("./89496.js"));
const s = require("./65002.js");
const o = require("./10460.js");
const a = require("./7137.js");
const l = require("./77893.js");
const c = require("./80276.js");
const u = require("./64315.js");
const d = require("./27116.js");
const _ = require("./5535.js");
exports.TriggerCenter = class {
  constructor() {
    this.triggerContextQueue = [];
  }
  updateTriggerContext(e) {
    if (e?.requestId !== this.lastTriggerContext?.requestId) {
      this.triggerContextQueue.push(e);
      if (this.triggerContextQueue.length > 20) {
        this.triggerContextQueue.shift();
      }
    }
    this.lastTriggerContext = e;
  }
  updateOrAddTriggerContext(e) {
    const t = this.triggerContextQueue.findIndex(t => t?.requestId === e?.requestId);
    if (t === -1) {
      this.triggerContextQueue.push(e);
      if (this.triggerContextQueue.length > 20) {
        this.triggerContextQueue.shift();
      }
    } else {
      this.triggerContextQueue[t] = e;
    }
    this.lastTriggerContext = e;
  }
  updateTriggerContextToLastest(e) {
    if (!e.requestId) {
      return;
    }
    const t = this.triggerContextQueue.findIndex(t => t.requestId === e.requestId);
    if (t === -1) {
      return;
    }
    const [n] = this.triggerContextQueue.splice(t, 1);
    this.triggerContextQueue.push(n);
    this.lastTriggerContext = e;
  }
  updateTriggerAccepted(e) {
    for (let t = this.triggerContextQueue.length - 1; t >= 0; t--) {
      const n = this.triggerContextQueue[t];
      if (n) {
        if (n.multiTriggerMode) {
          if (n.completionParams && n.completionParams.length > 0) {
            for (let t of n.completionParams) {
              if (t.requestId == e.requestId && (!n.accepted || !n.statHandled)) {
                n.accepted = true;
                n.acceptResult = e;
                n.statHandled = false;
                n.rendered = true;
                return n;
              }
            }
          }
        } else if (n.requestId === e.requestId && (!n.accepted || !n.statHandled)) {
          n.accepted = true;
          n.acceptResult = e;
          n.statHandled = false;
          n.rendered = true;
          return n;
        }
      }
    }
  }
  getLastTriggerContext() {
    return this.lastTriggerContext;
  }
  getCachedCompletionResults(e, t, n, r, _) {
    const h = n.lastTextChange;
    const f = l.Global.experimentalFeatures?.["cache.max.show.count"] ? Number(l.Global.experimentalFeatures?.["cache.max.show.count"]) : 100;
    const p = this.triggerContextQueue.filter(e => e.requested && !e.accepted && e.completionItems?.[0]?.insertText && e.uri === t.uri.fsPath && e.completionCacheShowCnt < f).reverse();
    if (p.length) {
      for (let f = 0; f < p.length; f++) {
        const m = p[f];
        const g = m.completionItems?.[0]?.range?.start;
        const y = m.completionItems?.[0]?.insertText;
        if (!g || !y || g.isAfter(e)) {
          continue;
        }
        const b = new i.default.Range(g, e);
        const w = t.getText(b);
        const T = r?.text;
        const E = T || w;
        const M = t.lineAt(e).text.substr(e.character).trim();
        a.CosyLogger.debug(`use cache judge: prefixText=${E}, suffixText=${M}, completionText=${y}, lastTextChange=${h}`);
        if ((!(l.Global.experimentalFeatures?.["cache.need.suffix.equal"] ? l.Global.experimentalFeatures?.["cache.need.suffix.equal"] === "true" : d.Constants.CACHE_SUFFIX_ENABLE) || !(M.trim().length > 0) || !(m.lineSuffix.trim().length > 0) || (0, c.isPrefix)(M, m.lineSuffix) || (0, c.isPrefix)(m.lineSuffix, M) || m.rendered || h && h.length === 2 && (0, c.isSuffix)(m.lineSuffix, M)) && y.indexOf(E) === 0 && y !== E) {
          if (E) {
            m.completionItems[0].range = b;
            if (!T && w && h && h.length > 1 && h !== y && h !== this.lastTriggerContext.candidateText && (0, o.getLinesCountOfTextWithLineTirm)(h) === 1) {
              a.CosyLogger.debug("Cosy InlineCompletion partial accept.", w, h, this.lastTriggerContext.candidateText);
              m.statHandled = false;
              m.acceptPosition = (0, o.parseCursorLocation)(e, y, w);
              m.acceptResult = {
                snippetTextLineCount: (0, o.getLinesCountOfText)(y),
                snippetText: y,
                acceptLineCount: 1,
                acceptText: h,
                requestId: m.requestId,
                cacheId: m.cacheId,
                batchId: m.batchId,
                resultIndex: 0
              };
              if (m.rendered) {
                m.acceptByLine = true;
                (0, s.recordInlineCompletionAcceptedEvent)(m);
              }
            }
          }
          if (l.Global.experimentalFeatures?.["cache.clip.enabled"] === "true") {
            const n = (0, u.getSuffix)(t, e);
            if (m.suffix.trim().length > 0 && n.trim().length > 0 && !(0, u.getCommonPrefix)(n.trim(), m.suffix.trim()).length) {
              continue;
            }
          }
          if (!m.rendered && n.fileChangeEventMap.get(m.uri)?.event === "delete") {
            return;
          }
          m.completionCacheShowCnt += 1;
          if (!_ && m.completionItems.length > 0) {
            m.rendered = true;
          }
          m.useCache = true;
          this.updateTriggerContextToLastest(m);
          return m;
        }
      }
    }
  }
  isMultiCandidateSwitchTrigger(e) {
    return !!this.lastTriggerContext && !!this.lastTriggerContext.triggerPosition.isEqual(e.triggerPosition) && !!this.lastTriggerContext.candidateText && !!e.candidateText && this.lastTriggerContext.candidateText != e.candidateText;
  }
  getTriggerContextQueue() {
    return this.triggerContextQueue;
  }
  cachePreCompletionResult(e, t) {
    e.triggerMode = _.StatCompletionTriggerModeEnum.ACCEPT;
    e.completionItems = [t];
    e.isPreCompletion = true;
    e.rendered = false;
    e.requested = true;
    this.updateOrAddTriggerContext(e);
  }
};