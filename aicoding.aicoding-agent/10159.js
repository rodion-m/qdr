Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatModelQueueNotificationHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./10460.js");
const o = require("./41809.js");
exports.ChatModelQueueNotificationHandler = class {
  async handle(...e) {
    let t = e[0];
    const {
      requestId: n,
      sessionType: a,
      sessionId: l,
      isExceedQuota: c,
      nextResetAt: u
    } = t || {};
    if (!t) {
      return;
    }
    const d = (0, s.getAgentChatType)();
    const _ = r.Global.activeSession?.[d]?.sessionId;
    if (t.sessionId === _) {
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_CHAT_NOTIFICATION_MODEL_QUEUE, {
        requestId: n,
        sessionId: l,
        extra: {
          sessionType: a,
          isExceedQuota: c,
          nextResetAt: u,
          updateTime: Date.now()
        }
      });
    } else {
      (0, o.sendDataToOwnIde)({
        type: "chat/notification",
        data: {
          sessionId: t.sessionId,
          quotaExceedParams: {
            requestId: n,
            sessionId: l,
            isExceedQuota: c,
            nextResetAt: u
          }
        }
      });
    }
  }
  interestedMessage() {
    return "chat/notification";
  }
};