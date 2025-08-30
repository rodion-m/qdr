Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RemoteChatFinishMessageHandler = undefined;
const r = require("./41809.js");
const i = require("./7137.js");
exports.RemoteChatFinishMessageHandler = class {
  async handle(...e) {
    let t = e[0];
    if (t !== null) {
      i.CosyLogger.trace(`Remote Agent send chat/finish sessionId=${t.sessionId}, requestId=${t.requestId}`);
      (0, r.sendDataToOwnIde)({
        type: "master:actionFlowChatFinish",
        data: {
          sessionId: t.sessionId,
          requestId: t.requestId,
          reason: t.reason,
          statusCode: t.statusCode,
          extra: t.extra
        }
      });
    }
  }
  interestedMessage() {
    return "chat/finish";
  }
};