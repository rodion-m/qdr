Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatDoFilteringMessageHandler = undefined;
const r = require("./82763.js");
const i = require("./77893.js");
exports.ChatDoFilteringMessageHandler = class {
  async handle(...e) {
    let t = e[0];
    i.Global.postMessageToWebView(r.WebViewMessageTypes.MSG_TYPE_CHAT_DO_FILTERING, {
      requestId: t.requestId,
      sessionId: t.sessionId
    });
  }
  interestedMessage() {
    return "chat/doFiltering";
  }
};