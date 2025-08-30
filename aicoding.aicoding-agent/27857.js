Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ActionFlowMessageHandler = undefined;
const r = require("./41809.js");
exports.ActionFlowMessageHandler = class {
  handle(...e) {
    (0, r.sendDataToOwnIde)({
      type: "master:actionFlow",
      data: e[0]
    });
  }
  interestedMessage() {
    return "task/actionFlow/content/sync";
  }
};