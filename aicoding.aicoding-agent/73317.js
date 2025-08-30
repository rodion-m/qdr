Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ClearContextCmdHandler = undefined;
const r = require("./77893.js");
const i = require("./78262.js");
const s = require("./20219.js");
const o = require("./24106.js");
const a = require("./82763.js");
exports.ClearContextCmdHandler = class {
  async executeCMD(...e) {
    const t = r.Global.activeChatTab;
    r.Global.activeSession?.push(t, r.Global.activeSession[t].CLEAR_CONTEXT_ASK_ANSWER);
    let n = e[0]?.sessionId || r.Global.getCreateSession(t, false)[t]?.sessionId || "";
    let l = i.CosyUtils.generateUUID();
    r.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_POST_ASK_FINISH_TASK, {
      sessionId: n,
      tasks: [],
      extra: {
        sessionType: t
      }
    });
    r.Global.postMessageToWebView(a.WebViewMessageTypes.MSG_TYPE_CLEAR_CONTEXT, {
      sessionId: n,
      sessionType: t,
      requestId: l,
      gmtCreate: new Date().getTime()
    });
    let c = new s.ChatSystemEventParams();
    c.sessionId = n;
    c.requestId = l;
    c.systemEvent = o.ChatTaskEnum.CLEAR_SESSION_HISTORY;
    r.Global.languageClient.sendSystemEvent(c);
  }
};