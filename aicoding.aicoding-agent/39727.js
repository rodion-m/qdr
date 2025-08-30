Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DeleteChatRecordHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
exports.DeleteChatRecordHandler = class {
  async handle(...e) {
    r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_DELETE_CHAT_RECORD, {
      message: e[0]
    });
  }
  interestedMessage() {
    return "chat/delete";
  }
};