Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ToolCallSyncHandler = undefined;
const r = require("./77893.js");
const i = require("./82763.js");
const s = require("./41809.js");
const o = require("./10460.js");
exports.ToolCallSyncHandler = class {
  async handle(...e) {
    const t = (0, o.getAgentChatType)();
    const n = r.Global.activeSession?.[t]?.sessionId;
    if (n === e[0]?.sessionId) {
      r.Global.postMessageToWebView(i.WebViewMessageTypes.MSG_TYPE_TOOL_CALL_SYNC, {
        toolCallResult: e[0]
      });
    } else {
      (0, s.sendDataToOwnIde)({
        type: "tool/call/sync",
        data: {
          toolCallResult: e[0]
        }
      });
    }
  }
  interestedMessage() {
    return "tool/call/sync";
  }
};