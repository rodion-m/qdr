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
exports.InlineStreamAcceptCmdHandler = undefined;
const i = r(require("./89496.js"));
const s = require("./7137.js");
const o = require("./29250.js");
const a = require("./76741.js");
const l = require("./65002.js");
exports.InlineStreamAcceptCmdHandler = class {
  executeCMD(...e) {
    if (!e || e.length === 0) {
      s.CosyLogger.trace("inline stream completion accept params is empty.");
      return;
    }
    const t = e[0].requestId;
    const n = e[0].batchId || "";
    const r = e[0].cacheId || "";
    const c = e[0].cursorPosition;
    const u = e[0].resultIndex || 0;
    const d = e[0].snippetTextLineCount || 1;
    const _ = e[0].snippetText || "";
    const h = i.default.window.activeTextEditor;
    if (c && h) {
      const e = new i.default.Selection(c, c);
      h.selection = e;
      h.revealRange(e);
    }
    const f = new a.AcceptCompletionResult();
    f.requestId = t;
    f.batchId = n;
    f.cacheId = r;
    f.resultIndex = u;
    f.snippetTextLineCount = d;
    f.snippetText = _;
    f.acceptLineCount = d;
    f.acceptText = _;
    const p = o.streamTriggerCenter.updateTriggerAccepted(f);
    s.CosyLogger.trace(`Inline stream completion accept: requestId=${t}, batchId=${n}, cacheId=${r}, resultIndex=${u}, curPos: ${c.line}:${c.character}.`);
    (0, l.recordInlineCompletionAcceptedEvent)(p);
  }
};