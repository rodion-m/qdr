Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.StartNewChatCmdHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
exports.StartNewChatCmdHandler = class {
  executeCMD(e) {
    if (r.Global.activeSession) {
      r.Global.activeSession[e] = undefined;
    }
    r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_CLEAR_NEW_CHAT, {
      chatType: e
    });
  }
};