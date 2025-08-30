Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatModelQueueHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./10460.js");
const o = require("./41809.js");
exports.ChatModelQueueHandler = class {
  async handle(...e) {
    let t = e[0];
    const {
      requestId: n,
      sessionType: a,
      mode: l,
      ...c
    } = t || {};
    if (!t) {
      return;
    }
    const u = (0, s.getAgentChatType)();
    const d = r.Global.activeSession?.[u]?.sessionId;
    if (t.sessionId === d) {
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_CHAT_UPDATE_MODEL_QUEUE, {
        requestId: n,
        overwrite: false,
        tasks: [],
        extra: {
          sessionType: a,
          modelQueueStatus: c,
          mode: l,
          updateTime: Date.now()
        }
      });
    } else {
      (0, o.sendDataToOwnIde)({
        type: "chat/queue",
        data: {
          sessionId: t.sessionId,
          modelQueueParams: t
        }
      });
    }
  }
  interestedMessage() {
    return "chat/queue";
  }
};