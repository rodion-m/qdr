Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MasterModeTaskStatusHandler = undefined;
const r = require("./41809.js");
exports.MasterModeTaskStatusHandler = class {
  async handle(...e) {
    const t = e[0];
    (0, r.sendDataToOwnIde)({
      type: "masterMode:taskStatusSync",
      data: t
    });
  }
  interestedMessage() {
    return "task/status/sync";
  }
};