Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.QuestModeUserTaskStatusHandler = undefined;
const r = require("./41809.js");
exports.QuestModeUserTaskStatusHandler = class {
  async handle(...e) {
    const t = e[0];
    (0, r.sendDataToOwnIde)({
      type: "masterMode:userTaskStatusSync",
      data: t
    });
  }
  interestedMessage() {
    return "user/task/stats/sync";
  }
};