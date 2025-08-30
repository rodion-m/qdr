Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RemoteChatAnswerMessageHandler = undefined;
const r = require("./41809.js");
exports.RemoteChatAnswerMessageHandler = class {
  async handle(...e) {
    let t = e[0];
    if (t !== null) {
      (0, r.sendDataToOwnIde)({
        type: "master:actionFlowChatAnswer",
        data: {
          sessionId: t.sessionId,
          requestId: t.requestId,
          text: t.text,
          isFiltered: t.isFiltered,
          overwrite: t.overwrite,
          timestamp: t.timestamp || new Date().getTime(),
          extra: t.extra
        }
      });
    }
  }
  interestedMessage() {
    return "chat/answer";
  }
};