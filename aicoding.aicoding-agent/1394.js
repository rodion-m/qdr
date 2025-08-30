Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RemoteToolCallSyncHandler = undefined;
const r = require("./41809.js");
exports.RemoteToolCallSyncHandler = class {
  async handle(...e) {
    (0, r.sendDataToOwnIde)({
      type: "master:actionFlowChatToolCallSync",
      data: {
        toolCallResult: e[0]
      }
    });
  }
  interestedMessage() {
    return "tool/call/sync";
  }
};