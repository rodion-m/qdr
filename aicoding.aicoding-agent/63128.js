Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ContinueTaskHandler = undefined;
const r = require("./24106.js");
const i = require("./88774.js");
const s = require("./77893.js");
const o = require("./79715.js");
const a = require("./71118.js");
const l = require("./88061.js");
const c = require("./62481.js");
class u extends o.BaseChatTaskHandler {
  handle(e) {
    let t = s.Global.getCreateSession(e.sessionType, true);
    let n = i.ChatActionContextFactory.getInstance();
    let o = (0, a.buildChatAskParam)(t, n, e);
    if (e?.extra) {
      o.extra = e.extra;
    }
    let u = (0, a.buildContinueChatMessage)(o, e, t, n);
    s.Global.postMessageToWebView(u.type, u);
    if (!this.checkCosyStatus()) {
      this.updateStatusbarAndReplayNotRunningMessage(o);
      (0, c.checkStartCosyAsync)();
      return;
    }
    o.isReply = true;
    o.chatContext = this.buildChatContext(e, n);
    o.chatTask = r.ChatTaskEnum.CONTINUE_TASK;
    o.questionText = u.questionText;
    (0, a.recordChatSession)(o, t);
    (0, a.registerChatTimeoutTimer)(o, t);
    if (this.checkCosyStatus()) {
      s.Global.languageClient.chatAsk(o);
      (0, l.updateStatusBarToGenerating)();
      this.sendStatistics(e, r.ChatTaskEnum.CONTINUE_TASK);
    } else {
      this.updateStatusbarAndReplayNotRunningMessage(o);
    }
  }
  buildChatContext(e, t) {
    return {
      text: e.prompt,
      displayText: e.taskTitle,
      filePath: t?.filePath,
      activeFilePath: e.activeFilePath
    };
  }
}
exports.ContinueTaskHandler = u;