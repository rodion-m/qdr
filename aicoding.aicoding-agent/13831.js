Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatModelQueueAnswerStartHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./10460.js");
const o = require("./41809.js");
exports.ChatModelQueueAnswerStartHandler = class {
  async handle(...e) {
    let t = e[0];
    const {
      requestId: n,
      sessionType: a
    } = t || {};
    if (!t) {
      return;
    }
    const l = (0, s.getAgentChatType)();
    const c = r.Global.activeSession?.[l]?.sessionId;
    if (t.sessionId !== c) {
      (0, o.sendDataToOwnIde)({
        type: "chat/start",
        data: {
          sessionId: t.sessionId,
          chatAnswerParams: t
        }
      });
      return;
    }
    let u = r.Global.activeSession;
    if (a && u) {
      u.continueLastAnswer(a);
    }
    r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_CHAT_MODEL_QUEUE_ANSWER_START, {
      requestId: n
    });
  }
  interestedMessage() {
    return "chat/start";
  }
};