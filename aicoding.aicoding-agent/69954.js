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
exports.InlineAcceptCmdHandler = undefined;
const i = r(require("./89496.js"));
const s = require("./7137.js");
const o = require("./80616.js");
const a = require("./76741.js");
const l = require("./65002.js");
const c = require("./77893.js");
const u = require("./31810.js");
exports.InlineAcceptCmdHandler = class {
  async executeCMD(...e) {
    if (!e || e.length === 0) {
      s.CosyLogger.trace("inline completion accept params is empty.");
      return;
    }
    const t = e[0].requestId;
    const n = e[0].batchId || "";
    const r = e[0].cacheId || "";
    const d = e[0].cursorPosition;
    const _ = e[0].resultIndex || 0;
    const h = e[0].snippetTextLineCount || 1;
    const f = e[0].snippetText || "";
    const p = i.default.window.activeTextEditor;
    if (d && p) {
      const e = new i.default.Selection(d, d);
      p.selection = e;
      p.revealRange(e);
      s.CosyLogger.trace(`Inline completion accept: requestId=${t}, batchId=${n}, cacheId=${r}, resultIndex=${_}, curPos: ${d.line}:${d.character}.`);
    }
    const m = new a.AcceptCompletionResult();
    m.requestId = t;
    m.batchId = n;
    m.cacheId = r;
    m.resultIndex = _;
    m.snippetTextLineCount = h;
    m.snippetText = f;
    m.acceptLineCount = h;
    m.acceptText = f;
    const g = o.triggerCenter.updateTriggerAccepted(m);
    if (c.Global.lastInlineEditProvider) {
      u.NextEditTriggerManager.getInstance(o.triggerCenter, c.Global.lastInlineProvider, c.Global.lastInlineEditProvider).recordAccept(u.LastAcceptType.INLINE_COMPLETION, d);
    }
    (0, l.recordInlineCompletionAcceptedEvent)(g);
  }
};