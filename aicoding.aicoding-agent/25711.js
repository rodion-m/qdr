Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatFilterTimeoutMessageHandler = undefined;
const r = require("./82763.js");
const i = require("./77893.js");
const s = require("./12862.js");
exports.ChatFilterTimeoutMessageHandler = class {
  async handle(...e) {
    let t = e[0];
    let n = s.L10nUtils.t("exception.chat.security.filter.response.timeout");
    i.Global.postMessageToWebView(r.WebViewMessageTypes.MSG_TYPE_CHAT_SECURITY_FILTER_WITH_SERVER_TIMEOUT, {
      requestId: t.requestId,
      errorMsg: n
    });
    const o = i.Global.activeSession?.searchSessionTypeByRequestId(t.requestId);
    if (o && i.Global.activeSession?.[o]?.historyStack?.[i.Global.activeSession?.[o]?.historyStack.length - 1].requestId === t.requestId) {
      i.Global.activeSession?.finishLastAnswer(o);
    }
    i.Global.languageClient.stopChat({
      sessionId: t.sessionId,
      requestId: t.requestId
    });
  }
  interestedMessage() {
    return "chat/filterTimeout";
  }
};