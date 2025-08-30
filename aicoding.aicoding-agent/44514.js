Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ResumeTaskHandler = undefined;
const r = require("./24106.js");
const i = require("./77893.js");
const s = require("./79715.js");
const o = require("./88061.js");
class a extends s.BaseChatTaskHandler {
  handle(e) {
    i.Global.languageClient.chatResume(e.data);
    (0, o.updateStatusBarToGenerating)();
    this.sendStatistics(e, r.ChatTaskEnum.RESUME_TASK);
  }
}
exports.ResumeTaskHandler = a;