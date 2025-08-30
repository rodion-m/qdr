Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.QuestModeUserInprogressTaskHandler = undefined;
const r = require("./41809.js");
exports.QuestModeUserInprogressTaskHandler = class {
  async handle(...e) {
    const t = e[0];
    (0, r.sendDataToOwnIde)({
      type: "masterMode:userInprogressTaskSync",
      data: t
    });
  }
  interestedMessage() {
    return "user/inprogress/task/sync";
  }
};