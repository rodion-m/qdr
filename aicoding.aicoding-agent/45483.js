Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatThinkMessageHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
exports.ChatThinkMessageHandler = class {
  handle(...e) {
    let t = e[0];
    r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_CHAT_THINK, {
      ...t
    });
  }
  interestedMessage() {
    return "chat/think";
  }
};